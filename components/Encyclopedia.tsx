
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Category, UserProfile } from '../types';
import AtmosphericImage from './AtmosphericImage';
import HarmonyGauge from './HarmonyGauge';
import SafetyInterstitial from './SafetyInterstitial';
import LegalWidget from './LegalWidget';
import HealthLedger from './HealthLedger';
import DottieChat from './DottieChat';
import { useMatchEngine } from '../useMatchEngine';

interface EncyclopediaProps {
  category: Category;
  userProfile: UserProfile;
  onNavigate: (slug: string) => void;
  onResetQuiz: () => void;
}

const Encyclopedia: React.FC<EncyclopediaProps> = ({ category, userProfile, onNavigate, onResetQuiz }) => {
  const [safetyCleared, setSafetyCleared] = useState(false);
  const match = useMatchEngine(userProfile, category);

  const isHighRisk = category.safetyLevel === 'Advanced' || category.safetyLevel === 'Hazardous';

  return (
    <div className="relative w-full bg-[#020202]">
      <AnimatePresence>
        {isHighRisk && !safetyCleared && (
          <SafetyInterstitial level={category.safetyLevel as any} onComplete={() => setSafetyCleared(true)} />
        )}
      </AnimatePresence>

      <div className={`flex flex-col lg:flex-row transition-all duration-1000 ${isHighRisk && !safetyCleared ? 'blur-3xl' : 'blur-0'}`}>
        {/* Safety Legend Sidebar */}
        <aside className="w-full lg:w-64 lg:h-screen lg:fixed left-0 top-0 border-b lg:border-b-0 lg:border-r border-white/5 p-8 flex flex-col justify-center bg-black/40 backdrop-blur-md z-40">
          <h3 className="text-[10px] uppercase tracking-[0.4em] opacity-40 mb-8">Safety Legend</h3>
          <div className="flex flex-row lg:flex-col flex-wrap gap-6">
            {[
              { level: 'Beginner', icon: '🟢' },
              { level: 'Intermediate', icon: '🟡' },
              { level: 'Advanced', icon: '🔴' },
              { level: 'Hazardous', icon: '⚫' }
            ].map((item) => (
              <div key={item.level} className="flex items-center space-x-3 group cursor-help">
                <span className="text-xl">{item.icon}</span>
                <span className="text-[10px] uppercase tracking-widest opacity-60">{item.level}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:ml-64 flex-1 p-8 md:p-16 lg:p-24 space-y-24 pb-32">
          {/* Header Section */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-start">
            <div className="space-y-12">
              <div>
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-4 block"
                >
                  Encyclopedia Vol. {category.id}
                </motion.span>
                <h1 className="text-6xl md:text-8xl font-serif leading-tight">{category.name}</h1>
              </div>

              {/* Personal Consultation Result */}
              <div className="glass-morphism p-10 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden group">
                <div className="relative z-10 flex-1 space-y-6">
                  <div className="space-y-2">
                    <h4 className={`text-2xl font-serif`} style={{ color: match.color }}>{match.label}</h4>
                    <p className="text-[9px] uppercase tracking-[0.3em] opacity-40">Profile Compatibility Analysis</p>
                  </div>
                  
                  <p className="text-sm leading-relaxed font-light italic opacity-80">
                    "{match.description}"
                  </p>

                  {match.tier === 'Discord' && match.advice && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-red-950/20 border border-red-900/30 space-y-4 rounded-sm"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500">⚠️</span>
                        <h5 className="text-[10px] uppercase tracking-[0.3em] text-red-500 font-bold">Dottie's Guidance</h5>
                      </div>
                      <p className="text-[11px] leading-relaxed italic text-red-100/70">
                        {match.advice}
                      </p>
                      {category.alternativeSlug && (
                        <button 
                          onClick={() => onNavigate(`encyclopedia-${category.alternativeSlug}`)}
                          className="flex items-center space-x-3 group/btn"
                        >
                          <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">View Alternative Species</span>
                          <div className="h-px w-6 bg-[#D4AF37]/50 group-hover/btn:w-12 transition-all" />
                        </button>
                      )}
                    </motion.div>
                  )}

                  <div className="pt-4 flex items-center space-x-6">
                    <button 
                      onClick={onResetQuiz}
                      className="text-[9px] uppercase tracking-widest opacity-40 hover:opacity-100 hover:text-[#D4AF37] transition-all"
                    >
                      Reset Quiz Profile
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <HarmonyGauge percentage={match.score} color={match.color} />
                  {match.tier === 'Discord' && (
                    <motion.div 
                      animate={{ opacity: [0.1, 0.4, 0.1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-red-600/10 blur-xl rounded-full -z-10"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="aspect-[4/3] rounded-sm overflow-hidden glass-morphism p-4">
              <AtmosphericImage src={category.image} alt={category.name} effectType={category.effectType} />
            </div>
          </section>

          {/* Interactive Data Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-12">
              <LegalWidget regulations={category.encyclopedia?.stateSpecificLegal || []} />
              <HealthLedger 
                animalName={category.name} 
                vaccinations={category.encyclopedia?.vaccinations || { core: [], nonCore: [] }} 
              />
            </div>
            <div className="space-y-12">
              <DottieChat faqs={category.encyclopedia?.faqs || []} />
            </div>
          </section>

          {/* Narrative/Metrics Section */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif border-b border-[#D4AF37]/30 pb-4">US Licensing Framework</h3>
                  <p className="text-[#F5F5DC]/70 leading-relaxed font-light italic text-sm">
                    {category.encyclopedia?.regulation}
                  </p>
                  <div className="bg-white/5 p-4 space-y-2">
                    <p className="text-[9px] uppercase tracking-widest opacity-40">Federal Status</p>
                    <p className="text-xs text-[#D4AF37] font-medium">{category.encyclopedia?.licensing}</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif border-b border-[#D4AF37]/30 pb-4">The Sanctuary Routine</h3>
                  <p className="text-[#F5F5DC]/70 leading-relaxed font-light italic text-sm">
                    {category.encyclopedia?.husbandry}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs uppercase tracking-[0.3em] opacity-40">Stewardship Metrics</h4>
              <div className="space-y-6 glass-morphism p-6">
                {category.encyclopedia?.metrics && Object.entries(category.encyclopedia.metrics).map(([key, val]) => (
                  <div key={key} className="space-y-2">
                    <div className="flex justify-between text-[9px] uppercase tracking-widest opacity-40">
                      <span>{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span>{val}/10</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: `${(val as number) * 10}%` }} className="h-full bg-[#D4AF37]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Resource Hub */}
          <section className="glass-morphism p-12 space-y-12">
            <div className="text-center space-y-4">
              <h3 className="text-4xl font-serif">Stewardship Resource Hub</h3>
              <p className="text-sm opacity-60 tracking-widest uppercase">Verified Organizations</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {category.resources?.map((res, i) => (
                <a key={i} href={res.url} target="_blank" rel="noopener noreferrer" className="group p-8 border border-white/5 bg-white/5 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-all space-y-4">
                  <h5 className="font-serif text-xl group-hover:text-[#D4AF37] transition-colors">{res.name}</h5>
                  <p className="text-xs opacity-50 leading-relaxed">{res.description}</p>
                  <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-[#D4AF37]/60">
                    <span>Access Portal</span>
                    <div className="h-px flex-grow bg-white/10" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Encyclopedia;
