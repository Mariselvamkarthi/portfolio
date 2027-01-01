import React, { useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  Linkedin,
  Lock,
  Mail,
  ScanEye,
} from 'lucide-react';
import {
  CAPABILITIES,
  CAREER_TIMELINE,
  CASE_STUDIES,
  HERO_METRICS,
  HOMEPAGE_ANNOTATIONS,
  PROFILE,
  TOOL_STACK,
  UX_PHILOSOPHY_PILLARS,
} from '../../data/portfolioData';
import { CaseStudyId } from '../../types/portfolio';
import { LaptopFrame, PhoneFrame } from '../ui/DeviceMockups';
import { AnimatedNumber, Reveal } from '../ui/Reveal';
import { ResumeLink } from '../ui/ResumeLink';
import { AvatarExpression, InteractiveAvatar } from './InteractiveAvatar';
import { UxLensNote } from '../ui/UxLensNote';

// Disabled per user preference; flip to true to restore the Design Psychology section.
const ENABLE_PSYCHOLOGY_SECTION = false;
// Disabled per user preference; flip to true to restore the Hero avatar.
const ENABLE_HERO_AVATAR = false;

interface HomePageProps {
  onOpenCaseStudy: (id: CaseStudyId) => void;
  onOpenBranding: () => void;
  uxLens: boolean;
}

const PHILOSOPHY_ICONS = [ScanEye, GitBranch, Layers, Cpu];

