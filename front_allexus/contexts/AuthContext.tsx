import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User, Role } from '../types';
import { apiLogin } from '../lib/api';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<User>; // Return user on success, throw error on fail
  logout: () => void;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // To check for persisted session

  useEffect(() => {
    // Check for a saved user session in localStorage when the app loads
    try {
      const savedUser = localStorage.getItem('user');
      const savedToken = localStorage.getItem('authToken');
      if (savedUser && savedToken) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      // Clear potentially corrupt data
      localStorage.removeItem('user');
      localStorage.removeItem('authToken');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password?: string): Promise<User> => {
    // The component now calls the apiLogin function from the centralized API layer.
    const loggedInUser = await apiLogin(email, password);

    const userWithAvatar = {
        ...loggedInUser,
        avatarUrl: loggedInUser.avatarUrl || (loggedInUser.role === Role.ADMIN ? '/school-logo.png' : `https://i.pravatar.cc/150?u=${loggedInUser.id}`),
    };

    // Persist session in localStorage
    // Note: The token is already set within apiLogin for this simulation
    localStorage.setItem('user', JSON.stringify(userWithAvatar));

    setUser(userWithAvatar);
    
    return userWithAvatar;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
