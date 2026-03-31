import React from 'react';
import { motion } from 'framer-motion';
interface PreviewStepProps {
  drawingData: string | null;
  fileName?: string;
  onNext: () => void;
  onPrevious: () => void;
}
export function PreviewStep({
  drawingData,
  fileName,
  onNext,
  onPrevious
}: PreviewStepProps) {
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
        <h2 className="text-2xl font-bold text-white mb-2">Preview</h2>
        <p className="text-gray-400 mb-8">Review your drawing</p>

        <div className="bg-white/5 rounded-2xl p-8 mb-8">
          <h3 className="text-lg font-semibold text-white mb-6">
            Drawing Preview
          </h3>

          <div className="flex justify-center mb-6">
            {drawingData &&
            <img
              src={drawingData}
              alt="Drawing preview"
              className="max-w-full h-auto rounded-xl border border-white/10" />

            }
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Type:</span>
              <span className="text-white font-medium">
                {fileName ? 'Uploaded Image' : 'Canvas Drawing'}
              </span>
            </div>
            {fileName &&
            <div className="flex justify-between">
                <span className="text-gray-400">File:</span>
                <span className="text-white font-medium">{fileName}</span>
              </div>
            }
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={onPrevious}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-all">
            
            Previous
          </button>
          <button
            onClick={onNext}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-all">
            
            Next
          </button>
        </div>
      </div>
    </motion.div>);

}