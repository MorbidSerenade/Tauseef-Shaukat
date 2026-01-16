
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ConsultationWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsOpen(false);
    }, 3000);
  };

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-6 w-80 md:w-96 glass-morphism p-8 shadow-2xl overflow-hidden"
          >
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <span className="text-4xl">🕊️</span>
                <h3 className="text-2xl font-serif">Inquiry Sent</h3>
                <p className="text-xs opacity-60 uppercase tracking-widest">Dottie will review your request shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-serif italic">Sanctuary Consultation</h3>
                  <button type="button" onClick={() => setIsOpen(false)} className="opacity-40 hover:opacity-100">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                  </button>
                </div>
                <div className="space-y-4">
                  <input required type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:border-[#D4AF37] outline-none" />
                  <input required type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:border-[#D4AF37] outline-none" />
                  <select className="w-full bg-black border border-white/10 p-3 text-sm focus:border-[#D4AF37] outline-none">
                    <option>Canine Consultation</option>
                    <option>Equestrian Planning</option>
                    <option>Hazardous Handling</option>
                    <option>Exotic Licensing Help</option>
                  </select>
                  <textarea rows={3} placeholder="Your Sanctuary Vision" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:border-[#D4AF37] outline-none" />
                </div>
                <button type="submit" className="w-full bg-[#D4AF37] text-black py-3 text-xs uppercase tracking-widest font-bold hover:bg-[#F5F5DC] transition-colors">
                  Request Guidance
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-lg group relative"
      >
        <span className="relative z-10">
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
          )}
        </span>
        <div className="absolute inset-0 rounded-full bg-white scale-0 group-hover:scale-110 opacity-0 group-hover:opacity-10 transition-all duration-300" />
      </motion.button>
    </div>
  );
};

export default ConsultationWidget;
