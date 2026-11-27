import React from 'react';
import { FadeIn } from '../shared/FadeIn';
import { SectionLabel } from '../shared/SectionLabel';

export const MindBehindMovesSection: React.FC = () => {
  return (
    <section id="mind" className="py-24 md:py-32 bg-[#FAF8F3] border-b border-[#242321]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Header */}
        <div className="mb-14 md:mb-20 text-center max-w-2xl mx-auto">
          <FadeIn>
            <SectionLabel className="justify-center">Perspective</SectionLabel>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#242321] mt-4">
              The Mind Behind the Moves
            </h2>
            <p className="font-light text-[#85817A] text-sm md:text-base leading-relaxed mt-4">
              Exploring the philosophical territory where strategy, cognitive behavior, and narrative architecture converge.
            </p>
          </FadeIn>
        </div>

        {/* Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          
          {/* Column 1: Chess */}
          <FadeIn delay={0.1} className="card p-8 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#B59A69]">Pillar I / Tactical Discipline</span>
              <h3 className="font-serif text-2xl font-bold text-[#242321] mt-3 mb-4">
                Strategy &amp; Calculus
              </h3>
              <p className="font-light text-sm text-[#85817A] leading-relaxed">
                In chess, every move alters the equilibrium of the board permanently. There are no reversible gestures. True mastery lies not merely in anticipating opponent maneuvers, but in understanding how the ticking clock forces commitment when clarity is scarce.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#242321]/10 text-xs text-[#242321]/60 font-mono uppercase tracking-wider">
              Objective Reasoning
            </div>
          </FadeIn>

          {/* Column 2: Psychology */}
          <FadeIn delay={0.25} className="card p-8 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#702D36]">Pillar II / Human Behaviour</span>
              <h3 className="font-serif text-2xl font-bold text-[#242321] mt-3 mb-4">
                Psychology &amp; Ambition
              </h3>
              <p className="font-light text-sm text-[#85817A] leading-relaxed">
                Human choices are rarely governed by pure logic alone. Beneath every strategic calculation lies the invisible pull of fear, resilience, social conditioning, and emotional endurance. Zugzwang is the psychological threshold where remaining stationary is no longer permitted.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#242321]/10 text-xs text-[#242321]/60 font-mono uppercase tracking-wider">
              Cognitive Insight
            </div>
          </FadeIn>

          {/* Column 3: Storytelling */}
          <FadeIn delay={0.4} className="card p-8 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#B59A69]">Pillar III / Narrative Craft</span>
              <h3 className="font-serif text-2xl font-bold text-[#242321] mt-3 mb-4">
                Narrative &amp; Resonance
              </h3>
              <p className="font-light text-sm text-[#85817A] leading-relaxed">
                Storytelling transforms abstract strategy into visceral empathy. Whether through compelling copywriting or dramatic sports fiction, words articulate the internal conflicts that conventional wisdom leaves unspoken, distilling complex truths into unforgettable clarity.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#242321]/10 text-xs text-[#242321]/60 font-mono uppercase tracking-wider">
              Verbal Architecture
            </div>
          </FadeIn>

        </div>

        {/* Closing Generic Pull-Quote (not attributed to any real person) */}
        <FadeIn delay={0.5} className="mt-16 md:mt-24 max-w-4xl mx-auto text-center">
          <blockquote className="font-serif italic text-xl md:text-3xl text-[#242321] leading-snug font-normal">
            &ldquo;We spend lifetimes rationalising our reluctance to act, yet every second on the clock inexorably narrows the distance between intention and fate.&rdquo;
          </blockquote>
          <div className="w-12 h-[1px] bg-[#B59A69] mx-auto mt-6" />
        </FadeIn>

      </div>
    </section>
  );
};
