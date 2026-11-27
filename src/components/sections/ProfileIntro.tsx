import React from 'react';
import { content } from '../../data/content';
import { FadeIn } from '../shared/FadeIn';
import { SectionLabel } from '../shared/SectionLabel';

export const ProfileIntro: React.FC = () => {
  // First letter for large burgundy drop cap
  const firstLetter = content.verbatimBio.charAt(0);
  const restOfBio = content.verbatimBio.slice(1);

  return (
    <section className="py-20 md:py-28 bg-[#FAF8F3] border-y border-[#242321]/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Author Studio Portrait Column */}
          <div className="md:col-span-4 flex flex-col items-center">
            <FadeIn delay={0.1} className="w-full max-w-[320px]">
              <div className="relative rounded-2xl overflow-hidden border border-[#B59A69]/40 shadow-xl aspect-[4/5] bg-[#242321] group">
                <img
                  src={content.portraitSrc || '/images/author-portrait-studio.jpg'}
                  alt={content.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </FadeIn>
          </div>

          {/* Verbatim Biographical Account Column */}
          <div className="md:col-span-8 flex flex-col">
            <FadeIn y={30}>
              <SectionLabel className="mb-4">Biographical Account</SectionLabel>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#242321] mb-6">
                Author, Copywriter &amp; Chess Coach
              </h2>
              <div className="text-left font-serif text-[clamp(1.1rem,1.75vw,1.45rem)] leading-relaxed text-[#242321] font-normal">
                <span className="float-left text-5xl md:text-6xl font-bold text-[#702D36] pr-3 pt-1 leading-none font-serif">
                  {firstLetter}
                </span>
                <span>{restOfBio}</span>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProfileIntro;