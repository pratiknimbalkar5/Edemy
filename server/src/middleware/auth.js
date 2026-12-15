import { clerkClient, clerkMiddleware, getAuth } from '@clerk/express';
import User from '../models/User.js';
import { verifyJwt } from '../utils/authCrypto.js';

export function isClerkConfigured() {
  const pub = process.env.CLERK_PUBLISHABLE_KEY || '';
  const sec = process.env.CLERK_SECRET_KEY || '';
  return (
    Boolean(pub && sec) &&
    !pub.startsWith('your_') &&
    !sec.startsWith('your_') &&
    (pub.startsWith('pk_test_') || pub.startsWith('pk_live_'))
  );
}

export function getAdminEmails() {
  return (process.env.ADMIN_EMAILS || 'admin@edemy.com')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Mounts Clerk middleware when Clerk keys are configured.
 */
export function optionalClerkMiddleware() {
  let middleware = null;
  return (req, res, next) => {
    if (!isClerkConfigured()) {
      return next();
    }
    if (!middleware) {
      middleware = clerkMiddleware();
    }
    return middleware(req, res, next);
  };
}

/**
 * Resolves the Clerk user and syncs their profile + role into MongoDB.
 */
export async function syncUserFromClerk(userId) {
  const clerkUser = await clerkClient.users.getUser(userId);
  const primaryEmail =
    clerkUser.emailAddresses?.find(
      (e) => e.id === clerkUser.primaryEmailAddressId
    )?.emailAddress ||
    clerkUser.emailAddresses?.[0]?.emailAddress ||
    `${userId}@edemy.local`;

  const fullName =
    [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(' ') ||
    clerkUser.username ||
    primaryEmail.split('@')[0];

  const adminEmails = getAdminEmails();
  const metadataRole = clerkUser.publicMetadata?.role;
  const role =
    metadataRole === 'admin' || adminEmails.includes(primaryEmail.toLowerCase())
      ? 'admin'
      : 'student';

  const user = await User.findOneAndUpdate(
    { clerkId: userId },
    {
      clerkId: userId,
      authProvider: 'clerk',
      name: fullName,
      email: primaryEmail.toLowerCase(),
      imageUrl: clerkUser.imageUrl || '',
      role,
    },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );

  return user;
}

/**
 * Requires an authenticated session (Clerk when configured, otherwise signed MongoDB JWT)
 * and attaches `req.currentUser` and `req.authUserId`.
 */
export async function requireAuth(req, res, next) {
  try {
    if (isClerkConfigured()) {
      const auth = getAuth(req);
      if (!auth?.userId) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required. Please sign in.',
        });
      }
      req.currentUser = await syncUserFromClerk(auth.userId);
      req.authUserId = req.currentUser.clerkId || String(req.currentUser._id);
      return next();
    }

    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    const payload = verifyJwt(token);

    if (!payload?.sub) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please sign in.',
      });
    }

    const user = await User.findById(payload.sub);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Session invalid or user no longer exists.',
      });
    }

    req.currentUser = user;
    req.authUserId = user.clerkId || String(user._id);
    return next();
  } catch (err) {
    return next(err);
  }
}

/**
 * Requires an authenticated user with admin role.
 */
export async function requireAdmin(req, res, next) {
  return requireAuth(req, res, (err) => {
    if (err) return next(err);
    if (req.currentUser?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required.',
      });
    }
    return next();
  });
}
