import { CaseStudySummary, MetricItem, UxAnnotation } from '../types/portfolio';

export const PROFILE = {
  name: 'Mariselvam M',
  role: 'Lead Product Designer',
  location: 'Bengaluru, India',
  availability: 'Open to Lead / Senior Product Designer roles - WFO, Hybrid & Remote',
  eyebrow: 'Complex systems. Clear design. Trusted products.',
  roleLine: 'Lead Product Designer · Fintech & Enterprise',
  thesis: 'Complex systems. Clear design. Trusted products.',
  headline: 'Designing clarity for complex fintech and enterprise systems.',
  subheadline:
    '11 years turning tangled operational workflows into structured products - from a live Nigerian banking app and a 500-screen US options platform to AI-directed enterprise portals.',
  linkedinUrl: 'https://www.linkedin.com/in/mariselvam-mariappan/',
  behanceUrl: 'https://www.behance.net/mariselvamkarthi',
  email: 'mariselvamkarthi@gmail.com',
  resumeUrl: '/assets/Resume.pdf',
};

export const HERO_METRICS: MetricItem[] = [
  {
    value: '11',
    label: 'Years in design',
    detail: '2015–present across IoT retail, payments, banking & B2B',
  },
  {
    value: '500+',
    label: 'Screens in one platform',
    detail: 'Sensei SIGMA consumer app + admin portal',
  },
  {
    value: '10,000+',
    label: 'Images automated',
    detail: 'Aagnaa Magic Mirror swatch-to-garment pipeline',
  },
  {
    value: '2',
    label: 'Global markets shipped',
    detail: 'US options EdTech & Nigerian live mobile banking',
  },
];

export const UX_PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Eye-Tracking & Scan Anchors',
    law: 'Z-Pattern & F-Pattern Gaze',
    summary:
      'First-time visitors scan landing pages in a Z-pattern; deep readers scan case studies in an F-pattern. Every viewport places the primary value proposition at the top-left anchor, a high-contrast metric or device proof on the right, and a single unmistakable action below.',
    application:
      'Hero headlines sit at tight -0.03em tracking and 800 weight to lock first fixation within 300ms, followed by scannable 65ch prose.',
  },
  {
    number: '02',
    title: 'Decision Restraint',
    law: "Hick's Law & Miller's Law",
    summary:
      'Decision time grows logarithmically with choices. Navigation is capped at four primary destinations, KPI strips are chunked to four tabular metrics, and complex flows use progressive disclosure so users never parse secondary metadata during high-risk actions.',
    application:
      'In the Issuance Agent Portal, burying summaries behind an exception-first queue reduced clicks between detection and resolution.',
  },
  {
    number: '03',
    title: 'Visual Hierarchy via Weight & Tone',
    law: 'Gestalt Figure-Ground & Proximity',
    summary:
      'A single clean sans-serif family relies strictly on weight (400–800), scale, and neutral ink contrast rather than decorative fonts or heavy drop shadows. 1px structural borders group related data without visual noise.',
    application:
      '90% warm neutral canvas, 8% charcoal ink and hairline structure, and 2% contextual accent reserved exclusively for primary actions and status.',
  },
  {
    number: '04',
    title: 'Systems Before Screens',
    law: "Jakob's Law & Design Tokens",
    summary:
      'Whether directing Photoshop Actions in 2015 or directing AI coding assistants in 2026, clarity comes from defining reusable rules, naming conventions, and edge-case states before the first screen is built.',
    application:
      'Standardised table patterns, status pills, and tokenised spacing allow 30+ screens to ship in a week while reading as one coherent product.',
  },
];

