import { getAdminEmails, isClerkConfigured } from '../middleware/auth.js';
import User from '../models/User.js';
import { hashPassword, signJwt, verifyPassword } from '../utils/authCrypto.js';

function sanitizeUser(user) {
  return {
    id: user._id,
    clerkId: user.clerkId || '',
    name: user.name,
    certificateName:
      user.role === 'admin' ? '' : user.certificateName || user.name,
    email: user.email,
    imageUrl: user.imageUrl || '',
    role: user.role,
    authProvider: user.authProvider,
    roadmapProgress:
      user.roadmapProgress && typeof user.roadmapProgress === 'object'
        ? user.roadmapProgress
        : {},
  };
}

export function getAuthStatus(req, res) {
  const clerkConfigured = isClerkConfigured();
  return res.json({
    success: true,
    clerkConfigured,
    authMode: clerkConfigured ? 'clerk' : 'local',
  });
}

export async function register(req, res, next) {
  try {
    const { name = '', email = '', password = '' } = req.body;
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!trimmedName || !normalizedEmail || password.length < 6) {
      return res.status(400).json({
        success: false,
        message:
          'Name, valid email, and password (minimum 6 characters) are required.',
      });
    }

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const role = getAdminEmails().includes(normalizedEmail)
      ? 'admin'
      : 'student';

    const user = await User.create({
      name: trimmedName,
      certificateName: role === 'admin' ? '' : trimmedName,
      email: normalizedEmail,
      passwordHash: hashPassword(password),
      authProvider: 'local',
      role,
    });

    const token = signJwt({ sub: String(user._id), role: user.role });

    return res.status(201).json({
      success: true,
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email = '', password = '' } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const user = await User.findOne({ email: normalizedEmail }).select(
      '+passwordHash'
    );
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = signJwt({ sub: String(user._id), role: user.role });

    return res.json({
      success: true,
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}

export async function getMe(req, res) {
  return res.json({
    success: true,
    user: sanitizeUser(req.currentUser),
  });
}

export async function updateProfile(req, res, next) {
  try {
    const { name, certificateName } = req.body;
    const user = req.currentUser;

    if (typeof name === 'string') {
      const trimmed = name.trim();
      if (!trimmed) {
        return res.status(400).json({
          success: false,
          message: 'Name cannot be empty.',
        });
      }
      user.name = trimmed;
    }

    if (user.role !== 'admin' && typeof certificateName === 'string') {
      user.certificateName = certificateName.trim() || user.name;
    } else if (user.role === 'admin') {
      user.certificateName = '';
    }

    await user.save();

    return res.json({
      success: true,
      message: 'Profile updated successfully.',
      user: sanitizeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateRoadmapProgress(req, res, next) {
  try {
    const { key, completed, progress } = req.body || {};
    const user = req.currentUser;
    const current =
      user.roadmapProgress && typeof user.roadmapProgress === 'object'
        ? { ...user.roadmapProgress }
        : {};

    if (typeof key === 'string' && key.trim()) {
      const cleanKey = key.trim().slice(0, 120);
      if (completed) {
        current[cleanKey] = true;
      } else {
        delete current[cleanKey];
      }
    } else if (progress && typeof progress === 'object' && !Array.isArray(progress)) {
      for (const [k, v] of Object.entries(progress)) {
        const cleanKey = String(k).trim().slice(0, 120);
        if (!cleanKey) continue;
        if (v) current[cleanKey] = true;
        else delete current[cleanKey];
      }
    } else {
      return res.status(400).json({
        success: false,
        message: 'A valid milestone key or progress map is required.',
      });
    }

    user.roadmapProgress = current;
    if (typeof user.markModified === 'function') {
      user.markModified('roadmapProgress');
    }
    await user.save();

    return res.json({
      success: true,
      roadmapProgress: current,
    });
  } catch (err) {
    return next(err);
  }
}
