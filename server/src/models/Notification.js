import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    event: {
      type: String,
      enum: ['account_created', 'login_success'],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    emailTarget: {
      type: String,
      default: '',
    },
    phoneTarget: {
      type: String,
      default: '',
    },
    emailStatus: {
      type: String,
      enum: ['sent', 'queued_in_app', 'skipped', 'failed'],
      default: 'queued_in_app',
    },
    whatsappStatus: {
      type: String,
      enum: ['sent', 'queued_in_app', 'skipped', 'failed'],
      default: 'queued_in_app',
    },
  },
  { timestamps: true }
);

const Notification =
  mongoose.models.Notification ||
  mongoose.model('Notification', notificationSchema);
export default Notification;