export const CASE_STUDIES: CaseStudySummary[] = [
  {
    id: 'sensei-sigma',
    index: '01',
    title: 'Sensei SIGMA',
    subtitle: 'Learn first. Trade later.',
    domain: 'Fintech · EdTech · Gamification',
    market: 'United States · Mobile + Admin',
    yearOrTimeline: '500+ Screens',
    role: 'Lead Product Designer',
    hook: 'An options-trading learning platform for teenagers and beginners - structured around L1-L5 modules, coin rewards, and risk-free paper-trading challenges.',
    keyMetric: { value: '500+', label: 'Screens designed' },
    accentHex: '#15803D',
    accentSoft: 'rgba(21, 128, 61, 0.08)',
    previewImage: '/assets/images/sensei/sensei-01.png',
    previewType: 'phone',
    uxRationale: {
      id: 'cs-sensei',
      law: 'Progressive Disclosure & Sequence Psychology',
      principle: 'Reduce Fear Before Financial Action',
      rationale:
        'Positioned as the lead card (first F-pattern fixation) with a live mobile preview. Options trading intimidates beginners, so the product sequence intentionally separates learning from risk.',
      impact: 'Guides users from low-stakes XP modules into confident paper-trading competition.',
    },
  },
  {
    id: 'igmfb',
    index: '02',
    title: 'IGMFB',
    subtitle: 'Your Wealth Channel.',
    domain: 'Digital Banking · Brand Identity',
    market: 'Nigeria · Live on iOS & Android',
    yearOrTimeline: 'V1 Shipped',
    role: 'End-to-End Lead Designer',
    hook: 'Brand identity, mobile banking, and internet banking for a Nigerian microfinance bank - designed as one trust-first system for first-time digital users.',
    keyMetric: { value: '3', label: 'Surfaces shipped' },
    accentHex: '#092B9C',
    accentSoft: 'rgba(9, 43, 156, 0.08)',
    previewImage: '/assets/images/igmfb/igmfb-01.jpg',
    previewType: 'phone',
    uxRationale: {
      id: 'cs-igmfb',
      law: 'Trust Anchoring & Familiarity (Jakob’s Law)',
      principle: '4-Step Maximum Money Tasks',
      rationale:
        'Real-world Nigerian banking patterns (bill payments as core banking, upfront fee & limit clarity, shareable transaction receipts) reduce anxiety for first-time digital banking customers.',
      impact: 'Shipped live to production across both Apple App Store and Google Play.',
    },
  },
  {
    id: 'enterprise-portal',
    index: '03',
    title: 'Enterprise Partner Portal',
    subtitle: '0-to-1 Solo B2B Platform (Under NDA)',
    domain: 'Enterprise B2B · Security',
    market: 'Manufacturer Operations',
    yearOrTimeline: 'Shipped to Dev',
    role: 'Sole Product Designer',
    hook: 'Enterprise partner onboarding and provisioning portal - pivoted mid-project after an Iteration 3 rejection into a dual-mode Partner-first system.',
    keyMetric: { value: '2', label: 'Config modes (Guided / Direct)' },
    accentHex: '#0F766E',
    accentSoft: 'rgba(15, 118, 110, 0.08)',
    previewImage: '/assets/images/enterprise/enterprise-03.jpg',
    previewType: 'laptop',
    uxRationale: {
      id: 'cs-enterprise',
      law: 'Mental Model Alignment & Error Prevention',
      principle: 'Dual-Mode Configuration',
      rationale:
        'Separating Fresh Configuration (sequential compliance wizard) from Individual Configuration (direct edit) prevents admins from repeating entire multi-step forms for a single field update.',
      impact: 'Turned a stakeholder rejection into an approved, development-ready B2B system.',
    },
  },
  {
    id: 'issuance-portal',
    index: '04',
    title: 'Issuance Agent Portal',
    subtitle: 'One week. 30 screens. UX-led, AI-built.',
    domain: 'Internal B2B · AI-Assisted Build',
    market: 'Fintech Operations',
    yearOrTimeline: '7 Days',
    role: 'UX Direction + AI Build Lead',
    hook: 'Directed an AI coding assistant to build a complete 30+ screen issuance portal in one week without separate Figma files - centred on an exception-first queue.',
    keyMetric: { value: '30+', label: 'Screens in 7 days' },
    accentHex: '#0369A1',
    accentSoft: 'rgba(3, 105, 161, 0.08)',
    previewImage: '/assets/images/issuance-portal/issuance-dashboard.png',
    previewType: 'laptop',
    uxRationale: {
      id: 'cs-issuance',
      law: 'Von Restorff Effect & Exception-First IA',
      principle: 'Surface Actionable Risk Immediately',
      rationale:
        'Operational agents do not need vanity summary charts first; they need ageing exceptions highlighted at the top of the visual hierarchy with clear primary actions.',
      impact: 'Demonstrates how Lead UX judgement shifts upstream into IA, rules, and AI review.',
    },
  },
  {
    id: 'aagnaa-magic-mirror',
    index: '05',
    title: 'Aagnaa Magic Mirror',
    subtitle: '30 minutes to 3 minutes.',
    domain: 'IoT Retail · Automation Systems',
    market: '2015–2020 · Digitisation Lead',
    yearOrTimeline: '10,000+ Assets',
    role: 'Digitization Lead (Team of 5–6)',
    hook: 'Built the photography standards, 50-layer templates, and Photoshop Action scripts behind an IoT retail mirror that draped one fabric swatch across 11 styles automatically.',
    keyMetric: { value: '10×', label: 'Faster saree drape pipeline' },
    accentHex: '#B45309',
    accentSoft: 'rgba(180, 83, 9, 0.08)',
    previewType: 'diagram',
    uxRationale: {
      id: 'cs-aagnaa',
      law: 'Systematisation & Process Leverage',
      principle: 'Don’t Scale Manpower - Scale the Process',
      rationale:
        'Placed as the closing foundation story to connect 11 years of thinking: standardising inputs and automating repeat work in 2015 is the exact mental model used to direct AI today.',
      impact: 'Cut per-saree production time from 30–45 minutes to 2–3 minutes across 10,000+ images.',
    },
  },
];

