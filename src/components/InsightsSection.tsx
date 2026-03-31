import React from 'react';
import { motion } from 'framer-motion';
import { SparklesIcon } from 'lucide-react';
const insights = [
{
  id: 1,
  text: 'Mild tremor detected in vocal patterns during sustained phonation.',
  status: 'amber'
},
{
  id: 2,
  text: 'Reduced movement symmetry observed in left arm swing during gait.',
  status: 'amber'
},
{
  id: 3,
  text: 'Drawing pressure variance remains within normal baseline range.',
  status: 'green'
},
{
  id: 4,
  text: 'Gait cadence shows slight irregularity compared to previous month.',
  status: 'blue'
},
{
  id: 5,
  text: 'Overall progression trajectory is classified as stable.',
  status: 'green'
}];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'green':
      return 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]';
    case 'amber':
      return 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]';
    case 'blue':
      return 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]';
    default:
      return 'bg-gray-400';
  }
};
export function InsightsSection() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-12">
          <SparklesIcon className="w-6 h-6 text-violet-400" />
          <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
            AI-Generated Clinical Insights
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {insights.map((insight, index) =>
          <motion.div
            key={insight.id}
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
              duration: 0.5,
              delay: index * 0.1
            }}
            className="glass-panel rounded-2xl p-6 flex items-start gap-4 hover:bg-white/[0.05] transition-colors">
            
              <div className="mt-1.5">
                <div
                className={`w-2.5 h-2.5 rounded-full ${getStatusColor(insight.status)}`} />
              
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {insight.text}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}