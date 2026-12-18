import { useCallback, useEffect, useState } from 'react';
import {
  COOKIE_CONSENT_STORAGE_KEY,
  ConsentStatus,
  CookieConsentBanner,
} from './components/CookieConsentBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SiteOverridesProvider } from './context/SiteOverridesContext';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { CarsPage } from './pages/CarsPage';
import { ContactPage } from './pages/ContactPage';
import { ExcursionsPage } from './pages/ExcursionsPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { GuidesListPage } from './pages/GuidesListPage';
import { HomePage } from './pages/HomePage';
import { ItinerariesListPage } from './pages/ItinerariesListPage';
import { ItineraryDetailPage } from './pages/ItineraryDetailPage';
import { LegalPage } from './pages/LegalPage';
import { SiteEditorPage } from './pages/SiteEditorPage';
import { StayPage } from './pages/StayPage';
import { buildPath, parsePathname } from './utils/router';

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [consent, setConsent] = useState<ConsentStatus>(() => {
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
      if (saved === 'accepted' || saved === 'rejected') return saved;
      return null;
    } catch {
      return null;
    }
  });
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [editorUnlocked, setEditorUnlocked] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('edit') === '1' || window.location.pathname.endsWith('/editor')) {
        localStorage.setItem('majestic_editor_unlocked', '1');
        return true;
      }
      return localStorage.getItem('majestic_editor_unlocked') === '1';
    } catch {
      return false;
    }
  });

  // Normalize root "/" to "/en/" cleanly without adding extra history entries
  useEffect(() => {
    if (window.location.pathname === '/') {
      const target = buildPath('en', '');
      window.history.replaceState(null, '', target);
      setPathname(target);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    if (nextPath !== window.location.pathname) {
      window.history.pushState(null, '', nextPath);
      setPathname(nextPath);
    }
    if (nextPath.endsWith('/editor')) {
      setEditorUnlocked(true);
      try {
        localStorage.setItem('majestic_editor_unlocked', '1');
      } catch {
        // Ignore storage errors
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleHideEditorButton = useCallback(() => {
    setEditorUnlocked(false);
    try {
      localStorage.removeItem('majestic_editor_unlocked');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleCookieDecision = (decision: 'accepted' | 'rejected') => {
    try {
      localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, decision);
    } catch {
      // Ignore storage errors in restricted environments
    }
    setConsent(decision);
    setCookieSettingsOpen(false);
  };

  const { lang, subPath } = parsePathname(pathname);

  const renderPage = () => {
    if (subPath === '') {
      return <HomePage lang={lang} onNavigate={navigate} />;
    }
    if (subPath === 'stay') {
      return <StayPage lang={lang} onNavigate={navigate} />;
    }
    if (subPath === 'cars') {
      return <CarsPage lang={lang} onNavigate={navigate} />;
    }
    if (subPath === 'activities') {
      return <ActivitiesPage lang={lang} onNavigate={navigate} />;
    }
    if (subPath === 'excursions') {
      return <ExcursionsPage lang={lang} onNavigate={navigate} />;
    }
    if (subPath === 'itineraries') {
      return <ItinerariesListPage lang={lang} onNavigate={navigate} />;
    }
    if (subPath.startsWith('itineraries/')) {
      const slug = subPath.slice('itineraries/'.length);
      return <ItineraryDetailPage lang={lang} slug={slug} onNavigate={navigate} />;
    }
    if (subPath === 'guides') {
      return <GuidesListPage lang={lang} onNavigate={navigate} />;
    }
    if (subPath.startsWith('guides/')) {
      const slug = subPath.slice('guides/'.length);
      return <GuideDetailPage lang={lang} slug={slug} onNavigate={navigate} />;
    }
    if (subPath === 'about') {
      return <AboutPage lang={lang} onNavigate={navigate} />;
    }
    if (subPath === 'contact') {
      return <ContactPage lang={lang} onNavigate={navigate} />;
    }
    if (subPath === 'affiliate-disclosure') {
      return <LegalPage lang={lang} docType="disclosure" onNavigate={navigate} />;
    }
    if (subPath === 'privacy') {
      return <LegalPage lang={lang} docType="privacy" onNavigate={navigate} />;
    }
    if (subPath === 'cookies') {
      return <LegalPage lang={lang} docType="cookies" onNavigate={navigate} />;
    }
    if (subPath === 'terms') {
      return <LegalPage lang={lang} docType="terms" onNavigate={navigate} />;
    }
    if (subPath === 'editor') {
      return (
        <SiteEditorPage
          lang={lang}
          onNavigate={navigate}
          onHideEditorButton={() => {
            handleHideEditorButton();
            navigate(buildPath(lang, ''));
          }}
        />
      );
    }
    // Fallback to localized home
    return <HomePage lang={lang} onNavigate={navigate} />;
  };

  return (
    <SiteOverridesProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF6EC] text-[#14263F]">
        <Header
          lang={lang}
          subPath={subPath}
          showEditorControl={editorUnlocked}
          onNavigate={navigate}
        />

        <main className="flex-1">{renderPage()}</main>

        <Footer
          lang={lang}
          subPath={subPath}
          showEditorControl={editorUnlocked}
          onNavigate={navigate}
          onOpenCookieSettings={() => setCookieSettingsOpen(true)}
        />

        <CookieConsentBanner
          lang={lang}
          consent={consent}
          forceOpen={cookieSettingsOpen}
          onDecide={handleCookieDecision}
          onNavigate={navigate}
        />
      </div>
    </SiteOverridesProvider>
  );
}

export default App;
