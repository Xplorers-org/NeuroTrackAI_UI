import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { UploadIcon, VideoIcon, CheckCircle2Icon, XIcon } from 'lucide-react';
interface UploadRecordStepProps {
  onFileSelect: (file: File) => void;
  onRecordingComplete: (duration: number) => void;
  onNext: () => void;
  hasData: boolean;
}
export function UploadRecordStep({
  onFileSelect,
  onRecordingComplete,
  onNext,
  hasData
}: UploadRecordStepProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      onFileSelect(file);
    }
  };
  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    timerRef.current = setInterval(() => {
      setRecordingTime((prev) => {
        if (prev >= 60) {
          stopRecording();
          return 60;
        }
        return prev + 1;
      });
    }, 1000);
  };
  const stopRecording = () => {
    setIsRecording(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    onRecordingComplete(recordingTime);
  };
  const removeFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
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
      className="max-w-5xl mx-auto">
      
      <div className="glass-panel rounded-3xl p-10">
        <h2 className="text-2xl font-bold text-white mb-2">
          Upload/Record Video
        </h2>
        <p className="text-gray-400 mb-8">Gait sample</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Upload Option */}
          <div className="border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-blue-500/50 transition-colors">
            <UploadIcon className="w-12 h-12 text-gray-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              Upload Video File
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Support: MP4, MOV, AVI, WebM
            </p>

            {uploadedFile ?
            <div className="w-full">
                <div className="flex items-center justify-center gap-2 text-emerald-400 mb-3">
                  <CheckCircle2Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">
                    {uploadedFile.name}
                  </span>
                </div>
                <button
                onClick={removeFile}
                className="text-sm text-red-400 hover:text-red-300 transition-colors">
                
                  Remove
                </button>
              </div> :

            <>
                <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileUpload}
                className="hidden" />
              
                <button
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-all">
                
                  Choose File
                </button>
              </>
            }
          </div>

          {/* Record Option */}
          <div className="border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-blue-500/50 transition-colors">
            {isRecording ?
            <>
                <VideoIcon className="w-12 h-12 text-gray-500 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  Record Video
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Walk naturally for 10-15 steps
                </p>
                <div className="w-16 h-16 rounded-full bg-red-500 animate-pulse mb-4" />
                <div className="text-2xl font-mono text-white mb-4">
                  0:{recordingTime.toString().padStart(2, '0')}
                </div>
                <button
                onClick={stopRecording}
                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-all flex items-center gap-2">
                
                  <XIcon className="w-4 h-4" />
                  Stop Recording
                </button>
              </> :

            <>
                <VideoIcon className="w-12 h-12 text-gray-500 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  Record Video
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Record up to 60 seconds
                </p>
                <button
                onClick={startRecording}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-all flex items-center gap-2">
                
                  <VideoIcon className="w-4 h-4" />
                  Start Recording
                </button>
              </>
            }
          </div>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-8">
          <p className="text-sm text-blue-200">
            <strong>Instructions:</strong> Walk naturally in a straight line for
            10-15 steps. Ensure good lighting and the full body is visible in
            the frame.
          </p>
        </div>

        <div className="flex items-center justify-end">
          <button
            onClick={onNext}
            disabled={!hasData}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-white/5 disabled:text-gray-500 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-all">
            
            Next
          </button>
        </div>
      </div>
    </motion.div>);

}