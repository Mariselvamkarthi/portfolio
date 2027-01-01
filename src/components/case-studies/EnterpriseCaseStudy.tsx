import React from 'react';
import { CaseStudyId } from '../../types/portfolio';
import { LaptopFrame } from '../ui/DeviceMockups';
import { UxLensNote } from '../ui/UxLensNote';
import { CaseStudyLayout } from './CaseStudyLayout';
import { NdaGate } from './NdaGate';

interface Props {
  uxLens: boolean;
  onNavigate: (id: CaseStudyId) => void;
  onZoom: (src: string, alt: string) => void;
}

export const EnterpriseCaseStudy: React.FC<Props> = ({
  uxLens,
  onNavigate,
  onZoom,
}) => {
  const accentHex = '#0F766E';

  return (
    <CaseStudyLayout
      id="enterprise-portal"
      eyebrow="03 · Enterprise B2B · Under NDA · 0-to-1"
      title="Enterprise Partner Management Portal"
      subtitle="Designing a 0-to-1 enterprise B2B platform for hardware security partner management - as a solo designer, from ambiguous requirements to a shipped product."
      accentHex={accentHex}
      accentSoft="rgba(15, 118, 110, 0.08)"
      metadata={[
        { label: 'Role', value: 'Lead / Sole Designer' },
        { label: 'Scope', value: '0→1 Enterprise B2B' },
        { label: 'Status', value: 'Shipped to Development' },
        { label: 'Confidentiality', value: 'Under NDA (Blurred)' },
      ]}
      metrics={[
        { value: '0→1', label: 'Built solo from scratch' },
        { value: '2', label: 'Config modes (Fresh / Direct)' },
        { value: '4', label: 'Core operational domains' },
        { value: '1', label: 'Source of truth for ops' },
      ]}
      heroAnnotation={{
        id: 'ent-hero',
        law: 'Mental Model Alignment',
        principle: 'Partner-First vs. Generic Admin CRUD',
        rationale:
          'The turning point came when Iteration 3 (a generic CRUD admin view) was rejected. Aligning terminology and flows to how ops teams actually onboard partners unlocked stakeholder sign-off.',
        impact: 'Eliminated spreadsheet workarounds and compliance gaps.',
      }}
      uxLens={uxLens}
      onNavigate={onNavigate}
    >
      <NdaGate>
      <div className="space-y-20">
      {/* 01 Overview & Persona */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h2 className="mt-0 mb-4 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
            Designing for a narrow, high-stakes user
          </h2>
          <p className="measure-prose text-[15.5px] leading-relaxed text-[#52514C]">
            The portal gives operations teams a structured way to manage
            enterprise partners - from onboarding and configuration through
            to provisioning code generation and internal admin access. Without a
            dedicated research function, I built a composite working persona
            from direct operational knowledge to keep every decision grounded.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-base font-bold text-white">
              RS
            </div>
            <div>
              <h3 className="m-0 text-base font-bold text-[#141413]">
                Ravi, Provisioning Admin
              </h3>
              <p className="m-0 text-xs text-[#76746D]">
                Enterprise operations team (composite persona)
              </p>
            </div>
          </div>
          <blockquote className="mt-4 mb-4 border-l-2 border-[#0F766E] pl-4 text-sm italic text-[#141413]">
            “I need to onboard a partner correctly the first time. If I miss a
            security field for an external partner, that’s a compliance problem,
            not just a UI mistake.”
          </blockquote>
          <ul className="m-0 space-y-1.5 pl-4 text-xs leading-relaxed text-[#52514C]">
            <li>Replaced fragmented spreadsheets and email threads</li>
            <li>Enforced external partner security fields automatically</li>
            <li>Allowed single-detail edits without repeating full setup</li>
          </ul>
        </div>
      </section>

      {/* 02 The Turning Point */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          The setback that changed the project
        </h2>
        <p className="measure-prose text-[15.5px] leading-relaxed text-[#52514C]">
          Early iterations were built on informal requirements. By the third
          design review, the client rejected the direction - both visually and
          structurally. Rather than iterating on the same loop, I established
          regular client discussions, secured direct access to the client’s
          design system, and shifted from a generic admin CRUD model to{' '}
          <strong>Partner Management</strong>.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <LaptopFrame
            src="/assets/images/enterprise/enterprise-01.jpg"
            alt="Rejected Iteration 3 - Legacy Partner View"
            caption="Iteration 3 (Rejected) - Generic admin-CRUD structure and legacy terminology."
            onZoom={onZoom}
          />
          <LaptopFrame
            src="/assets/images/enterprise/enterprise-02.jpg"
            alt="Shipped Iteration 4 - Partner Management"
            caption="Iteration 4 (Shipped) - Partner-first structure with Fresh & Individual configuration modes."
            onZoom={onZoom}
          />
        </div>
      </section>

      {/* 03 Dual-Mode Structure */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Dual-mode configuration: Guided vs. Direct
        </h2>
        <UxLensNote
          annotation={{
            id: 'ent-dual',
            law: 'Flexibility–Usability Tradeoff',
            principle: 'Support Both Novices & Returning Admins',
            rationale:
              'New partner onboarding requires strict sequential compliance (Fresh Configuration), whereas returning admins only need to patch one entity (Individual Configuration).',
            impact: 'Prevents compliance errors during setup without slowing down daily maintenance.',
          }}
          visible={uxLens}
          className="mb-6"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6">
            <span className="inline-block rounded-full bg-[#0F766E]/10 px-3 py-1 text-xs font-semibold text-[#0F766E]">
              Mode 1 · Sequential
            </span>
            <h3 className="mt-3 mb-2 text-lg font-bold text-[#141413]">
              Fresh Configuration
            </h3>
            <p className="m-0 text-sm leading-relaxed text-[#52514C]">
              Guided 3-step wizard: Partner Details (with conditional security
              step for External partners) → Provisioning Groups → Partner Users.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6">
            <span className="inline-block rounded-full bg-black/5 px-3 py-1 text-xs font-semibold text-[#141413]">
              Mode 2 · Direct
            </span>
            <h3 className="mt-3 mb-2 text-lg font-bold text-[#141413]">
              Individual Configuration
            </h3>
            <p className="m-0 text-sm leading-relaxed text-[#52514C]">
              Jump straight to Partners, Provisioning Groups, or Users in any order to
              update a single detail without re-running the wizard.
            </p>
          </div>
        </div>
      </section>

      {/* 04 Shipped Dashboard */}
      <section>
        <h2 className="mt-0 mb-6 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Portal health in under a minute
        </h2>
        <LaptopFrame
          src="/assets/images/enterprise/enterprise-03.jpg"
          alt="Enterprise Partner Portal shipped dashboard"
          caption="Shipped dashboard (NDA details blurred) - summary KPIs above operational charts and tables."
          onZoom={onZoom}
        />
      </section>
      </div>
      </NdaGate>
    </CaseStudyLayout>
  );
};
