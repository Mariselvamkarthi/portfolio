import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { BrandSystem } from '../../types/portfolio';

interface BrandTypeLabProps {
  brand: BrandSystem;
}

const DEFAULT_SAMPLES: Record<string, string> = {
  belema: 'Your Wealth Channel',
  sensei: 'Learn first. Trade later.',
  girmiti: 'Making Complex Simple with AI & Fintech',
};

export const BrandTypeLab: React.FC<BrandTypeLabProps> = ({ brand }) => {
  const [customText, setCustomText] = useState(DEFAULT_SAMPLES[brand.id] ?? brand.tagline);
  const [fontSize, setFontSize] = useState(38);
  const [activeSpecIdx, setActiveSpecIdx] = useState(0);

  const spec = brand.typography.specs[activeSpecIdx] ?? brand.typography.specs[0];

  const handleReset = () => {
    setCustomText(DEFAULT_SAMPLES[brand.id] ?? brand.tagline);
    setFontSize(38);
  };

  return (
    <section id="brand-type" className="scroll-mt-32 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
            04 · Typography System
          </p>
          <h2 className="mt-2 mb-0 text-2xl font-bold tracking-[-0.025em] text-[#141413] sm:text-3xl">
            {brand.typography.primary}
            {brand.typography.secondary ? ` & ${brand.typography.secondary.replace(' (Official Docs)', '')}` : ''}
          </h2>
        </div>

        {brand.typography.specs.length > 1 && (
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-white p-1">
            {brand.typography.specs.map((s, idx) => (
              <button
                key={s.typeface}
                type="button"
                onClick={() => setActiveSpecIdx(idx)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                  activeSpecIdx === idx
                    ? 'bg-[#141413] text-white'
                    : 'text-[#52514C] hover:text-[#141413]'
                }`}
              >
                {s.typeface}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Specimen Playground */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[#F9F8F6] px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold text-[#141413]">{spec.typeface}</span>
            <span className="text-[#76746D]">·</span>
            <span className="text-[#52514C]">{spec.role}</span>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#52514C]">
              <span className="tabular-nums">{fontSize}px</span>
              <input
                type="range"
                min={20}
                max={64}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="h-1.5 w-24 cursor-pointer accent-[#141413]"
                aria-label="Preview font size"
              />
            </label>
            <button
              type="button"
              onClick={handleReset}
              title="Reset specimen"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white text-[#52514C] transition hover:text-[#141413]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            aria-label="Type custom specimen preview text"
            className={`${spec.specimenClass} w-full border-0 border-b border-[var(--border-hairline)] bg-transparent pb-4 font-bold tracking-[-0.025em] text-[#141413] outline-none transition-colors focus:border-[#141413]`}
            style={{ fontSize: `clamp(24px, ${fontSize}px, 64px)`, lineHeight: 1.12 }}
          />
          <p className="mt-2 mb-0 text-[11px] text-[#76746D]">
            Click the headline above to type your own text. Portfolio chrome remains strictly in Plus Jakarta Sans.
          </p>

          {/* Weight Ladder + Character Set */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[#F9F8F6] px-5">
              {spec.weights.map((w) => (
                <div
                  key={w.label}
                  className="flex items-baseline justify-between gap-4 py-3.5"
                >
                  <span
                    className={`${spec.specimenClass} text-lg text-[#141413] sm:text-xl`}
                    style={{
                      fontWeight: w.value,
                      fontStyle: w.italic ? 'italic' : 'normal',
                    }}
                  >
                    {spec.typeface}
                  </span>
                  <span className="tabular-nums shrink-0 text-xs font-medium text-[#76746D]">
                    {w.label} · {w.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[#141413] p-6 text-white">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/55">
                Character Set Specimen
              </div>
              <div
                className={`${spec.specimenClass} my-5 space-y-3 text-lg tracking-[0.06em] sm:text-xl`}
                style={{ color: brand.accentSecondaryHex ?? '#FFFFFF' }}
              >
                <div>A B C D E F G H I J K L M</div>
                <div>N O P Q R S T U V W X Y Z</div>
                <div className="text-white/85">a b c d e f g h i j k l m n o</div>
                <div className="text-white/85">p q r s t u v w x y z</div>
                <div className="tabular-nums text-white">0 1 2 3 4 5 6 7 8 9</div>
              </div>
              <p className="m-0 text-xs leading-relaxed text-white/65">
                {spec.notes}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Dual-Context Scale Table (Girmiti exact guideline specs) */}
      {brand.typography.specs.some((s) => s.sizes && s.sizes.length > 0) && (
        <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white">
          <div className="border-b border-[var(--border-hairline)] px-6 py-4">
            <h3 className="m-0 text-sm font-bold text-[#141413]">
              Dual-context typography specification table
            </h3>
            <p className="mt-0.5 mb-0 text-xs text-[#76746D]">
              Official print/document vs. digital product UI type hierarchy.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[#F9F8F6] text-[10.5px] font-bold uppercase tracking-wider text-[#76746D]">
                  <th className="px-6 py-3">Typeface</th>
                  <th className="px-6 py-3">Primary Use</th>
                  <th className="px-6 py-3">Weights</th>
                  <th className="px-6 py-3">Recommended Scale</th>
                  <th className="px-6 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {brand.typography.specs.map((s) => (
                  <tr key={s.typeface} className="align-top transition-colors hover:bg-[#F9F8F6]/60">
                    <td className="px-6 py-4 font-bold text-[#141413]">
                      <span className={s.specimenClass}>{s.typeface}</span>
                    </td>
                    <td className="px-6 py-4 text-[#52514C]">{s.role}</td>
                    <td className="px-6 py-4 text-[#52514C]">
                      {s.weights.map((w) => w.label).join(', ')}
                    </td>
                    <td className="tabular-nums px-6 py-4 text-[#141413]">
                      {s.sizes?.map((sz) => (
                        <div key={sz.level}>
                          <strong className="font-semibold">{sz.level}:</strong> {sz.size}
                        </div>
                      ))}
                    </td>
                    <td className="px-6 py-4 text-[#76746D]">{s.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
