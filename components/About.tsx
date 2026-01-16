
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DOTTIE_PHILOSOPHY } from '../constants';

const About: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);

  return (
    <div className="bg-[#020202] text-[#F5F5DC]">
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1544923246-77307dd654ca?q=80&w=2000" 
            className="w-full h-full object-cover grayscale" 
            alt="Dottie Darling Narrative"
          />
        </motion.div>
        <div className="relative z-10 text-center space-y-8 px-6">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs tracking-[0.5em] uppercase text-[#D4AF37]"
          >
            Founder & Steward
          </motion.span>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-9xl font-serif"
          >
            Dottie Darling
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="max-w-2xl mx-auto text-xl opacity-60 leading-relaxed italic font-light"
          >
            "Since the first breath of dawn, I have lived amongst those who do not speak in words, but in the truth of instinct."
          </motion.p>
        </div>
      </section>

      {/* Narrative Section 1: The Origin */}
      <section className="py-60 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37]">Chapter I</span>
            <h2 className="text-6xl font-serif">The Origin of Mercy</h2>
          </div>
          <div className="space-y-8 text-lg opacity-70 leading-relaxed font-light font-inter italic">
            <p>
              Dottie’s journey began not in a boardroom, but in the trenches of rescue. Her legacy started with the 'Misunderstood'—the breeds deemed unredeemable by a society that lacked the patience to listen. 
            </p>
            <p>
              What started as a modest rehab for 'dangerous' dogs soon expanded into a holistic vision. Dottie realized that every species, from the apex predator to the pasture grazer, requires a specific language of sanctuary. Her work became about bridging the gap between human desire and animal reality.
            </p>
          </div>
        </div>
        <motion.div 
          style={{ y: y2 }}
          className="aspect-[3/4] glass-morphism p-4 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
        >
          <img src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=1200" className="w-full h-full object-cover" alt="History" />
        </motion.div>
      </section>

      {/* Quote Interstitial */}
      <section className="py-20 flex justify-center">
        <div className="max-w-4xl text-center px-10">
          <motion.p 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-serif italic text-[#F5F5DC]/40 leading-tight"
          >
            "A sanctuary is not a place for ownership; it is a state of shared peace."
          </p>
        </div>
      </section>

      {/* Narrative Section 2: The Philosophy */}
      <section className="py-60 px-6 max-w-6xl mx-auto flex flex-col items-center">
        <div className="max-w-3xl text-center space-y-12">
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37]">Chapter II</span>
            <h2 className="text-6xl font-serif">The Ethics of Sanctuary</h2>
          </div>
          <div className="space-y-8 text-xl opacity-80 leading-relaxed font-light italic">
            <p>
              The 4-Tier Harmony system was created as an ethical firewall. It is Dottie's response to the tragic reality of unprepared commitment. To host an animal is to enter into a non-negotiable contract with their wildness. 
            </p>
            <p>
              We believe that true love is sometimes knowing when to say "not yet." Our methodology prioritizes the animal's ecological baseline above human sentiment, ensuring that every match is a path to mutual flourishing.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Parallax Cards */}
      <section className="py-40 px-6 space-y-64 overflow-hidden">
        {DOTTIE_PHILOSOPHY.map((quote, idx) => (
          <div key={idx} className={`max-w-5xl mx-auto flex flex-col ${idx % 2 === 0 ? 'items-start' : 'items-end'}`}>
            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5 }}
              className="relative p-16 glass-morphism md:max-w-3xl"
            >
              <span className="text-8xl font-serif opacity-5 absolute -top-10 -left-10 select-none">“</span>
              <p className="text-3xl md:text-5xl font-serif italic leading-tight mb-8">{quote}</p>
              <span className="text-[10px] tracking-[0.4em] uppercase opacity-40">Principle 0{idx + 1}</span>
            </motion.div>
          </div>
        ))}
      </section>

      {/* Narrative Section 3: The Mission */}
      <section className="py-60 border-t border-white/5 bg-gradient-to-b from-transparent to-black/40">
        <div className="max-w-4xl mx-auto px-10 text-center space-y-16">
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.6em] uppercase text-[#D4AF37]">Chapter III</span>
            <h2 className="text-6xl font-serif italic">The Mission to Prevent Discord</h2>
          </div>
          <div className="space-y-12 text-xl opacity-75 leading-relaxed font-light italic">
            <p>
              Our ultimate mission is the prevention of 'The Discord.' We exist to intervene before a suburban yard becomes a prison for a creature meant for the horizon. By providing transparency in US regulation and husbandry, we ensure stewards move forward with clarity.
            </p>
            <p>
              Every hazardous species we house serves as a testament to the weight of responsibility. We educate so that you may choose the path that honors both your life and theirs.
            </p>
            <div className="pt-12">
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-40">The Legacy Continues</span>
              <div className="flex justify-center space-x-12 mt-8">
                <div className="text-center">
                  <p className="text-4xl font-serif text-[#D4AF37]">40+</p>
                  <p className="text-[9px] uppercase tracking-widest opacity-40">Years of Care</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-serif text-[#D4AF37]">2k+</p>
                  <p className="text-[9px] uppercase tracking-widest opacity-40">Rescued Spirits</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
