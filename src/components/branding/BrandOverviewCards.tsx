import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_SYSTEMS } from '../../data/brandingData';
import { BrandSystem, BrandSystemId } from '../../types/portfolio';
import {
  GirmitiLockup,
  GirmitiMark,
  IgmfbLockup,
  IgmfbMark,
  SenseiLockup,
  SenseiMark,
} from './BrandMarks';

interface BrandOverviewCardsProps {
  onSelectBrand: (id: BrandSystemId, triggerEl?: HTMLButtonElement | null) => void;
  onCompareAll?: () => void;
}

const renderBrandVisual = (brand: BrandSystem) => {
  if (brand.id === 'belema') {
    return (
      <div
        role="img"
        aria-label="IGMFB (Ineba Gogo Microfinance Bank) brand mark and colour visual"
        className="brand-showcase-bg absolute inset-0 overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 78% 22%, rgba(254, 189, 17, 0.28) 0%, transparent 48%), linear-gradient(155deg, #092B9C 0%, #061D6E 58%, #041247 100%)',
        }}
      >
        {/* Full-bleed watermark geometry */}
        <IgmfbMark
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-12 h-72 w-72 opacity-[0.14] md:h-88 md:w-88"
          primaryColor="#FFFFFF"
          accentColor="#FEBD11"
        />
        {/* Crisp centered-top lockup */}
        <div className="absolute inset-x-8 top-10 flex items-center justify-between md:top-12">
          <IgmfbLockup
            variant="horizontal-full"
            primaryColor="#FFFFFF"
            accentColor="#FEBD11"
            className="h-9 w-auto drop-shadow-sm sm:h-11"
          />
        </div>
      </div>
    );
  }

  if (brand.id === 'sensei') {
    return (
      <div
        role="img"
        aria-label="Sensei SIGMA brand mark and colour visual"
        className="brand-showcase-bg absolute inset-0 overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(171, 217, 4, 0.26) 0%, transparent 48%), linear-gradient(155deg, #034C8C 0%, #023666 58%, #011F3D 100%)',
        }}
      >
        <SenseiMark
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-12 h-72 w-72 opacity-[0.14] md:h-88 md:w-88"
          color="#ABD904"
        />
        <div className="absolute inset-x-8 top-10 flex items-center justify-between md:top-12">
          <SenseiLockup
            variant="horizontal"
            primaryColor="#FFFFFF"
            accentColor="#ABD904"
            className="h-10 w-auto drop-shadow-sm sm:h-12"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="Girmiti corporate brand mark and colour visual"
      className="brand-showcase-bg absolute inset-0 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 82% 20%, rgba(247, 151, 32, 0.24) 0%, transparent 46%), linear-gradient(155deg, #1B6B80 0%, #0E3D4B 56%, #071E26 100%)',
      }}
    >
      <GirmitiMark
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-12 h-72 w-72 opacity-[0.16] md:h-88 md:w-88"
      />
      <div className="absolute inset-x-8 top-10 flex items-center justify-between md:top-12">
        <GirmitiLockup
          variant="horizontal"
          textColor="#FFFFFF"
          className="origin-left scale-95 drop-shadow-sm sm:scale-105"
        />
      </div>
    </div>
  );
};

export const BrandOverviewCards: React.FC<BrandOverviewCardsProps> = ({
  onSelectBrand,
  onCompareAll,
}) => {
  return (
    <section
      aria-labelledby="living-brands-heading"
      className="mx-auto flex w-full max-w-[1280px] flex-col justify-center px-6 py-8 md:min-h-[calc(100vh-62px)] md:py-10"
    >
      {/* Section Heading */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-8">
        <div>
          <h1
            id="living-brands-heading"
            className="m-0 text-3xl font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl lg:text-[44px] lg:leading-[1.08]"
          >
            Living Brand Systems
          </h1>
          <p className="mt-2 mb-0 text-[15px] text-[#52514C] sm:text-[16px]">
            Three brands. Three markets. One system.
          </p>
        </div>

        {onCompareAll && (
          <button
            type="button"
            onClick={onCompareAll}
            className="self-start rounded-full border border-[var(--border-hairline)] bg-white px-4 py-2 text-xs font-semibold text-[#141413] transition hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:self-end"
          >
            Compare All 3
          </button>
        )}
      </div>

      {/* 3 Equal Cards Grid (1 row desktop/tablet, stacked mobile) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {BRAND_SYSTEMS.map((brand) => {
          const meta = brand.cardMeta;
          const eyebrow = meta?.eyebrow ?? brand.domain;
          const story = meta?.story ?? brand.tagline;
          const tags = meta?.tags ?? [
            'Logo',
            'Colour',
            'Typography',
            'Applications',
          ];

          return (
            <button
              key={brand.id}
              type="button"
              onClick={(e) => onSelectBrand(brand.id, e.currentTarget)}
              aria-label={`View ${brand.shortName} brand system — ${eyebrow}: ${story}`}
              className="brand-showcase-card group relative block h-[320px] w-full cursor-pointer overflow-hidden rounded-[24px] border border-white/[0.08] p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEBD11] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F9F8F6] md:h-[480px] lg:h-[clamp(500px,calc(100vh-240px),620px)]"
            >
              {/* Full-bleed Brand Colour & Mark Visual */}
              {renderBrandVisual(brand)}

              {/* Bottom-to-top Dark Gradient Scrims (base + hover deepen) */}
              <div
                aria-hidden="true"
                className="brand-showcase-scrim pointer-events-none absolute inset-0"
              />
              <div
                aria-hidden="true"
                className="brand-showcase-scrim-hover pointer-events-none absolute inset-0"
              />

              {/* Bottom-Left Content Overlay (32px padding on sm+) */}
              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                <div className="transition-transform duration-450 ease-out md:translate-y-2 md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0">
                  {/* 40px Gold Accent Line */}
                  <div
                    aria-hidden="true"
                    className="mb-3.5 h-[2px] w-[40px] rounded-full bg-[#FEBD11]"
                  />

                  {/* Standard Text Eyebrow (no pill background) */}
                  <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
                    {eyebrow}
                  </p>

                  {/* Brand Name */}
                  <h2 className="mt-1.5 mb-0 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-white lg:text-[38px]">
                    {brand.shortName === 'Girmiti' ? 'Girmiti' : brand.shortName}
                  </h2>

                  {/* One-Line Story */}
                  <p className="mt-2 mb-0 text-[16px] leading-snug text-white/90">
                    {story}
                  </p>

                  {/* Tags (outline white 30%) */}
                  <div
                    aria-hidden="true"
                    className="mt-4 flex flex-wrap gap-1.5"
                  >
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/30 px-2.5 py-0.5 text-[11px] font-medium text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA (always visible on mobile; fades/raises on desktop hover/focus) */}
                  <div className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white transition-all duration-300 ease-out md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                    <span>View brand system</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 ease-out md:group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
