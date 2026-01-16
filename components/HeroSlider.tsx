
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Category } from '../types';
import AtmosphericImage from './AtmosphericImage';
import GlassCard from './GlassCard';

interface HeroSliderProps {
  categories: Category[];
  onNavigate: (slug: string) => void;
}

const HeroSlider: React.FC<HeroSliderProps> = ({ categories, onNavigate }) => {
  const [current, setCurrent] = useState(0);
  const [intenseRipple, setIntenseRipple] = useState(false);

  const switchSlide = (idx: number) => {
    if (idx === current) return;
    
    // Ripple Sync logic
    if (categories[idx].effectType === 'Ripples' || categories[idx].slug === 'reptiles') {
      setIntenseRipple(true);
      setTimeout(() => setIntenseRipple(false), 3000);
    }
    
    setCurrent(idx);
  };

  const nextSlide = () => switchSlide((current + 1) % categories.length);
  const prevSlide = () => switchSlide((current - 1 + categories.length) % categories.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 10000);
    return () => clearInterval(timer);
  }, [current, categories]);

  const variants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.05 }
  };

  const currentCategory = categories[current];
  const isHazardous = currentCategory.safetyLevel === 'Hazardous';

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCategory.id}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <AtmosphericImage 
            src={currentCategory.image} 
            alt={currentCategory.name} 
            showMist={currentCategory.weatherEffect === 'mist'}
            intenseMode={intenseRipple && currentCategory.effectType === 'Ripples'}
            effectType={currentCategory.effectType}
          />
          
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Hazardous Alert UI */}
          {isHazardous && (
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none flex flex-col items-center">
                <div className="w-24 h-24 rounded-full border-2 border-red-600/50 flex items-center justify-center hazardous-indicator">
                   <div className="w-16 h-16 rounded-full bg-red-600/20 backdrop-blur-sm flex items-center justify-center">
                      <span className="text-red-500 text-xs font-bold tracking-widest uppercase">Hazard</span>
                   </div>
                </div>
             </div>
          )}

          <div className="absolute bottom-10 left-6 md:bottom-24 md:left-20 z-20">
            <GlassCard 
              title={currentCategory.name} 
              quote={currentCategory.quote} 
              onExplore={() => onNavigate(currentCategory.slug)}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Category Navigation Dock */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 hidden md:block">
        <div className="dock-pill px-8 py-4 flex items-center space-x-8 rounded-full">
          {categories.map((cat, idx) => (
            <button
              key={cat.id}
              onClick={() => switchSlide(idx)}
              className={`text-[10px] tracking-[0.3em] uppercase transition-all duration-300 relative group ${
                idx === current ? 'text-[#D4AF37]' : 'text-white/40 hover:text-white'
              }`}
            >
              {cat.name}
              {idx === current && (
                <motion.div 
                  layoutId="activeDock"
                  className="absolute -bottom-1 left-0 right-0 h-px bg-[#D4AF37]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-10 right-6 md:bottom-24 md:right-20 flex items-center space-x-6 z-30">
        <button 
          onClick={prevSlide}
          className="p-3 md:p-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors backdrop-blur-md"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        
        <button 
          onClick={nextSlide}
          className="p-3 md:p-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors backdrop-blur-md"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-[40%] rotate-90 hidden lg:block z-30 pointer-events-none">
        <span className="text-[12rem] font-serif opacity-5 select-none whitespace-nowrap">
          {currentCategory.name}
        </span>
      </div>
    </div>
  );
};

export default HeroSlider;
