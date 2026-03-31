import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserIcon, Upload, X } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useAnalysis } from '../context/useAnalysis';

export function PatientInfoPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUserProfile, userProfile } = useAuth();
  const { isAnalysisComplete } = useAnalysis();

  // If user is already logged in and has completed an analysis, show quick start instead
  const [formData, setFormData] = useState({
    name: userProfile?.name || '',
    age: userProfile?.age || '',
    gender: userProfile?.gender || '',
    email: userProfile?.email || '',
    phone: userProfile?.phone || '',
    medicalId: userProfile?.medicalId || '',
    profileImage: userProfile?.profileImage || ''
  });

  const [imagePreview, setImagePreview] = useState<string | undefined>(userProfile?.profileImage);

  const analysisType = (location.state as any)?.analysisType || 'voice';

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
        setFormData((prev) => ({
          ...prev,
          profileImage: base64
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    setUserProfile({
      name: formData.name,
      age: formData.age,
      gender: formData.gender,
      email: formData.email,
      phone: formData.phone,
      medicalId: formData.medicalId,
      profileImage: formData.profileImage
    });
    navigate(`/${analysisType}-analysis`);
  };

  const isValid = formData.name && formData.age && formData.gender && formData.email && formData.phone;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-6 pt-20">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="max-w-3xl w-full">
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-white/10 flex items-center justify-center mx-auto mb-6">
            <UserIcon className="w-8 h-8 text-cyan-400" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">
            User Profile Setup
          </h1>
          <p className="text-gray-400 text-lg">
            Your information is used only for{' '}
            <span className="text-cyan-400 font-semibold">NeuroTrack AI</span>{' '}
            analysis. Saved securely for future sessions.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-10 border border-white/10 shadow-2xl">
          <div className="space-y-6">
            {/* Profile Image Section */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 border-2 border-blue-500/50 flex items-center justify-center overflow-hidden">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon className="w-12 h-12 text-cyan-400" />
                  )}
                </div>
                <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-full cursor-pointer transition-colors shadow-lg">
                  <Upload className="w-4 h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Basic Information */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full" />
                Basic Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Age *
                    </label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleChange('age', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                      placeholder="Age"
                      min="1"
                      max="150"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Gender *
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => handleChange('gender', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full" />
                Contact Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
            </div>

            {/* Medical Information */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full" />
                Medical Information
              </h2>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Medical ID (Optional)
                </label>
                <input
                  type="text"
                  value={formData.medicalId}
                  onChange={(e) => handleChange('medicalId', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                  placeholder="Enter your medical ID"
                />
              </div>
            </div>
          </div>

          <motion.button
            onClick={handleSubmit}
            disabled={!isValid}
            whileHover={{ scale: !isValid ? 1 : 1.02 }}
            whileTap={{ scale: !isValid ? 1 : 0.98 }}
            className="w-full mt-10 px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:from-white/5 disabled:to-white/5 disabled:text-gray-500 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all shadow-[0_0_30px_rgba(59,130,246,0.4)] disabled:shadow-none">
            Continue to {analysisType.charAt(0).toUpperCase() + analysisType.slice(1)} Analysis
          </motion.button>

          <p className="text-xs text-gray-500 text-center mt-4">
            Your information is securely saved and will be reused for future analyses
          </p>
        </div>
      </motion.div>
    </div>
  );
}