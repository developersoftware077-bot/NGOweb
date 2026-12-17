import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { ArticleModal } from './components/ArticleModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { FEATURED_STORY, NAV_ITEMS, NEWS_ARTICLES } from './data/ngoData';
import { HomePage } from './pages/HomePage';
import type { NewsArticle, PageRoute } from './types/ngo';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ProgramsPage = lazy(() =>
  import('./pages/ProgramsPage').then((m) => ({ default: m.ProgramsPage }))
);
const ImpactPage = lazy(() =>
  import('./pages/ImpactPage').then((m) => ({ default: m.ImpactPage }))
);
const NewsPage = lazy(() =>
  import('./pages/NewsPage').then((m) => ({ default: m.NewsPage }))
);
const GetInvolvedPage = lazy(() =>
  import('./pages/GetInvolvedPage').then((m) => ({ default: m.GetInvolvedPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Hope for Tomorrow NGO – Together for a Better Tomorrow (Concept Demo)',
  about: 'About Us – Hope for Tomorrow NGO (Concept Demo)',
  programs: 'Our Programs – Hope for Tomorrow NGO (Concept Demo)',
  impact: 'Our Impact – Hope for Tomorrow NGO (Concept Demo)',
  news: 'News & Stories – Hope for Tomorrow NGO (Concept Demo)',
  'get-involved': 'Get Involved – Hope for Tomorrow NGO (Concept Demo)',
  contact: 'Contact – Hope for Tomorrow NGO (Concept Demo)',
};

function resolveRouteFromLocation(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const match = NAV_ITEMS.find((item) => item.path === path);
  return match ? match.id : 'home';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    resolveRouteFromLocation()
  );
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((page: PageRoute, hash?: string) => {
    const targetNav = NAV_ITEMS.find((item) => item.id === page);
    const targetPath = targetNav ? targetNav.path : '/';
    const url = hash ? `${targetPath}#${hash}` : targetPath;

    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState({}, '', url);
    }

    setCurrentPage(page);

    if (hash) {
      window.requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 50);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleDonateClick = useCallback(() => {
    if (currentPage === 'home') {
      const el = document.getElementById('home-donation-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('get-involved', 'donate-section');
  }, [currentPage, navigate]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const pool = [FEATURED_STORY, ...NEWS_ARTICLES];
    return pool.filter((item) => item.id !== activeArticle.id);
  }, [activeArticle]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        onDonateClick={handleDonateClick}
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-sm text-slate-500">
              Loading page...
            </div>
          }
        >
          {currentPage === 'home' && (
            <HomePage onNavigate={navigate} onOpenArticle={setActiveArticle} />
          )}
          {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
          {currentPage === 'programs' && <ProgramsPage onNavigate={navigate} />}
          {currentPage === 'impact' && <ImpactPage onNavigate={navigate} />}
          {currentPage === 'news' && <NewsPage onOpenArticle={setActiveArticle} />}
          {currentPage === 'get-involved' && <GetInvolvedPage />}
          {currentPage === 'contact' && <ContactPage />}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} />

      <ArticleModal
        article={activeArticle}
        relatedArticles={relatedArticles}
        onClose={() => setActiveArticle(null)}
        onSelectArticle={setActiveArticle}
      />
    </div>
  );
}

export default App;
