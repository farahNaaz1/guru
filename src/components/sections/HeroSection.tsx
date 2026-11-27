import React, { Suspense, lazy } from 'react';
import { MapPin, Play } from 'lucide-react';
import { content } from '../../data/content';
import { FadeIn } from '../shared/FadeIn';
import { SectionLabel } from '../shared/SectionLabel';
import { PrimaryButton, GhostButton } from '../shared/Buttons';
import { ChessStaticFallback } from '../3d/ChessStaticFallback';

// Lazy-load Three.js ChessScene
const HeroChessCanvas = lazy(() => import('../3d/HeroChessCanvas'));

interface HeroSectionProps {
  onPlayIntro?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onPlayIntro }) => {
  return (
    <section className="relative min-h-screen bg-[#F2EFE8] bg-chess-pattern pt-24 md:pt-28 pb-8 md:pb-10 flex flex-col justify-between overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center my-auto">
        
        {/* Left Column: Editorial Information */}
        <div className="flex flex-col z-10">
          <FadeIn delay={0}>
            <div className="flex items-center gap-3">
              <SectionLabel>{content.identity}</SectionLabel>
              {onPlayIntro && (
                <button
                  onClick={onPlayIntro}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#B59A69]/40 hover:border-[#B59A69] bg-[#FAF8F3] text-[10px] font-mono uppercase tracking-wider text-[#702D36] transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
                  title="Watch Cinematic Chess Intro"
                >
                  <Play size={10} className="fill-current text-[#702D36]" />
                  <span>3D Intro</span>
                </button>
              )}
            </div>
          </FadeIn>

          <FadeIn delay={0.15} y={40} className="mt-4 md:mt-6">
            <h1 className="font-serif uppercase tracking-tight text-[#242321] text-[clamp(2.5rem,6.2vw,6.2rem)] leading-[0.95] font-bold">
              {content.name}
            </h1>
          </FadeIn>

          <FadeIn delay={0.3} className="mt-4 md:mt-6">
            <blockquote className="font-serif italic text-[#702D36] text-[clamp(1.4rem,2.5vw,2.4rem)] leading-snug font-medium">
              &ldquo;{content.heroHeadline}&rdquo;
            </blockquote>
          </FadeIn>

          <FadeIn delay={0.45} className="mt-4 md:mt-6">
            <p className="font-light text-[#85817A] text-base md:text-lg max-w-[520px] leading-relaxed">
              {content.heroSupportingText}
            </p>

            <div className="flex items-center gap-2 mt-4 text-xs tracking-wider uppercase font-medium text-[#242321]/70">
              <MapPin size={15} className="text-[#B59A69] shrink-0" />
              <span>{content.location}</span>
            </div>
          </FadeIn>

          {/* CTA Buttons & Literary Works Indicator */}
          <FadeIn delay={0.6} className="mt-8 md:mt-10 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3 md:gap-4">
              <PrimaryButton href="#book">Explore Published Works</PrimaryButton>
              <GhostButton href="#about">About Me</GhostButton>
              <GhostButton href="#connect">Connect With Me</GhostButton>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#85817A] mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B59A69]" />
              <span>Author of <em>600 Seconds of Zugzwang</em> &amp; <em>It Costs a Life</em></span>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: 3D Chess Studio Composition */}
        <div className="w-full relative flex items-center justify-center">
          <FadeIn delay={0.4} className="w-full max-w-[560px] aspect-[4/5] rounded-[32px] overflow-hidden bg-gradient-to-b from-[#242321] to-[#161514] border border-[#B59A69]/30 shadow-2xl relative">
            <Suspense fallback={<ChessStaticFallback label="Sculptural King & Ivory Composition" />}>
              <HeroChessCanvas />
            </Suspense>

            {/* Subtle Studio Badge */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#161514]/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-[#B59A69]/20 flex items-center justify-between text-xs pointer-events-none">
              <span className="font-serif text-[#FAF8F3] tracking-wide font-medium">The King in Zugzwang</span>
              <span className="font-mono text-[10px] text-[#B59A69] uppercase tracking-wider">3D Studio Stage</span>
            </div>
          </FadeIn>
        </div>

      </div>

      {/* Bottom Center: Animated Scroll Indicator */}
      <div className="w-full flex justify-center pt-8 z-10">
        <a href="#about" aria-label="Scroll to about section" className="flex flex-col items-center gap-2 text-xs uppercase tracking-widest text-[#85817A] hover:text-[#702D36] transition-colors">
          <span>Scroll</span>
          <div className="w-5 h-8 rounded-full border border-[#85817A]/50 flex justify-center p-1">
            <span className="w-1 h-2 bg-[#B59A69] rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
