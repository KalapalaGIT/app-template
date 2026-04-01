'use client';

// =============================================================================
// Global App Context
// =============================================================================
// This is the central state management for your app using React Context.
//
// HOW IT WORKS:
// 1. Define your state variables and functions in the AppContextType interface
// 2. Initialize state with useState hooks inside AppProvider
// 3. Pass everything through the context provider value
// 4. Use `useAppContext()` in any component to access state
//
// WHEN TO ADD STATE HERE:
// - User session / auth state
// - Data shared across multiple pages (e.g., sidebar + main content)
// - Global UI state (sidebar open/closed, modals, etc.)
//
// WHEN NOT TO ADD STATE HERE:
// - Component-local state (use useState in the component)
// - Server-fetched data that belongs to one page (use useEffect locally)
// =============================================================================

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User } from './lib/types';

// ---------------------------------------------------------------------------
// 1. Define context shape
// ---------------------------------------------------------------------------
interface AppContextType {
  // Auth
  user: User | null;
  setUser: (user: User | null) => void;
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  logout: () => void;

  // UI
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;

  // TODO: Add your own state here, e.g.:
  // items: Item[];
  // setItems: React.Dispatch<React.SetStateAction<Item[]>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// ---------------------------------------------------------------------------
// 2. Storage key for persisting session
// ---------------------------------------------------------------------------
const SESSION_KEY = 'app_session_v1';

interface StoredSession {
  user: User;
  accessToken: string;
}

// ---------------------------------------------------------------------------
// 3. Provider component
// ---------------------------------------------------------------------------
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();

  // --- Auth state ---
  const [user, setUserState] = useState<User | null>(null);
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Persist session to localStorage
  const setUser = (newUser: User | null) => {
    setUserState(newUser);
    if (newUser && accessToken) {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ user: newUser, accessToken }));
    } else if (!newUser) {
      localStorage.removeItem(SESSION_KEY);
    }
  };

  const setAccessToken = (token: string | null) => {
    setAccessTokenState(token);
    if (user && token) {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ user, accessToken: token }));
    }
  };

  const logout = () => {
    setUserState(null);
    setAccessTokenState(null);
    localStorage.removeItem(SESSION_KEY);
    router.push('/');
  };

  // Restore session on mount
  useEffect(() => {
    const saved = localStorage.getItem(SESSION_KEY);
    if (saved) {
      try {
        const parsed: StoredSession = JSON.parse(saved);
        setUserState(parsed.user);
        setAccessTokenState(parsed.accessToken);
      } catch (e) {
        console.error('Failed to restore session', e);
      }
    }
  }, []);

  // Close sidebar on mobile by default
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, []);

  // TODO: Add your own state hooks here, e.g.:
  // const [items, setItems] = useState<Item[]>([]);

  // TODO: Add data fetching effects here, e.g.:
  // useEffect(() => {
  //   if (user) fetchItems(user.id).then(setItems);
  // }, [user?.id]);

  return (
    <AppContext.Provider value={{
      user, setUser,
      accessToken, setAccessToken,
      logout,
      isSidebarOpen, setIsSidebarOpen,
      // TODO: add your state to the value
    }}>
      {children}
    </AppContext.Provider>
  );
};

// ---------------------------------------------------------------------------
// 4. Hook for consuming context
// ---------------------------------------------------------------------------
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
