import { createContext } from 'react';

export interface UserProfile {
  name: string;
  age: string;
  gender: string;
  medicalId?: string;
  email: string;
  phone: string;
  profileImage?: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  userProfile: UserProfile | null;
  isDarkMode: boolean;
  setUserProfile: (profile: UserProfile) => void;
  logout: () => void;
  toggleDarkMode: () => void;
  setDarkMode: (isDark: boolean) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
