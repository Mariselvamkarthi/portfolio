import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Columns3 } from 'lucide-react';
import { BRAND_SYSTEMS } from '../../data/brandingData';
import { BrandSystemId, CaseStudyId } from '../../types/portfolio';
import { Reveal, useScrollProgress } from '../ui/Reveal';
import { UxLensNote } from '../ui/UxLensNote';
import { BrandApplications } from './BrandApplications';
import { BrandColorStudio } from './BrandColorStudio';
import { BrandLogoLab } from './BrandLogoLab';
import {
  GirmitiLockup,
  GirmitiMark,
  IgmfbLockup,
  IgmfbMark,
  SenseiLockup,
  SenseiMark,
} from './BrandMarks';
import { BrandOverviewCards } from './BrandOverviewCards';
import { BrandTypeLab } from './BrandTypeLab';

interface BrandingPageProps {
  initialBrand?: BrandSystemId | null;
  uxLens: boolean;
  onOpenCaseStudy: (id: CaseStudyId) => void;
}

type BrandingView = BrandSystemId | 'compare' | null;

const SECTION_NAV = [
  { id: 'brand-overview', label: 'Overview' },
  { id: 'brand-logo', label: 'Logo & Grid' },
  { id: 'brand-color', label: 'Color' },
  { id: 'brand-type', label: 'Typography' },
  { id: 'brand-apps', label: 'Applications' },
];

