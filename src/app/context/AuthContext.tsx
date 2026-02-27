import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { mockUser } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string; role?: string }>;
  signup: (name: string, email: string, password: string, role: 'student' | 'educator') => Promise<{ success: boolean; message: string; role?: string }>;
  logout: () => void;
  isAdmin: boolean;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('edulib_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('edulib_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; message: string; role?: string }> => {
    // Mock login - in real app, this would call an API
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Validate credentials
    if (!email || !password) {
      return { success: false, message: 'Please enter both email and password' };
    }

    // Check if admin login
    if (email === 'admin@library.edu' && password === 'admin') {
      const adminUser = {
        ...mockUser,
        id: 'admin-1',
        name: 'Admin User',
        email: 'admin@library.edu',
        role: 'admin' as const,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      setUser(adminUser);
      localStorage.setItem('edulib_user', JSON.stringify(adminUser));
      return { success: true, message: 'Welcome back, Admin!', role: 'admin' };
    } else if (password.length >= 3) {
      // Accept any valid email/password for demo
      const regularUser = {
        ...mockUser,
        email: email,
      };
      setUser(regularUser);
      localStorage.setItem('edulib_user', JSON.stringify(regularUser));
      return { success: true, message: 'Login successful!', role: regularUser.role };
    } else {
      return { success: false, message: 'Invalid email or password' };
    }
  };

  const signup = async (
    name: string,
    email: string,
    password: string,
    role: 'student' | 'educator'
  ): Promise<{ success: boolean; message: string; role?: string }> => {
    // Mock signup - in real app, this would call an API
    await new Promise(resolve => setTimeout(resolve, 800));

    // Validate inputs
    if (!name || !email || !password) {
      return { success: false, message: 'Please fill in all fields' };
    }

    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters' };
    }

    if (!email.includes('@')) {
      return { success: false, message: 'Please enter a valid email address' };
    }

    // Check if email already exists (mock check)
    if (email === 'admin@library.edu') {
      return { success: false, message: 'This email is already registered' };
    }

    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop`
    };

    setUser(newUser);
    localStorage.setItem('edulib_user', JSON.stringify(newUser));
    return { success: true, message: 'Account created successfully!', role: role };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('edulib_user');
  };

  const isAdmin = user?.role === 'admin';
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAdmin, isAuthenticated, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}