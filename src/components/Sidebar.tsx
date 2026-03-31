import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BrainCircuitIcon,
  HomeIcon,
  MicIcon,
  FootprintsIcon,
  PenToolIcon,
  LayoutDashboardIcon,
  FileTextIcon,
  CheckCircle2Icon,
  LogOut } from
'lucide-react';
import { useAnalysis } from '../context/useAnalysis';
import { useAuth } from '../context/useAuth';

interface SidebarProps {
  onOpenProfile?: () => void;
}

export function Sidebar({ onOpenProfile }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { completedAnalyses } = useAnalysis();
  const { isLoggedIn, userProfile, isDarkMode, logout } = useAuth();

  // Redirect to home if not logged in
  if (!isLoggedIn) {
    navigate('/');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
  {
    path: '/',
    label: 'Home',
    icon: HomeIcon
  },
  {
    path: '/voice-analysis',
    label: 'Voice Analysis',
    icon: MicIcon,
    type: 'voice'
  },
  {
    path: '/gait-analysis',
    label: 'Gait Analysis',
    icon: FootprintsIcon,
    type: 'gait'
  },
  {
    path: '/drawing-analysis',
    label: 'Drawing Analysis',
    icon: PenToolIcon,
    type: 'drawing'
  },
  {
    path: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboardIcon
  },
  {
    path: '/results',
    label: 'Results',
    icon: FileTextIcon,
    requiresAnalysis: true
  }];

  const completedCount = completedAnalyses.length;
  const bgClass = isDarkMode ? 'glass-panel' : 'bg-white/20';
  const borderClass = isDarkMode ? 'border-white/10' : 'border-white/20';
  const textClass = isDarkMode ? 'text-gray-400' : 'text-slate-600';

  return (
    <motion.aside
      initial={{
        x: -300
      }}
      animate={{
        x: 0
      }}
      className={`fixed left-0 top-0 h-screen w-72 ${bgClass} border-r ${borderClass} z-40 flex flex-col`}>
      
      <div className={`p-6 border-b ${borderClass}`}>
        <Link to="/" className="flex items-center gap-3 group">
          <div className={`w-10 h-10 rounded-xl ${
            isDarkMode
              ? 'bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-white/10 group-hover:border-blue-500/50'
              : 'bg-gradient-to-br from-blue-500/30 to-violet-500/30 border border-white/20 group-hover:border-blue-500/50'
          } flex items-center justify-center transition-colors`}>
            <BrainCircuitIcon className={`w-6 h-6 ${isDarkMode ? 'text-cyan-400' : 'text-blue-500'}`} />
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              NeuroTrack
            </span>
            <span className={`text-lg font-medium ${isDarkMode ? 'text-cyan-400' : 'text-blue-600'}`}>
              AI
            </span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const isCompleted = item.type && completedAnalyses.includes(item.type);
          const isDisabled =
          item.requiresAnalysis && completedAnalyses.length === 0;
          if (isDisabled) return null;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? isDarkMode
                    ? 'bg-blue-500/20 text-white border border-blue-500/50'
                    : 'bg-blue-500/20 text-blue-600 border border-blue-500/30'
                  : isDarkMode
                    ? `${textClass} hover:text-white hover:bg-white/5`
                    : `${textClass} hover:text-slate-900 hover:bg-white/10`
              }`}>
              
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </div>
              {isCompleted &&
              <CheckCircle2Icon className="w-5 h-5 text-emerald-400" />
              }
            </Link>);

        })}
      </nav>

      <div className={`p-6 border-t ${borderClass}`}>
        <div className={`${isDarkMode ? 'glass-panel' : 'bg-white/10 border border-white/20'} rounded-xl p-4`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>Progress</span>
            <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {completedCount}/3
            </span>
          </div>
          <div className={`h-2 ${isDarkMode ? 'bg-white/5' : 'bg-white/20'} rounded-full overflow-hidden`}>
            <motion.div
              initial={{
                width: 0
              }}
              animate={{
                width: `${completedCount / 3 * 100}%`
              }}
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500" />
            
          </div>
          <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-slate-500'} mt-2`}>Analyses completed</p>
        </div>
        {userProfile && (
          <button
            onClick={onOpenProfile}
            className={`w-full mt-4 p-3 rounded-lg flex items-center justify-between transition-colors ${
              isDarkMode
                ? 'bg-white/5 hover:bg-white/10'
                : 'bg-white/10 hover:bg-white/15'
            }`}
          >
            <div className="text-left">
              <p className={`text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>Logged in as</p>
              <p className={`text-sm font-semibold truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{userProfile.name}</p>
            </div>
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                handleLogout();
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="ml-2 text-red-400 transition-colors hover:text-red-300"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </motion.button>
          </button>
        )}
      </div>
    </motion.aside>
  );
}