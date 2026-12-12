import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { ProfileIntro } from './components/sections/ProfileIntro';
import { BentoGrid } from './components/sections/BentoGrid';
import { FeaturedBookSection } from './components/sections/FeaturedBookSection';
import { EditorialBanner } from './components/sections/EditorialBanner';
import { MindBehindMovesSection } from './components/sections/MindBehindMovesSection';
import { BlogSection } from './components/sections/BlogSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { OpeningChessIntro } from './components/3d/OpeningChessIntro';

const AdminPortal = lazy(() => import('./components/admin/AdminPortal'));

export const App: React.FC = () => {
  const isAdminRoute = () => window.location.pathname.replace(/\/+$/, '') === '/admin';

  const [showAdmin, setShowAdmin] = useState<boolean>(isAdminRoute);
  const [showIntro, setShowIntro] = useState<boolean>(() => !isAdminRoute());
  const [selectedBookWork, setSelectedBookWork] = useState<'novel' | 'shortStory'>('novel');
  const [postsRefreshKey, setPostsRefreshKey] = useState(0);

  useEffect(() => {
    const handlePopState = () => {
      const admin = isAdminRoute();
      setShowAdmin(admin);
      if (admin) setShowIntro(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openAdmin = () => {
    setShowAdmin(true);
    setShowIntro(false);
    if (window.location.pathname !== '/admin') {
      window.history.pushState({}, '', '/admin');
    }
    window.scrollTo({ top: 0 });
  };

  const closeAdmin = () => {
    setShowAdmin(false);
    if (window.location.pathname === '/admin') {
      window.history.pushState({}, '', '/');
    }
  };

  const handleSelectBook = (work: 'novel' | 'shortStory') => {
    setSelectedBookWork(work);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (showAdmin) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#F2EFE8] flex items-center justify-center font-serif text-xl text-[#242321]">
            Loading Author Studio...
          </div>
        }
      >
        <AdminPortal
          onClose={closeAdmin}
          onPostsUpdated={() => setPostsRefreshKey((k) => k + 1)}
        />
      </Suspense>
    );
  }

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
        <BlogSection
          onOpenAdmin={openAdmin}
          refreshTrigger={postsRefreshKey}
        />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={openAdmin} />
    </div>
  );
};

export default App;
