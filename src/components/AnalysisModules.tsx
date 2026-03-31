import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  MicIcon,
  FootprintsIcon,
  PenToolIcon,
  ArrowRightIcon } from
'lucide-react';
import { useAuth } from '../context/useAuth';

const modules = [
{
  id: 'voice',
  title: 'Voice Analysis',
  description:
  'Detect subtle vocal biomarkers, micro-tremors, and speech pattern variations identifying early Parkinson\'s indicators.',
  icon: MicIcon,
  color: 'from-blue-500/20 to-cyan-500/20',
  iconColor: 'text-cyan-400',
  analysisType: 'voice'
},
{
  id: 'gait',
  title: 'Gait Analysis',
  description:
  'Analyze movement symmetry, stride length, and postural stability in real-time with precision tracking.',
  icon: FootprintsIcon,
  color: 'from-violet-500/20 to-purple-500/20',
  iconColor: 'text-violet-400',
  analysisType: 'gait'
},
{
  id: 'spiral',
  title: 'Spiral Drawing',
  description:
  'Assess fine motor control and kinetic tremors through digital drawing analysis powered by NeuroTrack AI.',
  icon: PenToolIcon,
  color: 'from-emerald-500/20 to-teal-500/20',
  iconColor: 'text-emerald-400',
  analysisType: 'drawing'
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

export function AnalysisModules() {
  const navigate = useNavigate();
  const { isLoggedIn, isDarkMode } = useAuth();

  const handleModuleClick = (analysisType: string) => {
    if (isLoggedIn) {
      navigate(`/${analysisType}-analysis`);
    } else {
      navigate('/patient-info', { state: { analysisType } });
    }
  };

  return (
    <section id="analysis" className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.h2
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className={`text-3xl md:text-5xl font-bold tracking-tight mb-4 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
            
            Multimodal Analysis <span className={`${isDarkMode ? 'text-cyan-400' : 'text-blue-600'}`}>with NeuroTrack AI</span>
          </motion.h2>
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              delay: 0.1
            }}
            className={`max-w-2xl mx-auto text-lg ${
              isDarkMode ? 'text-gray-400' : 'text-slate-600'
            }`}>
            
            Comprehensive neurological assessment through three distinct,
            scientifically-validated modalities powered by advanced AI.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px'
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {modules.map((mod) =>
          <motion.button
            key={mod.id}
            onClick={() => handleModuleClick(mod.analysisType)}
            variants={itemVariants}
            whileHover={{
              scale: 1.02
            }}
            className={`group relative glass-panel rounded-3xl p-8 overflow-hidden cursor-pointer transition-all duration-500 text-left w-full ${
              isDarkMode
                ? 'hover:border-white/20 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]'
                : 'hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]'
            }`}>
            
              {/* Hover Glow Effect */}
              <div
              className={`absolute -inset-px bg-gradient-to-br ${mod.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
            

              <div className="relative z-10">
                <div
                className={`w-14 h-14 rounded-2xl ${
                  isDarkMode ? 'bg-white/5' : 'bg-white/30'
                } border ${isDarkMode ? 'border-white/10' : 'border-white/20'} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                
                  <mod.icon className={`w-7 h-7 ${mod.iconColor}`} />
                </div>

                <h3 className={`text-xl font-semibold mb-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {mod.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-8 ${
                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                }`}>
                  {mod.description}
                </p>

                <div className={`flex items-center text-sm font-medium transition-colors ${
                  isDarkMode
                    ? 'text-gray-300 group-hover:text-white'
                    : 'text-slate-600 group-hover:text-slate-900'
                }`}>
                  Start {mod.title}
                  <ArrowRightIcon className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </div>
            </motion.button>
          )}
        </motion.div>
      </div>
    </section>);
}