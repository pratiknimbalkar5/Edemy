import nodemailer from 'nodemailer';
import Notification from '../models/Notification.js';

function isSmtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
}

function isTwilioConfigured() {
  return Boolean(
    process.env.TWILIO_ACCOUNT_SID &&
      process.env.TWILIO_AUTH_TOKEN &&
      process.env.TWILIO_WHATSAPP_FROM
  );
}

function normalizePhone(phone = '') {
  return phone.replace(/[^\d+]/g, '').trim();
}

async function sendEmailAlert({ to, subject, text }) {
  if (!to) return 'skipped';
  if (!isSmtpConfigured()) return 'queued_in_app';

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT || 587) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject,
      text,
    });
    return 'sent';
  } catch (err) {
    console.warn('Email delivery failed:', err.message);
    return 'failed';
  }
}

async function sendWhatsAppAlert({ to, body }) {
  const cleaned = normalizePhone(to);
  if (!cleaned) return 'skipped';
  if (!isTwilioConfigured()) return 'queued_in_app';

  try {
    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_WHATSAPP_FROM.startsWith('whatsapp:')
      ? process.env.TWILIO_WHATSAPP_FROM
      : `whatsapp:${process.env.TWILIO_WHATSAPP_FROM}`;
    const toFormatted = cleaned.startsWith('whatsapp:')
      ? cleaned
      : `whatsapp:${cleaned.startsWith('+') ? cleaned : `+${cleaned}`}`;

    const params = new URLSearchParams({
      From: from,
      To: toFormatted,
      Body: body,
    });

    const resp = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
      {
        method: 'POST',
        headers: {
          Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      }
    );

    return resp.ok ? 'sent' : 'failed';
  } catch (err) {
    console.warn('WhatsApp delivery failed:', err.message);
    return 'failed';
  }
}

/**
 * Records and dispatches Email + WhatsApp alerts for account creation and login events.
 */
export async function dispatchAuthNotification(user, event) {
  if (!user || user.notificationsEnabled === false) {
    return null;
  }

  const emailTarget = (user.notificationEmail || user.email || '').trim();
  const phoneTarget = normalizePhone(user.phone || '');

  const isSignup = event === 'account_created';
  const title = isSignup
    ? 'Welcome to Edemy – Account Created'
    : 'Edemy Login Confirmation';
  const message = isSignup
    ? `Hi ${user.name}, your Edemy account has been created successfully! Start exploring courses, roadmaps, and Edemy AI study guides.`
    : `Hi ${user.name}, you have successfully logged into your Edemy account at ${new Date().toLocaleString()}.`;

  const [emailStatus, whatsappStatus] = await Promise.all([
    sendEmailAlert({ to: emailTarget, subject: title, text: message }),
    sendWhatsAppAlert({ to: phoneTarget, body: `${title}\n${message}` }),
  ]);

  const log = await Notification.create({
    user: user._id,
    event,
    title,
    message,
    emailTarget,
    phoneTarget,
    emailStatus,
    whatsappStatus,
  });

  return log;
}
