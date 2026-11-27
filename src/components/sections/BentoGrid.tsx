import React, { useState, Suspense, lazy } from 'react';
import {
  Atom,
  Landmark,
  BookOpen,
  Users,
  Brain,
  Lightbulb,
  GitFork,
  Instagram,
  Linkedin,
  Facebook,
  Mail,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { content } from '../../data/content';
import { FadeIn } from '../shared/FadeIn';
import { SectionLabel } from '../shared/SectionLabel';
import { PrimaryButton } from '../shared/Buttons';
import { ChessStaticFallback } from '../3d/ChessStaticFallback';
import { useIsMobile } from '../../hooks/useIsMobile';

const BentoChessCanvas = lazy(() => import('../3d/BentoChessCanvas'));

const iconMap = {
  Atom,
  Landmark,
  BookOpen,
  Users,
  Brain,
  Lightbulb,
  GitFork,
};

interface BentoGridProps {
  onSelectBook?: (work: 'novel' | 'shortStory') => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ onSelectBook }) => {
  const isMobile = useIsMobile();
  const [activeInterest, setActiveInterest] = useState<string>(content.interests[0].name);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleOpenBook = (book: 'novel' | 'shortStory') => {
    if (onSelectBook) {
      onSelectBook(book);
    } else {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(content.contactEmail);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2200);
  };

  const selectedInterestObj = content.interests.find((i) => i.name === activeInterest) || content.interests[0];
  const SelectedIcon = iconMap[selectedInterestObj.iconName];

  return (
    <section id="about" className="py-24 md:py-32 bg-[#F2EFE8] relative overflow-hidden">
      {/* Decorative Subtle Chess Rank Markers along section side */}
      <div className="absolute right-4 top-1/4 hidden lg:flex flex-col gap-8 text-[10px] font-mono text-[#85817A]/40 select-none pointer-events-none">
        <span>RANK 8</span>
        <span>RANK 7</span>
        <span>RANK 6</span>
        <span>RANK 5</span>
        <span>RANK 4</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <FadeIn>
            <SectionLabel>Portfolio Matrix</SectionLabel>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#242321] mt-3">
              Dimensions of Discipline &amp; Purpose
            </h2>
            <p className="font-light text-sm md:text-base text-[#85817A] max-w-xl mt-3">
              A cohesive synthesis of nearly two decades spanning strategic banking analysis, high-conversion copywriting, and competitive chess pedagogy.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="shrink-0">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#B59A69]/40 bg-[#FAF8F3] text-xs font-mono text-[#702D36]">
              <span className="w-2 h-2 rounded-full bg-[#702D36] animate-pulse" />
              <span>Chess × Literature × Psychology</span>
            </div>
          </FadeIn>
        </div>

        {/* 12-Column Cohesive Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* =========================================================
              CARD 1: Author Profile & Portrait (lg: col-span-5)
             ========================================================= */}
          <div className="card lg:col-span-5 p-6 md:p-8 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 relative group">
            {/* Chess Coordinate Accent */}
            <span className="absolute top-3 right-4 font-mono text-[10px] text-[#85817A]/50">SQ: E1</span>

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#242321]/10">
                <span className="text-[11px] font-mono tracking-widest uppercase text-[#85817A]">01 / Identity</span>
                <span className="text-xs uppercase tracking-wider text-[#B59A69] font-semibold">Author Profile</span>
              </div>

              {/* Author Portrait Frame - Completely clean without text overlays */}
              <div className="mt-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="relative w-36 h-36 sm:w-40 sm:h-40 shrink-0 rounded-2xl overflow-hidden border-2 border-[#B59A69]/50 shadow-md bg-[#242321]">
                  <img
                    src={content.portraitSrc || '/images/author-portrait-studio.jpg'}
                    alt={content.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col text-center sm:text-left">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#702D36] font-semibold">
                    Indian Author &amp; Coach
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#242321] mt-1 leading-snug">
                    {content.name}
                  </h3>
                  <p className="text-xs text-[#85817A] mt-1 font-medium">
                    {content.identity}
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-3 text-xs text-[#85817A]">
                    <MapPin size={13} className="text-[#B59A69] shrink-0" />
                    <span>{content.location}</span>
                  </div>
                </div>
              </div>

              <p className="font-light text-xs md:text-sm text-[#85817A] leading-relaxed mt-6">
                Exploring human behaviour, strategic decision-making, and the quiet resilience demanded when pursuing ambitions against societal expectations.
              </p>
            </div>

            <div className="pt-5 mt-6 border-t border-[#242321]/10 flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#85817A]">Madurai Cultural Heritage</span>
              <a href="#connect" className="text-xs font-mono text-[#702D36] hover:text-[#B59A69] uppercase tracking-wider font-semibold">
                Direct Inquiries &rarr;
              </a>
            </div>
          </div>

          {/* =========================================================
              CARD 2: Professional Trajectory & Milestones (lg: col-span-7)
             ========================================================= */}
          <div id="journey" className="card lg:col-span-7 p-6 md:p-8 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 relative">
            <span className="absolute top-3 right-4 font-mono text-[10px] text-[#85817A]/50">SQ: F2-F4</span>

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#242321]/10">
                <span className="text-[11px] font-mono tracking-widest uppercase text-[#85817A]">02 / Trajectory</span>
                <span className="text-xs uppercase tracking-wider text-[#702D36] font-semibold">Career Milestones</span>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#242321] mt-4 mb-6">
                Professional Journey
              </h3>

              {/* Vertical Chess Progression Timeline */}
              <div className="space-y-6 relative pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#702D36] via-[#B59A69] to-[#242321]">
                {content.milestones.map((m) => (
                  <div key={m.role} className="relative">
                    {/* Chess progression pin */}
                    <span className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#FAF8F3] border-2 border-[#702D36] ring-2 ring-[#702D36]/20 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#702D36]" />
                    </span>

                    <div className="flex flex-col">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-serif font-bold text-lg text-[#242321]">{m.role}</span>
                        <span className="text-[11px] font-mono text-[#702D36] uppercase tracking-wider font-semibold bg-[#702D36]/10 px-2.5 py-0.5 rounded-md">
                          {m.duration}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm text-[#85817A] leading-relaxed mt-1.5">
                        {m.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-[#242321]/10 flex items-center justify-between text-xs text-[#85817A]">
              <span className="font-mono text-[11px]">8+ Yrs Banking · 8+ Yrs Copywriting</span>
              <span className="text-[#B59A69] font-serif italic">Analytical Rigor Meets Narrative Art</span>
            </div>
          </div>

          {/* =========================================================
              CARD 3: Chess & Tactical Mind (lg: col-span-7)
             ========================================================= */}
          <div className="card lg:col-span-7 p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center hover:-translate-y-1 transition-all duration-300 relative">
            <span className="absolute top-3 right-4 font-mono text-[10px] text-[#85817A]/50">SQ: C3-D5</span>

            <div className="w-full md:w-1/2 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#242321]/10">
                  <span className="text-[11px] font-mono tracking-widest uppercase text-[#85817A]">03 / Tactical Mind</span>
                  <span className="text-xs uppercase tracking-wider text-[#B59A69] font-semibold">Game Theory</span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#242321] mt-4">
                  Chess &amp; Strategy
                </h3>

                <p className="font-light text-xs md:text-sm text-[#85817A] leading-relaxed mt-3">
                  As a passionate chess player and coach who has taught students of diverse age cohorts, he explores how strategic tension, time pressure, and emotional composure govern every critical choice.
                </p>

                <blockquote className="border-l-2 border-[#702D36] pl-3 mt-4 text-xs italic font-serif text-[#242321]">
                  &ldquo;In chess as in life, strategy is the study of how human character behaves when every available move changes the game.&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#242321]/10 flex items-center justify-between text-xs text-[#85817A]">
                <span className="font-mono text-[11px]">Madurai Chess Academy</span>
                <a href="#connect" className="text-[#702D36] hover:text-[#B59A69] font-mono uppercase tracking-wider font-semibold">
                  Coaching Masterclasses &rarr;
                </a>
              </div>
            </div>

            {/* 3D Canvas or Optimized Fallback on Mobile */}
            <div className="w-full md:w-1/2 aspect-square md:h-[280px] rounded-2xl overflow-hidden bg-[#1A1918] border border-[#B59A69]/30 relative shadow-inner">
              {isMobile ? (
                <ChessStaticFallback label="Tactical Chessboard Perspective" />
              ) : (
                <Suspense fallback={<ChessStaticFallback label="Tactical Arrangement Loading..." />}>
                  <BentoChessCanvas />
                </Suspense>
              )}
            </div>
          </div>

          {/* =========================================================
              CARD 4: Published Works & Literary Titles (lg: col-span-5)
             ========================================================= */}
          <div className="card lg:col-span-5 p-6 md:p-8 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 relative group">
            <span className="absolute top-3 right-4 font-mono text-[10px] text-[#85817A]/50">SQ: H8</span>

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#242321]/10">
                <span className="text-[11px] font-mono tracking-widest uppercase text-[#85817A]">04 / Published Works</span>
                <span className="text-xs uppercase tracking-wider text-[#702D36] font-semibold">Novel &amp; Short Story</span>
              </div>

              {/* Dual Work Mini Showcase - Clickable & Interactive */}
              <div className="mt-4 grid grid-cols-2 gap-3.5">
                {/* Work 1: 600 Seconds of Zugzwang */}
                <button
                  type="button"
                  onClick={() => handleOpenBook('novel')}
                  className="p-3 rounded-xl bg-[#FAF8F3] border border-[#B59A69]/40 shadow-sm flex flex-col justify-between group/w1 hover:border-[#702D36] hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#B59A69]"
                  title="Click to explore 600 Seconds of Zugzwang on this page below"
                >
                  <div className="relative aspect-[1/1.4] rounded-md overflow-hidden bg-transparent mb-2 shadow-md flex items-center justify-center border border-[#242321]/10">
                    <img
                      src={content.novel.coverSrc || '/images/book-cover-front.jpg'}
                      alt={content.novel.title}
                      className="w-full h-full object-contain group-hover/w1:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/w1:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-2 py-1 rounded bg-[#702D36] text-[#FAF8F3] font-mono text-[9px] uppercase tracking-wider font-bold shadow">
                        View Below ↓
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-[#B59A69] block font-semibold">
                      Debut Novel ↓
                    </span>
                    <h4 className="font-serif text-sm font-bold text-[#242321] leading-tight line-clamp-2">
                      {content.novel.title}
                    </h4>
                  </div>
                </button>

                {/* Work 2: It Costs a Life */}
                <button
                  type="button"
                  onClick={() => handleOpenBook('shortStory')}
                  className="p-3 rounded-xl bg-[#FAF8F3] border border-[#B59A69]/40 shadow-sm flex flex-col justify-between group/w2 hover:border-[#702D36] hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#702D36]"
                  title="Click to explore It Costs a Life on this page below"
                >
                  <div className="relative aspect-[1/1.4] rounded-md overflow-hidden bg-transparent mb-2 shadow-md flex items-center justify-center border border-[#242321]/10">
                    <img
                      src={content.shortStory.coverSrc}
                      alt={content.shortStory.title}
                      className="w-full h-full object-contain group-hover/w2:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/w2:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-2 py-1 rounded bg-[#702D36] text-[#FAF8F3] font-mono text-[9px] uppercase tracking-wider font-bold shadow">
                        View Below ↓
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-[#702D36] block font-semibold">
                      Short Story ↓
                    </span>
                    <h4 className="font-serif text-sm font-bold text-[#242321] leading-tight line-clamp-2">
                      {content.shortStory.title}
                    </h4>
                  </div>
                </button>
              </div>

              <p className="font-light text-xs md:text-sm text-[#85817A] leading-relaxed mt-4">
                Exploring ambition, decisive psychological crossroads, societal expectations, and the permanent gravity of human choices.
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-[#242321]/10 flex items-center justify-between">
              <PrimaryButton href="#book">Explore Published Works</PrimaryButton>
              <span className="text-[11px] font-mono text-[#85817A]">Sports &amp; Dramatic Fiction</span>
            </div>
          </div>

          {/* =========================================================
              CARD 5: 7 Intellectual Frameworks / Lenses (lg: col-span-6)
             ========================================================= */}
          <div className="card lg:col-span-6 p-6 md:p-8 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 relative">
            <span className="absolute top-3 right-4 font-mono text-[10px] text-[#85817A]/50">SQ: D4-E5</span>

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#242321]/10">
                <span className="text-[11px] font-mono tracking-widest uppercase text-[#85817A]">05 / Lenses</span>
                <span className="text-xs uppercase tracking-wider text-[#B59A69] font-semibold">Intellectual Disciplines</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-[#242321] mt-4">
                Analytical Frameworks
              </h3>
              <p className="font-light text-xs text-[#85817A] leading-relaxed mt-1 mb-4">
                Seven distinct lenses shaping his literary narratives, psychological insights, and copywriting strategies:
              </p>

              {/* Interactive Pill Chips */}
              <div className="flex flex-wrap gap-2 mb-4">
                {content.interests.map((interest) => {
                  const Icon = iconMap[interest.iconName];
                  const isSelected = activeInterest === interest.name;
                  return (
                    <button
                      key={interest.name}
                      onClick={() => setActiveInterest(interest.name)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-[#702D36] text-[#FAF8F3] shadow-sm scale-105'
                          : 'bg-[#FAF8F3] text-[#242321] border border-[#242321]/15 hover:border-[#B59A69]'
                      }`}
                    >
                      <Icon size={13} className={isSelected ? 'text-[#FAF8F3]' : 'text-[#B59A69]'} />
                      <span>{interest.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Interest Detail Box */}
              <div className="p-4 rounded-xl bg-[#FAF8F3] border border-[#B59A69]/30 flex items-start gap-3 shadow-sm">
                <span className="p-2 rounded-lg bg-[#702D36]/10 text-[#702D36] shrink-0 mt-0.5">
                  <SelectedIcon size={18} />
                </span>
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-sm text-[#242321]">
                    {selectedInterestObj.name}
                  </span>
                  <p className="text-xs text-[#85817A] leading-relaxed mt-0.5">
                    {selectedInterestObj.description}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-[#85817A] italic mt-4 pt-3 border-t border-[#242321]/10">
              Click any discipline above to inspect its foundational role in his strategic philosophy.
            </p>
          </div>

          {/* =========================================================
              CARD 6: Connect & Dialogue (lg: col-span-6)
             ========================================================= */}
          <div className="card card-dark lg:col-span-6 p-6 md:p-8 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 relative">
            <span className="absolute top-3 right-4 font-mono text-[10px] text-[#B59A69]/60">SQ: A1</span>

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#FAF8F3]/15">
                <span className="text-[11px] font-mono tracking-widest uppercase text-[#B59A69]">06 / Channels</span>
                <span className="text-xs uppercase tracking-wider text-[#FAF8F3]/70 font-semibold">Verified Dialogue</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-[#FAF8F3] mt-4">
                Connect With Me
              </h3>
              <p className="font-light text-xs text-[#FAF8F3]/70 leading-relaxed mt-1 mb-6">
                Direct correspondence for literary discussions, coaching inquiries, or copywriting engagements:
              </p>

              {/* Official Direct Email Tile */}
              <div className="p-4 rounded-2xl bg-[#FAF8F3]/10 border border-[#B59A69]/40 mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#B59A69]/20 text-[#B59A69] flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#B59A69]">Official Email</span>
                    <a
                      href={`mailto:${content.contactEmail}`}
                      className="font-mono text-xs sm:text-sm text-[#FAF8F3] hover:underline font-semibold"
                    >
                      {content.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <a
                    href={`mailto:${content.contactEmail}`}
                    className="px-3 py-1.5 rounded-lg bg-[#B59A69] hover:bg-[#CDB78C] text-[#161514] font-semibold text-xs uppercase tracking-wider transition-all"
                  >
                    Email
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-[#FAF8F3]/10 hover:bg-[#FAF8F3]/20 text-[#FAF8F3] transition-all cursor-pointer"
                    title="Copy Email Address"
                    aria-label="Copy Email Address"
                  >
                    {emailCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>

              {/* Social Channels: Instagram, LinkedIn, Facebook */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={content.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F3]/5 border border-[#FAF8F3]/10 hover:border-[#B59A69] transition-all group"
                  aria-label="Visit Instagram Profile"
                >
                  <div className="flex items-center gap-2">
                    <Instagram size={16} className="text-[#B59A69] group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-medium text-[#FAF8F3]">Instagram</span>
                  </div>
                  <ArrowUpRight size={13} className="text-[#85817A] group-hover:text-[#B59A69]" />
                </a>

                <a
                  href={content.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F3]/5 border border-[#FAF8F3]/10 hover:border-[#B59A69] transition-all group"
                  aria-label="Visit LinkedIn Profile"
                >
                  <div className="flex items-center gap-2">
                    <Linkedin size={16} className="text-[#B59A69] group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-medium text-[#FAF8F3]">LinkedIn</span>
                  </div>
                  <ArrowUpRight size={13} className="text-[#85817A] group-hover:text-[#B59A69]" />
                </a>

                <a
                  href={content.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F3]/5 border border-[#FAF8F3]/10 hover:border-[#B59A69] transition-all group"
                  aria-label="Visit Facebook Profile"
                >
                  <div className="flex items-center gap-2">
                    <Facebook size={16} className="text-[#B59A69] group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-medium text-[#FAF8F3]">Facebook</span>
                  </div>
                  <ArrowUpRight size={13} className="text-[#85817A] group-hover:text-[#B59A69]" />
                </a>
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-[#FAF8F3]/15 flex items-center justify-between text-xs text-[#85817A]">
              <span>Madurai, Tamil Nadu</span>
              <a href="#connect" className="text-[#B59A69] hover:underline uppercase tracking-wider font-mono text-[11px]">
                Full Contact Form &rarr;
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
