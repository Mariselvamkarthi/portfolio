import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../../data/portfolioData';
import { CaseStudyId, MetricItem, UxAnnotation } from '../../types/portfolio';
import { AnimatedNumber } from '../ui/Reveal';
import { UxLensNote } from '../ui/UxLensNote';

interface CaseStudyLayoutProps {
  id: CaseStudyId;
  eyebrow: string;
  title: string;
  subtitle: string;
  accentHex: string;
  accentSoft: string;
  metadata: { label: string; value: string }[];
  metrics: MetricItem[];
  heroAnnotation?: UxAnnotation;
  uxLens: boolean;
  externalLinks?: { label: string; href: string }[];
  onNavigate: (id: CaseStudyId) => void;
  children: React.ReactNode;
}

export const CaseStudyLayout: React.FC<CaseStudyLayoutProps> = ({
  id,
  eyebrow,
  title,
  subtitle,
  accentHex,
  metadata,
  metrics,
  heroAnnotation,
  uxLens,
  externalLinks,
  onNavigate,
  children,
}) => {
  const currentIdx = CASE_STUDIES.findIndex((c) => c.id === id);
  const nextCase = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  return (
    <article className="pb-24">
      {/* F-Pattern Case Study Header */}
      <header className="border-b border-[var(--border-hairline)] bg-white pt-14 pb-16 md:pt-20 md:pb-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="text-xs font-semibold uppercase tracking-[0.16em]"
              style={{ color: accentHex }}
            >
              {eyebrow}
            </span>
          </div>

          <h1 className="mt-4 mb-3 text-4xl font-extrabold tracking-[-0.03em] text-[#141413] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
            {title}
          </h1>

          <p className="measure-prose m-0 text-lg leading-relaxed text-[#52514C]">
            {subtitle}
          </p>

          {externalLinks && externalLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-5">
              {externalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 transition hover:opacity-80"
                  style={{ color: accentHex }}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          )}

          {/* Metadata Bar (Gestalt Proximity) */}
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-4">
            {metadata.map((item) => (
              <div key={item.label} className="m-0">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#76746D]">
                  {item.label}
                </dt>
                <dd className="m-0 mt-1 text-sm font-semibold text-[#141413]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* 4-Metric Tabular KPI Strip */}
          <div className="mt-8 grid grid-cols-2 divide-x divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#F9F8F6] sm:grid-cols-4 sm:divide-y-0">
            {metrics.map((m) => (
              <div key={m.label} className="p-5 transition-colors hover:bg-white/70">
                <div
                  className="tabular-nums text-2xl font-extrabold tracking-tight sm:text-3xl"
                  style={{ color: accentHex }}
                >
                  <AnimatedNumber value={m.value} />
                </div>
                <div className="mt-1 text-xs font-medium text-[#52514C]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {heroAnnotation && (
            <UxLensNote
              annotation={heroAnnotation}
              visible={uxLens}
              className="mt-6"
            />
          )}
        </div>
      </header>

      {/* Main Case Study Narrative */}
      <div className="mx-auto max-w-5xl space-y-20 px-6 pt-16">{children}</div>

      {/* Next Case Study + All Other Case Studies Cards */}
      <div className="mx-auto mt-24 max-w-5xl space-y-8 px-6">
        <button
          type="button"
          onClick={() => onNavigate(nextCase.id)}
          className="group flex w-full items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-white p-7 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-sm active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
        >
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#76746D]">
              Next Case Study · {nextCase.index}
            </div>
            <div className="mt-1 text-xl font-bold tracking-tight text-[#141413] sm:text-2xl">
              {nextCase.title}
            </div>
            <div className="mt-0.5 text-sm text-[#52514C]">
              {nextCase.subtitle}
            </div>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[#F9F8F6] text-[#141413] transition-all duration-200 group-hover:bg-[#141413] group-hover:text-white">
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </span>
        </button>

        <div>
          <p className="m-0 mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#76746D]">
            All Case Studies
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CASE_STUDIES.filter((cs) => cs.id !== id).map((cs) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => onNavigate(cs.id)}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-hairline)] bg-white p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-xs active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
              >
                <div className="min-w-0">
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: cs.accentHex }}
                  >
                    <span className="tabular-nums">{cs.index}</span>
                    <span>·</span>
                    <span className="truncate">{cs.domain}</span>
                  </span>
                  <div className="mt-2 text-base font-bold tracking-tight text-[#141413]">
                    {cs.title}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-[#52514C]">
                    {cs.subtitle}
                  </div>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[#F9F8F6] text-[#141413] transition-all duration-200 group-hover:bg-[#141413] group-hover:text-white">
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
