import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const EditorialBanner: React.FC = () => {
  const reducedMotion = useReducedMotion();

  // Words array for staggered mask-up animation
  const words = [
    { text: 'BEYOND', italic: false, highlight: false },
    { text: 'THE', italic: false, highlight: false },
    { text: 'BOARD.', italic: false, highlight: false },
    { text: 'BEYOND', italic: false, highlight: false },
    { text: 'THE', italic: false, highlight: false },
    { text: 'PAGE.', italic: true, highlight: true },
  ];

  return (
    <section className="relative py-24 md:py-40 bg-[#F2EFE8] overflow-hidden">
      {/* Top Hairline */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-8 md:mb-12">
        <div className="w-full h-[1px] bg-[#B59A69]/40" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
        <h2 aria-label="Beyond the Board. Beyond the Page." className="font-serif text-[clamp(2.5rem,8.5vw,8.5rem)] uppercase leading-[1.05] tracking-tight font-bold flex flex-wrap justify-center gap-x-4 md:gap-x-7">
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden py-1">
              <motion.span
                initial={reducedMotion ? { opacity: 0 } : { y: '100%', opacity: 0 }}
                whileInView={reducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '50px' }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.8,
                  delay: reducedMotion ? 0 : i * 0.12,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className={`inline-block ${
                  word.highlight ? 'text-[#702D36] italic lowercase font-normal' : 'text-[#242321]'
                }`}
              >
                {word.highlight ? 'Page.' : word.text}
              </motion.span>
            </span>
          ))}
        </h2>

        <p className="max-w-2xl mx-auto font-light text-[#85817A] text-sm md:text-base leading-relaxed mt-8 md:mt-12">
          Where strategy transitions into narrative, and every calculated move echoes through the architecture of human choices.
        </p>
      </div>

      {/* Bottom Hairline */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-8 md:mb-12">
        <div className="w-full h-[1px] bg-[#B59A69]/40" />
      </div>
    </section>
  );
};
