import { router } from 'expo-router';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type AuthContextType = {
  isLoggedIn: boolean;
  needsSetup: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => void;
  register: (email: string, password: string) => void;
  completeSetup: (profilePhoto: string, firstName: string, lastName: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const checkAuthState = async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      setIsLoading(false);
    };
    
    checkAuthState();
  }, []);

  const login = (email: string, password: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
    setNeedsSetup(false);
    setTimeout(() => {
      router.replace('/(tabs)');
    }, 0);
  };

  const register = (email: string, password: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
    setNeedsSetup(true);
    setTimeout(() => {
      router.push('/setup-account');
    }, 0);
  };

  const completeSetup = (profilePhoto: string, firstName: string, lastName: string) => {
    console.log('Profile data:', { profilePhoto, firstName, lastName, email: userEmail });
    setNeedsSetup(false);
    setTimeout(() => {
      router.replace('/(tabs)');
    }, 0);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setNeedsSetup(false);
    setUserEmail('');
    setTimeout(() => {
      router.replace('/login');
    }, 0);
  };

  return (
    <AuthContext.Provider value={{ 
      isLoggedIn, 
      needsSetup, 
      isLoading, 
      login, 
      register, 
      completeSetup, 
      logout 
    }}>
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