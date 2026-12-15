import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { ClerkProvider, useAuth, useClerk, useUser } from '@clerk/clerk-react';
import {
  fetchCurrentUser,
  loginLocalUser,
  registerLocalUser,
  updateUserProfile,
} from '../lib/api';
import { clerkPublishableKey, isClerkKeyConfigured } from '../lib/clerkConfig';

const AuthContext = createContext(null);
const TOKEN_KEY = 'edemy_auth_token';

function ClerkAuthBridge({ children }) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user: clerkUser } = useUser();
  const { signOut } = useClerk();
  const [backendUser, setBackendUser] = useState(null);
  const [roleLoading, setRoleLoading] = useState(false);

  useEffect(() => {
    let active = true;
    async function syncUser() {
      if (!isLoaded || !isSignedIn) {
        setBackendUser(null);
        return;
      }
      setRoleLoading(true);
      try {
        const token = await getToken();
        const me = await fetchCurrentUser(token);
        if (active) setBackendUser(me);
      } catch {
        if (active) setBackendUser(null);
      } finally {
        if (active) setRoleLoading(false);
      }
    }
    syncUser();
    return () => {
      active = false;
    };
  }, [isLoaded, isSignedIn, clerkUser?.id, getToken]);

  const updateProfile = useCallback(
    async (payload) => {
      const token = await getToken();
      const updated = await updateUserProfile(payload, token);
      setBackendUser(updated);
      return updated;
    },
    [getToken]
  );

  const role =
    backendUser?.role ||
    clerkUser?.publicMetadata?.role ||
    (isSignedIn ? 'student' : 'guest');

  const resolvedName =
    backendUser?.name ||
    clerkUser?.fullName ||
    clerkUser?.username ||
    clerkUser?.primaryEmailAddress?.emailAddress ||
    'Student';

  const value = {
    authMode: 'clerk',
    isClerkConfigured: true,
    isLoaded: isLoaded && !roleLoading,
    isSignedIn: Boolean(isSignedIn),
    user: clerkUser
      ? {
          id: clerkUser.id,
          name: resolvedName,
          certificateName: backendUser?.certificateName || resolvedName,
          email:
            backendUser?.email ||
            clerkUser.primaryEmailAddress?.emailAddress ||
            '',
          imageUrl: clerkUser.imageUrl || '',
        }
      : null,
    role,
    isAdmin: role === 'admin',
    getToken,
    updateProfile,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function LocalJwtAuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [user, setUser] = useState(null);
  const [isLoaded, setIsLoaded] = useState(() => !localStorage.getItem(TOKEN_KEY));

  useEffect(() => {
    let active = true;
    async function hydrate() {
      if (!token) {
        if (active) {
          setUser(null);
          setIsLoaded(true);
        }
        return;
      }
      try {
        const me = await fetchCurrentUser(token);
        if (active) setUser(me);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        if (active) {
          setToken('');
          setUser(null);
        }
      } finally {
        if (active) setIsLoaded(true);
      }
    }
    hydrate();
    return () => {
      active = false;
    };
  }, [token]);

  const login = useCallback(async (email, password) => {
    const res = await loginLocalUser({ email, password });
    localStorage.setItem(TOKEN_KEY, res.token);
    setToken(res.token);
    setUser(res.user);
    return res.user;
  }, []);

  const register = useCallback(async (name, email, password) => {
    const res = await registerLocalUser({ name, email, password });
    localStorage.setItem(TOKEN_KEY, res.token);
    setToken(res.token);
    setUser(res.user);
    return res.user;
  }, []);

  const updateProfile = useCallback(
    async (payload) => {
      const currentToken = localStorage.getItem(TOKEN_KEY) || token;
      const updated = await updateUserProfile(payload, currentToken);
      setUser(updated);
      return updated;
    },
    [token]
  );

  const signOut = useCallback(async () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setUser(null);
  }, []);

  const getToken = useCallback(async () => {
    return localStorage.getItem(TOKEN_KEY) || token || null;
  }, [token]);

  const role = user?.role || 'guest';

  const value = {
    authMode: 'local',
    isClerkConfigured: false,
    isLoaded,
    isSignedIn: Boolean(user),
    user,
    role,
    isAdmin: role === 'admin',
    getToken,
    login,
    register,
    updateProfile,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function AppAuthProvider({ children }) {
  if (!isClerkKeyConfigured) {
    return <LocalJwtAuthProvider>{children}</LocalJwtAuthProvider>;
  }

  return (
    <ClerkProvider publishableKey={clerkPublishableKey} afterSignOutUrl="/">
      <ClerkAuthBridge>{children}</ClerkAuthBridge>
    </ClerkProvider>
  );
}

export function useAppAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAppAuth must be used inside AppAuthProvider');
  }
  return ctx;
}
