import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

// Define User type matching backend schema
export interface User {
  id: string;
  email: string;
  full_name?: string;
  role?: string; // Future proofing
  user_metadata?: { // Adapter for existing components using Supabase structure
    full_name?: string;
    avatar_url?: string;
  };
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  checkSession: () => Promise<void>;
  signOut: () => Promise<void>;
  setUserData: (userData: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const checkSession = async () => {
    try {
      const response = await api.get<User>('/auth/me');
      // Adapt user object to match what components expect (Supabase style)
      const userData = response.data;
      const adaptedUser = {
        ...userData,
        user_metadata: {
          full_name: userData.full_name,
          avatar_url: `https://ui-avatars.com/api/?name=${userData.email}&background=random`
        }
      };
      setUser(adaptedUser);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const setUserData = (userData: User) => {
    const adaptedUser = {
      ...userData,
      user_metadata: {
        full_name: userData.full_name,
        avatar_url: `https://ui-avatars.com/api/?name=${userData.email}&background=random`
      }
    };
    setUser(adaptedUser);
  };

  useEffect(() => {
    checkSession();
  }, []);

  const signOut = async () => {
    try {
      await api.post('/auth/logout');
      setUser(null);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const value = {
    user,
    loading,
    checkSession,
    signOut,
    setUserData,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
