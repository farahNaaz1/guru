import React, { useState } from 'react';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { ProfileIntro } from './components/sections/ProfileIntro';
import { BentoGrid } from './components/sections/BentoGrid';
import { FeaturedBookSection } from './components/sections/FeaturedBookSection';
import { EditorialBanner } from './components/sections/EditorialBanner';
import { MindBehindMovesSection } from './components/sections/MindBehindMovesSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { OpeningChessIntro } from './components/3d/OpeningChessIntro';

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedBookWork, setSelectedBookWork] = useState<'novel' | 'shortStory'>('novel');

  const handleSelectBook = (work: 'novel' | 'shortStory') => {
    setSelectedBookWork(work);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F2EFE8] text-[#242321] selection:bg-[#702D36] selection:text-[#FAF8F3]">
      {/* 3D Cinematic Chess Opening Intro - Always opens on load */}
      <OpeningChessIntro
        isOpen={showIntro}
        onClose={() => setShowIntro(false)}
      />

      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="fixed top-4 left-4 z-50 bg-[#242321] text-[#FAF8F3] py-2 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider -translate-y-24 focus:translate-y-0 transition-transform shadow-lg border border-[#B59A69]"
      >
        Skip to main content
      </a>

      {/* Sticky Navbar */}
      <Navbar onReplayIntro={() => setShowIntro(true)} />

      {/* Main Page Flow */}
      <main id="main-content" className="overflow-x-clip">
        <HeroSection onPlayIntro={() => setShowIntro(true)} />
        <ProfileIntro />
        <BentoGrid onSelectBook={handleSelectBook} />
        <FeaturedBookSection
          selectedWork={selectedBookWork}
          onSelectWork={setSelectedBookWork}
        />
        <EditorialBanner />
        <MindBehindMovesSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
