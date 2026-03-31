import React from 'react';
import { motion } from 'framer-motion';
import { useAnalysis } from '../context/useAnalysis';
import { AlertCircleIcon, ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Dashboard } from './Dashboard';
import { InsightsSection } from './InsightsSection';
import { ProgressTracking } from './ProgressTracking';
export function AdaptiveDashboard() {
  const { completedAnalyses } = useAnalysis();
  const remainingAnalyses = ['voice', 'gait', 'drawing'].filter(
    (type) => !completedAnalyses.includes(type)
  );
  const getNextAnalysisPath = () => {
    if (remainingAnalyses.includes('voice')) return '/voice-analysis';
    if (remainingAnalyses.includes('gait')) return '/gait-analysis';
    if (remainingAnalyses.includes('drawing')) return '/drawing-analysis';
    return null;
  };
  const getNextAnalysisLabel = () => {
    if (remainingAnalyses.includes('voice')) return 'Voice Analysis';
    if (remainingAnalyses.includes('gait')) return 'Gait Analysis';
    if (remainingAnalyses.includes('drawing')) return 'Drawing Analysis';
    return null;
  };
  if (completedAnalyses.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-center max-w-2xl">
          
          <AlertCircleIcon className="w-16 h-16 text-blue-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            No Analyses Completed Yet
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Complete at least one analysis to view your personalized dashboard
            with AI-powered insights.
          </p>
          <Link
            to="/voice-analysis"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-medium transition-all shadow-[0_0_30px_rgba(59,130,246,0.4)]">
            
            Start Voice Analysis
            <ArrowRightIcon className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>);

  }
  const nextPath = getNextAnalysisPath();
  const nextLabel = getNextAnalysisLabel();
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      {completedAnalyses.length < 3 && nextPath &&
      <motion.div
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        
          <div className="glass-panel rounded-2xl p-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">
                Complete All Analyses for Comprehensive Assessment
              </h3>
              <p className="text-gray-400 text-sm">
                You've completed {completedAnalyses.length} of 3 analyses.
                Continue to get the full picture.
              </p>
            </div>
            <Link
            to={nextPath}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-all flex items-center gap-2 whitespace-nowrap">
            
              Continue with {nextLabel}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      }

      <Dashboard />
      <InsightsSection />
      <ProgressTracking />
    </div>);

}