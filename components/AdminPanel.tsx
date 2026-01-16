
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Category, SafetyLevel, EffectType } from '../types';

interface AdminPanelProps {
  categories: Category[];
  onUpdate: (updated: Category[]) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ categories, onUpdate, onClose }) => {
  const [selectedCat, setSelectedCat] = useState<Category | null>(null);
  const [formData, setFormData] = useState<Category | null>(null);

  const handleOpenEditor = (cat: Category) => {
    setSelectedCat(cat);
    setFormData({ ...cat });
  };

  const handleCloseEditor = () => {
    setSelectedCat(null);
    setFormData(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!formData) return;
    const { name, value } = e.target;
    setFormData(prev => prev ? ({ ...prev, [name]: value }) : null);
  };

  const handleSave = () => {
    if (!formData) return;
    const updated = categories.map(c => c.id === formData.id ? formData : c);
    onUpdate(updated);
    handleCloseEditor();
  };

  const getSafetyBadge = (level: SafetyLevel) => {
    switch(level) {
      case 'Beginner': return '🟢 Beginner';
      case 'Intermediate': return '🟡 Intermediate';
      case 'Advanced': return '🔴 Advanced';
      case 'Hazardous': return '⚫ Hazardous';
      default: return level;
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-[#F5F5DC] p-8 md:p-16 relative overflow-y-auto no-scrollbar">
      <header className="flex justify-between items-center mb-16 border-b border-white/5 pb-10">
        <div>
          <h1 className="text-5xl font-serif">Sanctuary Command</h1>
          <p className="text-xs tracking-[0.4em] uppercase opacity-40 mt-2">Administrative Habitat Control Center</p>
        </div>
        <button onClick={onClose} className="p-4 rounded-full border border-white/10 hover:bg-white/10 transition-all group">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="group-hover:rotate-90 transition-transform">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </header>

      {/* Bento Box Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => handleOpenEditor(cat)}
            className="group relative h-80 glass-morphism cursor-pointer overflow-hidden p-8 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all"
          >
            <div className="absolute inset-0 z-0 opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-700">
               <img src={cat.image} className="w-full h-full object-cover" />
            </div>
            
            <div className="relative z-10">
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-40 block mb-2">{cat.slug}</span>
              <h3 className="text-3xl font-serif">{cat.name}</h3>
            </div>

            <div className="relative z-10 flex justify-between items-end">
               <div className="space-y-1">
                 <p className="text-[8px] uppercase tracking-widest opacity-40">Safety Tier</p>
                 <p className="text-xs font-semibold">{getSafetyBadge(cat.safetyLevel || 'Beginner')}</p>
               </div>
               <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {formData && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-4xl glass-morphism overflow-hidden grid grid-cols-1 lg:grid-cols-2"
            >
              {/* Left Side: Editor Form */}
              <div className="p-8 md:p-12 space-y-8 border-r border-white/5">
                <div className="flex justify-between items-center">
                  <h2 className="text-3xl font-serif">Edit Habitat</h2>
                  <span className="text-[10px] tracking-widest uppercase opacity-40">System Sync Active</span>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] opacity-40">Dottie’s Harmony Quote</label>
                    <textarea 
                      name="quote" 
                      value={formData.quote} 
                      onChange={handleChange} 
                      rows={4} 
                      className="w-full bg-white/5 border border-white/10 p-4 font-serif italic text-lg focus:border-[#D4AF37] outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] opacity-40">Safety Tier</label>
                      <select 
                        name="safetyLevel" 
                        value={formData.safetyLevel} 
                        onChange={handleChange} 
                        className="w-full bg-black border border-white/10 p-3 text-sm focus:border-[#D4AF37] outline-none"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                        <option value="Hazardous">Hazardous</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] opacity-40">Atmospheric Effect</label>
                      <select 
                        name="effectType" 
                        value={formData.effectType} 
                        onChange={handleChange} 
                        className="w-full bg-black border border-white/10 p-3 text-sm focus:border-[#D4AF37] outline-none"
                      >
                        <option value="Breeze">Breeze</option>
                        <option value="Ripples">Ripples</option>
                        <option value="Rain">Rain</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] opacity-40">Portrait Image URL</label>
                    <input 
                      name="image" 
                      value={formData.image} 
                      onChange={handleChange} 
                      className="w-full bg-white/5 border border-white/10 p-4 text-xs focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={handleSave}
                    className="flex-1 bg-[#D4AF37] text-black py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#F5F5DC] transition-all"
                  >
                    Commit Changes
                  </button>
                  <button 
                    onClick={handleCloseEditor}
                    className="px-8 border border-white/10 hover:bg-white/5 transition-all uppercase tracking-widest text-[10px]"
                  >
                    Discard
                  </button>
                </div>
              </div>

              {/* Right Side: Live Preview */}
              <div className="hidden lg:flex flex-col bg-white/5 p-12 justify-center items-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 grayscale opacity-40">
                   <img src={formData.image} className="w-full h-full object-cover" />
                </div>
                
                <div className="relative z-10 w-full glass-morphism p-8 max-w-sm">
                   <span className="text-[8px] tracking-[0.4em] uppercase text-[#D4AF37] block mb-4">Real-time Preview</span>
                   <h4 className="text-4xl font-serif mb-6">{formData.name}</h4>
                   <p className="italic text-base opacity-80 leading-relaxed mb-8">"{formData.quote}"</p>
                   <div className="pt-6 border-t border-white/10">
                      <span className="text-[10px] uppercase tracking-widest px-3 py-1 bg-white/10 rounded-full">{getSafetyBadge(formData.safetyLevel || 'Beginner')}</span>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminPanel;
