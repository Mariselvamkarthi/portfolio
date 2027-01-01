import { BrandSystem } from '../types/portfolio';

export const BRAND_SYSTEMS: BrandSystem[] = [
  {
    id: 'belema',
    index: '01',
    name: 'Belema Fintech (IGMFB)',
    shortName: 'IGMFB',
    fullName: 'Ineba Gogo Microfinance Bank',
    domain: 'Retail Fintech & Digital Banking · Nigeria',
    year: 'Shipped V1',
    tagline: 'Your Wealth Channel',
    summary:
      'Merges the initials “I” and “G” into a joyful, uplifted human figure with directional transfer-flow motion - uniting trust, connection, and accessible banking across brand, mobile, and web.',
    narrativeParagraphs: [
      'The IGMFB logo is a bold and meaningful symbol that reflects the bank’s commitment to empowering individuals and communities through accessible financial services.',
      'It creatively merges the initials “I” and “G” into a unified form, symbolizing trust, connection, and growth. The dynamic shape, inspired by a happy, uplifted person, conveys the joy and confidence that IGMFB brings to its customers.',
      'The logo stands as a mark of progress, people-first banking, and sustainable empowerment, aligning with IGMFB’s vision to make financial inclusion a reality for all.',
    ],
    accentHex: '#092B9C',
    accentSecondaryHex: '#FEBD11',
    accentSoft: 'rgba(9, 43, 156, 0.08)',
    heroDarkBg: '#07090F',
    cardMeta: {
      eyebrow: 'NIGERIA · BANKING',
      story: 'Your Wealth Channel',
      bgPrimary: '#092B9C',
      bgSecondary: '#05185C',
      bgAccent: '#FEBD11',
      tags: ['Logo', 'Colour', 'Typography', 'Applications'],
    },
    pillars: [
      {
        id: 'ig',
        title: 'Letter Integration',
        subtitle: '“I” & “G”',
        detail:
          'Visually incorporates “I” and “G”, forming the geometric foundation tied directly to the bank name.',
      },
      {
        id: 'transfer',
        title: 'Transfer Symbol',
        subtitle: 'Arrows & Flow',
        detail:
          'Curved directional shapes echo fund circulation and upliftment - representing core micro-lending and daily transfers.',
      },
      {
        id: 'person',
        title: 'Happy / Excited Person',
        subtitle: 'Upliftment',
        detail:
          'Subtly resembles a person with raised arms - symbolizing joy, freedom, and customers lifted by accessible finance.',
      },
      {
        id: 'empower',
        title: 'Empowerment Theme',
        subtitle: 'Community Growth',
        detail:
          'The upward open posture communicates movement and positivity across signage, stationery, and app icons.',
      },
    ],
    colors: [
      {
        name: 'Primary Blue',
        hex: '#092B9C',
        rgb: '9, 43, 156',
        group: 'primary',
        role: 'Primary Trust & Institutional Anchor',
        psychology:
          'Signals licensed banking security, regulatory stability, and calm confidence at login, KYC, and transfers.',
      },
      {
        name: 'Primary Yellow',
        hex: '#FEBD11',
        rgb: '254, 189, 17',
        group: 'primary',
        role: 'Wealth, Energy & Action Highlight',
        psychology:
          'Warm gold accent driving optimism, high-contrast action cues, and instant mobile home-screen recall.',
        darkText: true,
      },
    ],
    ramps: [
      {
        label: 'Primary Blue - Tints',
        baseHex: '#092B9C',
        direction: 'light',
        swatches: ['#092B9C', '#2446B2', '#4463C4', '#6983D4', '#92A6E2', '#BDC9EF', '#E6EBFA'],
      },
      {
        label: 'Primary Yellow - Warmth Scale',
        baseHex: '#FEBD11',
        direction: 'light',
        swatches: ['#E0A100', '#FEBD11', '#FECB40', '#FFD86D', '#FFE499', '#FFF0C4', '#FFF9E6'],
      },
    ],
    clearSpace: {
      unit: '½ Mark',
      summary:
        'Maintain a minimum safe margin around the IG emblem and wordmark equal to at least half the inner mark height on signage, stamps, and mobile icons.',
    },
    dosAndDonts: [
      {
        id: 'ig-do-1',
        allowed: true,
        label: 'Primary Blue + Yellow',
        reason: 'Preferred lockup on light, dark, or brand-filled surfaces for maximum recall.',
        demoVariant: 'primary',
      },
      {
        id: 'ig-do-2',
        allowed: true,
        label: 'Monochrome Stamp / Print',
        reason: 'Approved single-ink black or white variant for official rubber stamps and legal docs.',
        demoVariant: 'mono-dark',
      },
      {
        id: 'ig-dont-1',
        allowed: false,
        label: 'Do Not Flatten Contrast',
        reason: 'Avoid low-contrast combinations that reduce legibility on small mobile headers.',
        demoVariant: 'low-contrast',
      },
      {
        id: 'ig-dont-2',
        allowed: false,
        label: 'Do Not Distort Proportions',
        reason: 'Never stretch or skew the circular cradle or alter the spacing between “I” and “G”.',
        demoVariant: 'stretched',
      },
    ],
    typography: {
      primary: 'Be Vietnam Pro',
      weights: 'Light · Regular · Medium · Semibold · Bold',
      notes:
        'Geometric legibility optimised for naira account balances, transaction evidence receipts, and multi-channel transfer screens.',
      specs: [
        {
          typeface: 'Be Vietnam Pro',
          role: 'Primary Brand & Product UI',
          specimenClass: 'specimen-be-vietnam',
          weights: [
            { label: 'Bold', value: 700 },
            { label: 'Semibold', value: 600 },
            { label: 'Medium', value: 500 },
            { label: 'Regular', value: 400 },
            { label: 'Light', value: 300 },
          ],
          notes:
            'Balanced circular counters and crisp numerals support clear fee breakdowns and receipt verification.',
        },
      ],
    },
    linkedCaseStudy: 'igmfb',
    uxRationale: {
      id: 'brand-belema',
      law: 'Trust Anchoring & Semantic Color',
      principle: 'Security Blue + Action Gold',
      rationale:
        'For first-time digital banking users, institutional blue establishes safety at login and KYC, while high-contrast gold isolates primary actions without visual clutter.',
      impact: 'Unified brand-to-product system shipped live on iOS and Android.',
    },
  },
  {
    id: 'sensei',
    index: '02',
    name: 'Sensei SIGMA',
    shortName: 'Sensei',
    fullName: 'Sensei SIGMA Options Platform',
    domain: 'Fintech · EdTech · Gamification · US',
    year: '500+ Screens',
    tagline: 'Learn first. Trade later.',
    mission:
      'Simplify the journey of options trading while fostering a sense of community and achievement.',
    summary:
      'Pairs a calm mentor figure (“Sensei”) with upward market trend charts and the Sigma (Σ) mark - turning intimidating options mechanics into guided, approachable progress.',
    narrativeParagraphs: [
      'The Sensei SIGMA logo embodies the brand’s mission to gamify options trading and make financial concepts accessible to retail traders. The “Sensei” figure signifies knowledge, guidance, and mastery, while dynamic financial symbols like charts and upward arrows represent growth, learning, and strategic progress.',
      'This logo serves as a visual promise to simplify the journey of options trading while fostering a sense of community and achievement.',
    ],
    accentHex: '#035AA6',
    accentSecondaryHex: '#ABD904',
    accentSoft: 'rgba(3, 90, 166, 0.08)',
    heroDarkBg: '#121314',
    cardMeta: {
      eyebrow: 'US · TRADING EDUCATION',
      story: 'Learn first. Trade later.',
      bgPrimary: '#034C8C',
      bgSecondary: '#022C54',
      bgAccent: '#ABD904',
      tags: ['Logo', 'Colour', 'Typography', 'Applications'],
    },
    pillars: [
      {
        id: 'wisdom',
        title: 'Wisdom & Learning',
        subtitle: 'Central Mentor',
        detail:
          'The central figure, inspired by a wise mentor, conveys calm expertise and step-by-step guidance for new traders.',
      },
      {
        id: 'innovation',
        title: 'Innovation & Engagement',
        subtitle: 'Arrows & Charts',
        detail:
          'Upward trend arrows and vertical bars symbolize data-driven decision-making and strategic mastery.',
      },
      {
        id: 'empower',
        title: 'Empowerment',
        subtitle: 'Harmonious Balance',
        detail:
          'Balanced concentric proportions communicate clarity and confidence while navigating complex markets.',
      },
    ],
    colors: [
      {
        name: 'Medium Blue',
        hex: '#035AA6',
        rgb: '3, 90, 166',
        group: 'primary',
        role: 'Primary Brand & Trust',
        psychology: 'Anchors financial credibility, clarity, and calm analytical focus.',
      },
      {
        name: 'Deep Blue',
        hex: '#034C8C',
        rgb: '3, 76, 140',
        group: 'primary',
        role: 'Depth & Structural Anchor',
        psychology: 'Supports high-contrast dark surfaces, headers, and data containers.',
      },
      {
        name: 'Medium Green',
        hex: '#ABD904',
        rgb: '171, 217, 4',
        group: 'secondary',
        role: 'Growth & Positive P&L',
        psychology: 'High-energy lime signalling learning milestones, XP rewards, and positive trade outcomes.',
        darkText: true,
      },
      {
        name: 'Deep Green',
        hex: '#A1BF34',
        rgb: '161, 191, 52',
        group: 'secondary',
        role: 'Secondary Growth Accent',
        psychology: 'Tempered olive tone supporting charts, badges, and subtle status accents.',
        darkText: true,
      },
      {
        name: 'Light Grey',
        hex: '#F2F2F2',
        rgb: '242, 242, 242',
        group: 'neutral',
        role: 'Neutral Surface',
        psychology: 'Provides breathing room and clean figure-ground contrast for options tables.',
        darkText: true,
      },
    ],
    ramps: [
      {
        label: 'Medium Green Shades - Light',
        baseHex: '#ABD904',
        direction: 'light',
        swatches: ['#A1BF34', '#B5CC55', '#C8D976', '#DAE598', '#E9EFB9', '#F4F7D9', '#FCFDED', '#FFFFFF'],
      },
      {
        label: 'Medium Blue Shades - Light',
        baseHex: '#035AA6',
        direction: 'light',
        swatches: ['#035AA6', '#216FB3', '#4285C1', '#659CCE', '#8BB5DC', '#B2CEE9', '#D8E7F5', '#FFFFFF'],
      },
      {
        label: 'Deep Blue Shades - Dark',
        baseHex: '#034C8C',
        direction: 'dark',
        swatches: ['#034C8C', '#064075', '#08355E', '#0B2B49', '#0D2235', '#0F1A25', '#11151B'],
      },
      {
        label: 'Deep Green Shades - Dark',
        baseHex: '#A1BF34',
        direction: 'dark',
        swatches: ['#A1BF34', '#86A02E', '#6C8128', '#546522', '#3E4B1C', '#2B3517', '#1D2412'],
      },
    ],
    paletteOrigin: {
      title: 'Nature-Derived Palette Extraction',
      description:
        'Extracted from alpine lake tones - pairing clear sky and deep water blues for calm analytical trust with sunlit moss greens for learning momentum.',
      gradientStops: ['#035AA6', '#034C8C', '#ABD904', '#A1BF34', '#F2F2F2'],
    },
    clearSpace: {
      unit: 'S',
      summary:
        'Keep a minimum clear zone equal to the height/width of the letter “S” around both horizontal and stacked Sensei SIGMA lockups.',
      gridDims: {
        top: 65,
        right: 65,
        bottom: 86,
        left: 65,
        innerW: 323,
        innerH: 301,
      },
    },
    dosAndDonts: [
      {
        id: 'se-do-1',
        allowed: true,
        label: 'Primary Blue + Lime',
        reason: 'Approved brand mark on dark or light surfaces preserving blue/green harmony.',
        demoVariant: 'primary',
      },
      {
        id: 'se-do-2',
        allowed: true,
        label: 'Monochrome Black',
        reason: 'Approved single-color lockup for low-ink print, certificates, and dark watermarks.',
        demoVariant: 'mono-dark',
      },
      {
        id: 'se-dont-1',
        allowed: false,
        label: 'Unapproved Flat Grey',
        reason: 'Strips the mentor emblem of brand recognition and energy.',
        demoVariant: 'flat-grey',
      },
      {
        id: 'se-dont-2',
        allowed: false,
        label: 'Off-Palette Recoloring',
        reason: 'Never swap brand blues/greens for arbitrary magenta or neon hues.',
        demoVariant: 'bad-recolor',
      },
    ],
    typography: {
      primary: 'Gantari',
      weights: 'Light · Regular · Medium · Semibold · Bold',
      notes:
        'Clean geometric grotesque with tabular clarity for strike prices, paper-trading P&L, and leaderboard rankings.',
      specs: [
        {
          typeface: 'Gantari',
          role: 'Primary Platform & Brand Typeface',
          specimenClass: 'specimen-gantari',
          weights: [
            { label: 'Bold', value: 700 },
            { label: 'Semibold', value: 600 },
            { label: 'Medium', value: 500 },
            { label: 'Regular', value: 400 },
            { label: 'Light', value: 300 },
          ],
          notes:
            'Full uppercase, lowercase, and numeric clarity tested across dense mobile trading cards.',
        },
      ],
    },
    linkedCaseStudy: 'sensei-sigma',
    uxRationale: {
      id: 'brand-sensei',
      law: 'Dual-Coding & Semantic Color',
      principle: 'Calm Blue + Reward Lime',
      rationale:
        'The blue/green split separates calm analytical reading from gamified XP rewards so beginners feel guided rather than pressured.',
      impact: 'Consistent visual language across 500+ mobile and admin screens.',
    },
  },
  {
    id: 'girmiti',
    index: '03',
    name: 'Girmiti Corporate',
    shortName: 'Girmiti',
    fullName: 'Girmiti Software Pvt. Ltd.',
    domain: 'Enterprise Payments & Engineering',
    year: 'Sep 2025',
    version: 'v0.1 Identity Manual',
    tagline: 'Innovating the payments ecosystem through intelligence and technology.',
    mission: 'Making Complex Simple with Innovation, AI & Fintech',
    summary:
      'A comprehensive corporate identity manual governing X-unit clear space, semantic primary/secondary/neutral palettes, dual-context typography, and solo/merged iconography grids.',
    narrativeParagraphs: [
      'Girmiti Software Private Limited is a technology-driven company specializing in product engineering, digital solutions, and services with a strong focus on the payments industry.',
      'Our brand stands for trust, innovation, and excellence - delivering end-to-end solutions that combine advanced technology with user-friendly experiences across UI/UX, product development, and enterprise platforms.',
    ],
    consistencyNote:
      'Every interaction with Girmiti - logo, digital platforms, or official communication - shapes perception. Unified guidelines keep global client teams aligned across every channel.',
    accentHex: '#2A95B0',
    accentSecondaryHex: '#F79720',
    accentSoft: 'rgba(42, 149, 176, 0.09)',
    heroDarkBg: '#060708',
    cardMeta: {
      eyebrow: 'INDIA · FINTECH',
      story: 'Payments brand system',
      bgPrimary: '#135E73',
      bgSecondary: '#082028',
      bgAccent: '#F79720',
      tags: ['Logo', 'Colour', 'Typography', 'Applications'],
    },
    pillars: [
      {
        id: 'innovation',
        title: 'Innovation',
        subtitle: 'AI & Payments',
        detail: 'Pioneering technology and AI-powered digital payment solutions.',
      },
      {
        id: 'reliability',
        title: 'Reliability',
        subtitle: 'Enterprise Grade',
        detail: 'Secure, scalable, and trusted by global banking and payments clients.',
      },
      {
        id: 'excellence',
        title: 'Excellence',
        subtitle: 'Precision Craft',
        detail: 'Quality-driven execution across every UI/UX and engineering engagement.',
      },
      {
        id: 'partnership',
        title: 'Partnership',
        subtitle: 'Shared Outcomes',
        detail: 'Long-term collaboration focused on measurable client success.',
      },
    ],
    colors: [
      {
        name: 'Teal Blue',
        hex: '#2A95B0',
        rgb: '42, 149, 176',
        group: 'primary',
        role: 'Primary Trust & Technology',
        psychology: 'Symbolizes trust, payments infrastructure, and engineering clarity.',
      },
      {
        name: 'Vibrant Orange Yellow',
        hex: '#F79720',
        rgb: '247, 151, 32',
        group: 'primary',
        role: 'Energy & Forward Momentum',
        psychology: 'Represents growth, optimism, and active client collaboration.',
        darkText: true,
      },
      {
        name: 'Dynamic Red',
        hex: '#E22727',
        rgb: '226, 39, 39',
        group: 'primary',
        role: 'Strength & Impact',
        psychology: 'Conveys confidence, precision, and high-priority visual emphasis.',
      },
      {
        name: 'Prestige Green',
        hex: '#005B41',
        rgb: '0, 91, 65',
        group: 'secondary',
        role: 'Exclusivity & Premium Quality',
        psychology: 'Anchors mature enterprise reporting and executive communications.',
      },
      {
        name: 'Black',
        hex: '#000000',
        rgb: '0, 0, 0',
        group: 'neutral',
        role: 'Neutral Anchor',
        psychology: 'High-impact corporate backgrounds and official print ink.',
      },
      {
        name: 'Dark Gray',
        hex: '#333333',
        rgb: '51, 51, 51',
        group: 'neutral',
        role: 'Body Copy & Structure',
        psychology: 'Comfortable long-form contrast on white document canvases.',
      },
      {
        name: 'Light Gray',
        hex: '#EAEAEA',
        rgb: '234, 234, 234',
        group: 'neutral',
        role: 'Subtle Surface Divider',
        psychology: 'Separates tables, diagrams, and slide regions cleanly.',
        darkText: true,
      },
      {
        name: 'White',
        hex: '#FFFFFF',
        rgb: '255, 255, 255',
        group: 'neutral',
        role: 'Primary Canvas',
        psychology: 'Uncluttered breathing room across product UI and print reports.',
        darkText: true,
      },
    ],
    ramps: [
      {
        label: 'Teal Blue - Digital Scale',
        baseHex: '#2A95B0',
        direction: 'light',
        swatches: ['#1F748A', '#2A95B0', '#4EA9BF', '#76BFCF', '#A1D5DF', '#CBE7ED', '#EEF7F9'],
      },
      {
        label: 'Prestige Green - Depth',
        baseHex: '#005B41',
        direction: 'dark',
        swatches: ['#0B7E5D', '#005B41', '#004A35', '#003A2A', '#002B1F', '#001E16', '#00140F'],
      },
    ],
    clearSpace: {
      unit: 'X',
      summary:
        'Apply a safe margin equal to unit X (derived from the emblem height) on all four sides across Horizontal, Vertical, and Logo Mark lockups to prevent crowding.',
    },
    dosAndDonts: [
      {
        id: 'gi-do-1',
        allowed: true,
        label: 'Light / White Background',
        reason: 'Primary 3-arc colored emblem paired with crisp charcoal wordmark.',
        demoVariant: 'primary',
      },
      {
        id: 'gi-do-2',
        allowed: true,
        label: 'Dark / Black Background',
        reason: 'Primary 3-arc colored emblem paired with pure white wordmark.',
        demoVariant: 'mono-dark',
      },
      {
        id: 'gi-dont-1',
        allowed: false,
        label: 'Insufficient Contrast',
        reason: 'Never place the wordmark on low-contrast tinted backgrounds without reversal.',
        demoVariant: 'low-contrast',
      },
      {
        id: 'gi-dont-2',
        allowed: false,
        label: 'Stretched or Distorted',
        reason: 'Lock aspect ratio across slides, web headers, and print collateral.',
        demoVariant: 'stretched',
      },
    ],
    typography: {
      primary: 'Wix Madefor Display',
      secondary: 'Verdana (Official Docs)',
      weights: 'Regular · Medium · Semi Bold · Bold · Extra Bold',
      notes:
        'Dual-context hierarchy balancing formal corporate documentation (Verdana) with modern digital product experiences (Wix Madefor Display).',
      specs: [
        {
          typeface: 'Wix Madefor Display',
          role: 'Digital UI, Marketing & Product Experiences',
          specimenClass: 'specimen-wix-display',
          weights: [
            { label: 'Extra Bold', value: 800 },
            { label: 'Bold', value: 700 },
            { label: 'Semi Bold', value: 600 },
            { label: 'Medium', value: 500 },
            { label: 'Regular', value: 400 },
          ],
          sizes: [
            { level: 'H1', size: '18–20pt' },
            { level: 'H2', size: '16–18pt' },
            { level: 'H3', size: '14–16pt' },
            { level: 'Body', size: '10–12pt' },
            { level: 'Footnotes', size: '6–8pt' },
          ],
          notes: 'Reserved for digital, external, and product-facing experiences.',
        },
        {
          typeface: 'Verdana',
          role: 'Official Documents, Reports & Presentations',
          specimenClass: 'specimen-verdana',
          weights: [
            { label: 'Bold', value: 700 },
            { label: 'Italic', value: 400, italic: true },
            { label: 'Regular', value: 400 },
          ],
          sizes: [
            { level: 'H1', size: '18–20pt' },
            { level: 'H2', size: '16–18pt' },
            { level: 'H3', size: '14–16pt' },
            { level: 'Body', size: '10–12pt' },
            { level: 'Footnotes', size: '6–8pt' },
          ],
          notes: 'Chosen for universal cross-platform readability in formal documents and decks.',
        },
      ],
    },
    uxRationale: {
      id: 'brand-girmiti',
      law: 'Consistency & Grid Governance',
      principle: 'Enforceable Rules Across Print & Digital',
      rationale:
        'Defining explicit X-unit clear space, separate document vs. digital typefaces, and solo/merged icon grids removes ambiguity across multi-team enterprise deliverables.',
      impact: 'Standardised visual governance across internal portals and client-facing products.',
    },
  },
];
