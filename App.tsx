
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import HeroSlider from './components/HeroSlider';
import CategoryPage from './components/CategoryPage';
import AdminPanel from './components/AdminPanel';
import Encyclopedia from './components/Encyclopedia';
import Blog from './components/Blog';
import About from './components/About';
import ConsultationWidget from './components/ConsultationWidget';
import HarmonyQuiz from './components/HarmonyQuiz';
import { CATEGORIES as INITIAL_CATEGORIES } from './constants';
import { Category, UserProfile } from './types';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>('home');
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [showQuiz, setShowQuiz] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('dottie_profile');
    return saved ? JSON.parse(saved) : {
      experience: 'Beginner',
      space: 'Apartment',
      time: 5
    };
  });

  useEffect(() => {
    localStorage.setItem('dottie_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setCurrentPath(hash);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const lockedPaths = ['home', 'admin'];
    if (lockedPaths.includes(currentPath)) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.documentElement.style.overflow = 'auto';
      document.body.style.overflow = 'auto';
      document.body.style.height = 'auto';
    }
  }, [currentPath]);

  const navigateTo = (slug: string) => {
    window.location.hash = slug;
  };

  const selectedCategory = categories.find(c => c.slug === currentPath);
  const encyclopediaCategory = categories.find(c => currentPath === `encyclopedia-${c.slug}`);

  return (
    <Layout 
      isHome={currentPath === 'home'} 
      onGoHome={() => navigateTo('home')}
      onNavigate={navigateTo}
    >
      <AnimatePresence mode="wait">
        {currentPath === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full w-full overflow-hidden">
            <HeroSlider categories={categories} onNavigate={navigateTo} />
          </motion.div>
        )}

        {currentPath === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-[#020202]">
            <AdminPanel categories={categories} onUpdate={setCategories} onClose={() => navigateTo('home')} />
          </motion.div>
        )}

        {currentPath === 'blog' && (
          <motion.div key="blog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Blog />
          </motion.div>
        )}

        {currentPath === 'about' && (
          <motion.div key="about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <About />
          </motion.div>
        )}

        {currentPath === 'encyclopedia' && (
          <motion.div key="encyclopedia-root" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-32 pb-20 px-12">
            <div className="max-w-7xl mx-auto space-y-20">
              <header className="text-center space-y-6">
                <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">Compendium of Species</span>
                <h1 className="text-7xl font-serif">The Encyclopedia</h1>
                <button 
                  onClick={() => setShowQuiz(true)}
                  className="px-6 py-3 border border-[#D4AF37] text-[#D4AF37] text-[10px] uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all"
                >
                  Configure Harmony Profile
                </button>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((cat) => (
                  <div 
                    key={cat.id} 
                    onClick={() => navigateTo(`encyclopedia-${cat.slug}`)}
                    className="group relative h-[400px] glass-morphism cursor-pointer overflow-hidden p-8 flex flex-col justify-end border border-white/5 hover:border-[#D4AF37]/50 transition-all"
                  >
                    <div className="absolute inset-0 z-0 opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000">
                      <img src={cat.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="relative z-10 space-y-2">
                      <h3 className="text-3xl font-serif">{cat.name}</h3>
                      <p className="text-[10px] uppercase tracking-widest opacity-60">Volume 0{cat.id}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {encyclopediaCategory && (
          <motion.div key={`encyc-${encyclopediaCategory.slug}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Encyclopedia 
              category={encyclopediaCategory} 
              userProfile={userProfile} 
              onNavigate={navigateTo}
              onResetQuiz={() => setShowQuiz(true)}
            />
          </motion.div>
        )}

        {selectedCategory && !currentPath.startsWith('encyclopedia-') && (
          <motion.div key={currentPath} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <CategoryPage category={selectedCategory} onNavigate={navigateTo} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showQuiz && (
          <HarmonyQuiz 
            profile={userProfile} 
            onChange={setUserProfile} 
            onClose={() => setShowQuiz(false)} 
          />
        )}
      </AnimatePresence>

      <ConsultationWidget />
    </Layout>
  );
};

export default App;
