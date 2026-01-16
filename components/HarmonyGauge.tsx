
import React from 'react';
import { motion } from 'framer-motion';

interface HarmonyGaugeProps {
  percentage: number;
  size?: number;
  color?: string;
}

const HarmonyGauge: React.FC<HarmonyGaugeProps> = ({ percentage, size = 180, color }) => {
  const radius = (size / 2) - 10;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  // Use provided color or default
  const gaugeColor = color || (percentage >= 85 ? "#D4AF37" : percentage >= 60 ? "#10B981" : percentage >= 40 ? "#F59E0B" : "#DC2626");

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          className="text-white/5"
          strokeWidth="6"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <motion.circle
          style={{ color: gaugeColor }}
          strokeWidth="6"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl font-serif"
          style={{ color: gaugeColor }}
        >
          {percentage}%
        </motion.span>
        <span className="text-[8px] uppercase tracking-[0.3em] opacity-40 mt-1">Harmony</span>
      </div>
    </div>
  );
};

export default HarmonyGauge;
