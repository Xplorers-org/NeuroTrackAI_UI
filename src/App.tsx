import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnalysisProvider } from './context/AnalysisContext';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/useAuth';
import { Sidebar } from './components/Sidebar';
import { UserProfileModal } from './components/UserProfileModal';
import { LandingPage } from './pages/LandingPage';
import { PatientInfoPage } from './pages/PatientInfoPage';
import { VoiceAnalysisPage } from './pages/VoiceAnalysisPage';
import { GaitAnalysisPage } from './pages/GaitAnalysisPage';
import { DrawingAnalysisPage } from './pages/DrawingAnalysisPage';
import { AdaptiveDashboard } from './components/AdaptiveDashboard';
import { ResultsPage } from './pages/ResultsPage';

function AppContent() {
  const location = useLocation();
  const { isDarkMode, isLoggedIn } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const showSidebar = isLoggedIn && 
    location.pathname !== '/' && 
    location.pathname !== '/patient-info';

  const bgClass = isDarkMode
    ? 'bg-slate-950 text-gray-200'
    : 'bg-gray-50 text-slate-900';

  return (
    <div className={`min-h-screen ${bgClass} selection:bg-blue-500/30 font-sans overflow-x-hidden transition-colors duration-300`}>
      {showSidebar && <Sidebar onOpenProfile={() => setIsProfileOpen(true)} />}

      <div className={showSidebar ? 'ml-72' : ''}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/patient-info" element={<PatientInfoPage />} />
          <Route path="/voice-analysis" element={<VoiceAnalysisPage />} />
          <Route path="/gait-analysis" element={<GaitAnalysisPage />} />
          <Route path="/drawing-analysis" element={<DrawingAnalysisPage />} />
          <Route path="/dashboard" element={<AdaptiveDashboard />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </div>

      {/* User Profile Modal at root level */}
      <UserProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AnalysisProvider>
          <AppContent />
        </AnalysisProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}