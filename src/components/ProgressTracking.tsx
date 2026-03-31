import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend } from
'recharts';
const data = [
{
  month: 'Jan',
  overall: 25,
  voice: 20,
  gait: 30,
  drawing: 25
},
{
  month: 'Feb',
  overall: 28,
  voice: 22,
  gait: 35,
  drawing: 27
},
{
  month: 'Mar',
  overall: 27,
  voice: 21,
  gait: 33,
  drawing: 26
},
{
  month: 'Apr',
  overall: 30,
  voice: 25,
  gait: 38,
  drawing: 28
},
{
  month: 'May',
  overall: 32,
  voice: 26,
  gait: 40,
  drawing: 30
},
{
  month: 'Jun',
  overall: 34,
  voice: 28,
  gait: 42,
  drawing: 31
}];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel rounded-xl p-4 border border-white/10 shadow-2xl">
        <p className="text-white font-medium mb-3">{label} Assessment</p>
        {payload.map((entry: any, index: number) =>
        <div key={index} className="flex items-center gap-2 text-sm mb-1">
            <div
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: entry.color
            }} />
          
            <span className="text-gray-400 capitalize">{entry.name}:</span>
            <span className="text-white font-medium">{entry.value}</span>
          </div>
        )}
      </div>);

  }
  return null;
};
export function ProgressTracking() {
  return (
    <section className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12">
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
            className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            
            Progression Over Time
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
            className="text-gray-400 text-lg">
            
            Longitudinal tracking of severity scores across all modalities.
          </motion.p>
        </div>

        <motion.div
          initial={{
            opacity: 0,
            y: 30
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
          className="glass-panel rounded-3xl p-6 md:p-10 h-[500px] w-full">
          
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 0,
                bottom: 0
              }}>
              
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
                vertical={false} />
              
              <XAxis
                dataKey="month"
                stroke="rgba(255,255,255,0.3)"
                tick={{
                  fill: 'rgba(255,255,255,0.5)',
                  fontSize: 12
                }}
                tickLine={false}
                axisLine={false}
                dy={10} />
              
              <YAxis
                stroke="rgba(255,255,255,0.3)"
                tick={{
                  fill: 'rgba(255,255,255,0.5)',
                  fontSize: 12
                }}
                tickLine={false}
                axisLine={false}
                dx={-10}
                domain={[0, 100]} />
              
              <Tooltip
                content={<CustomTooltip />}
                cursor={{
                  stroke: 'rgba(255,255,255,0.1)',
                  strokeWidth: 2
                }} />
              
              <Legend
                wrapperStyle={{
                  paddingTop: '20px'
                }}
                iconType="circle" />
              
              <Line
                type="monotone"
                dataKey="overall"
                name="Overall Score"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{
                  r: 4,
                  fill: '#slate-950',
                  stroke: '#3B82F6',
                  strokeWidth: 2
                }}
                activeDot={{
                  r: 6,
                  fill: '#3B82F6',
                  stroke: '#fff'
                }} />
              
              <Line
                type="monotone"
                dataKey="voice"
                name="Voice"
                stroke="#22D3EE"
                strokeWidth={2}
                dot={false}
                activeDot={{
                  r: 4
                }} />
              
              <Line
                type="monotone"
                dataKey="gait"
                name="Gait"
                stroke="#8B5CF6"
                strokeWidth={2}
                dot={false}
                activeDot={{
                  r: 4
                }} />
              
              <Line
                type="monotone"
                dataKey="drawing"
                name="Drawing"
                stroke="#10B981"
                strokeWidth={2}
                dot={false}
                activeDot={{
                  r: 4
                }} />
              
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </section>);

}