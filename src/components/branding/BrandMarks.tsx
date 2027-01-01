import React from 'react';
import {
  GIRMITI_SQUARE_MARK,
  GIRMITI_WORDMARK_PATHS,
  IGMFB_EMBLEM_PARTS,
  IGMFB_HORIZ_FULL_SHAPES,
  IGMFB_HORIZ_SHORT_SHAPES,
  IGMFB_SQUIRCLE_PATH,
  IGMFB_TAGLINE_PATHS,
  IGMFB_WORDMARK_SHORT_PATHS,
  SENSEI_EMBLEM_PATHS,
  SENSEI_HORIZONTAL_SHAPES,
  SENSEI_SIGMA_PATHS,
  SENSEI_STACKED_SHAPES,
  SENSEI_WORDMARK_PATHS,
  SvgShape,
} from './extractedPaths';

const FADE_GREY = 'rgba(148, 163, 184, 0.16)';
const FADE_GREY_SOFT = 'rgba(148, 163, 184, 0.24)';

const renderShapeList = (
  shapes: SvgShape[],
  primaryColor: string,
  accentColor: string
) =>
  shapes.map((s, i) => {
    const fill = s.role === 'accent' ? accentColor : primaryColor;
    if (s.tag === 'circle') {
      return <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill={fill} />;
    }
    if (s.tag === 'rect') {
      return (
        <rect
          key={i}
          x={s.x}
          y={s.y}
          width={s.width}
          height={s.height}
          rx={s.rx}
          fill={fill}
        />
      );
    }
    if (s.tag === 'polygon') {
      return <polygon key={i} points={s.points} fill={fill} />;
    }
    return (
      <path
        key={i}
        d={s.d}
        fill={fill}
        fillRule={s.fillRule as 'evenodd' | 'nonzero' | undefined}
        clipRule={s.fillRule as 'evenodd' | 'nonzero' | undefined}
      />
    );
  });

/* ============================================================
   IGMFB (Ineba Gogo Microfinance Bank)
   ============================================================ */
export type IgmfbHighlight = 'all' | 'ig' | 'transfer' | 'person' | 'empower';

interface IgmfbMarkProps {
  className?: string;
  primaryColor?: string;
  accentColor?: string;
  highlight?: IgmfbHighlight;
  withSquircle?: boolean;
  squircleColor?: string;
}

