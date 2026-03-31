import React from 'react';
import { motion } from 'framer-motion';
interface InformationStepProps {
  formData: {
    name: string;
    age: string;
    gender: string;
    medicalId: string;
  };
  onChange: (field: string, value: string) => void;
  onNext: () => void;
}
export function InformationStep({
  formData,
  onChange,
  onNext
}: InformationStepProps) {
  const isValid = formData.name && formData.age && formData.gender;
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
      className="max-w-2xl mx-auto">
      
      <div className="glass-panel rounded-3xl p-10">
        <h2 className="text-2xl font-bold text-white mb-2">
          Patient Information
        </h2>
        <p className="text-gray-400 mb-8">
          Please provide basic patient details
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => onChange('name', e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
              placeholder="Enter patient name" />
            
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Age *
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => onChange('age', e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                placeholder="Age" />
              
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Gender *
              </label>
              <select
                value={formData.gender}
                onChange={(e) => onChange('gender', e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500/50 transition-colors">
                
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Medical ID (Optional)
            </label>
            <input
              type="text"
              value={formData.medicalId}
              onChange={(e) => onChange('medicalId', e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
              placeholder="Enter medical ID" />
            
          </div>
        </div>

        <button
          onClick={onNext}
          disabled={!isValid}
          className="w-full mt-8 px-6 py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-white/5 disabled:text-gray-500 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-all shadow-[0_0_30px_rgba(59,130,246,0.4)]">
          
          Next
        </button>
      </div>
    </motion.div>);

}