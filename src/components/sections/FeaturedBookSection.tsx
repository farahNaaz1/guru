import React, { useState, useEffect } from 'react';
import {
  RotateCw,
  ExternalLink,
  Bookmark,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { content } from '../../data/content';
import { FadeIn } from '../shared/FadeIn';
import { SectionLabel } from '../shared/SectionLabel';
import { PrimaryButton, GhostButton } from '../shared/Buttons';

interface FeaturedBookSectionProps {
  selectedWork?: 'novel' | 'shortStory';
  onSelectWork?: (work: 'novel' | 'shortStory') => void;
}

export const FeaturedBookSection: React.FC<FeaturedBookSectionProps> = ({
  selectedWork: controlledWork,
  onSelectWork,
}) => {
  const [internalWork, setInternalWork] = useState<'novel' | 'shortStory'>('novel');
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeTab, setActiveTab] = useState<'synopsis' | 'blurb' | 'details'>('synopsis');

  // Synchronize controlled and uncontrolled selected work
  const currentWork = controlledWork !== undefined ? controlledWork : internalWork;
  const setWork = (work: 'novel' | 'shortStory') => {
    if (onSelectWork) {
      onSelectWork(work);
    } else {
      setInternalWork(work);
    }
  };

  const novel = content.novel;
  const shortStory = content.shortStory;

  // Reset flip when switching books
  useEffect(() => {
    setIsFlipped(false);
    setActiveTab('synopsis');
  }, [currentWork]);

  // Filter active purchase links
  const activePurchaseLinks = novel.purchaseLinks.filter(
    (link) => link.url && link.url.trim().length > 0
  );

  return (
    <section
      id="book"
      className="relative bg-[#FAF8F3] text-[#242321] py-20 md:py-32 overflow-hidden border-t border-[#242321]/10"
    >
      {/* Background Decorative Ambient Warm Glow - Ivory/Gold Theme (No Black Background) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[#702D36]/5 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#B59A69]/8 blur-[130px]" />
        <div className="absolute inset-0 bg-chess-pattern opacity-5" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <FadeIn delay={0}>
            <SectionLabel>Literary Publications</SectionLabel>
          </FadeIn>
          <FadeIn delay={0.15}>
            <h2 className="font-serif text-3xl md:text-6xl font-bold text-[#242321] mt-3">
              Published Works
            </h2>
          </FadeIn>
          <FadeIn delay={0.25}>
            <p className="font-serif italic text-base md:text-xl text-[#702D36] mt-2 max-w-xl">
              Stories examining the decisive crossroads where human choices, psychology, and consequences collide.
            </p>
          </FadeIn>

          {/* Dual-Work Selector Bar - Light Editorial Aesthetic */}
          <FadeIn delay={0.35} className="mt-8">
            <div className="inline-flex p-1.5 rounded-2xl bg-[#F2EFE8] border border-[#B59A69]/40 shadow-sm">
              <button
                onClick={() => setWork('novel')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs md:text-sm font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  currentWork === 'novel'
                    ? 'bg-[#702D36] text-[#FAF8F3] font-bold shadow-md scale-[1.02]'
                    : 'text-[#242321]/80 hover:text-[#242321] hover:bg-white/60'
                }`}
              >
                <BookOpen size={15} />
                <span>600 Seconds of Zugzwang</span>
                <span className={`hidden sm:inline-block text-[10px] px-2 py-0.5 rounded font-sans normal-case ${
                  currentWork === 'novel' ? 'bg-black/20 text-[#FAF8F3]' : 'bg-black/5 text-[#242321]/70'
                }`}>
                  Debut Novel
                </span>
              </button>

              <button
                onClick={() => setWork('shortStory')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs md:text-sm font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  currentWork === 'shortStory'
                    ? 'bg-[#702D36] text-[#FAF8F3] font-bold shadow-md scale-[1.02]'
                    : 'text-[#242321]/80 hover:text-[#242321] hover:bg-white/60'
                }`}
              >
                <Sparkles size={15} />
                <span>It Costs a Life</span>
                <span className={`hidden sm:inline-block text-[10px] px-2 py-0.5 rounded font-sans normal-case ${
                  currentWork === 'shortStory' ? 'bg-black/20 text-[#FAF8F3]' : 'bg-black/5 text-[#242321]/70'
                }`}>
                  Short Story
                </span>
              </button>
            </div>
          </FadeIn>
        </div>

        {/* =========================================================================
            VIEW 1: DEBUT NOVEL (600 SECONDS OF ZUGZWANG - 3D HARDCOVER WITH FLIP)
           ========================================================================= */}
        {currentWork === 'novel' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* LEFT COLUMN: 3D Hardcover Book Model with 3D Flip (No Black Background) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <FadeIn delay={0.2} className="w-full max-w-[380px] md:max-w-[420px]">
                
                {/* 3D Perspective Stage on Clean Light Background */}
                <div 
                  className="w-full flex justify-center py-6 cursor-pointer select-none [perspective:1400px]"
                  onClick={() => setIsFlipped(!isFlipped)}
                  title="Click book to flip between Front and Back Cover in 3D"
                >
                  {/* 3D Rotating Book Object */}
                  <div
                    className="relative w-[280px] sm:w-[320px] aspect-[1/1.55] transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] [transform-style:preserve-3d] group"
                    style={{
                      transform: isFlipped
                        ? 'rotateY(180deg) rotateX(4deg)'
                        : 'rotateY(-10deg) rotateX(5deg)',
                    }}
                  >
                    {/* --- FRONT COVER FACE (Light Background Base, No Black) --- */}
                    <div
                      className="absolute inset-0 rounded-r-xl rounded-l-sm overflow-hidden shadow-[0_20px_50px_-10px_rgba(36,35,33,0.35)] border border-[#242321]/15 bg-[#FAF8F3] [backface-visibility:hidden] z-20 flex items-center justify-center"
                      style={{ transform: 'translateZ(10px)' }}
                    >
                      <img
                        src={novel.coverSrc || '/images/book-cover-front.jpg'}
                        alt={`${novel.title} Front Cover`}
                        className="w-full h-full object-contain select-none"
                      />

                      {/* Hardcover Spine Crease / Hinge Lighting */}
                      <div className="absolute top-0 left-0 bottom-0 w-6 bg-gradient-to-r from-black/40 via-black/10 to-transparent pointer-events-none" />
                      <div className="absolute top-0 left-6 bottom-0 w-[1px] bg-white/40 pointer-events-none" />

                      {/* Sheen Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25 opacity-70 pointer-events-none group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* --- BACK COVER FACE (Light Background Base, Authentic Cover Art) --- */}
                    <div
                      className="absolute inset-0 rounded-l-xl rounded-r-sm overflow-hidden shadow-[0_20px_50px_-10px_rgba(36,35,33,0.35)] border border-[#242321]/15 bg-[#FAF8F3] [backface-visibility:hidden] z-10 flex items-center justify-center"
                      style={{ transform: 'rotateY(180deg) translateZ(10px)' }}
                    >
                      <img
                        src={novel.backCoverSrc || '/images/book-cover-back.jpg'}
                        alt={`${novel.title} Back Cover`}
                        className="w-full h-full object-contain select-none"
                      />

                      {/* Hardcover Spine Crease on Back */}
                      <div className="absolute top-0 right-0 bottom-0 w-6 bg-gradient-to-l from-black/40 via-black/10 to-transparent pointer-events-none" />
                      <div className="absolute top-0 right-6 bottom-0 w-[1px] bg-white/40 pointer-events-none" />

                      {/* Sheen */}
                      <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/10 to-white/25 opacity-70 pointer-events-none" />
                    </div>

                    {/* --- 3D BOOK SPINE (Left Edge) --- */}
                    <div
                      className="absolute top-0 bottom-0 left-0 w-[20px] bg-gradient-to-b from-[#8B1E2B] via-[#702D36] to-[#4A141A] origin-left border-r border-[#FAF8F3]/20 flex items-center justify-center shadow-inner"
                      style={{
                        transform: 'rotateY(-90deg) translateZ(0px)',
                      }}
                    >
                      <span
                        className="font-serif text-[10px] uppercase tracking-[0.25em] text-[#FAF8F3] whitespace-nowrap rotate-90 font-bold"
                        style={{ writingMode: 'vertical-rl' }}
                      >
                        600 SECONDS OF ZUGZWANG
                      </span>
                    </div>

                    {/* --- 3D PAGES BLOCK (Right Edge) --- */}
                    <div
                      className="absolute top-1 bottom-1 right-0 w-[18px] bg-[#FAF8F3] origin-right shadow-md border-l border-black/15"
                      style={{
                        transform: 'rotateY(90deg) translateZ(0px)',
                        backgroundImage: 'repeating-linear-gradient(to bottom, #FAF8F3 0px, #FAF8F3 2px, #E5E0D5 2px, #E5E0D5 4px)',
                      }}
                    />

                    {/* --- 3D PAGES BLOCK (Bottom Edge) --- */}
                    <div
                      className="absolute left-1 right-1 bottom-0 h-[18px] bg-[#FAF8F3] origin-bottom shadow-md border-t border-black/15"
                      style={{
                        transform: 'rotateX(-90deg) translateZ(0px)',
                        backgroundImage: 'repeating-linear-gradient(to right, #FAF8F3 0px, #FAF8F3 2px, #E5E0D5 2px, #E5E0D5 4px)',
                      }}
                    />
                  </div>
                </div>

                {/* 3D Flip Control Buttons */}
                <div className="mt-4 flex flex-col items-center gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsFlipped(false)}
                      className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        !isFlipped
                          ? 'bg-[#702D36] text-[#FAF8F3] font-bold shadow-md'
                          : 'bg-[#F2EFE8] text-[#242321] hover:bg-[#EAE6DE]'
                      }`}
                    >
                      Front Cover
                    </button>
                    <button
                      onClick={() => setIsFlipped(true)}
                      className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        isFlipped
                          ? 'bg-[#702D36] text-[#FAF8F3] font-bold shadow-md'
                          : 'bg-[#F2EFE8] text-[#242321] hover:bg-[#EAE6DE]'
                      }`}
                    >
                      <RotateCw size={12} className={isFlipped ? 'rotate-180 transition-transform' : ''} />
                      <span>Back Cover (3D Flip)</span>
                    </button>
                  </div>
                  <span className="text-[11px] text-[#85817A] font-mono tracking-wider">
                    Click book directly to flip in 3D
                  </span>
                </div>
              </FadeIn>
            </div>

            {/* RIGHT COLUMN: Novel Details & Story Blurb */}
            <div className="lg:col-span-7 flex flex-col">
              
              <FadeIn delay={0.1}>
                <div className="flex items-center gap-2 text-xs font-mono text-[#702D36] uppercase tracking-widest mb-2 font-semibold">
                  <Bookmark size={14} />
                  <span>Debut Novel · Sports Fiction</span>
                </div>
                <h3 className="font-serif text-3xl md:text-5xl font-bold text-[#242321] leading-[1.05] mb-3">
                  {novel.title}
                </h3>
                <p className="font-serif italic text-lg text-[#702D36]">
                  &ldquo;{novel.tagline}&rdquo;
                </p>
              </FadeIn>

              {/* Interactive Tab Selector - Light Theme */}
              <FadeIn delay={0.2} className="my-6">
                <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-[#F2EFE8] border border-[#242321]/10 w-fit shadow-sm">
                  <button
                    onClick={() => {
                      setActiveTab('synopsis');
                      setIsFlipped(false);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      activeTab === 'synopsis'
                        ? 'bg-[#702D36] text-[#FAF8F3] font-bold shadow-sm'
                        : 'text-[#242321]/80 hover:text-[#242321]'
                    }`}
                  >
                    Synopsis
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('blurb');
                      setIsFlipped(true); // Auto-flip 3D book to show the printed back cover!
                    }}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      activeTab === 'blurb'
                        ? 'bg-[#702D36] text-[#FAF8F3] font-bold shadow-sm'
                        : 'text-[#242321]/80 hover:text-[#242321]'
                    }`}
                  >
                    <RotateCw size={12} />
                    <span>Back Cover Blurb</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('details')}
                    className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      activeTab === 'details'
                        ? 'bg-[#702D36] text-[#FAF8F3] font-bold shadow-sm'
                        : 'text-[#242321]/80 hover:text-[#242321]'
                    }`}
                  >
                    Publication Details
                  </button>
                </div>
              </FadeIn>

              {/* Dynamic Content Panel */}
              <FadeIn delay={0.3} className="min-h-[220px]">
                {activeTab === 'synopsis' && (
                  <div className="space-y-4">
                    <p className="font-light text-base md:text-lg text-[#242321]/90 leading-relaxed">
                      {novel.description}
                    </p>
                    <blockquote className="border-l-2 border-[#702D36] pl-4 py-1 italic font-serif text-lg text-[#702D36]">
                      &ldquo;{novel.tagline}&rdquo;
                    </blockquote>
                    <p className="font-light text-sm text-[#85817A] leading-relaxed">
                      In chess, <em>Zugzwang</em> defines a devastating position where any move a player makes will irreparably weaken their position. In human life, it mirrors the decisive crossroads where societal expectations clash with raw ambition.
                    </p>
                  </div>
                )}

                {activeTab === 'blurb' && (
                  <div className="p-6 md:p-8 rounded-2xl bg-[#F2EFE8] border border-[#B59A69]/40 space-y-4 shadow-sm">
                    <div className="flex items-center justify-between pb-3 border-b border-[#242321]/10">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#702D36] font-semibold">
                        Printed Back-Cover Story Blurb
                      </span>
                      <span className="text-[11px] font-mono text-[#85817A]">
                        ISBN: {novel.isbn}
                      </span>
                    </div>

                    {/* Back Cover Headline */}
                    <div className="text-center py-2 border-b border-[#242321]/10">
                      <p className="font-serif italic text-lg md:text-xl text-[#702D36] leading-snug font-medium">
                        65 years of struggle. 64 squares of freedom. 600 seconds to save what matters.
                      </p>
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#85817A] block mt-1">
                        A Novel of Choice and Sacrifice
                      </span>
                    </div>

                    <div className="font-light text-sm md:text-base text-[#242321]/90 leading-relaxed space-y-3 pt-2">
                      <p>
                        She spent a lifetime fighting for the right to choose her own path. Now, one move away from chess history, life forces <strong className="text-[#242321] font-semibold">Thilagam Ammal</strong> into the ultimate <em>zugzwang</em> &mdash; where she must move, yet cannot.
                      </p>
                      <p>
                        At seventy-three, in the final game of the World Chess Championship, she is moments away from making the winning move. Then everything turns against her: fate, time, even her own body.
                      </p>
                      <p>
                        Yet a companion who has been with her since her first breath refuses to let go. It cannot change the present or promise her a future. All it has left is a lifetime of memories &mdash; and perhaps 600 seconds.
                      </p>
                      <p>
                        From the dusty streets of Madurai to the pinnacle of world chess, a hidden lifetime unfolds: of forbidden games, quiet rebellions, love, sacrifice, and choices that shaped far more lives than her own.
                      </p>
                      <p className="italic font-serif text-[#702D36] text-base font-medium">
                        Every victory came at a price, and not every price was hers alone to pay.
                      </p>
                      <p className="font-serif font-bold text-base md:text-lg text-[#242321] pt-1">
                        When the body surrenders, what is still worth saving?
                      </p>
                    </div>

                    {/* About the Author box from back cover */}
                    <div className="mt-4 pt-4 border-t border-[#242321]/10 flex flex-col sm:flex-row items-center gap-4 bg-[#FAF8F3] p-4 rounded-xl border border-[#242321]/10">
                      <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border border-[#B59A69]/40">
                        <img src="/images/author-portrait-studio.jpg" alt={content.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col text-center sm:text-left">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#702D36] font-semibold">About the Author (from Back Cover)</span>
                        <span className="font-serif font-bold text-sm text-[#242321]">{content.name}</span>
                        <p className="text-xs text-[#85817A] mt-0.5 leading-normal">
                          A former banker, copywriter and chess coach, Guru Bakyesvara Pandiyan brings together his fascination with chess, philosophy and human nature through storytelling. Based in Madurai, India, he explores the questions that lie beneath everyday human existence.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'details' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 rounded-2xl bg-[#F2EFE8] border border-[#242321]/10 shadow-sm">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#85817A] block">
                        Title
                      </span>
                      <span className="font-serif text-base font-bold text-[#242321]">
                        {novel.title}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#85817A] block">
                        Author
                      </span>
                      <span className="font-serif text-base font-bold text-[#242321]">
                        {content.name}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#85817A] block">
                        Publisher
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#702D36]">
                        {novel.publisher}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#85817A] block">
                        ISBN
                      </span>
                      <span className="font-mono text-sm text-[#242321]">
                        {novel.isbn}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#85817A] block">
                        Genre &amp; Classification
                      </span>
                      <span className="font-mono text-sm text-[#242321]">
                        {novel.category}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#85817A] block">
                        Publisher Portal
                      </span>
                      <a
                        href="https://www.literairemilestone.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-[#702D36] hover:underline flex items-center gap-1 mt-0.5"
                      >
                        <span>literairemilestone.com</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                )}
              </FadeIn>

              {/* Core Theme Chips */}
              <FadeIn delay={0.4} className="mt-8 mb-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#85817A] mr-2">
                    Themes:
                  </span>
                  {novel.themes.map((theme) => (
                    <span
                      key={theme}
                      className="px-4 py-1.5 rounded-full text-xs uppercase tracking-wider font-medium bg-[#FAF8F3] border border-[#B59A69]/40 text-[#242321] shadow-sm"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </FadeIn>

              {/* Purchase / Acquisition Actions */}
              <FadeIn delay={0.5}>
                <div className="flex flex-wrap items-center gap-4">
                  {activePurchaseLinks.length > 0 ? (
                    activePurchaseLinks.map((link) => (
                      <PrimaryButton
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Buy on {link.label}
                      </PrimaryButton>
                    ))
                  ) : (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      <span className="inline-block py-2.5 px-5 rounded-full bg-[#F2EFE8] border border-[#B59A69]/40 text-xs font-mono uppercase tracking-widest text-[#702D36] font-semibold">
                        Purchase Links Coming Soon
                      </span>
                      <a
                        href="#connect"
                        className="text-xs uppercase font-mono tracking-wider text-[#242321]/80 hover:text-[#702D36] transition-colors underline underline-offset-4"
                      >
                        Inquire directly with the author &rarr;
                      </a>
                    </div>
                  )}
                </div>
              </FadeIn>

            </div>

          </div>
        )}

        {/* =========================================================================
            VIEW 2: PUBLISHED SHORT STORY (IT COSTS A LIFE - 3D BOOK PRESENTATION)
           ========================================================================= */}
        {currentWork === 'shortStory' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* LEFT COLUMN: 3D Hardcover Book Model for It Costs a Life (No Black Background) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <FadeIn delay={0.2} className="w-full max-w-[380px] md:max-w-[420px]">
                
                {/* 3D Perspective Stage on Clean Light Background */}
                <div className="w-full flex justify-center py-6 select-none [perspective:1400px]">
                  {/* 3D Angled Book Mockup */}
                  <div
                    className="relative w-[280px] sm:w-[320px] aspect-[1/1.55] transition-transform duration-500 ease-out group"
                    style={{
                      transform: 'rotateY(-8deg) rotateX(4deg)',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Front Cover Face (Light Background Base, No Black) */}
                    <div
                      className="absolute inset-0 rounded-r-xl rounded-l-sm overflow-hidden shadow-[0_20px_50px_-10px_rgba(36,35,33,0.35)] border border-[#242321]/15 bg-[#FAF8F3] flex items-center justify-center"
                      style={{ transform: 'translateZ(10px)' }}
                    >
                      <img
                        src={shortStory.coverSrc}
                        alt={`${shortStory.title} Cover`}
                        className="w-full h-full object-contain select-none"
                      />

                      {/* Hardcover Spine Crease / Hinge Lighting */}
                      <div className="absolute top-0 left-0 bottom-0 w-6 bg-gradient-to-r from-black/40 via-black/10 to-transparent pointer-events-none" />
                      <div className="absolute top-0 left-6 bottom-0 w-[1px] bg-white/40 pointer-events-none" />

                      {/* Sheen Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25 opacity-70 pointer-events-none group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Book Spine (Left Edge) */}
                    <div
                      className="absolute top-0 bottom-0 left-0 w-[18px] bg-gradient-to-b from-[#b45309] via-[#92400e] to-[#78350f] origin-left border-r border-[#FAF8F3]/20 flex items-center justify-center shadow-inner"
                      style={{
                        transform: 'rotateY(-90deg) translateZ(0px)',
                      }}
                    >
                      <span
                        className="font-serif text-[10px] uppercase tracking-[0.25em] text-[#FAF8F3] whitespace-nowrap rotate-90 font-bold"
                        style={{ writingMode: 'vertical-rl' }}
                      >
                        IT COSTS A LIFE
                      </span>
                    </div>

                    {/* Pages Block (Right Edge) */}
                    <div
                      className="absolute top-1 bottom-1 right-0 w-[16px] bg-[#FAF8F3] origin-right shadow-md border-l border-black/15"
                      style={{
                        transform: 'rotateY(90deg) translateZ(0px)',
                        backgroundImage: 'repeating-linear-gradient(to bottom, #FAF8F3 0px, #FAF8F3 2px, #E5E0D5 2px, #E5E0D5 4px)',
                      }}
                    />

                    {/* Pages Block (Bottom Edge) */}
                    <div
                      className="absolute left-1 right-1 bottom-0 h-[16px] bg-[#FAF8F3] origin-bottom shadow-md border-t border-black/15"
                      style={{
                        transform: 'rotateX(-90deg) translateZ(0px)',
                        backgroundImage: 'repeating-linear-gradient(to right, #FAF8F3 0px, #FAF8F3 2px, #E5E0D5 2px, #E5E0D5 4px)',
                      }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-col items-center text-center">
                  <span className="text-xs font-mono text-[#702D36] uppercase tracking-wider font-semibold">
                    Published Short Story · 3D Presentation
                  </span>
                  <span className="text-[11px] text-[#85817A] mt-1">
                    Written by Guru Bakyesvara Pandiyan
                  </span>
                </div>
              </FadeIn>
            </div>

            {/* RIGHT COLUMN: Short Story Details */}
            <div className="lg:col-span-7 flex flex-col">
              
              <FadeIn delay={0.1}>
                <div className="flex items-center gap-2 text-xs font-mono text-[#702D36] bg-[#702D36]/10 px-3 py-1 rounded-full border border-[#702D36]/30 uppercase tracking-widest mb-3 w-fit font-semibold">
                  <Sparkles size={14} className="text-[#B59A69]" />
                  <span>Cautionary Psychological Fiction</span>
                </div>

                <h3 className="font-serif text-3xl md:text-5xl font-bold text-[#242321] leading-[1.05] mb-2">
                  {shortStory.title}
                </h3>

                <p className="font-serif italic text-lg md:text-2xl text-[#702D36] mb-6 font-medium">
                  &ldquo;{shortStory.tagline}&rdquo;
                </p>
              </FadeIn>

              {/* Story Overview & Synopsis */}
              <FadeIn delay={0.2} className="space-y-4">
                <p className="font-light text-base md:text-lg text-[#242321]/90 leading-relaxed">
                  {shortStory.description}
                </p>

                <div className="p-5 md:p-6 rounded-2xl bg-[#F2EFE8] border border-[#B59A69]/40 space-y-3 shadow-sm">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#702D36] font-semibold block">
                    Core Narrative Focus
                  </span>
                  <p className="font-light text-sm text-[#242321]/80 leading-relaxed">
                    A father, a child, and an open road. In an instant, the urge to overtake becomes a battle against catastrophe. Through intimate emotional realism, the story exposes the razor-thin margin between safety and tragedy, demonstrating how an impulse of seconds forces an eternity of reckoning.
                  </p>
                </div>
              </FadeIn>

              {/* Theme Chips */}
              <FadeIn delay={0.3} className="mt-6 mb-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#85817A] mr-2">
                    Key Themes:
                  </span>
                  {shortStory.themes.map((theme) => (
                    <span
                      key={theme}
                      className="px-4 py-1.5 rounded-full text-xs uppercase tracking-wider font-medium bg-[#FAF8F3] border border-[#B59A69]/40 text-[#242321] shadow-sm"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </FadeIn>

              {/* CTA & Goodreads Profile Actions */}
              <FadeIn delay={0.4}>
                <div className="flex flex-wrap items-center gap-4">
                  <PrimaryButton
                    href={shortStory.goodreadsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="flex items-center gap-2">
                      <Bookmark size={15} />
                      Goodreads Profile
                      <ExternalLink size={13} />
                    </span>
                  </PrimaryButton>

                  <GhostButton
                    href="#connect"
                  >
                    Inquire Story Rights
                  </GhostButton>
                </div>
              </FadeIn>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default FeaturedBookSection;