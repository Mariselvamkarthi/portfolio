import React, { useState } from 'react';
import { CaseStudyId } from '../../types/portfolio';
import { LaptopFrame, PhoneFrame } from '../ui/DeviceMockups';
import { Reveal } from '../ui/Reveal';
import { UxLensNote } from '../ui/UxLensNote';
import { CaseStudyLayout } from './CaseStudyLayout';

interface Props {
  uxLens: boolean;
  onNavigate: (id: CaseStudyId) => void;
  onOpenBranding: () => void;
  onZoom: (src: string, alt: string) => void;
}

const COMPARISON_PAIRS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    web: {
      src: '/assets/images/igmfb/igmfb-17.jpg',
      alt: 'IGMFB Internet Banking dashboard',
      caption: 'Desktop Web - balance, virtual card, inflow/outflow, and savings goals.',
    },
    mobile: {
      src: '/assets/images/igmfb/igmfb-01.jpg',
      alt: 'IGMFB Mobile Banking dashboard',
      caption: 'Mobile App - same hierarchy, tier status, and quick actions.',
    },
  },
  {
    id: 'receipt',
    label: 'Transfer & Receipt',
    web: {
      src: '/assets/images/igmfb/igmfb-18.jpg',
      alt: 'IGMFB Internet Banking transfer confirmation and receipt',
      caption: 'Desktop Web - instant success state paired with Transaction Evidence.',
    },
    mobile: {
      src: '/assets/images/igmfb/igmfb-09.jpg',
      alt: 'IGMFB Mobile Banking shareable transaction receipt',
      caption: 'Mobile App - shareable transaction proof with identical data fields.',
    },
  },
  {
    id: 'onboarding',
    label: 'Access & Verification',
    web: {
      src: '/assets/images/igmfb/igmfb-16.jpg',
      alt: 'IGMFB Internet Banking login',
      caption: 'Desktop Web - trust-anchored login via username or mobile number.',
    },
    mobile: {
      src: '/assets/images/igmfb/igmfb-02.jpg',
      alt: 'IGMFB Mobile Banking BVN/NIN verification',
      caption: 'Mobile App - progressive KYC verification with clear step cues.',
    },
  },
] as const;

