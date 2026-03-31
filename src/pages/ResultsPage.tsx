import { motion } from 'framer-motion';
import { useAnalysis } from '../context/useAnalysis';
import { useAuth } from '../context/useAuth';
import { DownloadIcon, FileTextIcon, CheckCircle2Icon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function ResultsPage() {
  const { completedAnalyses } = useAnalysis();
  const { userProfile } = useAuth();
  const navigate = useNavigate();
  if (completedAnalyses.length < 3) {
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
          
          <FileTextIcon className="w-16 h-16 text-blue-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            Complete All Analyses
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            You need to complete all three analyses (Voice, Gait, and Drawing)
            to view and download the full results report.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-medium transition-all shadow-[0_0_30px_rgba(59,130,246,0.4)]">
            
            Go to Dashboard
          </button>
        </motion.div>
      </div>);

  }
  const handleDownload = () => {
    // Mock download functionality
    alert('Downloading comprehensive analysis report...');
  };
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-center mb-12">
          
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2Icon className="w-10 h-10 text-emerald-400" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Comprehensive Analysis Results
          </h1>
          <p className="text-gray-400 text-lg">
            All three analyses have been completed. Review and download your
            full report below.
          </p>
        </motion.div>

        <div className="glass-panel rounded-3xl p-10 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-6">
            Patient Information
          </h2>
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <span className="text-gray-400">Name:</span>
              <p className="text-white font-medium text-lg mt-1">
                {userProfile?.name}
              </p>
            </div>
            <div>
              <span className="text-gray-400">Age:</span>
              <p className="text-white font-medium text-lg mt-1">
                {userProfile?.age} years
              </p>
            </div>
            <div>
              <span className="text-gray-400">Gender:</span>
              <p className="text-white font-medium text-lg mt-1">
                {userProfile?.gender}
              </p>
            </div>
            <div>
              <span className="text-gray-400">Medical ID:</span>
              <p className="text-white font-medium text-lg mt-1">
                {userProfile?.medicalId || 'N/A'}
              </p>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-10 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-6">
            Analysis Summary
          </h2>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
              <div className="flex items-center gap-4">
                <CheckCircle2Icon className="w-6 h-6 text-cyan-400" />
                <div>
                  <h3 className="text-white font-medium">Voice Analysis</h3>
                  <p className="text-sm text-gray-400">
                    UPDRS Score: 28/100 (Mild)
                  </p>
                </div>
              </div>
              <span className="text-emerald-400 text-sm font-medium">
                Completed
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
              <div className="flex items-center gap-4">
                <CheckCircle2Icon className="w-6 h-6 text-violet-400" />
                <div>
                  <h3 className="text-white font-medium">Gait Analysis</h3>
                  <p className="text-sm text-gray-400">
                    Movement Score: 42/100 (Mild)
                  </p>
                </div>
              </div>
              <span className="text-emerald-400 text-sm font-medium">
                Completed
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
              <div className="flex items-center gap-4">
                <CheckCircle2Icon className="w-6 h-6 text-emerald-400" />
                <div>
                  <h3 className="text-white font-medium">Drawing Analysis</h3>
                  <p className="text-sm text-gray-400">
                    Motor Control Score: 31/100 (Mild)
                  </p>
                </div>
              </div>
              <span className="text-emerald-400 text-sm font-medium">
                Completed
              </span>
            </div>
          </div>

          <div className="mt-8 p-6 bg-blue-500/10 border border-blue-500/20 rounded-xl">
            <h3 className="text-lg font-semibold text-blue-300 mb-2">
              Overall Assessment
            </h3>
            <p className="text-blue-200 text-sm">
              Based on the multimodal analysis, the overall severity score is{' '}
              <strong>34/100 (Mild)</strong>. The progression trajectory is
              classified as stable. Continue monitoring and consult with your
              healthcare provider for personalized recommendations.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-all shadow-[0_0_30px_rgba(59,130,246,0.4)]">
            
            <DownloadIcon className="w-5 h-5" />
            Download Full Report (PDF)
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl font-medium transition-all">
            
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>);

}