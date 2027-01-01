import React from 'react';
import { Award, Mail, MapPin, Shield, TrendingUp } from 'lucide-react';
import { BrandSystem } from '../../types/portfolio';
import {
  GirmitiLockup,
  GirmitiMark,
  IgmfbLockup,
  IgmfbMark,
  SenseiLockup,
  SenseiMark,
} from './BrandMarks';

interface BrandApplicationsProps {
  brand: BrandSystem;
}

export const BrandApplications: React.FC<BrandApplicationsProps> = ({ brand }) => {
  return (
    <section id="brand-apps" className="scroll-mt-32 space-y-8">
      <div>
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#76746D]">
          05 · Applications &amp; Touchpoints
        </p>
        <h2 className="mt-2 mb-0 text-2xl font-bold tracking-[-0.025em] text-[#141413] sm:text-3xl">
          Built to live across screens, print &amp; physical space
        </h2>
      </div>

      {/* IGMFB Applications */}
      {brand.id === 'belema' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[#07090F] p-6 text-white md:col-span-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-white/55">
              Mobile App Icons
            </div>

            <div className="my-7 flex items-center justify-center gap-6">
              <div className="flex flex-col items-center gap-2 transition-transform duration-300 hover:-translate-y-1">
                <IgmfbMark
                  withSquircle
                  squircleColor="#FEBD11"
                  primaryColor="#092B9C"
                  accentColor="#092B9C"
                  className="h-24 w-24 drop-shadow-[0_10px_22px_rgba(254,189,17,0.28)]"
                />
                <span className="text-[11px] font-medium text-white/65">Primary Gold</span>
              </div>
              <div className="flex flex-col items-center gap-2 transition-transform duration-300 hover:-translate-y-1">
                <IgmfbMark
                  withSquircle
                  squircleColor="#092B9C"
                  primaryColor="#FEBD11"
                  accentColor="#FEBD11"
                  className="h-24 w-24 drop-shadow-[0_10px_22px_rgba(9,43,156,0.45)]"
                />
                <span className="text-[11px] font-medium text-white/65">Deep Blue</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-white/60">
              <span>Live on iOS &amp; Google Play</span>
              <span className="tabular-nums font-semibold text-[#FEBD11]">1024 × 1024</span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#141721] p-6 md:col-span-7">
            <div className="mb-4 text-[11px] font-bold uppercase tracking-wider text-white/55">
              Corporate Stationery &amp; Collateral
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.15fr_0.85fr]">
              <div className="relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-xl bg-white p-5 shadow-lg transition-transform duration-300 hover:-translate-y-0.5">
                <IgmfbLockup
                  variant="horizontal-full"
                  primaryColor="#092B9C"
                  accentColor="#D99B00"
                  className="h-9 w-auto max-w-[185px]"
                />
                <div className="space-y-1.5 opacity-25">
                  <div className="h-1.5 w-3/4 rounded-full bg-[#141413]" />
                  <div className="h-1.5 w-full rounded-full bg-[#141413]" />
                  <div className="h-1.5 w-5/6 rounded-full bg-[#141413]" />
                </div>
                <IgmfbMark
                  className="pointer-events-none absolute -right-5 -bottom-5 h-28 w-28 opacity-[0.09]"
                  primaryColor="#092B9C"
                  accentColor="#FEBD11"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-1 flex-col justify-between rounded-xl bg-[#FEBD11] p-4 shadow-md transition-transform duration-300 hover:-translate-y-0.5">
                  <IgmfbLockup
                    variant="horizontal-short"
                    primaryColor="#092B9C"
                    accentColor="#092B9C"
                    className="h-8 w-auto"
                  />
                  <div className="text-[10px] font-bold text-[#092B9C]">
                    Your Wealth Channel
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-[#F2F0EB] p-3.5">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#141413]/70 text-[8px] font-extrabold tracking-widest text-[#141413]/80">
                    <IgmfbMark className="h-5 w-5" primaryColor="#141413" accentColor="#141413" />
                    <span>IGMFB</span>
                  </div>
                  <div className="text-[11px] leading-snug text-[#52514C]">
                    <strong className="block text-[#141413]">Official Stamp</strong>
                    Single-ink monochrome mark
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-[var(--border-hairline)] bg-white p-6 md:col-span-12">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-lg border-4 border-[#1D1E22] bg-white shadow-md">
                <IgmfbMark className="h-10 w-10" primaryColor="#092B9C" accentColor="#FEBD11" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#141413]">
                  <MapPin className="h-3.5 w-3.5 text-[#092B9C]" strokeWidth={1.75} />
                  <span>Branch Lightbox Signage</span>
                </div>
                <p className="mt-1 mb-0 max-w-md text-xs text-[#52514C]">
                  High-contrast white acrylic panel framed in matte charcoal steel ensures daytime and night visibility across microfinance branches.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[#F9F8F6] px-4 py-2 text-xs font-semibold text-[#52514C]">
              <Mail className="h-3.5 w-3.5 text-[#092B9C]" strokeWidth={1.75} />
              <span>Consistent across Print · Web · iOS · Android</span>
            </div>
          </div>
        </div>
      )}

      {/* Sensei SIGMA Applications */}
      {brand.id === 'sensei' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <div className="flex flex-col items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[#121314] p-7 text-white md:col-span-5">
            <div className="w-full text-[11px] font-bold uppercase tracking-wider text-white/55">
              iOS App Icon &amp; Home Screen
            </div>

            <div className="my-6 flex items-center gap-6">
              <div
                className="flex h-28 w-28 items-center justify-center rounded-[26px] shadow-[0_14px_32px_rgba(3,90,166,0.35)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-1"
                style={{
                  background: 'linear-gradient(145deg, #034C8C 0%, #1F6F68 55%, #6A8E1E 100%)',
                }}
              >
                <SenseiLockup
                  variant="full-badge"
                  className="h-20 w-20"
                  primaryColor="#FFFFFF"
                  accentColor="#FFFFFF"
                />
              </div>

              <div className="w-36 rounded-2xl border border-white/15 bg-white/5 p-3">
                <div className="mb-2 flex justify-between text-[9px] text-white/60">
                  <span>9:41</span>
                  <span>5G</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-center gap-0.5">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{
                        background: 'linear-gradient(145deg, #034C8C 0%, #6A8E1E 100%)',
                      }}
                    >
                      <SenseiMark className="h-5 w-5" color="#FFFFFF" />
                    </div>
                    <span className="text-[7px] text-white/75">SIGMA</span>
                  </div>
                  {['Calendar', 'Photos', 'Notes', 'Wallet', 'Mail'].map((app) => (
                    <div key={app} className="flex flex-col items-center gap-0.5">
                      <div className="h-8 w-8 rounded-lg bg-white/15" />
                      <span className="text-[7px] text-white/45">{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full border-t border-white/10 pt-3 text-[11px] text-white/60">
              Deep blue → olive gradient evokes growth and strategic mastery.
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:col-span-7">
            <div
              className="flex flex-col justify-between overflow-hidden rounded-2xl p-7 text-white"
              style={{
                background: 'linear-gradient(125deg, #034C8C 0%, #035AA6 65%, #1E6D80 100%)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SenseiLockup
                  variant="horizontal"
                  primaryColor="#FFFFFF"
                  accentColor="#ABD904"
                  className="h-10 w-auto"
                />
                <span className="rounded-full bg-[#ABD904] px-3 py-1 text-[11px] font-bold text-[#0F172A]">
                  Level 3 Ready
                </span>
              </div>
              <div className="mt-6">
                <div className="text-xl font-bold tracking-tight">
                  Weekly Paper-Trading Challenge
                </div>
                <p className="mt-1 mb-0 text-xs text-white/80">
                  Learn options mechanics risk-free with coins, XP ranks, and real-time P&amp;L.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-5 transition-transform duration-200 hover:-translate-y-0.5">
                <TrendingUp className="h-5 w-5 text-[#035AA6]" strokeWidth={1.75} />
                <div className="mt-3 text-sm font-bold text-[#141413]">
                  Calm Analytical Data
                </div>
                <p className="mt-1 mb-0 text-xs text-[#52514C]">
                  Blues anchor strike prices, option chains, and educational explainers.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-5 transition-transform duration-200 hover:-translate-y-0.5">
                <Award className="h-5 w-5 text-[#7CA000]" strokeWidth={1.75} />
                <div className="mt-3 text-sm font-bold text-[#141413]">
                  High-Signal Rewards
                </div>
                <p className="mt-1 mb-0 text-xs text-[#52514C]">
                  Lime green isolates completed modules, winning squads, and coin drops.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Girmiti Corporate Applications (matched density with IGMFB & Sensei) */}
      {brand.id === 'girmiti' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Brand Manual Cover System */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-black/15 bg-[#060708] text-white md:col-span-7">
            <div className="flex items-center justify-between gap-3 px-7 py-6">
              <div>
                <div className="text-xs font-medium text-white/65">
                  Girmiti Software · Manual Cover System
                </div>
                <div className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Brand Identity Manual
                </div>
              </div>
              <GirmitiLockup variant="mark" className="h-12 w-12 shrink-0" />
            </div>

            <div className="relative flex h-24 overflow-hidden">
              <div className="flex flex-1 items-center bg-[#F79720] px-7 text-xs font-semibold text-[#141413]">
                {brand.tagline}
              </div>
              <div
                className="w-28 shrink-0 -skew-x-[28deg] bg-[#2A95B0] -ml-6"
                aria-hidden="true"
              />
              <div
                className="w-16 shrink-0 -skew-x-[28deg] bg-[#E22727] -ml-4 -mr-6"
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-7 py-4 text-[11px] text-white/60">
              <span>{brand.version} · {brand.year}</span>
              <span className="inline-flex items-center gap-1.5 text-white/80">
                <Shield className="h-3.5 w-3.5 text-[#2A95B0]" strokeWidth={1.75} />
                <span>{brand.mission}</span>
              </span>
            </div>
          </div>

          {/* Stationery & Document Mockup */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[#F2F0EB] p-6 md:col-span-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#52514C]">
              Executive Docs &amp; Slide System
            </div>

            <div className="my-4 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-xs transition-transform duration-300 hover:-translate-y-0.5">
                <GirmitiLockup variant="horizontal" textColor="#141413" className="scale-90 origin-left" />
                <span className="rounded-full bg-[#005B41]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#005B41]">
                  Verdana
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#0C0E12] p-4 text-white shadow-xs transition-transform duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3">
                  <GirmitiMark className="h-8 w-8 shrink-0" />
                  <div className="text-xs font-semibold">Payments Console UI</div>
                </div>
                <span className="rounded-full bg-[#2A95B0]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#7DD3FC]">
                  Wix Display
                </span>
              </div>
            </div>

            <div className="text-[11px] text-[#52514C]">
              Unified geometry spans client presentations, PDFs, and web portals.
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
