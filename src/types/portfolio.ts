export type CaseStudyId =
  | 'sensei-sigma'
  | 'igmfb'
  | 'enterprise-portal'
  | 'issuance-portal'
  | 'aagnaa-magic-mirror';

export type Route = 'home' | 'branding' | CaseStudyId;

export type BrandSystemId = 'belema' | 'sensei' | 'girmiti';

export interface BrandColorToken {
  name: string;
  hex: string;
  rgb?: string;
  group?: 'primary' | 'secondary' | 'neutral';
  role: string;
  psychology: string;
  darkText?: boolean;
}

export interface BrandColorRamp {
  label: string;
  baseHex: string;
  direction: 'light' | 'dark';
  swatches: string[];
}

export interface BrandConceptPillar {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface BrandTypeSpec {
  typeface: string;
  role: string;
  specimenClass: string;
  weights: { label: string; value: number; italic?: boolean }[];
  sizes?: { level: string; size: string }[];
  notes: string;
}

export interface BrandDoDont {
  id: string;
  allowed: boolean;
  label: string;
  reason: string;
  demoVariant: 'primary' | 'mono-dark' | 'flat-grey' | 'bad-recolor' | 'low-contrast' | 'stretched';
}

export interface BrandCardMeta {
  eyebrow: string;
  story: string;
  bgPrimary: string;
  bgSecondary: string;
  bgAccent: string;
  tags: string[];
}

export interface BrandSystem {
  id: BrandSystemId;
  index: string;
  name: string;
  shortName: string;
  fullName: string;
  domain: string;
  year: string;
  version?: string;
  tagline: string;
  mission?: string;
  summary: string;
  narrativeParagraphs: string[];
  accentHex: string;
  accentSecondaryHex?: string;
  accentSoft: string;
  heroDarkBg: string;
  cardMeta?: BrandCardMeta;
  pillars: BrandConceptPillar[];
  consistencyNote?: string;
  colors: BrandColorToken[];
  ramps: BrandColorRamp[];
  paletteOrigin?: {
    title: string;
    description: string;
    gradientStops: string[];
  };
  clearSpace: {
    unit: string;
    summary: string;
    gridDims?: {
      top: number;
      right: number;
      bottom: number;
      left: number;
      innerW: number;
      innerH: number;
    };
  };
  dosAndDonts: BrandDoDont[];
  typography: {
    primary: string;
    secondary?: string;
    weights: string;
    notes: string;
    specs: BrandTypeSpec[];
  };
  linkedCaseStudy?: CaseStudyId;
  uxRationale: UxAnnotation;
}

export interface UxAnnotation {
  id: string;
  law: string;
  principle: string;
  rationale: string;
  impact: string;
}

export interface CaseStudySummary {
  id: CaseStudyId;
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  market: string;
  yearOrTimeline: string;
  role: string;
  hook: string;
  keyMetric: { value: string; label: string };
  accentHex: string;
  accentSoft: string;
  previewImage?: string;
  previewType: 'phone' | 'laptop' | 'diagram';
  uxRationale: UxAnnotation;
}

export interface MetricItem {
  value: string;
  label: string;
  detail?: string;
}
