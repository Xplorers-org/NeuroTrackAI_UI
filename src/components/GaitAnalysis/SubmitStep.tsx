import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2Icon } from 'lucide-react';
interface SubmitStepProps {
  patientName: string;
  age: string;
  gender: string;
  testDuration: string;
  videoInfo: string;
  onSubmit: () => void;
  onPrevious: () => void;
}
export function SubmitStep({
  patientName,
  age,
  gender,
  testDuration,
  videoInfo,
  onSubmit,
  onPrevious
}: SubmitStepProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="max-w-3xl mx-auto">
      
      <div className="glass-panel rounded-3xl p-10">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-20 h-20 rounded-full bg-violet-500/20 flex items-center justify-center mb-6">
            <CheckCircle2Icon className="w-10 h-10 text-violet-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">
            Ready for Gait Analysis
          </h2>
          <p className="text-gray-400 max-w-xl">
            Your gait video will be analyzed using our AI model to assess
            movement patterns, symmetry, and postural stability related to
            Parkinson's disease
          </p>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Submission Summary
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex">
              <span className="text-gray-400 w-32">Patient:</span>
              <span className="text-white font-medium">{patientName}</span>
            </div>
            <div className="flex">
              <span className="text-gray-400 w-32">Age:</span>
              <span className="text-white font-medium">{age} years</span>
            </div>
            <div className="flex">
              <span className="text-gray-400 w-32">Gender:</span>
              <span className="text-white font-medium">{gender}</span>
            </div>
            <div className="flex">
              <span className="text-gray-400 w-32">Test Duration:</span>
              <span className="text-white font-medium">{testDuration}</span>
            </div>
            <div className="flex">
              <span className="text-gray-400 w-32">Video:</span>
              <span className="text-white font-medium">{videoInfo}</span>
            </div>
          </div>
        </div>

        <div className="bg-violet-500/10 border border-violet-500/20 rounded-2xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-violet-300 mb-3">
            About Gait Analysis
          </h3>
          <ul className="space-y-2 text-sm text-violet-200">
            <li className="flex items-start gap-2">
              <span className="text-violet-400 mt-1">•</span>
              <span>Analyzes stride length, cadence, and arm swing</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-400 mt-1">•</span>
              <span>Detects asymmetry and postural instability</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-400 mt-1">•</span>
              <span>AI-powered movement pattern recognition</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-400 mt-1">•</span>
              <span>Results are for screening purposes only</span>
            </li>
          </ul>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={onPrevious}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-all">
            
            Previous
          </button>
          <button
            onClick={onSubmit}
            className="px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-medium transition-all shadow-[0_0_30px_rgba(139,92,246,0.4)] flex items-center gap-2">
            
            Submit & Analyze
            <CheckCircle2Icon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>);

}