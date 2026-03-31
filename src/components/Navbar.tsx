import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuitIcon, LogOut, Moon, Sun, Settings } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { UserProfileModal } from './UserProfileModal';

export function Navbar() {
  const { isLoggedIn, userProfile, isDarkMode, toggleDarkMode, logout } = useAuth();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <motion.nav
        initial={{
          y: -100
        }}
        animate={{
          y: 0
        }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1]
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors ${
          isDarkMode
            ? 'bg-slate-950/70'
            : 'bg-white/70'
        } backdrop-blur-xl border-b ${isDarkMode ? 'border-white/10' : 'border-gray-200/30'} py-4`}>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 cursor-pointer group">
            <div className={`relative flex items-center justify-center w-8 h-8 rounded-lg ${
              isDarkMode
                ? 'bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-white/10 group-hover:border-blue-500/50'
                : 'bg-gradient-to-br from-blue-500/30 to-violet-500/30 border border-blue-500/30 group-hover:border-blue-500/70'
            } transition-colors`}>
              <BrainCircuitIcon className={`w-5 h-5 ${isDarkMode ? 'text-cyan-400' : 'text-blue-500'}`} />
            </div>
            <span className={`text-lg font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              NeuroTrack AI
            </span>
          </Link>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <motion.button
              onClick={toggleDarkMode}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? 'bg-white/5 hover:bg-white/10 text-yellow-400'
                  : 'bg-gray-200/30 hover:bg-gray-300/30 text-slate-700'
              }`}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>

            {/* User Section */}
            {isLoggedIn && userProfile && (
              <div className="flex items-center gap-3">
                {/* User Profile Button */}
                <motion.button
                  onClick={() => setIsProfileOpen(true)}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-500/10 to-cyan-500/10 hover:from-blue-500/20 hover:to-cyan-500/20 border border-cyan-500/30 transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {userProfile.profileImage ? (
                      <img src={userProfile.profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs font-bold text-white">{userProfile.name.charAt(0)}</span>
                    )}
                  </div>
                  <span className={`text-sm font-medium hidden sm:block ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {userProfile.name}
                  </span>
                </motion.button>

                {/* Settings & Logout Buttons */}
                <motion.button
                  onClick={() => setIsProfileOpen(true)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
                      : 'bg-gray-200/30 hover:bg-gray-300/30 text-gray-600 hover:text-slate-900'
                  }`}
                  title="Edit Profile"
                >
                  <Settings className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={handleLogout}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300'
                      : 'bg-red-500/10 hover:bg-red-500/20 text-red-600 hover:text-red-500'
                  }`}
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </motion.nav>

      {/* User Profile Modal */}
      <UserProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </>
  );
}