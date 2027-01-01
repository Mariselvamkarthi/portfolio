import React from 'react';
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

const FLOW_STEPS = [
  'Onboarding',
  'Home',
  'Learning L1–L5',
  'Rewards',
  'Challenges',
  'Draft Trades',
  'Live P&L',
  'Leaderboard',
];

const HESITATION_CARDS = [
  {
    q: '“I don’t understand options.”',
    a: 'Modules, Play & Learn, XP, and in-app videos teach fundamentals before any financial risk.',
  },
  {
    q: '“Which trade should I pick?”',
    a: 'Entry price, cost, and trade type are surfaced clearly before confirmation.',
  },
  {
    q: '“What if I lose?”',
    a: 'Paper trading and earned coins make practice safe while keeping competition meaningful.',
  },
  {
    q: '“Am I improving?”',
    a: 'Live P&L, ranks, badges, and streaks make progress visible at every step.',
  },
];

export const SenseiCaseStudy: React.FC<Props> = ({
  uxLens,
  onNavigate,
  onOpenBranding,
  onZoom,
}) => {
  const accentHex = '#15803D';

  return (
    <CaseStudyLayout
      id="sensei-sigma"
      eyebrow="01 · Fintech · EdTech · Gamification"
      title="Sensei SIGMA - Learn first. Trade later."
      subtitle="An options-trading learning platform for teenagers, college students, and beginner traders. Learn through structured modules, earn rewards, then practise safely through paper-trading challenges."
      accentHex={accentHex}
      accentSoft="rgba(21, 128, 61, 0.08)"
      metadata={[
        { label: 'Market', value: 'United States' },
        { label: 'Surfaces', value: 'Mobile App + Admin Portal' },
        { label: 'Role', value: 'Lead Product Designer' },
        { label: 'Scope', value: '500+ Screens' },
      ]}
      metrics={[
        { value: '500+', label: 'Total screens designed' },
        { value: 'L1–L5', label: 'Progressive learning levels' },
        { value: '2', label: 'Synced platforms (App & Admin)' },
        { value: '0%', label: 'Real-money risk in practice' },
      ]}
      heroAnnotation={{
        id: 'sensei-hero',
        law: 'Sequence Psychology & Cognitive Load',
        principle: 'Separate Learning from Financial Risk',
        rationale:
          'Options trading interfaces usually overwhelm novices with dense greeks and order tickets. Sensei SIGMA gates trading behind L1–L5 learning modules and paper-trading challenges.',
        impact: 'Builds user confidence before presenting complex market actions.',
      }}
      uxLens={uxLens}
      onNavigate={onNavigate}
    >
      {/* 01 Key Decision & Hero Preview */}
      <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h2 className="mt-0 mb-4 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
            Do not start with trading. Start with learning.
          </h2>
          <p className="measure-prose text-[15.5px] leading-relaxed text-[#52514C]">
            Onboarding leads directly into structured learning modules up to
            Level 5 - from options basics to multi-leg strategies. Completing
            modules earns coins and ranking points, unlocking confident
            participation in paper-trading challenges.
          </p>
          <div className="mt-6 rounded-xl border border-[#15803D]/25 bg-[#15803D]/5 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
              Key Principle
            </div>
            <p className="mt-1 mb-0 text-sm font-medium text-[#141413]">
              Clarity is not fewer features. Clarity is the right sequence -
              teach, reward, then let users act.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBranding}
            className="mt-5 inline-flex items-center gap-1.5 border-0 bg-transparent p-0 text-xs font-semibold text-[#15803D] underline underline-offset-4 transition hover:opacity-80"
          >
            <span>Explore Sensei SIGMA Brand System →</span>
          </button>
        </div>

        <PhoneFrame
          src="/assets/images/sensei/sensei-01.png"
          alt="Sensei SIGMA mobile home and learning dashboard"
          caption="Home screen - learning progression and rewards anchored above trading actions."
          onZoom={onZoom}
        />
      </section>

      {/* 02 Information Architecture */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Learn → Earn → Compete → Review
        </h2>
        <p className="measure-prose mb-6 text-[15.5px] leading-relaxed text-[#52514C]">
          The admin side mirrors the consumer side, so operations can fix
          strategies and publish trades without breaking the user experience.
        </p>

        <LaptopFrame
          src="/assets/images/sensei/sensei-02.png"
          alt="Sensei SIGMA Information Architecture diagram"
          caption="End-to-end IA connecting consumer learning/challenges with admin strategy publishing."
          onZoom={onZoom}
        />
      </section>

      {/* 03 User Flow & Hesitation Points */}
      <section>
        <h2 className="mt-0 mb-4 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Guidance at every moment of doubt
        </h2>

        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-white p-5">
          {FLOW_STEPS.map((step, i) => (
            <React.Fragment key={step}>
              <span className="rounded-full border border-[var(--border-hairline)] bg-[#F9F8F6] px-3.5 py-1.5 text-xs font-semibold text-[#141413]">
                {step}
              </span>
              {i < FLOW_STEPS.length - 1 && (
                <span className="text-xs font-bold text-[#15803D]">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <p className="measure-prose mt-4 text-sm leading-relaxed text-[#52514C]">
          Edge cases live inside the flow: insufficient credits triggers an
          in-flow purchase prompt, trade modification is constrained to the
          market close–open window, and completed challenges remain available for
          post-trade review.
        </p>

        <UxLensNote
          annotation={{
            id: 'sensei-hesitation',
            law: 'Friction Mapping & Feedback Loops',
            principle: 'Anticipate Hesitation Before Drop-off',
            rationale:
              'Each card below pairs a verbatim beginner fear with the exact UI mechanism designed to resolve it in context.',
            impact: 'Keeps novice learners engaged through complex financial concepts.',
          }}
          visible={uxLens}
          className="mt-5"
        />

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {HESITATION_CARDS.map((card, idx) => (
            <Reveal key={card.q} delayMs={idx * 140} variant="rise">
              <div className="h-full rounded-xl border border-[var(--border-hairline)] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-2xs">
                <h3 className="m-0 text-sm font-bold text-[#141413]">{card.q}</h3>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-[#52514C]">
                  {card.a}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 04 Selected Screens */}
      <section>
        <h2 className="mt-0 mb-6 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          From challenge discovery to live P&amp;L
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <PhoneFrame
            src="/assets/images/sensei/sensei-03.png"
            alt="Sensei SIGMA Challenges screen"
            caption="Challenges - Open, upcoming, and past challenges with reward pool."
            onZoom={onZoom}
          />
          <PhoneFrame
            src="/assets/images/sensei/sensei-04.png"
            alt="Sensei SIGMA Draft Your Trades screen"
            caption="Draft Your Trades - Entry price, cost, and trade type simplified."
            onZoom={onZoom}
          />
          <PhoneFrame
            src="/assets/images/sensei/sensei-05.png"
            alt="Sensei SIGMA Live Challenges screen"
            caption="Live Challenges - Real-time P&L and rank."
            onZoom={onZoom}
          />
          <PhoneFrame
            src="/assets/images/sensei/sensei-06.png"
            alt="Sensei SIGMA Leaderboard screen"
            caption="Leaderboard - Champion tier, winning squad, and rewards."
            onZoom={onZoom}
          />
        </div>
      </section>

      {/* 05 Admin Portal */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Consumer app and admin portal as one system
        </h2>
        <p className="measure-prose mb-6 text-[15.5px] leading-relaxed text-[#52514C]">
          Admins fix strategies, create challenges, and publish them directly to
          the mobile app. Users are notified and challenges appear
          immediately.
        </p>
        <LaptopFrame
          src="/assets/images/sensei/sensei-07.png"
          alt="Sensei SIGMA Admin Portal"
          caption="Admin portal - strategy configuration and challenge publishing."
          onZoom={onZoom}
        />
      </section>
    </CaseStudyLayout>
  );
};