export const BrandingPage: React.FC<BrandingPageProps> = ({
  initialBrand = null,
  uxLens,
  onOpenCaseStudy,
}) => {
  const [activeView, setActiveView] = useState<BrandingView>(initialBrand);
  const [activeSection, setActiveSection] = useState<string>('brand-overview');
  const heroPlateRef = useRef<HTMLDivElement>(null);
  const savedScrollY = useRef<number>(0);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const scrollP = useScrollProgress(heroPlateRef);
  const logoScale = 0.96 + scrollP * 0.08;

  useEffect(() => {
    setActiveView(initialBrand);
  }, [initialBrand]);

  const handleCloseDetail = useCallback(() => {
    setActiveView(null);
    setActiveSection('brand-overview');
    requestAnimationFrame(() => {
      window.scrollTo({
        top: savedScrollY.current,
        behavior: 'instant' as ScrollBehavior,
      });
      lastTriggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  // Esc key closes expanded detail view back to 3-card overview
  useEffect(() => {
    if (activeView === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseDetail();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, handleCloseDetail]);

  // Scroll-spy for sticky chapter navigation bar
  useEffect(() => {
    if (activeView === null || activeView === 'compare') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-140px 0px -55% 0px', threshold: 0.05 }
    );

    SECTION_NAV.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeView]);

  const brand =
    BRAND_SYSTEMS.find((b) => b.id === activeView) ?? BRAND_SYSTEMS[0];

  const handleExpandBrand = (
    id: BrandSystemId,
    triggerEl?: HTMLButtonElement | null
  ) => {
    if (activeView === null) {
      savedScrollY.current = window.scrollY;
      lastTriggerRef.current = triggerEl ?? null;
    }
    setActiveView(id);
    setActiveSection('brand-overview');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenCompare = () => {
    if (activeView === null) {
      savedScrollY.current = window.scrollY;
    }
    setActiveView('compare');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const renderMiniMark = (id: BrandSystemId) => {
    if (id === 'belema') {
      return (
        <IgmfbMark
          className="h-5 w-5 shrink-0"
          primaryColor="#092B9C"
          accentColor="#FEBD11"
        />
      );
    }
    if (id === 'sensei') {
      return <SenseiMark className="h-5 w-5 shrink-0" color="#035AA6" />;
    }
    return <GirmitiMark className="h-5 w-5 shrink-0" />;
  };

  if (activeView === null) {
    return (
      <main className="pb-12 md:pb-0">
        <BrandOverviewCards
          onSelectBrand={handleExpandBrand}
          onCompareAll={handleOpenCompare}
        />
      </main>
    );
  }

  return (
    <main className="pb-28">
      {/* Compact Sticky Detail Header (Back to 3-card overview + Brand Switcher + Chapter Nav) */}
      <div className="sticky top-[62px] z-30 border-b border-[var(--border-hairline)] bg-[#F9F8F6]/94 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCloseDetail}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141413] transition hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] active:scale-95"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>All 3 Brands</span>
            </button>

            <div className="no-scrollbar hidden items-center gap-1.5 overflow-x-auto sm:flex">
              {BRAND_SYSTEMS.map((item) => {
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleExpandBrand(item.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#141413] text-white'
                        : 'text-[#52514C] hover:bg-black/5 hover:text-[#141413]'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.accentHex }}
                    />
                    <span>{item.shortName}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleOpenCompare}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  activeView === 'compare'
                    ? 'bg-[#141413] text-white'
                    : 'text-[#52514C] hover:bg-black/5 hover:text-[#141413]'
                }`}
              >
                <Columns3 className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Compare</span>
              </button>
            </div>
          </div>

          {activeView !== 'compare' && (
            <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
              {SECTION_NAV.map((item) => {
                const isCurrent = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold no-underline transition-all duration-200 ${
                      isCurrent
                        ? 'bg-[#1E3A8A]/10 text-[#1E3A8A]'
                        : 'text-[#52514C] hover:bg-black/5 hover:text-[#141413]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              {brand.linkedCaseStudy && (
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(brand.linkedCaseStudy!)}
                  className="ml-1 hidden shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-3 py-1.5 text-xs font-semibold text-[#141413] transition hover:border-[var(--border-strong)] active:scale-95 lg:inline-flex"
                >
                  <span>UX Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Compare All 3 View (Mobile Cards + Desktop Table) */}
      {activeView === 'compare' ? (
        <div className="animate-brand-in mx-auto mt-14 max-w-6xl space-y-8 px-6">
          <div>
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
              Cross-System Matrix
            </p>
            <h2 className="mt-2 mb-0 text-2xl font-bold tracking-[-0.025em] text-[#141413] sm:text-3xl">
              Three identities, compared as systems
            </h2>
          </div>

          {/* Mobile Stacked Cards (md:hidden) */}
          <div className="space-y-4 md:hidden">
            {BRAND_SYSTEMS.map((item) => (
              <div
                key={item.id}
                onClick={() => handleExpandBrand(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleExpandBrand(item.id);
                  }
                }}
                className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 transition hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {renderMiniMark(item.id)}
                    <div>
                      <div className="text-base font-bold text-[#141413]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#76746D]">{item.domain}</div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#76746D]" strokeWidth={1.75} />
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-4 text-xs">
                  <div className="m-0">
                    <dt className="text-[10.5px] font-bold uppercase tracking-wider text-[#76746D]">
                      Palette
                    </dt>
                    <dd className="m-0 mt-1.5 flex items-center gap-1.5">
                      {item.colors
                        .filter((c) => c.group !== 'neutral')
                        .slice(0, 4)
                        .map((c) => (
                          <span
                            key={c.hex}
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                    </dd>
                  </div>
                  <div className="m-0">
                    <dt className="text-[10.5px] font-bold uppercase tracking-wider text-[#76746D]">
                      Clear-Space Unit
                    </dt>
                    <dd className="m-0 mt-1 font-semibold text-[#141413]">
                      {item.clearSpace.unit}
                    </dd>
                  </div>
                  <div className="col-span-2 m-0">
                    <dt className="text-[10.5px] font-bold uppercase tracking-wider text-[#76746D]">
                      Typeface System
                    </dt>
                    <dd className="m-0 mt-1 text-[#52514C]">
                      {item.typography.primary}
                      {item.typography.secondary ? ' + Verdana' : ''}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          {/* Desktop Comparison Table (hidden md:block) */}
          <div className="hidden overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white md:block">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[#F9F8F6] text-[10.5px] font-bold uppercase tracking-wider text-[#76746D]">
                  <th className="px-6 py-4">System</th>
                  <th className="px-6 py-4">Market &amp; Domain</th>
                  <th className="px-6 py-4">Color Strategy</th>
                  <th className="px-6 py-4">Typeface(s)</th>
                  <th className="px-6 py-4">Clear-Space Unit</th>
                  <th className="px-6 py-4 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {BRAND_SYSTEMS.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleExpandBrand(item.id)}
                    className="cursor-pointer transition-colors hover:bg-[#F9F8F6]"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2.5">
                        {renderMiniMark(item.id)}
                        <span className="font-bold text-[#141413]">
                          {item.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-[#52514C]">{item.domain}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-1.5">
                        {item.colors
                          .filter((c) => c.group !== 'neutral')
                          .slice(0, 4)
                          .map((c) => (
                            <span
                              key={c.hex}
                              title={`${c.name} (${c.hex})`}
                              className="h-4 w-4 rounded-full border border-black/10"
                              style={{ backgroundColor: c.hex }}
                            />
                          ))}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-[#52514C]">
                      {item.typography.primary}
                      {item.typography.secondary ? ' + Verdana' : ''}
                    </td>
                    <td className="px-6 py-5 font-semibold text-[#141413]">
                      {item.clearSpace.unit}
                    </td>
                    <td className="px-6 py-5 text-right font-semibold text-[#1E3A8A]">
                      Open →
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Active Living Brand System Stage */
        <div
          key={brand.id}
          className="animate-brand-in mx-auto mt-14 max-w-6xl space-y-24 px-6"
        >
          {/* 01 Overview & OG Identity Plate */}
          <Reveal variant="clip">
          <section id="brand-overview" className="scroll-mt-32 space-y-8">
            <div
              ref={heroPlateRef}
              className="relative overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr]">
                {/* OG Named Logo Dark Specimen Plate */}
                <div
                  className="relative flex min-h-[320px] flex-col justify-between overflow-hidden p-8 text-white sm:p-10"
                  style={{ backgroundColor: brand.heroDarkBg }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                      {brand.domain}
                    </span>
                    {brand.version && (
                      <span className="tabular-nums text-[11px] text-white/55">
                        {brand.version}
                      </span>
                    )}
                  </div>

                  {/* OG Named Logos: IGMFB (2)OG.svg, Sensei SIGMA (2)OG.svg, Girmiti Software (9)OG.svg */}
                  <div
                    className="my-10 flex items-center justify-center px-2 transition-transform duration-150 ease-out"
                    style={{ transform: `scale(${logoScale.toFixed(3)})` }}
                  >
                    {brand.id === 'belema' && (
                      <IgmfbLockup
                        variant="horizontal-full"
                        primaryColor="#FFFFFF"
                        accentColor="#FEBD11"
                        className="h-14 w-auto max-w-full sm:h-16"
                      />
                    )}
                    {brand.id === 'sensei' && (
                      <SenseiLockup
                        variant="horizontal"
                        primaryColor="#FFFFFF"
                        accentColor="#ABD904"
                        className="h-16 w-auto max-w-full sm:h-20"
                      />
                    )}
                    {brand.id === 'girmiti' && (
                      <GirmitiLockup
                        variant="horizontal"
                        textColor="#FFFFFF"
                        className="scale-110 sm:scale-125"
                      />
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/75">
                    <span className="font-semibold italic">“{brand.tagline}”</span>
                    <span className="tabular-nums text-white/50">{brand.year}</span>
                  </div>
                </div>

                {/* Editorial Brand Story */}
                <div className="flex flex-col justify-between p-8 sm:p-10">
                  <div>
                    <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
                      01 · Brand Overview
                    </p>
                    <h2 className="mt-2 mb-4 text-2xl font-bold tracking-[-0.025em] text-[#141413] sm:text-3xl">
                      {brand.fullName}
                    </h2>

                    <div className="space-y-3 text-sm leading-relaxed text-[#52514C]">
                      {brand.narrativeParagraphs.map((para, i) => (
                        <p key={i} className="m-0">
                          {para}
                        </p>
                      ))}
                    </div>

                    {brand.consistencyNote && (
                      <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[#F9F8F6] p-4 text-xs leading-relaxed text-[#52514C]">
                        <strong className="mb-1 block text-[#141413]">
                          Why consistency matters
                        </strong>
                        {brand.consistencyNote}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
                    <div className="flex flex-wrap gap-2">
                      {brand.pillars.map((p) => (
                        <span
                          key={p.id}
                          className="rounded-full border border-[var(--border-hairline)] bg-[#F9F8F6] px-3 py-1 text-[11px] font-semibold text-[#141413]"
                        >
                          {p.title}
                        </span>
                      ))}
                    </div>

                    {brand.linkedCaseStudy && (
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(brand.linkedCaseStudy!)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 transition hover:opacity-80"
                        style={{ color: brand.accentHex }}
                      >
                        <span>Read UX Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <UxLensNote annotation={brand.uxRationale} visible={uxLens} />
          </section>
          </Reveal>

          {/* 02 Logo Lab */}
          <Reveal variant="clip" delayMs={40}>
            <BrandLogoLab brand={brand} />
          </Reveal>

          {/* 03 Color Studio */}
          <Reveal variant="clip" delayMs={40}>
            <BrandColorStudio brand={brand} />
          </Reveal>

          {/* 04 Typography Lab */}
          <Reveal variant="clip" delayMs={40}>
            <BrandTypeLab brand={brand} />
          </Reveal>

          {/* 05 Applications */}
          <Reveal variant="clip" delayMs={40}>
            <BrandApplications brand={brand} />
          </Reveal>
        </div>
      )}
    </main>
  );
};
