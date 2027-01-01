import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, Menu, X } from 'lucide-react';
import { Route } from '../../types/portfolio';
import { ResumeLink } from '../ui/ResumeLink';

interface NavbarProps {
  currentRoute: Route;
  onNavigate: (route: Route, hash?: string, restoreScroll?: boolean) => void;
  uxLens: boolean;
  onToggleUxLens: () => void;
  showUxLensToggle?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  uxLens,
  onToggleUxLens,
  showUxLensToggle = false,
}) => {
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? (el.scrollTop / max) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentRoute]);

  const handleLinkNav = (route: Route, hash?: string, restoreScroll = false) => {
    setMobileOpen(false);
    onNavigate(route, hash, restoreScroll);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#F9F8F6]/92 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="h-[2px] bg-[#1E3A8A] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5"
      >
        {currentRoute === 'home' ? (
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkNav('home');
            }}
            className="inline-flex min-h-[44px] items-center text-[15px] font-bold tracking-[-0.02em] text-[#141413] no-underline sm:min-h-[36px]"
          >
            Mariselvam <span className="ml-1 font-semibold text-[#1E3A8A]">M</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => handleLinkNav('home', undefined, true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold text-[#141413] transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#1E3A8A] sm:min-h-[36px]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>All Work</span>
          </button>
        )}

        <div className="flex items-center gap-3 sm:gap-6">
          {currentRoute === 'home' ? (
            <div className="hidden items-center gap-6 text-[13.5px] font-medium text-[#52514C] md:flex">
              <a
                href="#work"
                className="no-underline transition hover:text-[#141413]"
              >
                Work
              </a>
              <button
                type="button"
                onClick={() => handleLinkNav('branding')}
                className="cursor-pointer border-0 bg-transparent p-0 text-[13.5px] font-medium text-[#52514C] transition hover:text-[#141413]"
              >
                Branding
              </button>
              <a
                href="#experience"
                className="no-underline transition hover:text-[#141413]"
              >
                Experience
              </a>
              <a
                href="#contact"
                className="no-underline transition hover:text-[#141413]"
              >
                Contact
              </a>
              <ResumeLink
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141413] no-underline transition hover:border-[var(--border-strong)]"
              />
            </div>
          ) : (
            <div className="hidden items-center gap-5 text-[13.5px] font-medium text-[#52514C] md:flex">
              <button
                type="button"
                onClick={() => handleLinkNav('branding')}
                className={`cursor-pointer border-0 bg-transparent p-0 text-[13.5px] font-medium transition hover:text-[#141413] ${
                  currentRoute === 'branding' ? 'font-semibold text-[#141413]' : 'text-[#52514C]'
                }`}
              >
                Branding
              </button>
              <ResumeLink
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141413] no-underline transition hover:border-[var(--border-strong)]"
              />
            </div>
          )}

          {showUxLensToggle && (
            <button
              type="button"
              onClick={onToggleUxLens}
              aria-pressed={uxLens}
              title="Toggle UX Psychology & Design Rationale annotations"
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                uxLens
                  ? 'border-amber-500/60 bg-amber-50 text-amber-900 shadow-xs'
                  : 'border-[var(--border-hairline)] bg-white text-[#141413] hover:border-[var(--border-strong)]'
              }`}
            >
              {uxLens ? (
                <Eye className="h-3.5 w-3.5 text-amber-700" strokeWidth={1.75} />
              ) : (
                <EyeOff className="h-3.5 w-3.5 text-[#76746D]" strokeWidth={1.75} />
              )}
              <span>UX Lens: {uxLens ? 'On' : 'Off'}</span>
            </button>
          )}

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-white text-[#141413] transition hover:border-[var(--border-strong)] active:scale-95 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4.5 w-4.5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <div className="animate-lens-in border-t border-[var(--border-hairline)] bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-1.5">
            {currentRoute === 'home' ? (
              <>
                <a
                  href="#work"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#141413] no-underline transition hover:bg-[#F9F8F6]"
                >
                  Selected Work
                </a>
                <button
                  type="button"
                  onClick={() => handleLinkNav('branding')}
                  className="rounded-xl border-0 bg-transparent px-3 py-2.5 text-left text-sm font-semibold text-[#141413] transition hover:bg-[#F9F8F6]"
                >
                  Brand Systems
                </button>
                <a
                  href="#experience"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#141413] no-underline transition hover:bg-[#F9F8F6]"
                >
                  Experience
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#141413] no-underline transition hover:bg-[#F9F8F6]"
                >
                  Contact
                </a>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleLinkNav('home')}
                  className="rounded-xl border-0 bg-transparent px-3 py-2.5 text-left text-sm font-semibold text-[#141413] transition hover:bg-[#F9F8F6]"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkNav('home', '#work')}
                  className="rounded-xl border-0 bg-transparent px-3 py-2.5 text-left text-sm font-semibold text-[#141413] transition hover:bg-[#F9F8F6]"
                >
                  All Case Studies
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkNav('branding')}
                  className="rounded-xl border-0 bg-transparent px-3 py-2.5 text-left text-sm font-semibold text-[#141413] transition hover:bg-[#F9F8F6]"
                >
                  Brand Systems
                </button>
              </>
            )}

            <ResumeLink
              label="Resume (PDF)"
              onClickExtra={() => setMobileOpen(false)}
              showRightIcon={
                <ArrowUpRight className="ml-auto h-4 w-4 text-[#76746D]" strokeWidth={1.75} />
              }
              className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[#F9F8F6] px-4 py-3 text-sm font-semibold text-[#141413] no-underline"
            />
          </div>
        </div>
      )}
    </header>
  );
};
