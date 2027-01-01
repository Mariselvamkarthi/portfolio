import { useEffect, useRef, useState } from 'react';
import { Globe, Linkedin } from 'lucide-react';
import { BrandingPage } from './components/branding/BrandingPage';
import { AagnaaCaseStudy } from './components/case-studies/AagnaaCaseStudy';
import { EnterpriseCaseStudy } from './components/case-studies/EnterpriseCaseStudy';
import { IgmfbCaseStudy } from './components/case-studies/IgmfbCaseStudy';
import { IssuanceCaseStudy } from './components/case-studies/IssuanceCaseStudy';
import { SenseiCaseStudy } from './components/case-studies/SenseiCaseStudy';
import { HomePage } from './components/home/HomePage';
import { Navbar } from './components/layout/Navbar';
import { IntroLoader } from './components/ui/IntroLoader';
import { Lightbox } from './components/ui/Lightbox';
import { ResumeLink } from './components/ui/ResumeLink';
import { PROFILE } from './data/portfolioData';
import { BrandSystemId, Route } from './types/portfolio';

// Set to true whenever you want to re-enable the interactive UX Lens toggle in the navbar.
const ENABLE_UX_LENS = false;

export function App() {
  const [route, setRoute] = useState<Route>('home');
  const [initialBrand, setInitialBrand] = useState<BrandSystemId | null>(null);
  const [uxLens, setUxLens] = useState<boolean>(false);
  const [pendingHash, setPendingHash] = useState<string | null>(null);
  const [restoreHomeScroll, setRestoreHomeScroll] = useState(false);
  const homeScrollRef = useRef<number>(0);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null
  );

  const effectiveUxLens = ENABLE_UX_LENS && uxLens;

  // Handle scroll reset on forward nav and exact scroll restoration on Back to Home
  useEffect(() => {
    if (route === 'home' && restoreHomeScroll) {
      const targetY = homeScrollRef.current;
      setRestoreHomeScroll(false);
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, left: 0, behavior: 'instant' as ScrollBehavior });
      });
      return;
    }

    if (pendingHash) {
      const timer = setTimeout(() => {
        const el = document.querySelector(pendingHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setPendingHash(null);
      }, 50);
      return () => clearTimeout(timer);
    }

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [route, pendingHash, restoreHomeScroll]);

  const handleOpenBranding = (brandId: BrandSystemId | null = null) => {
    setInitialBrand(brandId);
    handleNavigate('branding');
  };

  const handleNavigate = (nextRoute: Route, hash?: string, restoreScroll = false) => {
    // Save exact homepage scroll position before leaving Home
    if (route === 'home' && nextRoute !== 'home') {
      homeScrollRef.current = window.scrollY;
    }

    if (nextRoute !== 'branding') {
      setInitialBrand(null);
    }

    setRestoreHomeScroll(nextRoute === 'home' && restoreScroll);
    setPendingHash(hash ?? null);
    setRoute(nextRoute);

    if (!hash && !(nextRoute === 'home' && restoreScroll)) {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleZoom = (src: string, alt: string) => {
    setLightbox({ src, alt });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#141413]">
      <IntroLoader />

      <Navbar
        currentRoute={route}
        onNavigate={handleNavigate}
        uxLens={effectiveUxLens}
        onToggleUxLens={() => setUxLens((v) => !v)}
        showUxLensToggle={ENABLE_UX_LENS}
      />

      {route === 'home' && (
        <HomePage
          onOpenCaseStudy={(id) => handleNavigate(id)}
          onOpenBranding={() => handleOpenBranding(null)}
          uxLens={effectiveUxLens}
        />
      )}
      {route === 'branding' && (
        <BrandingPage
          initialBrand={initialBrand}
          uxLens={effectiveUxLens}
          onOpenCaseStudy={(id) => handleNavigate(id)}
        />
      )}
      {route === 'sensei-sigma' && (
        <SenseiCaseStudy
          uxLens={effectiveUxLens}
          onNavigate={(id) => handleNavigate(id)}
          onOpenBranding={() => handleOpenBranding('sensei')}
          onZoom={handleZoom}
        />
      )}
      {route === 'igmfb' && (
        <IgmfbCaseStudy
          uxLens={effectiveUxLens}
          onNavigate={(id) => handleNavigate(id)}
          onOpenBranding={() => handleOpenBranding('belema')}
          onZoom={handleZoom}
        />
      )}
      {route === 'enterprise-portal' && (
        <EnterpriseCaseStudy
          uxLens={effectiveUxLens}
          onNavigate={(id) => handleNavigate(id)}
          onZoom={handleZoom}
        />
      )}
      {route === 'issuance-portal' && (
        <IssuanceCaseStudy
          uxLens={effectiveUxLens}
          onNavigate={(id) => handleNavigate(id)}
          onZoom={handleZoom}
        />
      )}
      {route === 'aagnaa-magic-mirror' && (
        <AagnaaCaseStudy
          uxLens={effectiveUxLens}
          onNavigate={(id) => handleNavigate(id)}
        />
      )}

      <footer className="border-t border-[var(--border-hairline)] bg-white py-9">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#76746D]">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} - {PROFILE.role},{' '}
            {PROFILE.location}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <ResumeLink
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[#52514C] underline decoration-[#141413]/20 underline-offset-4 transition hover:text-[#141413] sm:min-h-[32px]"
            />
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[#52514C] underline decoration-[#141413]/20 underline-offset-4 transition hover:text-[#141413] sm:min-h-[32px]"
            >
              <Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[#52514C] underline decoration-[#141413]/20 underline-offset-4 transition hover:text-[#141413] sm:min-h-[32px]"
            >
              <Globe className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Behance</span>
            </a>
          </div>
        </div>
      </footer>

      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}

export default App;
