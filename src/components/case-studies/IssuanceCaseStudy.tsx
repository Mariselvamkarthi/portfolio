import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Table2,
} from 'lucide-react';
import { CaseStudyId } from '../../types/portfolio';
import { LaptopFrame } from '../ui/DeviceMockups';
import { UxLensNote } from '../ui/UxLensNote';
import { CaseStudyLayout } from './CaseStudyLayout';

interface Props {
  uxLens: boolean;
  onNavigate: (id: CaseStudyId) => void;
  onZoom: (src: string, alt: string) => void;
}

export const IssuanceCaseStudy: React.FC<Props> = ({
  uxLens,
  onNavigate,
  onZoom,
}) => {
  const accentHex = '#0369A1';

  return (
    <CaseStudyLayout
      id="issuance-portal"
      eyebrow="04 · Internal B2B Fintech · AI-Assisted Build"
      title="Issuance Agent Portal - One week. 30 screens."
      subtitle="An internal B2B platform for fintech issuance operations. There was no separate UI design phase - I directed the UX through structured instruction, and an AI coding assistant built the interface."
      accentHex={accentHex}
      accentSoft="rgba(3, 105, 161, 0.08)"
      metadata={[
        { label: 'Role', value: 'UX Direction + AI Build' },
        { label: 'Platform', value: 'Internal B2B Web Portal' },
        { label: 'Timeline', value: '7 Days' },
        { label: 'Status', value: 'Uploaded Internally' },
      ]}
      metrics={[
        { value: '7', label: 'Days, start to complete' },
        { value: '30+', label: 'Screens built' },
        { value: '3', label: 'Roles (Agent, Admin, Super Admin)' },
        { value: '0', label: 'Separate Figma files needed' },
      ]}
      heroAnnotation={{
        id: 'issuance-hero',
        law: 'Von Restorff Effect & Exception-First IA',
        principle: 'Surface Risk Before Vanity Summaries',
        rationale:
          'Legacy internal portals borrowed B2C summary dashboards that buried ageing exceptions. Putting the 12 action-needed cases at the top-left of the hierarchy aligns the UI with real operator urgency.',
        impact: 'Reduces clicks and cognitive load under time pressure.',
      }}
      uxLens={uxLens}
      onNavigate={onNavigate}
    >
      {/* 01 Actual Portal Screens (Brand-Masked) */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          What the agent sees first
        </h2>
        <p className="measure-prose mb-6 text-[15.5px] leading-relaxed text-[#52514C]">
          Built directly from structured UX rules in 7 days — starting with a
          focused sign-in flow and landing on an operational dashboard that
          surfaces balance, reversals, failed transactions, alerts, and recent
          activity without clutter (client brand mark masked).
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <LaptopFrame
            src="/assets/images/issuance-portal/issuance-dashboard.png"
            alt="Issuance Agent Portal Dashboard — KPI cards, alerts, recent transactions, and task-based navigation"
            caption="Operational Dashboard — Balance, reversals, failed transactions, alerts & announcements, and task-based sidebar."
            onZoom={onZoom}
          />
          <LaptopFrame
            src="/assets/images/issuance-portal/issuance-login.png"
            alt="Issuance Agent Portal Login — Clean agent authentication screen"
            caption="Agent Authentication — Focused sign-in with Agent ID, password visibility toggle, and admin contact fallback."
            onZoom={onZoom}
          />
        </div>
      </section>

      {/* 02 The Ask & Research */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          “Design will take time. Can we develop it directly?”
        </h2>
        <p className="measure-prose text-[15.5px] leading-relaxed text-[#52514C]">
          Instead of producing Figma files for handoff, I audited existing
          internal portals (device management, payment tools, customer-handling
          apps) screen by screen from screenshots, defined three roles (Agent,
          Admin, Super Admin), and locked IA, navigation, and table standards
          before instructing the AI coding assistant.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              role: 'USER · AGENT',
              title: 'Works the queue',
              desc: 'Needs exceptions first, clear next actions, and status they can trust at a glance.',
            },
            {
              role: 'ADMIN',
              title: 'Runs the operation',
              desc: 'Assigns cases, manages agents and stock, watches success rates, and steps in when exceptions age.',
            },
            {
              role: 'SUPER ADMIN',
              title: 'Owns the system',
              desc: 'Controls configuration, permissions, and audit visibility across the portal.',
            },
          ].map((r) => (
            <div
              key={r.role}
              className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6"
            >
              <span className="inline-block rounded-full bg-[#0369A1]/10 px-2.5 py-1 text-[10.5px] font-bold tracking-wider text-[#0369A1]">
                {r.role}
              </span>
              <h3 className="mt-3 mb-1.5 text-base font-bold text-[#141413]">
                {r.title}
              </h3>
              <p className="m-0 text-sm leading-relaxed text-[#52514C]">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 Key UX Decisions & Before/After */}
      <section>
        <h2 className="mt-0 mb-4 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Clarity over feature completeness
        </h2>
        <UxLensNote
          annotation={{
            id: 'issuance-rules',
            law: 'Progressive Disclosure & Standardization',
            principle: 'Define Patterns Before Prompting AI',
            rationale:
              'Standardising table columns, status pills, and progressive disclosure up front ensured 30+ AI-generated screens behaved like one coherent system.',
            impact: 'Cut operator cognitive load during high-risk issuance actions.',
          }}
          visible={uxLens}
          className="mb-6"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              icon: AlertTriangle,
              title: 'Exception-first, always',
              desc: 'The home screen is the exception queue, not a summary.',
            },
            {
              icon: ArrowRight,
              title: 'Task-based navigation',
              desc: 'Navigation follows real operator jobs, reducing clicks to resolution.',
            },
            {
              icon: Layers,
              title: 'Progressive disclosure',
              desc: 'Show the decision first, supporting detail on demand.',
            },
            {
              icon: Table2,
              title: 'Standardised tables & pills',
              desc: 'Upfront rules kept 30+ AI-built screens consistent and maintainable.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[var(--border-hairline)] bg-white p-5"
              >
                <Icon
                  className="mb-3 h-4 w-4 text-[#0369A1]"
                  strokeWidth={1.75}
                />
                <h3 className="m-0 text-base font-bold text-[#141413]">
                  {item.title}
                </h3>
                <p className="mt-1 mb-0 text-sm text-[#52514C]">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6">
            <h3 className="m-0 text-sm font-bold uppercase tracking-wider text-rose-800">
              Before
            </h3>
            <ul className="mt-3 mb-0 space-y-1.5 pl-4 text-sm text-[#52514C]">
              <li>UI exposed too much information at once</li>
              <li>Users had to interpret data and flows independently</li>
              <li>High cognitive load during critical actions</li>
              <li>Interface reflected system structure, not user workflow</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6">
            <h3 className="m-0 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              <span>After</span>
            </h3>
            <ul className="mt-3 mb-0 space-y-1.5 pl-4 text-sm text-[#52514C]">
              <li>Progressive disclosure of supporting detail</li>
              <li>Clear primary actions and guidance</li>
              <li>Reduced mental effort during high-risk decisions</li>
              <li>UI aligned with real operator tasks and priorities</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 04 Honest Status */}
      <section className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-white p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-[#0369A1]"
            strokeWidth={1.75}
          />
          <div>
            <h3 className="m-0 text-sm font-bold text-[#141413]">
              Honest Status
            </h3>
            <p className="mt-1 mb-0 text-sm leading-relaxed text-[#52514C]">
              This is an internal B2B portal uploaded internally after
              completion; there are no public usage metrics. The durable outcome
              is the process itself: when execution accelerates via AI, the
              designer’s value moves upstream into analysis, structure, and
              judgement.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  );
};
