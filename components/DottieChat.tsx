
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQEntry } from '../types';

interface DottieChatProps {
  faqs: FAQEntry[];
}

const DottieChat: React.FC<DottieChatProps> = ({ faqs }) => {
  const [activeQuestion, setActiveQuestion] = useState<FAQEntry | null>(null);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeQuestion) return;
    
    setIsTyping(true);
    setDisplayText("");
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(activeQuestion.answer.slice(0, i));
      i++;
      if (i > activeQuestion.answer.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 20);

    return () => clearInterval(interval);
  }, [activeQuestion]);

  return (
    <div className="glass-morphism p-8 space-y-8 flex flex-col h-[500px]">
      <div className="flex items-center space-x-4 border-b border-white/5 pb-6">
        <div className="w-12 h-12 rounded-full overflow-hidden grayscale">
          <img src="https://images.unsplash.com/photo-1544923246-77307dd654ca?q=80&w=200" alt="Dottie" className="w-full h-full object-cover" />
        </div>
        <div>
          <h4 className="text-lg font-serif">Ask Dottie</h4>
          <p className="text-[9px] uppercase tracking-widest opacity-40">Interactive Concierge Engine</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar space-y-6">
        <div className="space-y-4">
          <p className="text-[10px] uppercase tracking-widest opacity-30 text-center mb-6">Common Stewardship Queries</p>
          <div className="flex flex-wrap gap-2">
            {faqs.map((faq, i) => (
              <button 
                key={i}
                onClick={() => setActiveQuestion(faq)}
                disabled={isTyping}
                className="px-4 py-2 border border-white/10 text-[10px] uppercase tracking-widest hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all disabled:opacity-20"
              >
                {faq.question}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeQuestion && (
            <motion.div
              key={activeQuestion.question}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 pt-4"
            >
              <div className="flex justify-end">
                <div className="bg-white/5 border border-white/10 p-3 max-w-[80%]">
                  <p className="text-xs italic opacity-60">"{activeQuestion.question}"</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 p-4 max-w-[90%] space-y-2">
                  <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">Dottie Darling:</p>
                  <p className="text-xs leading-relaxed font-light">{displayText}</p>
                  {isTyping && <span className="inline-block w-1.5 h-1.5 bg-[#D4AF37] animate-pulse rounded-full" />}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!activeQuestion && (
        <div className="text-center py-10">
          <p className="text-xs font-serif italic opacity-30">"Wisdom is born of the relationship between heart and habitat. Choose a query above."</p>
        </div>
      )}
    </div>
  );
};

export default DottieChat;
