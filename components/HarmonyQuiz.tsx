
import React from 'react';
import { motion } from 'framer-motion';
import { UserProfile, ExperienceLevel, SpaceAvailability } from '../types';

interface HarmonyQuizProps {
  profile: UserProfile;
  onChange: (profile: UserProfile) => void;
  onClose: () => void;
}

const HarmonyQuiz: React.FC<HarmonyQuizProps> = ({ profile, onChange, onClose }) => {
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-black/90 backdrop-blur-3xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-xl glass-morphism p-12 space-y-12"
      >
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif">The Harmony Profile</h2>
          <p className="text-xs uppercase tracking-[0.4em] opacity-40">Establish your stewardship parameters</p>
        </div>

        <div className="space-y-10">
          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-[0.4em] opacity-40 block">Stewardship Experience</label>
            <div className="grid grid-cols-2 gap-3">
              {(['Beginner', 'Competent', 'Professional', 'Master'] as ExperienceLevel[]).map(exp => (
                <button
                  key={exp}
                  onClick={() => onChange({...profile, experience: exp})}
                  className={`px-4 py-3 text-[10px] uppercase tracking-widest border transition-all ${
                    profile.experience === exp ? 'bg-[#D4AF37] text-black border-[#D4AF37]' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  {exp}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-[0.4em] opacity-40 block">Habitat Capacity (Space)</label>
            <div className="grid grid-cols-2 gap-3">
              {(['Apartment', 'Small Yard', 'Acreage', 'Ranch'] as SpaceAvailability[]).map(space => (
                <button
                  key={space}
                  onClick={() => onChange({...profile, space: space})}
                  className={`px-4 py-3 text-[10px] uppercase tracking-widest border transition-all ${
                    profile.space === space ? 'bg-[#D4AF37] text-black border-[#D4AF37]' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  {space}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between">
              <label className="text-[10px] uppercase tracking-[0.4em] opacity-40">Devotion Time (Hours/Week)</label>
              <span className="text-xs text-[#D4AF37]">{profile.time}h</span>
            </div>
            <input 
              type="range" min="1" max="50" step="1"
              className="w-full accent-[#D4AF37]"
              value={profile.time}
              onChange={(e) => onChange({...profile, time: parseInt(e.target.value)})}
            />
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 bg-[#F5F5DC] text-black text-xs font-bold uppercase tracking-[0.3em] hover:bg-[#D4AF37] transition-all"
        >
          Synchronize Profile
        </button>
      </motion.div>
    </div>
  );
};

export default HarmonyQuiz;
