
import React from 'react';
import { motion } from 'framer-motion';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <div className="bg-[#020202] pt-40 pb-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center space-y-6">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.5em] uppercase opacity-40"
          >
            The Editorial Journal
          </motion.span>
          <h1 className="text-7xl md:text-9xl font-serif leading-none italic">The Sanctuary Voice</h1>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {BLOG_POSTS.map((post, idx) => {
            const isLarge = idx === 0;
            return (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15 }}
                viewport={{ once: true }}
                className={`${
                  isLarge ? 'lg:col-span-8' : 'lg:col-span-4'
                } glass-morphism group cursor-pointer flex flex-col p-8 space-y-8`}
              >
                <div className={`overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 ${isLarge ? 'aspect-[21/9]' : 'aspect-square'}`}>
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                </div>
                <div className="space-y-4 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-[9px] tracking-[0.3em] uppercase opacity-40 mb-4">
                      <span>{post.author}</span>
                      <span>{post.date}</span>
                    </div>
                    <h2 className={`font-serif ${isLarge ? 'text-4xl md:text-5xl' : 'text-2xl'} leading-tight group-hover:text-[#D4AF37] transition-colors`}>
                      {post.title}
                    </h2>
                    <p className="mt-4 text-base opacity-60 leading-relaxed font-light line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="pt-6 flex items-center space-x-4 border-t border-white/5">
                    <span className="text-[10px] uppercase tracking-widest text-[#D4AF37]">Read Full Entry</span>
                    <div className="h-px w-8 bg-[#D4AF37]/30 group-hover:w-16 group-hover:bg-[#D4AF37] transition-all" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Blog;
