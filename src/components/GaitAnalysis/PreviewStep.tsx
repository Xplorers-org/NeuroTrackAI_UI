import React from 'react';
import { motion } from 'framer-motion';
interface PreviewStepProps {
  fileName: string;
  fileType: string;
  fileSize: string;
  onNext: () => void;
  onPrevious: () => void;
}
export function PreviewStep({
  fileName,
  fileType,
  fileSize,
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
        <p className="text-gray-400 mb-8">Review your video recording</p>

        <div className="bg-white/5 rounded-2xl p-8 mb-8">
          <h3 className="text-lg font-semibold text-white mb-6">
            Video Preview
          </h3>

          <video controls className="w-full mb-6 rounded-xl bg-black">
            <source src="#" type="video/mp4" />
          </video>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">File:</span>
              <span className="text-white font-medium">{fileName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Type:</span>
              <span className="text-white font-medium">{fileType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Size:</span>
              <span className="text-white font-medium">{fileSize}</span>
            </div>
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