export const IgmfbCaseStudy: React.FC<Props> = ({
  uxLens,
  onNavigate,
  onOpenBranding,
  onZoom,
}) => {
  const accentHex = '#092B9C';
  const [activePairIdx, setActivePairIdx] = useState(0);
  const currentPair = COMPARISON_PAIRS[activePairIdx];

  return (
    <CaseStudyLayout
      id="igmfb"
      eyebrow="02 · Fintech · Nigeria · Brand + Mobile + Web"
      title="IGMFB - Your Wealth Channel."
      subtitle="Ineba Gogo Microfinance Bank, built with Belema Fintech - one trust-first system from brand identity to mobile banking and internet banking, shipped to production."
      accentHex={accentHex}
      accentSoft="rgba(9, 43, 156, 0.08)"
      externalLinks={[
        {
          label: 'Apple App Store',
          href: 'https://apps.apple.com/in/app/igmfb-personal-banking/id6757763992',
        },
        {
          label: 'Google Play Store',
          href: 'https://play.google.com/store/apps/details?id=com.belema.ewallet',
        },
      ]}
      metadata={[
        { label: 'Market', value: 'Nigeria (Microfinance)' },
        { label: 'Surfaces', value: 'Brand, iOS, Android, Web' },
        { label: 'Role', value: 'End-to-End Lead Designer' },
        { label: 'Status', value: 'V1 Live in Production' },
      ]}
      metrics={[
        { value: '3', label: 'Connected surfaces' },
        { value: '≤ 4', label: 'Steps per money task' },
        { value: '2', label: 'App stores live (iOS & Android)' },
        { value: '100%', label: 'Brand-to-UI ownership' },
      ]}
      heroAnnotation={{
        id: 'igmfb-hero',
        law: 'Trust Anchoring & Color Psychology',
        principle: 'Institutional Blue (#092B9C) + Uplifting Gold (#FEBD11)',
        rationale:
          'A newly launched microfinance bank has to earn trust before moving a single naira. Deep royal blue signals security and regulation, while warm gold conveys growth and accessibility.',
        impact: 'Reduces hesitation for first-time digital banking users in Nigeria.',
      }}
      uxLens={uxLens}
      onNavigate={onNavigate}
    >
      {/* 01 Problem & Brand */}
      <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h2 className="mt-0 mb-4 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
            A new bank has to earn trust before it can move money.
          </h2>
          <p className="measure-prose text-[15.5px] leading-relaxed text-[#52514C]">
            Customers needed to open an account, verify identity, transfer money,
            and pay everyday bills — without fear of a wrong account, a hidden
            fee, or a failed payment they could not prove. The logo merges the
            initials <strong>I</strong> and <strong>G</strong> into an uplifted
            figure with transfer-flow motion, paired with the tagline{' '}
            <em>“Your Wealth Channel.”</em>
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#092B9C] p-5 text-white">
              <div className="text-xs font-semibold uppercase tracking-wider opacity-80">
                Primary Trust
              </div>
              <div className="tabular-nums mt-2 text-lg font-bold">#092B9C</div>
            </div>
            <div className="rounded-xl bg-[#FEBD11] p-5 text-[#092B9C]">
              <div className="text-xs font-semibold uppercase tracking-wider opacity-80">
                Wealth &amp; Action
              </div>
              <div className="tabular-nums mt-2 text-lg font-bold">#FEBD11</div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenBranding}
            className="mt-5 inline-flex items-center gap-1.5 border-0 bg-transparent p-0 text-xs font-semibold text-[#092B9C] underline underline-offset-4 transition hover:opacity-80"
          >
            <span>Explore full IGMFB Brand System →</span>
          </button>
        </div>

        <PhoneFrame
          src="/assets/images/igmfb/igmfb-01.jpg"
          alt="IGMFB mobile banking dashboard"
          caption="Mobile dashboard - balance, tier status, send money, and bill payments."
          onZoom={onZoom}
        />
      </section>

      {/* 02 Honest Competitor Research */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Requirement → Concept → Competitor Research → Design
        </h2>
        <p className="measure-prose text-[15.5px] leading-relaxed text-[#52514C]">
          The key insight from studying Nigerian banking behaviour: in Nigeria,{' '}
          <strong>bill payments are core banking</strong> (similar to UPI apps
          in India). University fees, internet, cable TV/DTH, mobile recharge,
          and electricity all live inside the banking app. Multiple references
          were validated through close client reviews; formal post-launch user
          feedback is the honest next step after V1.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'Moniepoint', note: 'Most-referenced mobile experience' },
            { name: 'OPay · FairMoney', note: 'Daily transfers & bill-payment habits' },
            { name: 'GogoPay', note: 'Partner’s own platform reference' },
            { name: 'Traditional Banks', note: 'Landing, login & web banking patterns' },
          ].map((c) => (
            <div
              key={c.name}
              className="rounded-xl border border-[var(--border-hairline)] bg-white p-5"
            >
              <div className="text-sm font-bold text-[#092B9C]">{c.name}</div>
              <div className="mt-1 text-xs leading-relaxed text-[#52514C]">
                {c.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 Onboarding & KYC */}
      <section>
        <h2 className="mt-0 mb-6 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Every money task in four steps or fewer
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <PhoneFrame
            src="/assets/images/igmfb/igmfb-02.jpg"
            alt="BVN / NIN identity verification"
            caption="BVN / NIN identity verification with clear progress."
            onZoom={onZoom}
          />
          <PhoneFrame
            src="/assets/images/igmfb/igmfb-03.jpg"
            alt="Selfie liveness check"
            caption="Guided selfie liveness check for regulatory compliance."
            onZoom={onZoom}
          />
          <PhoneFrame
            src="/assets/images/igmfb/igmfb-04.jpg"
            alt="Tier 1 account created"
            caption="Tier 1 account created - transaction limits shown upfront."
            onZoom={onZoom}
          />
        </div>
      </section>

      {/* 04 Transfers & Proof */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Upfront fees and shareable proof
        </h2>
        <UxLensNote
          annotation={{
            id: 'igmfb-transfer',
            law: 'Error Prevention & Transparency',
            principle: 'Show Fees & Total Before PIN Confirmation',
            rationale:
              'Displaying the recipient verification, exact fee, and total before confirmation eliminates surprise deductions, while a shareable receipt gives users immediate proof.',
            impact: 'Builds repeat trust on high-frequency daily transfers.',
          }}
          visible={uxLens}
          className="mb-6"
        />

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { src: '/assets/images/igmfb/igmfb-05.jpg', cap: 'Transfer hub - IGMFB or other banks' },
            { src: '/assets/images/igmfb/igmfb-06.jpg', cap: 'Channels - phone, account, BQR, BText' },
            { src: '/assets/images/igmfb/igmfb-07.jpg', cap: 'Enter amount with quick values' },
            { src: '/assets/images/igmfb/igmfb-08.jpg', cap: 'Review & confirm - fee upfront' },
            { src: '/assets/images/igmfb/igmfb-09.jpg', cap: 'Shareable transaction receipt' },
          ].map((item) => (
            <PhoneFrame
              key={item.src}
              src={item.src}
              alt={item.cap}
              caption={item.cap}
              onZoom={onZoom}
              compact
            />
          ))}
        </div>
      </section>

      {/* 05 Bill Payments (Web Internet Banking - LaptopFrame + Click Zoom) */}
      <section>
        <h2 className="mt-0 mb-2 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Utilities, education, cable TV &amp; data
        </h2>
        <p className="mb-6 text-sm text-[#52514C]">
          Internet Banking bill-payment flows - click any screen to inspect full-size.
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {[
            { src: '/assets/images/igmfb/igmfb-10.jpg', cap: 'Bill Payments hub - saved billers & scheduled payments' },
            { src: '/assets/images/igmfb/igmfb-11.jpg', cap: 'Electricity - verify meter before paying' },
            { src: '/assets/images/igmfb/igmfb-12.jpg', cap: 'Electricity token success - copy-ready token' },
            { src: '/assets/images/igmfb/igmfb-13.jpg', cap: 'Cable TV - current plan marked clearly' },
            { src: '/assets/images/igmfb/igmfb-14.jpg', cap: 'Education - student verification before fee payment' },
            { src: '/assets/images/igmfb/igmfb-15.jpg', cap: 'Data plans - best-buy marked & plan summary' },
          ].map((item) => (
            <LaptopFrame
              key={item.src}
              src={item.src}
              alt={item.cap}
              caption={item.cap}
              onZoom={onZoom}
            />
          ))}
        </div>
      </section>

      {/* 06 Same-Viewport Desktop & Mobile Consistency Comparison */}
      <Reveal>
        <section>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="mt-0 mb-1 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                Consistent system across desktop and mobile
              </h2>
              <p className="m-0 text-sm text-[#52514C]">
                Side-by-side comparison in the same viewport - shared visual hierarchy, colors, and trust cues across both platforms.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-hairline)] bg-white p-1">
              {COMPARISON_PAIRS.map((pair, idx) => (
                <button
                  key={pair.id}
                  type="button"
                  onClick={() => setActivePairIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    activePairIdx === idx
                      ? 'bg-[#092B9C] text-white'
                      : 'text-[#52514C] hover:text-[#141413]'
                  }`}
                >
                  {pair.label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={currentPair.id}
            className="animate-brand-in grid grid-cols-1 items-end gap-8 rounded-3xl border border-[var(--border-hairline)] bg-white p-6 sm:p-8 lg:grid-cols-[1.45fr_0.55fr]"
          >
            <LaptopFrame
              src={currentPair.web.src}
              alt={currentPair.web.alt}
              caption={currentPair.web.caption}
              onZoom={onZoom}
            />
            <div className="flex justify-center">
              <PhoneFrame
                src={currentPair.mobile.src}
                alt={currentPair.mobile.alt}
                caption={currentPair.mobile.caption}
                onZoom={onZoom}
              />
            </div>
          </div>
        </section>
      </Reveal>
    </CaseStudyLayout>
  );
};
