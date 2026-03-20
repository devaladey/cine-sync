'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  username: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('cinesync_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('cinesync_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call with validation
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Simulate successful login
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      username: email.split('@')[0],
    };

    setUser(newUser);
    localStorage.setItem('cinesync_user', JSON.stringify(newUser));
  };

  const signup = async (email: string, username: string, password: string) => {
    // Simulate API call with validation
    if (!email || !username || !password) {
      throw new Error('All fields are required');
    }

    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }

    if (username.length < 3) {
      throw new Error('Username must be at least 3 characters');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Check if user already exists (simulated)
    const existingUser = localStorage.getItem('cinesync_user');
    if (existingUser) {
      const parsed = JSON.parse(existingUser);
      if (parsed.email === email) {
        throw new Error('Email already registered');
      }
    }

    // Simulate successful signup
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      username,
    };

    setUser(newUser);
    localStorage.setItem('cinesync_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cinesync_user');
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
