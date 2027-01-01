import React, { useState } from 'react';
import { Check, Grid3x3, Sparkles, X } from 'lucide-react';
import { BrandSystem } from '../../types/portfolio';
import { Reveal } from '../ui/Reveal';
import {
  GirmitiHighlight,
  GirmitiLockup,
  GirmitiMark,
  IgmfbHighlight,
  IgmfbLockup,
  IgmfbMark,
  SenseiHighlight,
  SenseiLockup,
  SenseiMark,
} from './BrandMarks';

interface BrandLogoLabProps {
  brand: BrandSystem;
}

type ClearSpaceMode = 'horizontal' | 'stacked' | 'mark';

export const BrandLogoLab: React.FC<BrandLogoLabProps> = ({ brand }) => {
  const [pinnedPillar, setPinnedPillar] = useState<string>('all');
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);
  const [showSafeZone, setShowSafeZone] = useState(true);
  const [csMode, setCsMode] = useState<ClearSpaceMode>('horizontal');

  const activeHighlight = hoveredPillar ?? pinnedPillar;
  const activePillarObj = brand.pillars.find((p) => p.id === activeHighlight);
  const unitLabel = brand.clearSpace.unit;

  const renderSpotlightMark = () => {
    if (brand.id === 'belema') {
      return (
        <IgmfbMark
          className="h-36 w-36 transition-transform duration-500"
          primaryColor="#1D4ED8"
          accentColor="#FEBD11"
          highlight={activeHighlight as IgmfbHighlight}
        />
      );
    }
    if (brand.id === 'sensei') {
      return (
        <SenseiMark
          className="h-36 w-40 transition-transform duration-500"
          color="#0373C7"
          highlight={activeHighlight as SenseiHighlight}
        />
      );
    }
    return (
      <GirmitiMark
        className="h-36 w-36 transition-transform duration-500"
        highlight={activeHighlight as GirmitiHighlight}
      />
    );
  };

  const renderSafeZoneLogo = () => {
    if (brand.id === 'belema') {
      if (csMode === 'mark') {
        return <IgmfbMark className="h-20 w-20" primaryColor="#1D4ED8" accentColor="#FEBD11" />;
      }
      if (csMode === 'stacked') {
        return (
          <IgmfbLockup
            variant="stacked-short"
            primaryColor="#FFFFFF"
            accentColor="#FEBD11"
            taglineColor="#FFFFFF"
          />
        );
      }
      return (
        <IgmfbLockup
          variant="horizontal-short"
          primaryColor="#FFFFFF"
          accentColor="#FEBD11"
          className="h-12 w-auto max-w-[260px]"
        />
      );
    }

    if (brand.id === 'sensei') {
      if (csMode === 'mark') {
        return <SenseiMark className="h-24 w-28" color="#0373C7" />;
      }
      if (csMode === 'stacked') {
        return (
          <SenseiLockup
            variant="stacked"
            primaryColor="#0373C7"
            accentColor="#ABD904"
            className="h-28 w-auto max-w-[180px]"
          />
        );
      }
      return (
        <SenseiLockup
          variant="horizontal"
          primaryColor="#FFFFFF"
          accentColor="#ABD904"
          className="h-14 w-auto max-w-[290px]"
        />
      );
    }

    if (csMode === 'mark') {
      return <GirmitiMark className="h-24 w-24" />;
    }
    if (csMode === 'stacked') {
      return <GirmitiLockup variant="vertical" textColor="#FFFFFF" />;
    }
    return <GirmitiLockup variant="horizontal" textColor="#FFFFFF" />;
  };

  const gridCellAccent =
    brand.id === 'belema'
      ? 'border-[#FEBD11]/55 text-[#FEBD11] bg-[#FEBD11]/10'
      : brand.id === 'sensei'
      ? 'border-[#ABD904]/55 text-[#ABD904] bg-[#ABD904]/10'
      : 'border-[#E22727]/55 text-[#FCA5A5] bg-[#E22727]/15';

  const dashedBorder =
    brand.id === 'belema'
      ? 'border-[#FEBD11]/45'
      : brand.id === 'sensei'
      ? 'border-[#ABD904]/45'
      : 'border-[#E22727]/45';

  return (
    <section id="brand-logo" className="scroll-mt-32 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
            02 · Logo, Grid &amp; Concept
          </p>
          <h2 className="mt-2 mb-0 text-2xl font-bold tracking-[-0.025em] text-[#141413] sm:text-3xl">
            Concept anatomy, safe zone &amp; lockups
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowSafeZone((v) => !v)}
          aria-pressed={showSafeZone}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 ${
            showSafeZone
              ? 'border-[#141413] bg-[#141413] text-white'
              : 'border-[var(--border-hairline)] bg-white text-[#141413] hover:border-[var(--border-strong)]'
          }`}
        >
          <Grid3x3 className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>{showSafeZone ? 'Grid & Clear Space: On' : 'Grid & Clear Space: Off'}</span>
        </button>
      </div>

      {/* 1. Interactive Concept Spotlight (Consistent across ALL 3 Brands) */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Isolated Dark Spotlight Canvas */}
          <div className="blueprint-grid-dark relative flex min-h-[300px] flex-col items-center justify-center bg-[#07090F] p-10">
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/80">
              <Sparkles
                className="h-3 w-3"
                style={{ color: brand.accentSecondaryHex ?? '#FFFFFF' }}
                strokeWidth={1.75}
              />
              <span>{activePillarObj ? activePillarObj.title : 'Full emblem'}</span>
            </span>

            <div className="relative flex h-44 w-44 items-center justify-center">
              {showSafeZone && (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-4 rounded-2xl border border-dashed ${dashedBorder}`}
                />
              )}
              {renderSpotlightMark()}
            </div>

            <button
              type="button"
              onClick={() => {
                setPinnedPillar('all');
                setHoveredPillar(null);
              }}
              className="mt-7 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              Reset full emblem
            </button>
          </div>

          {/* Concept Pillars Grid */}
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <h3 className="m-0 text-sm font-bold text-[#141413]">
              Concept behind the logo
            </h3>
            <p className="mt-1 mb-5 text-xs text-[#76746D]">
              Hover to preview or click to pin - non-selected parts fade calmly so only the active element stands out.
            </p>

            <div
              onMouseLeave={() => setHoveredPillar(null)}
              className={`grid grid-cols-1 gap-3 ${
                brand.pillars.length === 3 ? 'sm:grid-cols-1' : 'sm:grid-cols-2'
              }`}
            >
              {brand.pillars.map((pillar, idx) => {
                const isSelected = activeHighlight === pillar.id;
                const isPinned = pinnedPillar === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onMouseEnter={() => setHoveredPillar(pillar.id)}
                    onClick={() =>
                      setPinnedPillar((prev) => (prev === pillar.id ? 'all' : pillar.id))
                    }
                    className={`rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] ${
                      isSelected
                        ? 'bg-white shadow-xs'
                        : 'border-[var(--border-hairline)] bg-[#F9F8F6] hover:border-[var(--border-strong)] hover:bg-white'
                    }`}
                    style={
                      isSelected
                        ? { borderColor: brand.accentHex }
                        : undefined
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="tabular-nums text-[10.5px] font-bold uppercase tracking-wider"
                        style={{ color: brand.accentHex }}
                      >
                        0{idx + 1} · {pillar.subtitle}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-all duration-200 ${
                          isSelected ? 'scale-125' : 'opacity-25'
                        }`}
                        style={{
                          backgroundColor: isPinned
                            ? brand.accentHex
                            : isSelected
                            ? brand.accentSecondaryHex ?? brand.accentHex
                            : brand.accentHex,
                        }}
                      />
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-[#141413]">
                      {pillar.title}
                    </div>
                    <p className="mt-1 mb-0 text-xs leading-relaxed text-[#52514C]">
                      {pillar.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Perfectly Aligned CSS-Grid Clear-Space Blueprint (Consistent for ALL 3 Brands) */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] p-6">
          <div>
            <h3 className="m-0 text-sm font-bold text-[#141413]">
              Clear space - “{unitLabel}” unit safe zone
            </h3>
            <p className="mt-1 mb-0 max-w-2xl text-xs text-[#76746D]">
              {brand.clearSpace.summary}
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[#F9F8F6] p-1">
            {(['horizontal', 'stacked', 'mark'] as ClearSpaceMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setCsMode(mode)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition ${
                  csMode === mode
                    ? 'bg-[#141413] text-white'
                    : 'text-[#52514C] hover:text-[#141413]'
                }`}
              >
                {mode === 'mark' ? 'Logo Mark' : mode}
              </button>
            ))}
          </div>
        </div>

        {/* Exact 3x3 Structural Grid - mathematically aligned, never drifts! */}
        <div className="blueprint-grid-dark flex min-h-[280px] flex-col items-center justify-center bg-[#090B10] px-6 py-10">
          <div className="inline-grid grid-cols-[34px_auto_34px] grid-rows-[34px_auto_34px]">
            {/* Top row */}
            <div
              className={`flex items-center justify-center rounded-tl-md border text-[10px] font-bold transition-opacity duration-200 ${
                showSafeZone ? `${gridCellAccent} opacity-100` : 'border-transparent opacity-0'
              }`}
            >
              {unitLabel}
            </div>
            <div
              className={`border-y border-dashed transition-opacity duration-200 ${
                showSafeZone ? `${dashedBorder} opacity-100` : 'border-transparent opacity-0'
              }`}
            />
            <div
              className={`flex items-center justify-center rounded-tr-md border text-[10px] font-bold transition-opacity duration-200 ${
                showSafeZone ? `${gridCellAccent} opacity-100` : 'border-transparent opacity-0'
              }`}
            >
              {unitLabel}
            </div>

            {/* Middle row */}
            <div
              className={`border-x border-dashed transition-opacity duration-200 ${
                showSafeZone ? `${dashedBorder} opacity-100` : 'border-transparent opacity-0'
              }`}
            />
            <div
              className={`flex min-h-[112px] min-w-[140px] items-center justify-center px-6 py-5 transition-colors duration-200 ${
                showSafeZone ? `border border-dashed ${dashedBorder}` : 'border border-transparent'
              }`}
            >
              {renderSafeZoneLogo()}
            </div>
            <div
              className={`border-x border-dashed transition-opacity duration-200 ${
                showSafeZone ? `${dashedBorder} opacity-100` : 'border-transparent opacity-0'
              }`}
            />

            {/* Bottom row */}
            <div
              className={`flex items-center justify-center rounded-bl-md border text-[10px] font-bold transition-opacity duration-200 ${
                showSafeZone ? `${gridCellAccent} opacity-100` : 'border-transparent opacity-0'
              }`}
            >
              {unitLabel}
            </div>
            <div
              className={`border-y border-dashed transition-opacity duration-200 ${
                showSafeZone ? `${dashedBorder} opacity-100` : 'border-transparent opacity-0'
              }`}
            />
            <div
              className={`flex items-center justify-center rounded-br-md border text-[10px] font-bold transition-opacity duration-200 ${
                showSafeZone ? `${gridCellAccent} opacity-100` : 'border-transparent opacity-0'
              }`}
            >
              {unitLabel}
            </div>
          </div>

          {brand.clearSpace.gridDims && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[11px] text-white/60 tabular-nums">
              <span>Top / Left / Right padding: {brand.clearSpace.gridDims.top}px</span>
              <span className="text-white/25">·</span>
              <span>Bottom padding: {brand.clearSpace.gridDims.bottom}px</span>
              <span className="text-white/25">·</span>
              <span>
                Emblem box: {brand.clearSpace.gridDims.innerW} × {brand.clearSpace.gridDims.innerH}px
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 3. Approved Lockup & Surface Variations (Exact real SVGs) */}
      <div>
        <h3 className="mb-3 text-sm font-bold text-[#141413]">
          Approved lockup &amp; surface variations
        </h3>

        {brand.id === 'belema' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex h-40 items-center justify-center rounded-2xl bg-[#FEBD11] p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <IgmfbLockup
                variant="stacked-short"
                primaryColor="#092B9C"
                accentColor="#092B9C"
                taglineColor="#092B9C"
              />
            </div>
            <div className="flex h-40 items-center justify-center rounded-2xl bg-[#092B9C] p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <IgmfbLockup
                variant="stacked-short"
                primaryColor="#FFFFFF"
                accentColor="#FFFFFF"
                taglineColor="#FFFFFF"
              />
            </div>
            <div className="flex h-40 items-center justify-center rounded-2xl bg-[#0A0B0E] p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <IgmfbLockup
                variant="horizontal-short"
                primaryColor="#FFFFFF"
                accentColor="#FEBD11"
                className="h-11 w-auto max-w-full"
              />
            </div>
            <div className="flex h-40 items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-white p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <IgmfbLockup
                variant="horizontal-short"
                primaryColor="#141413"
                accentColor="#141413"
                className="h-11 w-auto max-w-full"
              />
            </div>
            <div className="flex h-36 items-center justify-center rounded-2xl bg-[#092B9C] p-6 sm:col-span-2 transition-transform duration-300 hover:-translate-y-0.5">
              <IgmfbLockup
                variant="horizontal-full"
                primaryColor="#FEBD11"
                accentColor="#FFFFFF"
                className="h-12 w-auto max-w-[300px]"
              />
            </div>
            <div className="flex h-36 items-center justify-center rounded-2xl bg-[#FEBD11] p-6 sm:col-span-2 transition-transform duration-300 hover:-translate-y-0.5">
              <IgmfbLockup
                variant="horizontal-full"
                primaryColor="#092B9C"
                accentColor="#092B9C"
                className="h-12 w-auto max-w-[300px]"
              />
            </div>
          </div>
        )}

        {brand.id === 'sensei' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex h-40 items-center justify-center rounded-2xl bg-[#121314] p-6 lg:col-span-2 transition-transform duration-300 hover:-translate-y-0.5">
              <SenseiLockup
                variant="horizontal"
                primaryColor="#FFFFFF"
                accentColor="#ABD904"
                className="h-14 w-auto max-w-full"
              />
            </div>
            <div className="flex h-40 items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-white p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <SenseiLockup
                variant="stacked"
                primaryColor="#035AA6"
                accentColor="#8CB300"
                className="h-24 w-auto"
              />
            </div>
            <div className="flex h-40 items-center justify-center rounded-2xl bg-[#034C8C] p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <SenseiLockup
                variant="stacked"
                primaryColor="#FFFFFF"
                accentColor="#ABD904"
                className="h-24 w-auto"
              />
            </div>
          </div>
        )}

        {brand.id === 'girmiti' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex h-40 items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-white p-6 lg:col-span-2 transition-transform duration-300 hover:-translate-y-0.5">
              <GirmitiLockup variant="horizontal" textColor="#141413" />
            </div>
            <div className="flex h-40 items-center justify-center rounded-2xl bg-[#060708] p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <GirmitiLockup variant="vertical" textColor="#FFFFFF" />
            </div>
            <div className="flex h-40 items-center justify-center rounded-2xl bg-[#F2F0EB] p-6 transition-transform duration-300 hover:-translate-y-0.5">
              <GirmitiMark className="h-20 w-20" />
            </div>
          </div>
        )}
      </div>

      {/* 4. Usage Specifications - Do's & Don'ts */}
      <div>
        <h3 className="mb-3 text-sm font-bold text-[#141413]">
          Usage specifications - do’s &amp; don’ts
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {brand.dosAndDonts.map((rule, idx) => (
            <Reveal key={rule.id} delayMs={idx * 65} variant="rise">
            <div
              className="group h-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-sm"
            >
              <div
                className={`relative flex h-32 items-center justify-center p-5 ${
                  rule.demoVariant === 'mono-dark'
                    ? 'bg-[#121314]'
                    : rule.demoVariant === 'low-contrast'
                    ? 'bg-[#D8D6CF]'
                    : 'bg-[#F2F0EB]'
                }`}
              >
                <span
                  className={`absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full ${
                    rule.allowed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  {rule.allowed ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  ) : (
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                  )}
                </span>

                {brand.id === 'belema' && (
                  <IgmfbMark
                    className={`h-16 w-16 transition-transform duration-300 ${
                      rule.demoVariant === 'stretched' ? 'scale-x-150 scale-y-75' : ''
                    }`}
                    primaryColor={
                      rule.demoVariant === 'mono-dark'
                        ? '#FFFFFF'
                        : rule.demoVariant === 'low-contrast'
                        ? '#B7B4AC'
                        : '#092B9C'
                    }
                    accentColor={
                      rule.demoVariant === 'mono-dark'
                        ? '#FFFFFF'
                        : rule.demoVariant === 'low-contrast'
                        ? '#C9C6BE'
                        : '#FEBD11'
                    }
                  />
                )}

                {brand.id === 'sensei' && (
                  <SenseiMark
                    className="h-16 w-20"
                    color={
                      rule.demoVariant === 'mono-dark'
                        ? '#FFFFFF'
                        : rule.demoVariant === 'flat-grey'
                        ? '#8C8C8C'
                        : rule.demoVariant === 'bad-recolor'
                        ? '#C026D3'
                        : '#035AA6'
                    }
                  />
                )}

                {brand.id === 'girmiti' && (
                  <GirmitiMark
                    className={`h-16 w-16 ${
                      rule.demoVariant === 'stretched' ? 'scale-x-150 scale-y-75' : ''
                    }`}
                    monoColor={
                      rule.demoVariant === 'mono-dark'
                        ? '#FFFFFF'
                        : rule.demoVariant === 'low-contrast'
                        ? '#C5C2BA'
                        : undefined
                    }
                  />
                )}
              </div>

              <div className="p-4">
                <div
                  className={`text-xs font-bold ${
                    rule.allowed ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {rule.allowed ? 'Do' : 'Don’t'} · {rule.label}
                </div>
                <p className="mt-1 mb-0 text-xs leading-snug text-[#52514C]">
                  {rule.reason}
                </p>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
