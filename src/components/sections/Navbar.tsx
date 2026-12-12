import React, { useState, useEffect } from 'react';
import { Menu, X, Play } from 'lucide-react';
import { content } from '../../data/content';
import { FadeIn } from '../shared/FadeIn';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Books', href: '#book' },
  { label: 'Articles', href: '#articles' },
  { label: 'Journey', href: '#journey' },
  { label: 'Mind', href: '#mind' },
  { label: 'Connect', href: '#connect' },
];

interface NavbarProps {
  onReplayIntro?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver for active section highlight
  useEffect(() => {
    const sectionIds = ['about', 'book', 'articles', 'journey', 'mind', 'connect'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F2EFE8]/90 backdrop-blur-md border-b border-[#242321]/10 py-3 shadow-sm'
            : 'bg-[#F2EFE8]/70 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          <FadeIn delay={0} y={-20} duration={0.5}>
            <a href="#" className="flex items-center gap-3.5 group" aria-label="Guru Bakyesvara Pandiyan Home">
              <span className="w-10 h-10 rounded-lg bg-[#242321] text-[#B59A69] border border-[#B59A69]/40 flex items-center justify-center font-serif text-lg font-semibold tracking-wider group-hover:scale-105 transition-transform duration-300 shadow-sm">
                GBP
              </span>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-sm md:text-base tracking-wide text-[#242321] uppercase">
                  {content.name}
                </span>
                <span className="text-[10px] tracking-widest text-[#85817A] uppercase hidden sm:block">
                  Author &middot; Copywriter &middot; Chess Coach
                </span>
              </div>
            </a>
          </FadeIn>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-xs uppercase tracking-wider font-medium text-[#242321] link-underline transition-colors py-1 ${
                    isActive ? 'active text-[#702D36]' : 'hover:text-[#702D36]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Header Action / Mobile Toggle */}
          <div className="flex items-center gap-3">
            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#B59A69]/40 hover:border-[#B59A69] bg-[#FAF8F3] hover:bg-[#B59A69]/10 text-[#242321] text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer shadow-sm active:scale-95"
                title="Watch 3D Chess Opening Cinematic"
              >
                <Play size={11} className="text-[#702D36] fill-current" />
                <span className="hidden sm:inline">3D Intro</span>
              </button>
            )}

            <a
              href="#book"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#702D36] text-[#FAF8F3] uppercase tracking-widest font-medium px-4 py-1.5 text-xs transition-all duration-300 hover:bg-[#582129] hover:-translate-y-0.5 shadow-sm"
            >
              The Novel
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full text-[#242321] hover:bg-[#242321]/5 focus:outline-none focus:ring-2 focus:ring-[#B59A69] min-w-[44px] min-h-[44px]"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#F2EFE8] flex flex-col justify-between p-8 pt-24 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex justify-between items-center pb-4 border-b border-[#242321]/10">
            <span className="font-serif font-bold text-lg uppercase text-[#242321]">{content.name}</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full text-[#242321] hover:bg-[#242321]/10"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-2xl font-medium text-[#242321] hover:text-[#702D36] transition-colors py-1.5 flex items-center justify-between border-b border-[#242321]/5"
              >
                <span>{item.label}</span>
                <span className="text-xs font-mono text-[#B59A69]">&rarr;</span>
              </a>
            ))}

            {onReplayIntro && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReplayIntro();
                }}
                className="mt-2 flex items-center gap-2 py-3 px-4 rounded-xl bg-[#242321] text-[#B59A69] text-xs font-mono uppercase tracking-wider justify-center"
              >
                <Play size={13} className="fill-current" />
                <span>Play 3D Chess Opening</span>
              </button>
            )}
          </nav>

          <div className="pt-6 border-t border-[#242321]/10 flex flex-col gap-4">
            <p className="text-xs tracking-widest uppercase text-[#85817A]">
              {content.location}
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono uppercase tracking-wider text-[#702D36]">
              <a href={content.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Instagram
              </a>
              <span className="text-[#85817A]">&middot;</span>
              <a href={content.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                LinkedIn
              </a>
              <span className="text-[#85817A]">&middot;</span>
              <a href={content.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Facebook
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
