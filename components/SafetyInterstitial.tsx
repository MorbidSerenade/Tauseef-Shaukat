
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SafetyInterstitialProps {
  level: 'Advanced' | 'Hazardous';
  onComplete: () => void;
}

const SafetyInterstitial: React.FC<SafetyInterstitialProps> = ({ level, onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-2xl px-6"
        >
          <div className="max-w-md text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full border border-red-500/30 flex items-center justify-center hazardous-indicator">
                <span className="text-3xl">{level === 'Hazardous' ? '⚫' : '🔴'}</span>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-serif text-red-500 uppercase tracking-widest">Responsibility Alert</h2>
              <p className="text-[#F5F5DC] text-sm leading-relaxed opacity-80 italic">
                Dottie’s Note: You are entering a <span className="text-red-500 font-bold">High-Responsibility Zone</span>. The species documented here require advanced certification and a deep commitment to non-negotiable safety protocols.
              </p>
            </div>
            <div className="pt-4 flex justify-center">
               <motion.div 
                 animate={{ width: ["0%", "100%"] }}
                 transition={{ duration: 2, ease: "linear" }}
                 className="h-[2px] bg-red-500"
               />
            </div>
            <p className="text-[8px] uppercase tracking-[0.4em] opacity-30">Verifying Stewardship Clearance...</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SafetyInterstitial;