export const CAREER_TIMELINE = [
  {
    period: '2015 - 2020',
    title: 'Fabric & Automation · Aagnaa',
    description:
      'Digitization Lead managing a 5-6 member team. Built the Magic Mirror pipeline from studio photography standards and 50+ layer templates to automated Photoshop Actions - turning one fabric swatch into eleven draped suit styles and reducing saree draping from 30-45 minutes to 2-3 minutes across 10,000+ images.',
  },
  {
    period: '2021 - Present',
    title: 'Fintech & Payments · Girmiti Software',
    description:
      'Transitioned into full-lifecycle UI/UX inside payments and fintech - POS terminals, transaction flows, digital banking, and B2B operations. Graphic craft evolved into product architecture and systems thinking.',
  },
  {
    period: 'Global Delivery',
    title: 'US & Nigerian Markets',
    description:
      'Led end-to-end design for Sensei SIGMA (US options-trading EdTech, 500+ screens) and IGMFB (Nigerian microfinance bank - brand identity, mobile banking, and internet banking, live on iOS and Android).',
  },
  {
    period: 'Solo Lead',
    title: 'Autonomous End-to-End Ownership',
    description:
      'Operated as a one-person design team without an internal design reviewer - building repeatable processes for stakeholder alignment, information architecture, tokenised design systems, and developer handoff.',
  },
  {
    period: 'The AI Era',
    title: 'UX-Led, AI-Directed Execution',
    description:
      'Directing AI coding assistants the same way I once directed automation: clear upfront rules, strict table and component standards, and rigorous human review - shipping a 30-screen internal portal in seven days.',
  },
];

export const CAPABILITIES = [
  {
    title: 'Product Architecture',
    description:
      'Fintech, payments, digital banking, and enterprise B2B - turning ambiguous requirements into clear IA, user flows, and high-stakes operational interfaces.',
  },
  {
    title: 'Design Systems & Tokens',
    description:
      'Figma component libraries with variables and Tokens Studio, documented for Storybook - enabling engineering teams to ship consistently at scale.',
  },
  {
    title: 'Brand-to-Product Systems',
    description:
      'Three complete identity systems from logo and colour psychology to app icon and product UI - aligning brand trust with functional clarity.',
  },
  {
    title: 'AI-Directed Workflows',
    description:
      'Using AI for rapid synthesis, edge-case checking, and interface generation while keeping human UX judgement, hierarchy, and auditability in control.',
  },
];

export const TOOL_STACK = [
  'Figma',
  'FigJam',
  'Tokens Studio',
  'Storybook',
  'Illustrator',
  'Photoshop',
  'After Effects',
  'Cursor',
  'Claude',
  'ChatGPT',
  'Gemini',
];

export const HOMEPAGE_ANNOTATIONS: Record<string, UxAnnotation> = {
  hero: {
    id: 'hero',
    law: 'Z-Pattern Eye Tracking & Hick’s Law',
    principle: '300ms Value Proposition Anchor',
    rationale:
      'Top-left eyebrow establishes role and location immediately; high-weight sans-serif headline anchors the first fixation; 4-item tabular metric strip satisfies recruiter scanning without competing CTAs.',
    impact: 'Visitors grasp seniority, domain, and proof in under 5 seconds.',
  },
  work: {
    id: 'work',
    law: 'F-Pattern Scanning & Progressive Disclosure',
    principle: 'Asymmetric Editorial Index',
    rationale:
      'Instead of uniform 3-column SaaS cards, the first two flagship shipped products take asymmetric visual priority, each pairing one concrete metric with a real device preview.',
    impact: 'Directs attention to highest-signal case studies first.',
  },
  philosophy: {
    id: 'philosophy',
    law: 'Aesthetic-Usability Effect & Authority',
    principle: 'Show the Thinking, Not Just Pixels',
    rationale:
      'Lead designers are hired for judgement and systems thinking. Making eye-tracking, cognitive load, and token rules explicit differentiates a Lead portfolio from a visual gallery.',
    impact: 'Frames every screen as a deliberate decision backed by UX laws.',
  },
};
