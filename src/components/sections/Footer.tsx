import React from 'react';
import { Instagram, Linkedin, Facebook, ArrowUp, Lock } from 'lucide-react';
import { content } from '../../data/content';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#242321] text-[#FAF8F3] pt-16 md:pt-20 pb-12 border-t border-[#B59A69]/30">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-[#FAF8F3]/10">
          
          {/* Brand & Identity */}
          <div className="md:col-span-6 flex flex-col">
            <a href="#" className="font-serif text-2xl md:text-3xl font-bold uppercase tracking-wide text-[#FAF8F3]">
              {content.name}
            </a>
            <p className="text-xs uppercase tracking-widest text-[#B59A69] mt-2 font-medium">
              {content.identity}
            </p>
            <p className="text-xs text-[#85817A] mt-2">
              {content.location}
            </p>
            <p className="font-light text-xs text-[#FAF8F3]/60 max-w-sm leading-relaxed mt-4">
              Exploring the intersections of chess strategy, behavioral psychology, and the narrative architecture of choice.
            </p>
          </div>

          {/* Quick Nav Anchors */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#B59A69] mb-1">Navigation</span>
            <a href="#about" className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] link-underline w-fit">
              About Profile
            </a>
            <a href="#journey" className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] link-underline w-fit">
              Professional Journey
            </a>
            <a href="#book" className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] link-underline w-fit">
              Published Works
            </a>
            <a href="#articles" className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] link-underline w-fit">
              Blogs &amp; Articles
            </a>
            <a href="#mind" className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] link-underline w-fit">
              The Mind Behind the Moves
            </a>
            <a href="#connect" className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] link-underline w-fit">
              Inquiries &amp; Contact
            </a>
          </div>

          {/* Social Links & Debut Book */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#B59A69] mb-1">Direct Channels</span>
            <div className="flex gap-3">
              <a
                href={content.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#FAF8F3]/10 border border-[#FAF8F3]/15 hover:border-[#B59A69] hover:bg-[#FAF8F3]/20 flex items-center justify-center text-[#B59A69] transition-all"
                aria-label="Instagram profile"
              >
                <Instagram size={18} />
              </a>
              <a
                href={content.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#FAF8F3]/10 border border-[#FAF8F3]/15 hover:border-[#B59A69] hover:bg-[#FAF8F3]/20 flex items-center justify-center text-[#B59A69] transition-all"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={content.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#FAF8F3]/10 border border-[#FAF8F3]/15 hover:border-[#B59A69] hover:bg-[#FAF8F3]/20 flex items-center justify-center text-[#B59A69] transition-all"
                aria-label="Facebook profile"
              >
                <Facebook size={18} />
              </a>
            </div>

            <div className="mt-2 text-xs text-[#85817A]">
              Debut Novel: <span className="italic text-[#FAF8F3]">{content.novel.title}</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#85817A]">
          <p>
            &copy; {currentYear} {content.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="flex items-center gap-1.5 text-[#85817A] hover:text-[#B59A69] transition-colors cursor-pointer"
                aria-label="Author Admin Login"
              >
                <Lock size={12} />
                <span>Author Admin</span>
              </button>
            )}

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 hover:text-[#FAF8F3] transition-colors cursor-pointer"
              aria-label="Scroll to top of page"
            >
              <span>Back to top</span>
              <ArrowUp size={14} className="text-[#B59A69]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