export const HomePage: React.FC<HomePageProps> = ({
  onOpenCaseStudy,
  onOpenBranding,
  uxLens,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [avatarExpression, setAvatarExpression] = useState<AvatarExpression>('normal');
  const [avatarBubble, setAvatarBubble] = useState<string | null>(null);
  const thanksTimerRef = useRef<number | null>(null);

  const setZoneExpression = (expr: AvatarExpression, bubble: string | null) => {
    if (thanksTimerRef.current !== null) return;
    setAvatarExpression(expr);
    setAvatarBubble(bubble);
  };

  const triggerThanks = () => {
    if (thanksTimerRef.current !== null) {
      window.clearTimeout(thanksTimerRef.current);
    }
    setAvatarExpression('thanks');
    setAvatarBubble('Thanks for downloading!');
    thanksTimerRef.current = window.setTimeout(() => {
      thanksTimerRef.current = null;
      setAvatarExpression('normal');
      setAvatarBubble(null);
    }, 4000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setZoneExpression('happy', 'Email copied!');
    setTimeout(() => {
      setCopiedEmail(false);
      setZoneExpression('normal', null);
    }, 2000);
  };

  return (
    <main id="top">
      {/* Z-Pattern Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-20 md:pt-28 md:pb-24">
        <div
          className={`flex flex-col-reverse items-start justify-between gap-10 md:flex-row md:items-center transition-all ${uxLens ? 'ux-lens-ring p-3 -m-3' : ''}`}
        >
          <div className="min-w-0 flex-1">
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#1E3A8A]">
              {PROFILE.eyebrow}
            </p>

            <h1 className="mt-4 mb-3 text-4xl font-extrabold tracking-[-0.035em] text-[#141413] sm:text-6xl lg:text-[68px] lg:leading-[1.03]">
              {PROFILE.name}
            </h1>

            <p className="m-0 text-lg font-semibold tracking-[-0.015em] text-[#52514C] sm:text-xl">
              {PROFILE.roleLine}
            </p>

            <p className="measure-prose mt-6 text-[16.5px] leading-[1.7] text-[#52514C]">
              {PROFILE.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#141413] px-6 py-2.5 text-sm font-semibold text-white no-underline transition hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <span>Selected work</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <ResumeLink
                onHoverChange={(hovered) =>
                  setZoneExpression(hovered ? 'wow' : 'normal', hovered ? 'Good choice!' : null)
                }
                onClickExtra={triggerThanks}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-white px-5 py-2.5 text-sm font-semibold text-[#141413] no-underline transition hover:border-[var(--border-strong)] hover:text-[#1E3A8A]"
              />

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setZoneExpression('happy', 'Say hello!')}
                onMouseLeave={() => setZoneExpression('normal', null)}
                onFocus={() => setZoneExpression('happy', 'Say hello!')}
                onBlur={() => setZoneExpression('normal', null)}
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#141413]/30 px-1 py-2 text-sm font-semibold text-[#141413] no-underline transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              >
                <Linkedin className="h-4 w-4 text-[#76746D]" strokeWidth={1.75} />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {ENABLE_HERO_AVATAR && (
            <div className="flex shrink-0 items-center justify-center self-center md:self-auto">
              <InteractiveAvatar
                variant="hero"
                expression={avatarExpression}
                bubbleText={avatarBubble}
              />
            </div>
          )}
        </div>

        <UxLensNote
          annotation={HOMEPAGE_ANNOTATIONS.hero}
          visible={uxLens}
          className="mt-8"
        />

        {/* 4-Item Tabular Metric Strip */}
        <Reveal delayMs={80}>
          <div className="mt-16 grid grid-cols-2 divide-x divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white sm:grid-cols-4 sm:divide-y-0">
            {HERO_METRICS.map((m) => (
              <div
                key={m.label}
                className="p-7 transition-colors duration-200 hover:bg-[#F9F8F6]/60"
              >
                <div className="tabular-nums text-3xl font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
                  <AnimatedNumber value={m.value} />
                </div>
                <div className="mt-2 text-[13.5px] font-semibold text-[#141413]">
                  {m.label}
                </div>
                {m.detail && (
                  <div className="mt-1 text-xs leading-snug text-[#76746D]">
                    {m.detail}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Selected Work - Asymmetric Editorial Grid with Perspective Hardware Mockups */}
      <section
        id="work"
        className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-white py-24 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
                Selected Case Studies
              </p>
              <h2 className="mt-2.5 mb-0 text-3xl font-bold tracking-[-0.025em] text-[#141413] sm:text-4xl">
                Five systems. One way of thinking.
              </h2>
            </div>
            <p className="measure-prose m-0 text-sm leading-relaxed text-[#52514C] md:max-w-md">
              Every project starts with the same discipline: understand the
              real-world bottleneck, structure the mental model, and build a
              system that holds after handoff.
            </p>
          </div>

          <UxLensNote
            annotation={HOMEPAGE_ANNOTATIONS.work}
            visible={uxLens}
            className="mt-6"
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {CASE_STUDIES.map((cs, idx) => {
              const colSpan =
                idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                  ? 'lg:col-span-5'
                  : idx === 2
                  ? 'lg:col-span-6'
                  : idx === 3
                  ? 'lg:col-span-6'
                  : 'lg:col-span-12';

              const isNda = cs.id === 'enterprise-portal';

              return (
                <article
                  key={cs.id}
                  onClick={() => onOpenCaseStudy(cs.id)}
                  onMouseEnter={() => setZoneExpression('curious', 'This one is interesting')}
                  onMouseLeave={() => setZoneExpression('normal', null)}
                  onFocus={() => setZoneExpression('curious', 'This one is interesting')}
                  onBlur={() => setZoneExpression('normal', null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenCaseStudy(cs.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`${colSpan} group flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[#F9F8F6] p-8 sm:p-9 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[var(--border-strong)] hover:bg-white hover:shadow-sm active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                          style={{ color: cs.accentHex }}
                        >
                          <span className="tabular-nums">{cs.index}</span>
                          <span>·</span>
                          <span>{cs.domain}</span>
                        </span>

                        {isNda && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#52514C]">
                            <Lock className="h-3 w-3 text-[#0F766E]" strokeWidth={1.75} />
                            <span>Interview Access</span>
                          </span>
                        )}
                      </div>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white text-[#141413] transition-all duration-300 group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white">
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      </span>
                    </div>

                    <div
                      className={`mt-7 grid gap-7 ${
                        cs.previewImage && idx < 2
                          ? 'sm:grid-cols-[1fr_165px] sm:items-center'
                          : cs.previewImage && idx === 2
                          ? 'sm:grid-cols-[1fr_200px] sm:items-center'
                          : idx === 4
                          ? 'md:grid-cols-[1.2fr_1fr] md:items-center'
                          : ''
                      }`}
                    >
                      <div>
                        <p className="m-0 text-xs font-medium text-[#76746D]">
                          {cs.market} · {cs.role}
                        </p>
                        <h3 className="mt-2 mb-2 text-2xl font-bold tracking-[-0.02em] text-[#141413]">
                          {cs.title}
                        </h3>
                        <p className="m-0 text-[14.5px] font-semibold text-[#141413]/80">
                          {cs.subtitle}
                        </p>
                        <p className="mt-3 mb-0 text-sm leading-relaxed text-[#52514C]">
                          {cs.hook}
                        </p>
                      </div>

                      {cs.previewImage && cs.previewType === 'phone' && (
                        <div className="flex justify-center py-1">
                          <PhoneFrame
                            src={cs.previewImage}
                            alt={`${cs.title} interface preview`}
                            compact
                            perspective
                          />
                        </div>
                      )}

                      {cs.previewImage && cs.previewType === 'laptop' && (
                        <div className="py-1">
                          <LaptopFrame
                            src={cs.previewImage}
                            alt={`${cs.title} interface preview`}
                            perspective
                          />
                        </div>
                      )}

                      {idx === 4 && (
                        <div className="rounded-xl border border-[var(--border-hairline)] bg-white p-6">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#76746D]">
                            Automation Pipeline
                          </div>
                          <div className="mt-3.5 flex items-center justify-between gap-2 text-xs font-semibold text-[#141413]">
                            <span className="rounded-lg border border-[var(--border-hairline)] bg-[#F9F8F6] px-2.5 py-1.5">
                              1 Swatch
                            </span>
                            <span className="text-[#76746D]">→</span>
                            <span className="rounded-lg border border-[var(--border-hairline)] bg-[#F9F8F6] px-2.5 py-1.5">
                              50+ Layers
                            </span>
                            <span className="text-[#76746D]">→</span>
                            <span className="rounded-lg bg-[#B45309]/10 px-2.5 py-1.5 text-[#B45309]">
                              2-3 min
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[var(--border-hairline)] pt-5">
                    <div className="flex items-baseline gap-2">
                      <span className="tabular-nums text-lg font-extrabold text-[#141413]">
                        {cs.keyMetric.value}
                      </span>
                      <span className="text-xs font-medium text-[#76746D]">
                        {cs.keyMetric.label}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#141413] group-hover:text-[#1E3A8A]">
                      {isNda ? 'Unlock case study →' : 'Read case study →'}
                    </span>
                  </div>

                  <UxLensNote
                    annotation={cs.uxRationale}
                    visible={uxLens}
                    className="mt-4"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Design Psychology & Systems Philosophy (disabled via flag) */}
      {ENABLE_PSYCHOLOGY_SECTION && (
        <section
          id="philosophy"
          className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-[#F9F8F6] py-24 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
                Design Psychology &amp; Craft
              </p>
              <h2 className="mt-2 mb-3 text-3xl font-bold tracking-[-0.025em] text-[#141413] sm:text-4xl">
                Why every element sits where it does.
              </h2>
              <p className="measure-prose m-0 text-[15.5px] leading-relaxed text-[#52514C]">
                Good interfaces feel effortless because visual weight, reading
                order, and interaction cost are engineered before styling begins.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--border-hairline)] md:grid-cols-2">
              {UX_PHILOSOPHY_PILLARS.map((pillar, i) => {
                const Icon = PHILOSOPHY_ICONS[i];
                return (
                  <div key={pillar.number} className="bg-white p-8">
                    <div className="flex items-center justify-between">
                      <span className="tabular-nums text-xs font-bold tracking-wider text-[#76746D]">
                        {pillar.number} · {pillar.law}
                      </span>
                      <Icon
                        className="h-4 w-4 text-[#1E3A8A]"
                        strokeWidth={1.75}
                      />
                    </div>
                    <h3 className="mt-4 mb-2 text-xl font-bold tracking-[-0.015em] text-[#141413]">
                      {pillar.title}
                    </h3>
                    <p className="m-0 text-sm leading-relaxed text-[#52514C]">
                      {pillar.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Experience & Capabilities */}
      <section
        id="experience"
        className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-[#F9F8F6] py-24 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
                Eleven-Year Thread
              </p>
              <h2 className="mt-2.5 mb-4 text-3xl font-bold tracking-[-0.025em] text-[#141413] sm:text-4xl">
                From fabric automation to fintech leadership.
              </h2>
              <p className="measure-prose text-[15px] leading-relaxed text-[#52514C]">
                My strength is root-cause system design: finding why a workflow
                is slow or ambiguous, defining clean rules, and building a
                standard process so teams ship reliably.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-xl border border-[var(--border-hairline)] bg-white p-6"
                  >
                    <h3 className="m-0 text-base font-bold text-[#141413]">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 mb-0 text-[13.5px] leading-relaxed text-[#52514C]">
                      {cap.description}
                    </p>
                    {cap.title === 'Brand-to-Product Systems' && (
                      <button
                        type="button"
                        onClick={onOpenBranding}
                        className="mt-3 inline-flex items-center gap-1 border-0 bg-transparent p-0 text-xs font-semibold text-[#1E3A8A] underline underline-offset-4 transition hover:opacity-80"
                      >
                        <span>Explore 3 brand systems →</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#76746D]">
                  Tools &amp; AI Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {TOOL_STACK.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[var(--border-hairline)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141413]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-l border-[var(--border-hairline)] pl-7 sm:pl-10">
              <div className="space-y-10">
                {CAREER_TIMELINE.map((item) => (
                  <div key={item.period} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#1E3A8A] bg-white sm:-left-[45px]"
                    />
                    <div className="tabular-nums text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                      {item.period}
                    </div>
                    <h3 className="mt-1 mb-1.5 text-lg font-bold tracking-[-0.01em] text-[#141413]">
                      {item.title}
                    </h3>
                    <p className="m-0 text-sm leading-relaxed text-[#52514C]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Hyperlink Contact Section with Social Icons & Resume */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-[var(--border-hairline)] bg-white py-24 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-[var(--border-hairline)] bg-[#F9F8F6] p-8 sm:p-12">
            <div className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
                  Contact
                </p>
                <h2 className="mt-2.5 mb-3 text-3xl font-bold tracking-[-0.025em] text-[#141413] sm:text-5xl">
                  Let’s build clarity together.
                </h2>
                <p className="measure-prose m-0 text-[15.5px] leading-relaxed text-[#52514C]">
                  {PROFILE.availability}
                </p>
              </div>
              <InteractiveAvatar
                variant="contact"
                expression={avatarExpression}
                bubbleText={avatarBubble}
              />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[var(--border-hairline)] pt-8">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setZoneExpression('happy', 'Say hello!')}
                onMouseLeave={() => setZoneExpression('normal', null)}
                onFocus={() => setZoneExpression('happy', 'Say hello!')}
                onBlur={() => setZoneExpression('normal', null)}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#141413] underline decoration-[#141413]/30 underline-offset-4 transition hover:text-[#1E3A8A] hover:decoration-[#1E3A8A]"
              >
                <Linkedin className="h-4 w-4 text-[#76746D]" strokeWidth={1.75} />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <a
                href={PROFILE.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setZoneExpression('happy', 'Say hello!')}
                onMouseLeave={() => setZoneExpression('normal', null)}
                onFocus={() => setZoneExpression('happy', 'Say hello!')}
                onBlur={() => setZoneExpression('normal', null)}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#141413] underline decoration-[#141413]/30 underline-offset-4 transition hover:text-[#1E3A8A] hover:decoration-[#1E3A8A]"
              >
                <Globe className="h-4 w-4 text-[#76746D]" strokeWidth={1.75} />
                <span>Behance</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <ResumeLink
                label="Resume (PDF)"
                showRightIcon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />}
                onHoverChange={(hovered) =>
                  setZoneExpression(hovered ? 'wow' : 'normal', hovered ? 'Good choice!' : null)
                }
                onClickExtra={triggerThanks}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#141413] underline decoration-[#141413]/30 underline-offset-4 transition hover:text-[#1E3A8A] hover:decoration-[#1E3A8A]"
              />

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  onMouseEnter={() => setZoneExpression('happy', 'Say hello!')}
                  onMouseLeave={() => setZoneExpression('normal', null)}
                  onFocus={() => setZoneExpression('happy', 'Say hello!')}
                  onBlur={() => setZoneExpression('normal', null)}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#141413] underline decoration-[#141413]/30 underline-offset-4 transition hover:text-[#1E3A8A] hover:decoration-[#1E3A8A]"
                >
                  <Mail className="h-4 w-4 text-[#76746D]" strokeWidth={1.75} />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={() => !copiedEmail && setZoneExpression('happy', 'Say hello!')}
                  onMouseLeave={() => !copiedEmail && setZoneExpression('normal', null)}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#52514C] transition hover:border-[var(--border-strong)] hover:text-[#141413] active:scale-95 sm:min-h-[32px]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" strokeWidth={2} />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" strokeWidth={1.75} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
