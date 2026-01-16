
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES, BLOG_POSTS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  isHome: boolean;
  onGoHome: () => void;
  onNavigate: (slug: string) => void;
}

const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const threshold = document.documentElement.scrollHeight * 0.4;
      setVisible(scrolled > threshold);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-32 right-10 z-[100] w-12 h-12 rounded-full glass-morphism flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all group"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:-translate-y-1 transition-transform">
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Layout: React.FC<LayoutProps> = ({ children, isHome, onGoHome, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [safetyModal, setSafetyModal] = useState<{ level: string; description: string; title?: string } | null>(null);

  const navLinks = [
    { name: 'Home', path: 'home' },
    { name: 'Encyclopedia', path: 'encyclopedia' },
    { name: 'Blog', path: 'blog' },
    { name: 'About Dottie', path: 'about' },
  ];

  const safetyLegend = [
    { level: 'Beginner', icon: '🟢', title: 'Tier 🟢: Harmonic Start', description: 'Ideal for first-time stewards. These animals adapt easily to standard domestic environments and require basic husbandry knowledge.' },
    { level: 'Intermediate', icon: '🟡', title: 'Tier 🟡: Focused Care', description: 'Requires previous experience with high-engagement species. Owners should understand basic behavioral psychology and specialized nutritional needs.' },
    { level: 'Advanced', icon: '🔴', title: 'Tier 🔴: Advanced Stewardship', description: 'Reserved for those with professional-grade facilities. Requires significant space, time, and advanced medical or behavioral training.' },
    { level: 'Hazardous', icon: '⚫', title: 'Category ⚫: Absolute Stewardship', description: 'These species are reserved for licensed professionals and sanctuary environments. Harmony Matches for this tier require verified certifications.' },
  ];

  return (
    <div className={`flex flex-col w-full bg-[#020202] text-[#F5F5DC] ${isHome ? 'h-screen overflow-hidden' : 'min-h-screen relative'}`}>
      
      {/* 1. THE HEADER (Luxury Index) */}
      <nav className="fixed top-0 left-0 w-full h-20 px-8 md:px-12 flex justify-between items-center z-[100] backdrop-blur-md bg-black/50 border-b border-white/5">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="cursor-pointer"
          onClick={onGoHome}
        >
          <h1 className="text-xl md:text-2xl font-serif tracking-[0.2em] uppercase text-[#F5F5DC]">Dottie Darling's</h1>
        </motion.div>
        
        <div className="hidden lg:flex items-center space-x-12">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => onNavigate(link.path)}
              className="text-[10px] uppercase tracking-[0.4em] font-light text-[#F5F5DC]/60 hover:text-[#D4AF37] transition-all duration-300 font-inter"
            >
              {link.name}
            </button>
          ))}
        </div>

        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden w-8 h-8 flex flex-col justify-center space-y-1.5 cursor-pointer z-[110]"
        >
          <div className={`h-px bg-[#F5F5DC] transition-all duration-500 ${menuOpen ? 'w-full translate-y-[4px] rotate-45' : 'w-full'}`} />
          <div className={`h-px bg-[#F5F5DC] transition-all duration-500 ${menuOpen ? 'w-full -translate-y-[4px] -rotate-45' : 'w-2/3 ml-auto'}`} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[105] bg-black/98 backdrop-blur-2xl flex items-center justify-center lg:hidden"
          >
            <div className="text-center space-y-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => {
                    onNavigate(link.path);
                    setMenuOpen(false);
                  }}
                  className="group cursor-pointer"
                >
                  <span className="text-3xl font-serif italic text-white/40 group-hover:text-[#D4AF37] transition-all duration-500">
                    {link.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. THE BODY */}
      <main className={`flex-grow w-full relative pt-20 ${isHome ? 'h-full overflow-hidden pt-0' : 'pb-24'}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={isHome ? 'home-view' : 'page-view'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={isHome ? "h-full" : "w-full"}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. THE GLOBAL FOOTER (Sitemap Grid) */}
      {!isHome && (
        <footer className="relative w-full bg-[#020202] py-24 px-8 md:px-16 border-t border-white/5 mt-auto">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 items-start">
            
            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold">The Sanctuary</h3>
              <ul className="space-y-3">
                <li><button onClick={() => onNavigate('home')} className="text-xs tracking-widest text-[#F5F5DC]/40 hover:text-[#F5F5DC] transition-colors">Home</button></li>
                <li><button onClick={() => onNavigate('about')} className="text-xs tracking-widest text-[#F5F5DC]/40 hover:text-[#F5F5DC] transition-colors">About Dottie</button></li>
                <li><button onClick={() => onNavigate('blog')} className="text-xs tracking-widest text-[#F5F5DC]/40 hover:text-[#F5F5DC] transition-colors">Journal</button></li>
                <li><button onClick={() => onNavigate('admin')} className="text-[9px] uppercase tracking-widest text-white/10 hover:text-[#D4AF37] transition-colors">Command Center</button></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold">Safety Legend</h3>
              <div className="grid grid-cols-2 gap-4">
                {safetyLegend.map(item => (
                  <button 
                    key={item.level} 
                    onClick={() => setSafetyModal({ level: item.level, description: item.description, title: item.title })}
                    className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-[#F5F5DC]/40 hover:text-[#F5F5DC] transition-colors"
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.level}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold">The Encyclopedia</h3>
              <ul className="grid grid-cols-1 gap-2">
                {CATEGORIES.map(cat => (
                  <li key={cat.id}>
                    <button 
                      onClick={() => onNavigate(`encyclopedia-${cat.slug}`)} 
                      className="text-[10px] tracking-widest uppercase text-[#F5F5DC]/40 hover:text-[#F5F5DC] transition-colors"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-[0.4em] text-[#D4AF37] font-semibold">Recent Journal</h3>
              <ul className="space-y-6">
                {BLOG_POSTS.slice(0, 2).map(post => (
                  <li key={post.id} className="group cursor-pointer" onClick={() => onNavigate('blog')}>
                    <p className="text-[11px] leading-relaxed tracking-wider text-[#F5F5DC]/60 group-hover:text-[#F5F5DC] transition-colors line-clamp-1">{post.title}</p>
                    <span className="text-[8px] uppercase tracking-widest opacity-20">{post.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto pt-16 mt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start space-y-2">
              <h2 className="text-xl font-serif tracking-[0.2em] uppercase text-[#F5F5DC]">Dottie Darling's</h2>
              <p className="text-[9px] tracking-[0.3em] opacity-20">EST. MCMXCIV — OBSIDIAN & CREAM SANCTUARY</p>
            </div>
            <div className="flex space-x-8 text-[9px] tracking-widest uppercase opacity-40">
              <span className="hover:text-[#D4AF37] cursor-pointer">Privacy</span>
              <span className="hover:text-[#D4AF37] cursor-pointer">Terms</span>
              <span className="hover:text-[#D4AF37] cursor-pointer">Accessibility</span>
            </div>
          </div>
        </footer>
      )}

      {!isHome && <BackToTop />}

      {/* Rating Guide Modal */}
      <AnimatePresence>
        {safetyModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-lg glass-morphism p-12 text-center space-y-8 relative"
            >
              <button onClick={() => setSafetyModal(null)} className="absolute top-6 right-6 opacity-40 hover:opacity-100">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
              
              <div className="space-y-2">
                <span className="text-5xl block mb-4">{safetyLegend.find(l => l.level === safetyModal.level)?.icon}</span>
                <h4 className="text-xs uppercase tracking-[0.5em] text-[#D4AF37]">Safety Rating Guide</h4>
                <h2 className="text-3xl font-serif">{safetyModal.title}</h2>
              </div>
              
              <p className="text-sm italic opacity-70 leading-relaxed">
                "{safetyModal.description}"
              </p>
              
              <button 
                onClick={() => setSafetyModal(null)}
                className="px-8 py-3 bg-[#D4AF37] text-black text-[10px] uppercase tracking-widest font-bold hover:bg-[#F5F5DC] transition-all"
              >
                Acknowledge Protocol
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Layout;
