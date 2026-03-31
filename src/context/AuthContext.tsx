import { useState, useEffect, ReactNode } from 'react';
import { AuthContext, UserProfile } from './AuthContextType';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null);
  const [isDarkMode, setIsDarkModeState] = useState(true);

  // Load user data and dark mode preference from localStorage on mount
  useEffect(() => {
    const savedUserProfile = localStorage.getItem('neurotrack_user_profile');
    const savedDarkMode = localStorage.getItem('neurotrack_dark_mode');

    if (savedUserProfile) {
      try {
        const profile = JSON.parse(savedUserProfile);
        setUserProfileState(profile);
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Error loading user profile:', error);
      }
    }

    if (savedDarkMode !== null) {
      setIsDarkModeState(JSON.parse(savedDarkMode));
    }
  }, []);

  const setUserProfile = (profile: UserProfile) => {
    setUserProfileState(profile);
    setIsLoggedIn(true);
    localStorage.setItem('neurotrack_user_profile', JSON.stringify(profile));
  };

  const logout = () => {
    setUserProfileState(null);
    setIsLoggedIn(false);
    localStorage.removeItem('neurotrack_user_profile');
  };

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkModeState(newMode);
    localStorage.setItem('neurotrack_dark_mode', JSON.stringify(newMode));
  };

  const setDarkMode = (isDark: boolean) => {
    setIsDarkModeState(isDark);
    localStorage.setItem('neurotrack_dark_mode', JSON.stringify(isDark));
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        userProfile,
        isDarkMode,
        setUserProfile,
        logout,
        toggleDarkMode,
        setDarkMode
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
