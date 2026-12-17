import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowRightIcon, NewspaperIcon } from './components/Icons';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { Footer } from './components/PortfolioSections';
import { portfolioData } from './data/portfolioData';
import {
  AboutPage,
  ContactPage,
  EventsPage,
  HomePage,
  InitiativesPage,
  SupportCardPage,
  VisionPage,
} from './pages/PortfolioPages';

const LANG_STORAGE_KEY = 'politician-portfolio-lang';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function FloatingUpdatesPill({ label }) {
  const { pathname } = useLocation();
  if (pathname === '/events') return null;

  const isHome = pathname === '/';

  return (
    <>
      {/* Small device (< md): circular animated icon button on Home page */}
      {isHome && (
        <Link
          to="/events"
          aria-label={label}
          className="animate-news-float fixed right-4 bottom-24 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/30 bg-gradient-to-br from-civic-green-900 via-civic-green-800 to-civic-red-700 text-white backdrop-blur-md transition active:scale-95 md:hidden"
        >
          <span className="relative inline-flex items-center justify-center">
            <NewspaperIcon size={20} />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-civic-red-500 opacity-85" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-civic-red-500 ring-2 ring-white" />
            </span>
          </span>
        </Link>
      )}

      {/* Big screen (md+): steady single floating pill button matching reference */}
      <Link
        to="/events"
        className="fixed right-6 bottom-6 z-40 hidden items-center gap-2.5 rounded-full border border-white/20 bg-civic-green-950/95 px-4 py-2.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(2,44,34,0.32)] backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-civic-red-600 md:inline-flex"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-civic-red-500 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-civic-red-500" />
        </span>
        <span>{label}</span>
        <ArrowRightIcon size={15} />
      </Link>
    </>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' || saved === 'bn' ? saved : 'bn';
    } catch {
      return 'bn';
    }
  });

  const content = portfolioData[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.metaTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }, [lang, content.metaTitle]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <ScrollToTop />
      <Navbar content={content} lang={lang} onToggleLang={setLang} />
      <main className="flex-1">
        <div key={pathname} className="animate-page-enter">
          <Routes>
            <Route path="/" element={<HomePage content={content} />} />
            <Route path="/about" element={<AboutPage content={content} />} />
            <Route path="/vision" element={<VisionPage content={content} />} />
            <Route path="/initiatives" element={<InitiativesPage content={content} />} />
            <Route path="/events" element={<EventsPage content={content} />} />
            <Route path="/support-card" element={<SupportCardPage content={content} />} />
            <Route path="/contact" element={<ContactPage content={content} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
      <Footer content={content} lang={lang} onToggleLang={setLang} />
      <FloatingUpdatesPill label={content.hero.floatingNewsLabel} />
      <MobileBottomNav items={content.mobileDock} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
