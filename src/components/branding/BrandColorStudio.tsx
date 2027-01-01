import React, { useState } from 'react';
import { ArrowRight, Check, Copy, ShieldCheck } from 'lucide-react';
import { BrandColorToken, BrandSystem } from '../../types/portfolio';
import { Reveal } from '../ui/Reveal';
import {
  copyToClipboard,
  getContrastRatio,
  getWcagRating,
  hexToRgbString,
} from '../../utils/colorUtils';

interface BrandColorStudioProps {
  brand: BrandSystem;
}

export const BrandColorStudio: React.FC<BrandColorStudioProps> = ({ brand }) => {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [copyMode, setCopyMode] = useState<'hex' | 'rgb'>('hex');

  const handleCopy = async (tokenValue: string) => {
    const ok = await copyToClipboard(tokenValue);
    if (!ok) return;
    setCopiedValue(tokenValue);
    setTimeout(() => setCopiedValue((prev) => (prev === tokenValue ? null : prev)), 1800);
  };

  const groups: { key: 'primary' | 'secondary' | 'neutral'; label: string }[] = [
    { key: 'primary', label: 'Primary Palette' },
    { key: 'secondary', label: 'Secondary Palette' },
    { key: 'neutral', label: 'Neutral Palette' },
  ];

  const renderSwatchCard = (c: BrandColorToken, idx: number) => {
    const rgb = c.rgb ?? hexToRgbString(c.hex);
    const val = copyMode === 'hex' ? c.hex : `rgb(${rgb})`;
    const isCopied = copiedValue === val;
    const vsWhite = getContrastRatio(c.hex, '#FFFFFF');
    const vsDark = getContrastRatio(c.hex, '#141413');
    const whiteGrade = getWcagRating(vsWhite);
    const darkGrade = getWcagRating(vsDark);

    return (
      <Reveal key={c.hex + c.name} delayMs={idx * 65} variant="rise">
      <button
        type="button"
        onClick={() => handleCopy(val)}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-sm active:scale-[0.99]"
      >
        <div
          className="relative flex h-28 w-full items-end justify-between p-4"
          style={{
            backgroundColor: c.hex,
            borderBottom: c.hex.toUpperCase() === '#FFFFFF' ? '1px solid rgba(20,20,19,0.08)' : undefined,
          }}
        >
          <span
            className={`tabular-nums rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
              c.darkText
                ? 'bg-black/10 text-[#141413]'
                : 'bg-white/15 text-white'
            }`}
          >
            {isCopied ? 'Copied!' : val}
          </span>
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 ${
              c.darkText
                ? 'bg-black/10 text-[#141413]'
                : 'bg-white/15 text-white'
            } ${isCopied ? 'scale-105 opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
          >
            {isCopied ? (
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            ) : (
              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="text-sm font-bold text-[#141413]">{c.name}</div>
            <div className="mt-0.5 text-[11px] font-semibold text-[#52514C]">
              {c.role}
            </div>
            <p className="mt-1.5 mb-0 text-xs leading-relaxed text-[#76746D]">
              {c.psychology}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#F9F8F6] px-2 py-0.5 text-[10.5px] font-semibold text-[#52514C] tabular-nums">
              <span>vs White: {vsWhite.toFixed(1)}:1</span>
              <span
                className={
                  whiteGrade === 'Low' ? 'text-rose-600' : 'text-emerald-700'
                }
              >
                {whiteGrade}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-[#F9F8F6] px-2 py-0.5 text-[10.5px] font-semibold text-[#52514C] tabular-nums">
              <span>vs Ink: {vsDark.toFixed(1)}:1</span>
              <span
                className={
                  darkGrade === 'Low' ? 'text-rose-600' : 'text-emerald-700'
                }
              >
                {darkGrade}
              </span>
            </span>
          </div>
        </div>
      </button>
      </Reveal>
    );
  };

  const secondaryColor = brand.accentSecondaryHex ?? brand.accentHex;
  const secondaryText =
    getContrastRatio(secondaryColor, '#141413') >= 4.5 ? '#141413' : '#FFFFFF';
  const primaryText =
    getContrastRatio(brand.accentHex, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#141413';

  return (
    <section id="brand-color" className="scroll-mt-32 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
            03 · Color Architecture &amp; Accessibility
          </p>
          <h2 className="mt-2 mb-0 text-2xl font-bold tracking-[-0.025em] text-[#141413] sm:text-3xl">
            Semantic tokens, shade ramps &amp; WCAG contrast
          </h2>
        </div>

        <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-white p-1">
          {(['hex', 'rgb'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setCopyMode(mode)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold uppercase transition ${
                copyMode === mode
                  ? 'bg-[#141413] text-white'
                  : 'text-[#52514C] hover:text-[#141413]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Grouped Color Cards */}
      <div className="space-y-8">
        {groups.map((grp) => {
          const items = brand.colors.filter(
            (c) => (c.group ?? 'primary') === grp.key
          );
          if (items.length === 0) return null;
          return (
            <div key={grp.key}>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#76746D]">
                {grp.label}{' '}
                <span className="font-normal normal-case tracking-normal">
                  (click any swatch to copy {copyMode.toUpperCase()})
                </span>
              </h3>
              <div
                className={`grid grid-cols-1 gap-4 ${
                  items.length === 2
                    ? 'sm:grid-cols-2'
                    : items.length === 3
                    ? 'sm:grid-cols-3'
                    : 'sm:grid-cols-2 lg:grid-cols-4'
                }`}
              >
                {items.map((item, idx) => renderSwatchCard(item, idx))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Palette Origin Strip (Sensei alpine lake inspiration) */}
      {brand.paletteOrigin && (
        <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white p-6">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_1.1fr]">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#035AA6]">
                Palette Origin
              </span>
              <h3 className="mt-1 mb-2 text-lg font-bold text-[#141413]">
                {brand.paletteOrigin.title}
              </h3>
              <p className="m-0 text-xs leading-relaxed text-[#52514C]">
                {brand.paletteOrigin.description}
              </p>
            </div>
            <div className="space-y-2.5">
              <div
                className="h-16 w-full rounded-xl shadow-inner"
                style={{
                  background: `linear-gradient(110deg, ${brand.paletteOrigin.gradientStops[0]} 0%, ${brand.paletteOrigin.gradientStops[1]} 32%, ${brand.paletteOrigin.gradientStops[2]} 64%, ${brand.paletteOrigin.gradientStops[3]} 82%, ${brand.paletteOrigin.gradientStops[4]} 100%)`,
                }}
              />
              <div className="flex justify-between gap-1.5">
                {brand.paletteOrigin.gradientStops.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => handleCopy(hex)}
                    className="flex-1 rounded-lg border border-[var(--border-hairline)] bg-[#F9F8F6] py-1.5 text-center tabular-nums text-[10.5px] font-semibold text-[#52514C] transition hover:border-[var(--border-strong)] hover:text-[#141413]"
                  >
                    {copiedValue === hex ? 'Copied' : hex}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tonal Shade & Tint Ramps */}
      {brand.ramps.length > 0 && (
        <div className="space-y-4 rounded-2xl border border-[var(--border-hairline)] bg-white p-6">
          <div>
            <h3 className="m-0 text-sm font-bold text-[#141413]">
              Tonal shade &amp; tint ramps
            </h3>
            <p className="mt-1 mb-0 text-xs text-[#76746D]">
              Click any step to copy its exact HEX token for UI states, charts, and surfaces.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {brand.ramps.map((ramp) => (
              <div key={ramp.label}>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#141413]">
                  <span>{ramp.label}</span>
                  <span className="tabular-nums text-[11px] font-medium text-[#76746D]">
                    {ramp.swatches.length} steps
                  </span>
                </div>
                <div className="flex h-12 overflow-hidden rounded-xl border border-[var(--border-hairline)]">
                  {ramp.swatches.map((swatch, idx) => (
                    <button
                      key={`${ramp.label}-${idx}`}
                      type="button"
                      title={`Copy ${swatch}`}
                      onClick={() => handleCopy(swatch)}
                      className="group relative flex-1 transition-all duration-200 hover:flex-[1.6] focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
                      style={{ backgroundColor: swatch }}
                    >
                      <span
                        className={`pointer-events-none absolute inset-x-0 bottom-1 text-center tabular-nums text-[9px] font-bold opacity-0 transition-opacity group-hover:opacity-100 ${
                          getContrastRatio(swatch, '#FFFFFF') >= 4.5
                            ? 'text-white'
                            : 'text-[#141413]'
                        }`}
                      >
                        {copiedValue === swatch ? '✓' : swatch.slice(1)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live UI Token Application Preview */}
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[#F2F0EB] p-6 sm:p-8">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#52514C]">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Live UI Token Preview - {brand.shortName}</span>
          </span>
          <span className="text-[11px] text-[#76746D]">
            Painted dynamically from brand tokens
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-xs">
            <span
              className="inline-block rounded-full px-3 py-1 text-[11px] font-bold"
              style={{ backgroundColor: brand.accentSoft, color: brand.accentHex }}
            >
              {brand.id === 'belema'
                ? 'Verified Tier 1 Account'
                : brand.id === 'sensei'
                ? 'Level 3 · Paper Challenge'
                : 'Enterprise Settlement Live'}
            </span>
            <h4 className="mt-3 mb-1 text-xl font-bold tracking-tight text-[#141413]">
              {brand.id === 'belema'
                ? '₦ 245,800.00'
                : brand.id === 'sensei'
                ? '+$1,420.50 Simulated P&L'
                : '99.98% Gateway Uptime'}
            </h4>
            <p className="m-0 text-xs text-[#76746D]">
              {brand.tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: brand.accentHex, color: primaryText }}
              >
                <span>
                  {brand.id === 'belema'
                    ? 'Transfer Money'
                    : brand.id === 'sensei'
                    ? 'Start Challenge'
                    : 'View Console'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
              <span
                className="inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold"
                style={{ backgroundColor: secondaryColor, color: secondaryText }}
              >
                {brand.id === 'belema'
                  ? 'Pay Bills'
                  : brand.id === 'sensei'
                  ? '+250 XP'
                  : 'Download Spec'}
              </span>
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-2xl p-6 text-white"
            style={{ backgroundColor: brand.heroDarkBg }}
          >
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/60">
              Dark Surface Balance
            </div>
            <div className="my-4 flex items-center gap-3">
              <span
                className="h-10 w-10 rounded-xl"
                style={{ backgroundColor: brand.accentHex }}
              />
              <span
                className="h-10 w-10 rounded-xl"
                style={{ backgroundColor: secondaryColor }}
              />
              <span className="h-10 flex-1 rounded-xl border border-white/15 bg-white/10" />
            </div>
            <div className="text-[11px] leading-snug text-white/75">
              60% neutral surface · 30% structural ink · 10% brand signal.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
