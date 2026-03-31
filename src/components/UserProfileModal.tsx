import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Save } from 'lucide-react';
import { useAuth } from '../context/useAuth';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UserProfileModal({ isOpen, onClose }: UserProfileModalProps) {
  const { userProfile, setUserProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | undefined>(userProfile?.profileImage);
  const [formData, setFormData] = useState({
    name: userProfile?.name || '',
    age: userProfile?.age || '',
    gender: userProfile?.gender || '',
    email: userProfile?.email || '',
    phone: userProfile?.phone || '',
    medicalId: userProfile?.medicalId || ''
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    if (!userProfile) return;
    setUserProfile({
      ...userProfile,
      ...formData,
      profileImage: imagePreview
    });
    setIsEditing(false);
  };

  if (!userProfile) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 flex items-center justify-center p-4 z-[60]"
          >
            <div className="bg-slate-900 border border-white/10 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between px-6 py-2 border-b bg-slate-900/95 backdrop-blur border-white/10">
              <h2 className="text-2xl font-bold text-white">User Profile</h2>
              <button
                onClick={onClose}
                className="text-gray-400 transition-colors hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Profile Image */}
              <div className="flex flex-col items-center">
                <div className="relative mb-4">
                  <div className="flex items-center justify-center w-20 h-20 overflow-hidden border-2 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 border-blue-500/50">
                    {imagePreview ? (
                      <img src={imagePreview} alt="Profile" className="object-cover w-full h-full" />
                    ) : (
                      <div className="w-10 h-10 text-cyan-400">👤</div>
                    )}
                  </div>
                  {isEditing && (
                    <label className="absolute bottom-0 right-0 p-2 text-white transition-colors bg-blue-600 rounded-full shadow-lg cursor-pointer hover:bg-blue-500">
                      <Upload className="w-4 h-4" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                >
                  {isEditing ? 'Cancel Editing' : 'Edit Profile'}
                </button>
              </div>

              {/* Profile Information */}
              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-300">
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className="w-full px-3 py-2 text-white placeholder-gray-500 border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-blue-500/50"
                    />
                  ) : (
                    <p className="text-white">{userProfile.name}</p>
                  )}
                </div>

                {/* Age & Gender */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-300">
                      Age
                    </label>
                    {isEditing ? (
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) => handleChange('age', e.target.value)}
                        className="w-full px-3 py-2 text-white placeholder-gray-500 border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-blue-500/50"
                      />
                    ) : (
                      <p className="text-white">{userProfile.age}</p>
                    )}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-300">
                      Gender
                    </label>
                    {isEditing ? (
                      <select
                        value={formData.gender}
                        onChange={(e) => handleChange('gender', e.target.value)}
                        className="w-full px-3 py-2 text-white border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-blue-500/50"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    ) : (
                      <p className="text-white capitalize">{userProfile.gender}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-300">
                    Email Address
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="w-full px-3 py-2 text-white placeholder-gray-500 border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-blue-500/50"
                    />
                  ) : (
                    <p className="text-white">{userProfile.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-300">
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className="w-full px-3 py-2 text-white placeholder-gray-500 border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-blue-500/50"
                    />
                  ) : (
                    <p className="text-white">{userProfile.phone}</p>
                  )}
                </div>

                {/* Medical ID */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-300">
                    Medical ID
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.medicalId}
                      onChange={(e) => handleChange('medicalId', e.target.value)}
                      className="w-full px-3 py-2 text-white placeholder-gray-500 border rounded-lg bg-white/5 border-white/10 focus:outline-none focus:border-blue-500/50"
                    />
                  ) : (
                    <p className="text-white">{userProfile.medicalId || 'Not provided'}</p>
                  )}
                </div>
              </div>

              {/* Save Button */}
              {isEditing && (
                <motion.button
                  onClick={handleSave}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center w-full gap-2 px-4 py-3 font-medium text-white transition-all rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </motion.button>
              )}
            </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
