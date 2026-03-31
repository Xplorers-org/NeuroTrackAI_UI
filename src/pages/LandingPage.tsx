import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AnalysisModules } from '../components/AnalysisModules';
import { Dashboard } from '../components/Dashboard';
import { InsightsSection } from '../components/InsightsSection';
import { ProgressTracking } from '../components/ProgressTracking';
import { Footer } from '../components/Footer';
import { useAuth } from '../context/useAuth';

export function LandingPage() {
  const { isDarkMode } = useAuth();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-slate-950' : 'bg-gray-50'
    }`}>
      <main>
        <HeroSection />
        <AnalysisModules />
        <Dashboard />
        <InsightsSection />
        <ProgressTracking />
      </main>
      <Footer />
    </div>);
}