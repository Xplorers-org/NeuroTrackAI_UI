import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
function CircularProgress({ value, label }: {value: number;label: string;}) {
  const [currentValue, setCurrentValue] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5
  });
  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 1500;
      const increment = value / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCurrentValue(value);
          clearInterval(timer);
        } else {
          setCurrentValue(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, value]);
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - currentValue / 100 * circumference;
  return (
    <div
      ref={ref}
      className="relative flex flex-col items-center justify-center">
      
      <svg className="w-72 h-72 transform -rotate-90">
        <circle
          cx="144"
          cy="144"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-white/5" />
        
        <motion.circle
          cx="144"
          cy="144"
          r={radius}
          stroke="url(#gradient)"
          strokeWidth="8"
          fill="transparent"
          strokeLinecap="round"
          initial={{
            strokeDashoffset: circumference
          }}
          animate={{
            strokeDashoffset: inView ? strokeDashoffset : circumference
          }}
          transition={{
            duration: 1.5,
            ease: 'easeOut'
          }}
          style={{
            strokeDasharray: circumference
          }}
          className="drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
        
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-6xl font-bold text-white tracking-tighter">
          {currentValue}
        </span>
        <span className="text-sm font-medium text-cyan-400 mt-1 uppercase tracking-widest">
          {label}
        </span>
      </div>
    </div>);

}
function MiniProgressBar({
  label,
  value,
  colorClass




}: {label: string;value: number;colorClass: string;}) {
  const { ref, inView } = useInView({
    triggerOnce: true
  });
  return (
    <div ref={ref} className="w-full">
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-medium text-gray-300">{label}</span>
        <span className="text-xs text-gray-500">{value}/100</span>
      </div>
      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{
            width: 0
          }}
          animate={{
            width: inView ? `${value}%` : 0
          }}
          transition={{
            duration: 1.5,
            delay: 0.2,
            ease: 'easeOut'
          }}
          className={`h-full rounded-full ${colorClass} relative`}>
          
          <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse" />
        </motion.div>
      </div>
    </div>);

}
export function Dashboard() {
  return (
    <section id="dashboard" className="py-32 relative z-10">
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
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            
            AI-Powered Insights Dashboard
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
              delay: 0.1
            }}
            className="text-gray-400 max-w-2xl mx-auto text-lg">
            
            Real-time synthesis of multimodal data into actionable clinical
            scores.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Score Card */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className="lg:col-span-7 glass-panel rounded-3xl p-10 flex flex-col items-center justify-center relative overflow-hidden">
            
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/5 to-transparent pointer-events-none" />
            <h3 className="text-xl font-medium text-gray-300 mb-8 z-10">
              Overall Severity Score
            </h3>
            <CircularProgress value={34} label="Mild" />
            <p className="text-center text-sm text-gray-400 mt-8 max-w-md z-10">
              Score indicates early-stage progression. Variance is within
              expected parameters for the current treatment plan.
            </p>
          </motion.div>

          {/* Sub Scores */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              delay: 0.2
            }}
            className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="glass-panel rounded-3xl p-8 flex-1 flex flex-col justify-center gap-8">
              <h3 className="text-lg font-medium text-white mb-2">
                Modality Breakdown
              </h3>
              <MiniProgressBar
                label="Voice Analysis"
                value={28}
                colorClass="bg-gradient-to-r from-cyan-500 to-blue-500" />
              
              <MiniProgressBar
                label="Gait Analysis"
                value={42}
                colorClass="bg-gradient-to-r from-violet-500 to-purple-500" />
              
              <MiniProgressBar
                label="Drawing Analysis"
                value={31}
                colorClass="bg-gradient-to-r from-emerald-500 to-teal-500" />
              
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}