
import React, { useState, useRef, useMemo } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { EffectType } from '../types';

interface AtmosphericImageProps {
  src: string;
  alt: string;
  className?: string;
  showMist?: boolean;
  intenseMode?: boolean;
  effectType?: EffectType;
}

const AtmosphericImage: React.FC<AtmosphericImageProps> = ({ 
  src, 
  alt, 
  className = "", 
  showMist = false,
  intenseMode = false,
  effectType = 'Breeze'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 40);
    mouseY.set(y * 40);
  };

  const xShift = useTransform(mouseX, (v) => v);
  const yShift = useTransform(mouseY, (v) => v);

  // Filter Selection Logic
  const getFilter = () => {
    if (intenseMode) return 'url(#intense-ripple)';
    if (effectType === 'Ripples') return 'url(#water-ripple)';
    if (effectType === 'Breeze') return 'url(#fur-breeze)';
    return 'url(#environmental-motion)';
  };

  // Rain Particle Generation
  const rainDrops = useMemo(() => {
    if (effectType !== 'Rain') return [];
    return Array.from({ length: 40 }).map((_, i) => ({
      left: `${Math.random() * 100}%`,
      top: `${-10 - Math.random() * 100}%`,
      duration: `${1 + Math.random() * 1}s`,
      delay: `${Math.random() * 2}s`
    }));
  }, [effectType]);

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
      }}
      className={`relative overflow-hidden w-full h-full ${className}`}
    >
      <motion.div
        style={{ x: xShift, y: yShift, scale: 1.15 }}
        animate={{
          rotate: [0, 0.3, 0, -0.3, 0],
          y: [0, -3, 0, 3, 0],
        }}
        transition={{
          rotate: { duration: 12, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 10, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute inset-0 w-full h-full"
      >
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover object-center transition-all duration-1000"
          style={{ 
            filter: getFilter()
          }}
        />
      </motion.div>

      {/* Rain Effect Overlay */}
      {effectType === 'Rain' && (
        <div className="rain-container">
          {rainDrops.map((drop, i) => (
            <div 
              key={i} 
              className="rain-drop"
              style={{
                left: drop.left,
                top: drop.top,
                animationDuration: drop.duration,
                animationDelay: drop.delay
              }}
            />
          ))}
        </div>
      )}

      {/* Mist/Environmental Overlays */}
      {(showMist || effectType === 'Rain') && (
        <div className="absolute inset-0 pointer-events-none z-10">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.15, 0.3, 0.15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
          />
          <div className="absolute inset-0 mix-blend-screen opacity-20 overflow-hidden">
             <motion.div 
                animate={{ x: [-100, 100], y: [-20, 20] }}
                transition={{ duration: 25, repeat: Infinity, repeatType: 'mirror' }}
                className="w-[200%] h-[200%] bg-[url('https://www.transparenttextures.com/patterns/cloud.png')] bg-repeat"
             />
          </div>
        </div>
      )}

      {/* Dynamic Interaction Glow (Ripple lens focus) */}
      <motion.div 
        style={{
          x: useTransform(mouseX, (v) => v * 1.5),
          y: useTransform(mouseY, (v) => v * 1.5),
        }}
        animate={{ opacity: isHovered ? 0.4 : 0 }}
        className="absolute inset-0 pointer-events-none z-20 bg-gradient-radial from-white/10 to-transparent scale-50"
      />
    </div>
  );
};

export default AtmosphericImage;
