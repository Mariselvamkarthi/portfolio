import React from 'react';
import { Camera, Cpu, Monitor, Scissors, Shirt } from 'lucide-react';
import { CaseStudyId } from '../../types/portfolio';
import { UxLensNote } from '../ui/UxLensNote';
import { CaseStudyLayout } from './CaseStudyLayout';

interface Props {
  uxLens: boolean;
  onNavigate: (id: CaseStudyId) => void;
}

export const AagnaaCaseStudy: React.FC<Props> = ({ uxLens, onNavigate }) => {
  const accentHex = '#B45309';

  return (
    <CaseStudyLayout
      id="aagnaa-magic-mirror"
      eyebrow="05 · IoT Retail · Digitisation Leadership · 2015–2020"
      title="Aagnaa Magic Mirror - 30 minutes to 3 minutes."
      subtitle="One swatch. Eleven styles. Building the digitisation system behind an IoT Magic Mirror that let fabric-shop customers see themselves in a suit or saree - before a single stitch."
      accentHex={accentHex}
      accentSoft="rgba(180, 83, 9, 0.08)"
      metadata={[
        { label: 'Role', value: 'Digitization Lead' },
        { label: 'Team', value: '5–6 Members' },
        { label: 'Timeline', value: '2015 – 2020' },
        { label: 'Product', value: 'IoT Retail Mirror' },
      ]}
      metrics={[
        { value: '11', label: 'Suit styles from one swatch' },
        { value: '10,000+', label: 'Digital images produced' },
        { value: '2–3 min', label: 'Per saree after automation' },
        { value: '100+', label: 'Fabrics photographed / day' },
      ]}
      heroAnnotation={{
        id: 'aagnaa-hero',
        law: 'Process Leverage & Input Standardisation',
        principle: 'Don’t Scale Manpower — Scale the Process',
        rationale:
          'This 2015–2020 foundation story explains the root of my design thinking: define strict input standards, encode domain physics into reusable templates, and automate repetitive execution.',
        impact: 'Reduced saree digitisation time by ~10× while maintaining consistent quality.',
      }}
      uxLens={uxLens}
      onNavigate={onNavigate}
    >
      {/* 01 Problem & Hardware */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Customers bought fabric they could not imagine wearing
        </h2>
        <p className="measure-prose text-[15.5px] leading-relaxed text-[#52514C]">
          In fabric-first retail (shops like Raymond and PN Rao), the customer
          picks a swatch, waits for the tailor, and only sees the garment after
          stitching. The IoT Magic Mirror removed that wait in 2–5 seconds on
          the shop floor.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Monitor,
              title: '55" Portrait Display',
              desc: 'Vertical display sized to show a full garment on a standing customer.',
            },
            {
              icon: Cpu,
              title: 'High-Spec CPU',
              desc: 'Drives real-time body detection, calibration, and garment rendering.',
            },
            {
              icon: Camera,
              title: 'Kinect 3D Camera',
              desc: 'Guides gestures, calibrates, and measures in 2–5 seconds without staff.',
            },
          ].map((hw) => {
            const Icon = hw.icon;
            return (
              <div
                key={hw.title}
                className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6"
              >
                <Icon
                  className="mb-3 h-5 w-5 text-[#B45309]"
                  strokeWidth={1.75}
                />
                <h3 className="m-0 text-base font-bold text-[#141413]">
                  {hw.title}
                </h3>
                <p className="mt-1.5 mb-0 text-sm leading-relaxed text-[#52514C]">
                  {hw.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 02 Suits: 1 Swatch to 11 Styles */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          One swatch, eleven formal styles
        </h2>
        <p className="measure-prose text-[15.5px] leading-relaxed text-[#52514C]">
          By studying how seamless suit patterns repeat, I rebuilt a full-length
          digital fabric from a single small swatch and draped it across eleven
          standard formal styles - 2-piece, 3-piece, bandhgala, 3-button,
          4-button, and more.
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {[
            '2-Piece',
            '3-Piece',
            'Bandhgala',
            '3-Button',
            '4-Button',
            '+6 Additional Formal Templates',
          ].map((style) => (
            <span
              key={style}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-white px-4 py-2 text-xs font-semibold text-[#141413]"
            >
              <Shirt className="h-3.5 w-3.5 text-[#B45309]" strokeWidth={1.75} />
              <span>{style}</span>
            </span>
          ))}
        </div>
      </section>

      {/* 03 Saree Automation */}
      <section>
        <h2 className="mt-0 mb-3 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Cracking flat photography and Photoshop Action automation
        </h2>
        <p className="measure-prose text-[15.5px] leading-relaxed text-[#52514C]">
          After a 2–3 month trial at Chennai Silks showed suit logic didn’t
          transfer to sarees, we established a 4-part top-angle flat photography
          pipeline (Pallu, Top, Bottom, Blouse). Initially manual draping into
          a 50+ layer template took <strong>30–45 minutes per saree</strong>.
          Combining a developer’s placement script with custom Photoshop Actions
          encoding real draping physics cut production to{' '}
          <strong>2–3 minutes per saree</strong>.
        </p>

        <UxLensNote
          annotation={{
            id: 'aagnaa-ba',
            law: 'Contrast & Anchor Effect',
            principle: 'Before / After Quantitative Proof',
            rationale:
              'Pairing the 4-part input pipeline directly above the 30–45 min → 2–3 min metric contrast makes the operational ROI immediately scannable.',
            impact: 'Demonstrates measurable systems leadership.',
          }}
          visible={uxLens}
          className="mt-5"
        />

        <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:grid-cols-4">
          {['01 · Pallu', '02 · Top', '03 · Bottom', '04 · Blouse'].map(
            (part) => (
              <div
                key={part}
                className="flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[#F9F8F6] px-4 py-3 text-xs font-bold text-[#141413]"
              >
                <Scissors
                  className="h-3.5 w-3.5 text-[#B45309]"
                  strokeWidth={1.75}
                />
                <span>{part}</span>
              </div>
            )
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--border-hairline)] bg-white p-8 text-center sm:grid-cols-[1fr_auto_1fr]">
          <div>
            <div className="tabular-nums text-4xl font-extrabold text-rose-600">
              30–45 min
            </div>
            <div className="mt-1 text-xs font-medium text-[#76746D]">
              Manual draping per saree
            </div>
          </div>
          <div className="text-xl font-bold text-[#B45309]">→</div>
          <div>
            <div className="tabular-nums text-4xl font-extrabold text-emerald-700">
              2–3 min
            </div>
            <div className="mt-1 text-xs font-medium text-[#76746D]">
              Automated Action output per saree
            </div>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  );
};
