
import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  title: string;
  quote: string;
  onExplore: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ title, quote, onExplore }) => {
  return (
    <motion.div 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="glass-morphism p-8 md:p-12 max-w-lg rounded-sm"
    >
      <motion.span 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="block text-xs tracking-[0.4em] uppercase mb-4 text-[#D4AF37]"
      >
        Sanctuary Series
      </motion.span>
      <h2 className="text-5xl md:text-7xl mb-6 font-serif">{title}</h2>
      <p className="italic text-lg mb-8 leading-relaxed opacity-80">"{quote}"</p>
      <button 
        onClick={onExplore}
        className="group relative px-6 py-3 overflow-hidden border border-[#F5F5DC]/30 hover:border-[#F5F5DC] transition-colors"
      >
        <span className="relative z-10 text-sm tracking-widest uppercase">Explore Sanctuary</span>
        <motion.div 
          className="absolute inset-0 bg-[#F5F5DC]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
        />
      </button>
    </motion.div>
  );
};

export default GlassCard;
