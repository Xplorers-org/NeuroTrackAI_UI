import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2Icon,
  MicIcon,
  FootprintsIcon,
  PenToolIcon,
  LayoutDashboardIcon } from
'lucide-react';
import { useAnalysis } from '../context/useAnalysis';
interface CompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  completedType: 'voice' | 'gait' | 'drawing';
}
export function CompletionModal({
  isOpen,
  onClose,
  completedType
}: CompletionModalProps) {
  const navigate = useNavigate();
  const { completedAnalyses } = useAnalysis();
  const allOptions = [
  {
    type: 'voice',
    label: 'Voice Analysis',
    icon: MicIcon,
    path: '/voice-analysis',
    state: {}
  },
  {
    type: 'gait',
    label: 'Gait Analysis',
    icon: FootprintsIcon,
    path: '/gait-analysis',
    state: {}
  },
  {
    type: 'drawing',
    label: 'Drawing Analysis',
    icon: PenToolIcon,
    path: '/drawing-analysis',
    state: {}
  }];

  const remainingOptions = allOptions.filter(
    (option) => !completedAnalyses.includes(option.type)
  );
  const allComplete = completedAnalyses.length === 3;
  return (
    <AnimatePresence>
      {isOpen &&
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        onClick={onClose}>
        
          <motion.div
          initial={{
            scale: 0.9,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          exit={{
            scale: 0.9,
            opacity: 0
          }}
          onClick={(e) => e.stopPropagation()}
          className="glass-panel rounded-3xl p-10 max-w-lg w-full mx-4">
          
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6">
                <CheckCircle2Icon className="w-10 h-10 text-emerald-400" />
              </div>

              <h2 className="text-3xl font-bold text-white mb-3">
                {allComplete ? 'All Analyses Complete!' : 'Analysis Complete!'}
              </h2>
              <p className="text-gray-400 mb-8">
                {allComplete ?
              'You have completed all three analyses. View your comprehensive results.' :
              `Your ${completedType} analysis has been successfully submitted. ${remainingOptions.length > 0 ? 'Would you like to continue with additional analyses?' : ''}`}
              </p>

              <div className="w-full space-y-3">
                {remainingOptions.length > 0 &&
              remainingOptions.map((option) =>
              <button
                key={option.type}
                onClick={() => {
                  navigate(option.path, {
                    state: option.state
                  });
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-white font-medium">
                
                      <option.icon className="w-5 h-5" />
                      {option.label}
                    </button>
              )}

                <button
                onClick={() => {
                  navigate('/dashboard');
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl transition-all text-white font-medium shadow-[0_0_30px_rgba(59,130,246,0.4)]">
                
                  <LayoutDashboardIcon className="w-5 h-5" />
                  View Dashboard
                </button>

                {allComplete &&
              <button
                onClick={() => {
                  navigate('/results');
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-violet-600 hover:bg-violet-500 rounded-xl transition-all text-white font-medium shadow-[0_0_30px_rgba(139,92,246,0.4)]">
                
                    View Full Results
                  </button>
              }
              </div>
            </div>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}