export const IgmfbMark: React.FC<IgmfbMarkProps> = ({
  className = 'h-12 w-12',
  primaryColor = '#092B9C',
  accentColor = '#FEBD11',
  highlight = 'all',
  withSquircle = false,
  squircleColor = '#FEBD11',
}) => {
  let outerFill = primaryColor;
  let armFill = accentColor;
  let headFill = accentColor;
  let headScale = 1;

  if (highlight === 'ig') {
    // Isolate letters "I" (vertical wedge) and "G" (outer curve) calmly; fade head to grey
    armFill = '#FEBD11';
    outerFill = '#93C5FD';
    headFill = FADE_GREY;
  } else if (highlight === 'transfer') {
    // Isolate directional transfer arrow wedge cleanly; fade curve & head to grey
    armFill = '#FEBD11';
    outerFill = FADE_GREY_SOFT;
    headFill = FADE_GREY;
  } else if (highlight === 'person') {
    // Isolate uplifted head cleanly with subtle arm silhouette; fade outer curve
    headFill = '#FEBD11';
    armFill = 'rgba(226, 232, 240, 0.42)';
    outerFill = FADE_GREY;
    headScale = 1.1;
  } else if (highlight === 'empower') {
    // Calm cohesive uplift highlight (no blinding neon blue flood)
    outerFill = 'rgba(241, 245, 249, 0.88)';
    armFill = '#F8FAFC';
    headFill = '#FEBD11';
  }

  return (
    <svg
      viewBox={withSquircle ? '8 12 48 48' : '15 18 34 35'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="IGMFB emblem"
    >
      {withSquircle && <path d={IGMFB_SQUIRCLE_PATH} fill={squircleColor} />}
      <path
        d={IGMFB_EMBLEM_PARTS.outerCurve}
        fill={outerFill}
        className="transition-all duration-300 ease-out"
      />
      <path
        d={IGMFB_EMBLEM_PARTS.leftArm}
        fill={armFill}
        className="transition-all duration-300 ease-out"
      />
      <path
        d={IGMFB_EMBLEM_PARTS.head}
        fill={headFill}
        className="transition-all duration-300 ease-out"
        style={{
          transformOrigin: '34.36px 25.41px',
          transform: `scale(${headScale})`,
        }}
      />
    </svg>
  );
};

interface IgmfbLockupProps {
  className?: string;
  variant?: 'horizontal-full' | 'horizontal-short' | 'stacked-short';
  primaryColor?: string;
  accentColor?: string;
  taglineColor?: string;
  showTagline?: boolean;
}

export const IgmfbLockup: React.FC<IgmfbLockupProps> = ({
  className = '',
  variant = 'horizontal-full',
  primaryColor = '#092B9C',
  accentColor = '#FEBD11',
  taglineColor,
  showTagline = true,
}) => {
  if (variant === 'stacked-short') {
    return (
      <div className={`inline-flex flex-col items-center gap-2 ${className}`}>
        <IgmfbMark
          className="h-14 w-14"
          primaryColor={primaryColor}
          accentColor={accentColor}
        />
        <svg viewBox="7 64 49 13" className="h-6 w-auto" fill="none">
          {IGMFB_WORDMARK_SHORT_PATHS.map((d, i) => (
            <path key={i} d={d} fill={primaryColor} />
          ))}
        </svg>
        {showTagline && (
          <svg viewBox="127 66 134 12" className="h-2.5 w-auto opacity-85" fill="none">
            {IGMFB_TAGLINE_PATHS.map((d, i) => (
              <path key={i} d={d} fill={taglineColor ?? primaryColor} />
            ))}
          </svg>
        )}
      </div>
    );
  }

  if (variant === 'horizontal-short') {
    return (
      <svg
        viewBox="0 0 203.95 55.38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className || 'h-10 w-auto max-w-full'}
        aria-label="IGMFB Your Wealth Channel"
      >
        {renderShapeList(IGMFB_HORIZ_SHORT_SHAPES, primaryColor, accentColor)}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260.64 59.76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className || 'h-11 w-auto max-w-full'}
      aria-label="Ineba Gogo Microfinance Bank"
    >
      {renderShapeList(IGMFB_HORIZ_FULL_SHAPES, primaryColor, accentColor)}
    </svg>
  );
};

/* ============================================================
   Sensei SIGMA
   ============================================================ */
export type SenseiHighlight = 'all' | 'wisdom' | 'innovation' | 'empower';

interface SenseiMarkProps {
  className?: string;
  color?: string;
  highlight?: SenseiHighlight;
}

export const SenseiMark: React.FC<SenseiMarkProps> = ({
  className = 'h-16 w-16',
  color = '#035AA6',
  highlight = 'all',
}) => {
  const getPathFill = (index: number) => {
    if (highlight === 'all') return color;

    // 0..10 = Mentor ("Sensei") figure
    // 11..13 = Outer concentric framing arcs + top sweep arrow
    // 14..23 = Trend arrow, diagonal stem, chart nodes & vertical bars
    const isMentor = index <= 10;
    const isArcs = index >= 11 && index <= 13;
    const isCharts = index >= 14;

    if (highlight === 'wisdom') {
      return isMentor ? '#E2E8F0' : FADE_GREY;
    }
    if (highlight === 'innovation') {
      return isCharts ? '#ABD904' : FADE_GREY;
    }
    if (highlight === 'empower') {
      return isArcs ? '#7DD3FC' : FADE_GREY;
    }
    return color;
  };

  return (
    <svg
      viewBox="122 144 756 628"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Sensei SIGMA emblem"
    >
      {SENSEI_EMBLEM_PATHS.map((d, i) => (
        <path
          key={i}
          d={d}
          fill={getPathFill(i)}
          className="transition-all duration-300 ease-out"
        />
      ))}
    </svg>
  );
};

interface SenseiLockupProps {
  className?: string;
  variant?: 'stacked' | 'horizontal' | 'full-badge';
  primaryColor?: string;
  accentColor?: string;
}

export const SenseiLockup: React.FC<SenseiLockupProps> = ({
  className = '',
  variant = 'stacked',
  primaryColor = '#035AA6',
  accentColor = '#ABD904',
}) => {
  if (variant === 'horizontal') {
    return (
      <svg
        viewBox="0 0 1957.85 557.43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className || 'h-12 w-auto max-w-full'}
        aria-label="Sensei SIGMA horizontal lockup"
      >
        {renderShapeList(SENSEI_HORIZONTAL_SHAPES, primaryColor, accentColor)}
      </svg>
    );
  }

  if (variant === 'full-badge') {
    return (
      <svg
        viewBox="120 144 762 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Sensei SIGMA full emblem lockup"
      >
        {SENSEI_EMBLEM_PATHS.map((d, i) => (
          <path key={`e-${i}`} d={d} fill={primaryColor} />
        ))}
        {SENSEI_WORDMARK_PATHS.map((d, i) => (
          <path key={`w-${i}`} d={d} fill={accentColor} />
        ))}
        {SENSEI_SIGMA_PATHS.map((d, i) => (
          <path key={`s-${i}`} d={d} fill={primaryColor} />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 674.98 557.43"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className || 'h-28 w-auto max-w-full'}
      aria-label="Sensei SIGMA stacked lockup"
    >
      {renderShapeList(SENSEI_STACKED_SHAPES, primaryColor, accentColor)}
    </svg>
  );
};

/* ============================================================
   Girmiti Software
   ============================================================ */
export type GirmitiHighlight = 'all' | 'innovation' | 'reliability' | 'excellence' | 'partnership';

interface GirmitiMarkProps {
  className?: string;
  monoColor?: string;
  highlight?: GirmitiHighlight;
}

export const GirmitiMark: React.FC<GirmitiMarkProps> = ({
  className = 'h-14 w-14',
  monoColor,
  highlight = 'all',
}) => {
  let orangeFill = monoColor ?? '#F79720';
  let redFill = monoColor ?? '#E22727';
  let tealFill = monoColor ?? '#2A95B0';

  if (!monoColor && highlight !== 'all') {
    if (highlight === 'innovation') {
      orangeFill = FADE_GREY;
      redFill = FADE_GREY;
      tealFill = '#2A95B0';
    } else if (highlight === 'reliability') {
      orangeFill = '#F79720';
      redFill = FADE_GREY;
      tealFill = FADE_GREY;
    } else if (highlight === 'excellence') {
      orangeFill = FADE_GREY;
      redFill = '#E22727';
      tealFill = FADE_GREY;
    } else if (highlight === 'partnership') {
      orangeFill = 'rgba(247, 151, 32, 0.88)';
      redFill = 'rgba(226, 39, 39, 0.88)';
      tealFill = 'rgba(42, 149, 176, 0.88)';
    }
  }

  return (
    <svg
      viewBox="0 0 189.17 189.17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Girmiti Software mark"
    >
      <path
        d={GIRMITI_SQUARE_MARK.orangeArc}
        fillRule="evenodd"
        clipRule="evenodd"
        fill={orangeFill}
        className="transition-all duration-300 ease-out"
      />
      <path
        d={GIRMITI_SQUARE_MARK.redArc}
        fillRule="evenodd"
        clipRule="evenodd"
        fill={redFill}
        className="transition-all duration-300 ease-out"
      />
      <path
        d={GIRMITI_SQUARE_MARK.tealWave}
        fillRule="evenodd"
        clipRule="evenodd"
        fill={tealFill}
        className="transition-all duration-300 ease-out"
      />
    </svg>
  );
};

interface GirmitiLockupProps {
  className?: string;
  variant?: 'horizontal' | 'vertical' | 'mark';
  textColor?: string;
  monoColor?: string;
}

export const GirmitiLockup: React.FC<GirmitiLockupProps> = ({
  className = '',
  variant = 'horizontal',
  textColor = '#141413',
  monoColor,
}) => {
  if (variant === 'mark') {
    return <GirmitiMark className={className || 'h-16 w-16'} monoColor={monoColor} />;
  }

  if (variant === 'vertical') {
    return (
      <div className={`inline-flex flex-col items-center gap-2 ${className}`}>
        <GirmitiMark className="h-16 w-16" monoColor={monoColor} />
        <svg viewBox="82 14 292 50" className="h-6 w-auto max-w-full" fill="none">
          {GIRMITI_WORDMARK_PATHS.map((d, i) => (
            <path key={i} d={d} fill={textColor} />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <GirmitiMark className="h-12 w-12 shrink-0" monoColor={monoColor} />
      <svg viewBox="82 14 292 50" className="h-7 w-auto max-w-full" fill="none">
        {GIRMITI_WORDMARK_PATHS.map((d, i) => (
          <path key={i} d={d} fill={textColor} />
        ))}
      </svg>
    </div>
  );
};
