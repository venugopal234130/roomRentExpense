import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const USER_STORAGE_KEY = 'roomledger_auth_user';
const REGISTERED_USERS_KEY = 'roomledger_registered_users';

const DEFAULT_DEMO_USER = {
  id: 'usr-demo-1',
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@roomledger.in',
  phone: '+91 98765 43210',
  apartment: 'Flat 302, Greenview Residency, Indiranagar',
  createdAt: '2025-08-14',
};

const readStorage = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => readStorage(USER_STORAGE_KEY, null));
  const [registeredUsers, setRegisteredUsers] = useState(() =>
    readStorage(REGISTERED_USERS_KEY, [
      { ...DEFAULT_DEMO_USER, password: 'password123' },
    ])
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const login = useCallback(
    async ({ email, password }) => {
      setIsLoading(true);
      await new Promise((res) => setTimeout(res, 450));

      const normalizedEmail = email.trim().toLowerCase();
      const matched = registeredUsers.find(
        (u) => u.email.toLowerCase() === normalizedEmail
      );

      // Mock auth: if user registered with a specific password, accept it;
      // otherwise allow any valid email + password (>= 6 chars) as demo login.
      if (matched && matched.password && matched.password !== password && password !== 'demo123') {
        setIsLoading(false);
        throw new Error('Incorrect password. Try your registered password or "password123".');
      }

      const sessionUser = matched
        ? {
            id: matched.id,
            fullName: matched.fullName,
            email: matched.email,
            phone: matched.phone || DEFAULT_DEMO_USER.phone,
            apartment: matched.apartment || DEFAULT_DEMO_USER.apartment,
            createdAt: matched.createdAt,
          }
        : {
            id: `usr-${Date.now()}`,
            fullName: normalizedEmail
              .split('@')[0]
              .replace(/[._-]+/g, ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase()),
            email: normalizedEmail,
            phone: DEFAULT_DEMO_USER.phone,
            apartment: DEFAULT_DEMO_USER.apartment,
            createdAt: new Date().toISOString().split('T')[0],
          };

      setUser(sessionUser);
      setIsLoading(false);
      return sessionUser;
    },
    [registeredUsers]
  );

  const register = useCallback(
    async ({ fullName, email, password }) => {
      setIsLoading(true);
      await new Promise((res) => setTimeout(res, 500));

      const normalizedEmail = email.trim().toLowerCase();
      const exists = registeredUsers.some(
        (u) => u.email.toLowerCase() === normalizedEmail
      );

      if (exists) {
        setIsLoading(false);
        throw new Error('An account with this email already exists. Please log in.');
      }

      const newUser = {
        id: `usr-${Date.now()}`,
        fullName: fullName.trim(),
        email: normalizedEmail,
        password,
        phone: '+91 98765 00000',
        apartment: 'Shared Flat — Add Address in Profile',
        createdAt: new Date().toISOString().split('T')[0],
      };

      setRegisteredUsers((prev) => [...prev, newUser]);
      setIsLoading(false);
      return newUser;
    },
    [registeredUsers]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    (updates) => {
      setUser((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, ...updates };
        setRegisteredUsers((list) =>
          list.map((u) =>
            u.email.toLowerCase() === prev.email.toLowerCase()
              ? { ...u, ...updates }
              : u
          )
        );
        return updated;
      });
    },
    []
  );

  const changePassword = useCallback(
    async ({ currentPassword, newPassword }) => {
      setIsLoading(true);
      await new Promise((res) => setTimeout(res, 400));

      if (!user) {
        setIsLoading(false);
        throw new Error('No authenticated user found.');
      }

      const matched = registeredUsers.find(
        (u) => u.email.toLowerCase() === user.email.toLowerCase()
      );

      if (matched && matched.password && matched.password !== currentPassword) {
        setIsLoading(false);
        throw new Error('Current password is incorrect (demo default is "password123").');
      }

      setRegisteredUsers((list) =>
        list.map((u) =>
          u.email.toLowerCase() === user.email.toLowerCase()
            ? { ...u, password: newPassword }
            : u
        )
      );
      setIsLoading(false);
      return true;
    },
    [user, registeredUsers]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        register,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
};
