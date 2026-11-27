import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  BookOpen,
  Sparkles,
  ExternalLink,
  RotateCw,
  Bookmark,
} from 'lucide-react';
import { content } from '../../data/content';

interface BookDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBook?: 'novel' | 'shortStory';
}

export const BookDetailsModal: React.FC<BookDetailsModalProps> = ({
  isOpen,
  onClose,
  initialBook = 'novel',
}) => {
  const [selectedBook, setSelectedBook] = useState<'novel' | 'shortStory'>(initialBook);
  const [coverSide, setCoverSide] = useState<'front' | 'back'>('front');

  // Update selected book when modal opens with a new initialBook prop
  useEffect(() => {
    if (isOpen) {
      setSelectedBook(initialBook);
      setCoverSide('front');
    }
  }, [isOpen, initialBook]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isNovel = selectedBook === 'novel';
  const novel = content.novel;
  const shortStory = content.shortStory;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0d0c0b]/85 backdrop-blur-md cursor-pointer"
          aria-hidden="true"
        />

        {/* Modal Dialog Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative w-full max-w-5xl bg-[#1a1918] text-[#FAF8F3] rounded-[28px] md:rounded-[36px] border border-[#B59A69]/40 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.9)] overflow-hidden z-10 flex flex-col max-h-[92vh] my-auto"
        >
          {/* Top Bar */}
          <div className="px-6 py-4 md:px-8 md:py-5 border-b border-[#FAF8F3]/10 flex items-center justify-between bg-[#141312]/80 shrink-0">
            {/* Book Switcher Tabs inside Modal */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedBook('novel');
                  setCoverSide('front');
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  isNovel
                    ? 'bg-[#B59A69] text-[#141312] font-bold shadow'
                    : 'text-[#FAF8F3]/70 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10'
                }`}
              >
                <BookOpen size={14} />
                <span>600 Seconds of Zugzwang</span>
              </button>

              <button
                onClick={() => {
                  setSelectedBook('shortStory');
                  setCoverSide('front');
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  !isNovel
                    ? 'bg-[#702D36] text-[#FAF8F3] font-bold shadow border border-[#FAF8F3]/20'
                    : 'text-[#FAF8F3]/70 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10'
                }`}
              >
                <Sparkles size={14} />
                <span>It Costs a Life</span>
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-[#FAF8F3]/20 hover:border-[#B59A69] text-[#FAF8F3]/80 hover:text-[#FAF8F3] transition-all bg-[#FAF8F3]/5 hover:bg-[#FAF8F3]/15 cursor-pointer"
              title="Close Dialog (Esc)"
              aria-label="Close Dialog"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto p-6 md:p-8 lg:p-10">
            {isNovel ? (
              /* =========================================================
                 NOVEL MODAL DETAILS
                 ========================================================= */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left: High-Res Covers Viewer */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  {/* Side-by-side or Toggle for Front/Back */}
                  <div className="w-full flex items-center justify-center gap-2 mb-4">
                    <button
                      onClick={() => setCoverSide('front')}
                      className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                        coverSide === 'front'
                          ? 'bg-[#B59A69] text-[#141312] font-bold shadow'
                          : 'bg-[#FAF8F3]/10 text-[#FAF8F3]/80 hover:text-[#FAF8F3]'
                      }`}
                    >
                      Front Cover Page
                    </button>
                    <button
                      onClick={() => setCoverSide('back')}
                      className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                        coverSide === 'back'
                          ? 'bg-[#B59A69] text-[#141312] font-bold shadow'
                          : 'bg-[#FAF8F3]/10 text-[#FAF8F3]/80 hover:text-[#FAF8F3]'
                      }`}
                    >
                      <RotateCw size={13} />
                      <span>Back Cover Page</span>
                    </button>
                  </div>

                  {/* High-Resolution Uncropped Cover Frame */}
                  <div className="relative w-full max-w-[340px] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#B59A69]/40 bg-[#121110] flex items-center justify-center p-2 group">
                    <img
                      src={
                        coverSide === 'front'
                          ? novel.coverSrc || '/images/book-cover-front.jpg'
                          : novel.backCoverSrc || '/images/book-cover-back.jpg'
                      }
                      alt={`${novel.title} ${coverSide === 'front' ? 'Front' : 'Back'} Cover Page`}
                      className="w-full h-auto max-h-[520px] object-contain rounded-xl select-none"
                    />
                  </div>

                  {/* High-Resolution Label placed underneath cover without overlapping */}
                  <div className="w-full max-w-[340px] mt-2.5 py-1.5 px-3 rounded-lg bg-[#FAF8F3]/5 border border-[#FAF8F3]/10 text-center">
                    <span className="text-[11px] font-mono text-[#B59A69]">
                      {coverSide === 'front' ? 'Official Front Cover Page' : 'Official Back Cover & Story Blurb Page'}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-[#85817A] mt-2">
                    Click buttons above to switch between Front &amp; Back
                  </span>
                </div>

                {/* Right: Full Narrative, Blurb & Publishing Specs */}
                <div className="lg:col-span-7 flex flex-col space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#B59A69] uppercase tracking-widest mb-1.5">
                      <Bookmark size={14} />
                      <span>Debut Novel · Sports Fiction</span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#FAF8F3] leading-tight">
                      {novel.title}
                    </h2>
                    <p className="font-serif italic text-lg text-[#B59A69] mt-1">
                      &ldquo;{novel.tagline}&rdquo;
                    </p>
                  </div>

                  {/* Synopsis */}
                  <div className="space-y-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#B59A69] block">
                      Narrative Synopsis
                    </span>
                    <p className="font-light text-sm md:text-base text-[#FAF8F3]/90 leading-relaxed">
                      {novel.description}
                    </p>
                    <p className="font-light text-xs md:text-sm text-[#85817A] leading-relaxed">
                      In competitive chess, <em>Zugzwang</em> is the critical juncture where a player is compelled to make a move, yet every permissible move results in severe tactical deterioration. In life, it portrays the profound tension between personal destiny and the unyielding expectations of society.
                    </p>
                  </div>

                  {/* Official Back Cover Blurb */}
                  <div className="p-5 md:p-6 rounded-2xl bg-[#FAF8F3]/5 border border-[#B59A69]/30 space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-[#FAF8F3]/10">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#B59A69] font-semibold">
                        Printed Back-Cover Blurb
                      </span>
                      <span className="text-[11px] font-mono text-[#85817A]">
                        ISBN: {novel.isbn}
                      </span>
                    </div>

                    <p className="font-serif italic text-base text-[#B59A69]">
                      {novel.backCoverHeadline}
                    </p>

                    <div className="font-light text-xs md:text-sm text-[#FAF8F3]/90 leading-relaxed space-y-2 whitespace-pre-line">
                      {novel.backCoverBlurb}
                    </div>
                  </div>

                  {/* Publishing Details Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[#FAF8F3]/5 border border-[#FAF8F3]/10 text-xs">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#85817A] block">Publisher</span>
                      <span className="font-mono font-medium text-[#FAF8F3]">{novel.publisher}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#85817A] block">ISBN</span>
                      <span className="font-mono font-medium text-[#FAF8F3]">{novel.isbn}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#85817A] block">Classification</span>
                      <span className="font-mono font-medium text-[#FAF8F3]">{novel.category}</span>
                    </div>
                  </div>

                  {/* Themes */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono uppercase text-[#85817A] mr-1">Themes:</span>
                    {novel.themes.map((th) => (
                      <span
                        key={th}
                        className="px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#FAF8F3]/10 border border-[#B59A69]/40 text-[#FAF8F3]"
                      >
                        {th}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-[#FAF8F3]/10 flex flex-wrap items-center gap-3">
                    <a
                      href="#connect"
                      onClick={onClose}
                      className="px-6 py-2.5 rounded-full bg-[#B59A69] text-[#141312] font-bold text-xs uppercase tracking-wider hover:bg-[#CDB78C] transition-all"
                    >
                      Inquire with Author
                    </a>
                    <a
                      href="https://www.literairemilestone.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#FAF8F3]/20 hover:border-[#B59A69] text-xs font-mono uppercase text-[#FAF8F3] transition-all"
                    >
                      <span>Publisher Portal</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              /* =========================================================
                 SHORT STORY MODAL DETAILS
                 ========================================================= */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left: Short Story Cover */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="relative w-full max-w-[340px] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#B59A69]/40 bg-[#121110] p-2">
                    <img
                      src={shortStory.coverSrc}
                      alt={`${shortStory.title} Cover Page`}
                      className="w-full h-auto max-h-[520px] object-contain rounded-xl select-none"
                    />
                  </div>

                  <div className="w-full max-w-[340px] mt-2.5 py-1.5 px-3 rounded-lg bg-[#FAF8F3]/5 border border-[#FAF8F3]/10 text-center">
                    <span className="text-[11px] font-mono text-[#B59A69]">
                      Official Published Cover Page
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-[#85817A] mt-2">
                    Published Short Story · Authentic Artwork
                  </span>
                </div>

                {/* Right: Short Story Details */}
                <div className="lg:col-span-7 flex flex-col space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#702D36] bg-[#702D36]/25 px-3 py-1 rounded-full border border-[#702D36]/40 uppercase tracking-widest mb-2 w-fit">
                      <Sparkles size={13} className="text-[#B59A69]" />
                      <span className="text-[#FAF8F3]">Published Short Story</span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#FAF8F3] leading-tight">
                      {shortStory.title}
                    </h2>
                    <p className="font-serif italic text-lg text-[#B59A69] mt-1">
                      &ldquo;{shortStory.tagline}&rdquo;
                    </p>
                    <span className="text-xs font-mono text-[#85817A] block mt-1">
                      {shortStory.subtitle}
                    </span>
                  </div>

                  {/* Synopsis */}
                  <div className="space-y-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#B59A69] block">
                      Story Synopsis
                    </span>
                    <p className="font-light text-sm md:text-base text-[#FAF8F3]/90 leading-relaxed">
                      {shortStory.description}
                    </p>
                  </div>

                  {/* Core Narrative Focus */}
                  <div className="p-5 md:p-6 rounded-2xl bg-[#FAF8F3]/5 border border-[#B59A69]/30 space-y-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#B59A69] font-semibold block">
                      Core Narrative Focus
                    </span>
                    <p className="font-light text-xs md:text-sm text-[#FAF8F3]/90 leading-relaxed">
                      A father, a child, and an open road. In an instant, the urge to overtake becomes a battle against catastrophe. Through intimate emotional realism, the story exposes the razor-thin margin between safety and tragedy, demonstrating how an impulse of seconds forces an eternity of reckoning.
                    </p>
                  </div>

                  {/* Themes */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono uppercase text-[#85817A] mr-1">Themes:</span>
                    {shortStory.themes.map((th) => (
                      <span
                        key={th}
                        className="px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#702D36]/30 border border-[#B59A69]/40 text-[#FAF8F3]"
                      >
                        {th}
                      </span>
                    ))}
                  </div>

                  {/* Publishing Category */}
                  <div className="p-3.5 rounded-xl bg-[#FAF8F3]/5 border border-[#FAF8F3]/10 text-xs">
                    <span className="font-mono text-[10px] uppercase text-[#85817A] block">Genre &amp; Category</span>
                    <span className="font-mono font-medium text-[#FAF8F3]">{shortStory.category}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-[#FAF8F3]/10 flex flex-wrap items-center gap-3">
                    <a
                      href={shortStory.goodreadsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B59A69] text-[#141312] font-bold text-xs uppercase tracking-wider hover:bg-[#CDB78C] transition-all"
                    >
                      <Bookmark size={14} />
                      <span>View on Goodreads</span>
                      <ExternalLink size={12} />
                    </a>

                    <a
                      href="#connect"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-full border border-[#FAF8F3]/20 hover:border-[#B59A69] text-xs font-mono uppercase text-[#FAF8F3] transition-all"
                    >
                      Inquire About Story Rights
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookDetailsModal;