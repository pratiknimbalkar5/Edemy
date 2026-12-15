export const clerkPublishableKey =
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || '';

export const isClerkKeyConfigured =
  Boolean(clerkPublishableKey) &&
  !clerkPublishableKey.startsWith('your_') &&
  (clerkPublishableKey.startsWith('pk_test_') ||
    clerkPublishableKey.startsWith('pk_live_'));
