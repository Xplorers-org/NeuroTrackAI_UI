import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRightIcon, ActivityIcon, LogIn } from 'lucide-react';
import { useAuth } from '../context/useAuth';

export function HeroSection() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const handleStartAnalysis = () => {
    if (isLoggedIn) {
      navigate('/voice-analysis');
    } else {
      navigate('/patient-info', { state: { analysisType: 'voice' } });
    }
  };

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen pt-5 overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-violet-600/10 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 max-w-5xl px-6 mx-auto text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
          
          <span className="flex w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-medium tracking-wide text-gray-300 uppercase">
            NeuroTrack AI  -  Clinical AI
          </span>
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.1,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
          
          Understand Parkinson's Progression with{' '}
          <span className="text-gradient-blue">NeuroTrack AI</span>
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="max-w-2xl mx-auto mb-10 text-lg font-light leading-relaxed text-gray-400 md:text-xl">
          
          A multimodal intelligence platform analyzing voice, gait, and
          handwriting with <span className="font-semibold text-cyan-200">AI Precision</span> to provide unprecedented clarity into neurological health.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          
          <button
            onClick={handleStartAnalysis}
            className="group relative flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-full font-medium transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)]">
            
            <ActivityIcon className="w-5 h-5" />
            <span>Start Analysis</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <Link
            to="/dashboard"
            className="w-full px-8 py-4 font-medium text-white transition-all duration-300 border rounded-full sm:w-auto bg-white/5 hover:bg-white/10 border-white/10 backdrop-blur-md">
            
            Explore Dashboard
          </Link>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.4,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="mt-8 text-sm text-gray-400">
          {isLoggedIn ? (
            <p>Welcome back! Continue your analysis sessions.</p>
          ) : (
            <p>No signup required. Start analyzing in seconds.</p>
          )}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1.5,
          duration: 1
        }}
        className="absolute flex flex-col items-center gap-2 -translate-x-1/2 bottom-10 left-1/2">
        
        <span className="text-xs tracking-widest text-gray-500 uppercase">
          Scroll to explore
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent" />
      </motion.div>
    </section>);
}