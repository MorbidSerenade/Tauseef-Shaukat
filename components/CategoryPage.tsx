
import React from 'react';
import { motion } from 'framer-motion';
import { Category } from '../types';
import AtmosphericImage from './AtmosphericImage';

interface CategoryPageProps {
  category: Category;
  onNavigate: (slug: string) => void;
}

const CategoryPage: React.FC<CategoryPageProps> = ({ category, onNavigate }) => {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm block mb-4">Established Excellence</span>
            <h2 className="text-6xl md:text-8xl font-serif mb-8">{category.name}</h2>
            <p className="text-lg md:text-xl text-[#F5F5DC]/80 leading-relaxed max-w-xl mb-8">
              {category.description}
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              {category.subCategories?.map((sub, i) => (
                <span key={i} className="px-4 py-2 border border-white/10 rounded-full text-xs uppercase tracking-widest bg-white/5">
                  {sub}
                </span>
              ))}
            </div>
            
            <button 
              onClick={() => onNavigate(`encyclopedia-${category.slug}`)}
              className="flex items-center space-x-4 group"
            >
              <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Open Encyclopedia Entry</span>
              <div className="h-px w-10 bg-[#D4AF37] group-hover:w-20 transition-all" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="aspect-[4/5] overflow-hidden glass-morphism p-2"
          >
            <AtmosphericImage 
              src={category.image} 
              alt={category.name} 
              showMist={category.weatherEffect === 'mist'}
              effectType={category.effectType}
            />
          </motion.div>
        </div>

        {/* Cinematic Grid Section */}
        <div className="space-y-32">
          <section className="relative h-[80vh] flex items-center justify-center overflow-hidden glass-morphism">
            <div className="absolute inset-0 z-0">
               <img src={`https://picsum.photos/seed/${category.slug}-2/1600/900`} className="w-full h-full object-cover opacity-20 grayscale" />
            </div>
            <div className="relative z-10 text-center max-w-3xl px-6">
              <h3 className="text-4xl md:text-6xl font-serif mb-8 italic">"{category.quote}"</h3>
              <p className="tracking-widest uppercase text-xs opacity-50">Dottie’s Harmony Principles</p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div 
                key={item}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="aspect-square mb-6 overflow-hidden glass-morphism p-1">
                   <AtmosphericImage src={`https://picsum.photos/seed/${category.slug}-${item+3}/800/800`} alt="Gallery" effectType={category.effectType} />
                </div>
                <h4 className="text-xl font-serif mb-2 group-hover:text-[#D4AF37] transition-colors">Habitat Profile 0{item}</h4>
                <p className="text-sm opacity-60">Exploring the nuances of environment and care.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
