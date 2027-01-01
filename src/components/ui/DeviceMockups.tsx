import React from 'react';
import { Maximize2 } from 'lucide-react';

interface PhoneFrameProps {
  src: string;
  alt: string;
  caption?: string;
  onZoom?: (src: string, alt: string) => void;
  compact?: boolean;
  perspective?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  src,
  alt,
  caption,
  onZoom,
  compact = false,
  perspective = false,
}) => {
  return (
    <figure className="group m-0 flex flex-col items-center">
      <div
        className={perspective ? '[perspective:1100px]' : ''}
        style={{ width: compact ? '168px' : '100%', maxWidth: compact ? '168px' : '272px' }}
      >
        <div
          onClick={() => onZoom?.(src, alt)}
          role={onZoom ? 'button' : undefined}
          tabIndex={onZoom ? 0 : undefined}
          onKeyDown={(e) => {
            if (onZoom && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onZoom(src, alt);
            }
          }}
          className={`relative mx-auto bg-gradient-to-b from-[#3A3A3F] via-[#1C1C20] to-[#111113] shadow-[0_22px_45px_-15px_rgba(20,20,19,0.28)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            compact ? 'rounded-[26px] p-[2px]' : 'rounded-[40px] p-[3px]'
          } ${
            perspective
              ? '[transform:rotateY(-6deg)_rotateX(2deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)_translateY(-4px)]'
              : ''
          } ${onZoom ? 'cursor-zoom-in hover:-translate-y-1.5' : ''}`}
        >
          {/* Side Hardware Buttons */}
          <span
            aria-hidden="true"
            className={`absolute -left-[2px] rounded-l-sm bg-[#4E4E55] ${
              compact ? 'top-12 h-4 w-[1.5px]' : 'top-20 h-7 w-[2px]'
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute -left-[2px] rounded-l-sm bg-[#4E4E55] ${
              compact ? 'top-18 h-6 w-[1.5px]' : 'top-30 h-10 w-[2px]'
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute -right-[2px] rounded-r-sm bg-[#4E4E55] ${
              compact ? 'top-14 h-7 w-[1.5px]' : 'top-24 h-11 w-[2px]'
            }`}
          />

          {/* Inner Black Glass Bezel (prevents any edge color leakage) */}
          <div
            className={`relative overflow-hidden bg-[#0B0B0D] ring-1 ring-inset ring-white/10 ${
              compact ? 'rounded-[24px] p-[5px]' : 'rounded-[37px] p-[8px]'
            }`}
          >
            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 z-20 flex -translate-x-1/2 items-center justify-end rounded-full bg-[#0B0B0D] shadow-inner ring-1 ring-white/5 ${
                compact
                  ? 'top-[9px] h-[9px] w-[38px] px-1'
                  : 'top-[14px] h-[14px] w-[58px] px-1.5'
              }`}
            >
              <span
                className={`rounded-full bg-[#1E293B] ring-1 ring-white/10 ${
                  compact ? 'h-[3.5px] w-[3.5px]' : 'h-[5px] w-[5px]'
                }`}
              />
            </div>

            {/* Clipped Screen */}
            <div
              className={`relative overflow-hidden bg-[#0B0B0D] ${
                compact ? 'rounded-[19px]' : 'rounded-[29px]'
              }`}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="block w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
              {/* Subtle Glass Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.09]"
              />
              {onZoom && (
                <span className="absolute right-2.5 bottom-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      {caption && (
        <figcaption className="mt-4 max-w-[270px] text-center text-[13px] leading-snug text-[#52514C]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

interface LaptopFrameProps {
  src?: string;
  alt?: string;
  caption?: string;
  onZoom?: (src: string, alt: string) => void;
  perspective?: boolean;
  children?: React.ReactNode;
}

export const LaptopFrame: React.FC<LaptopFrameProps> = ({
  src,
  alt = 'Desktop application screen',
  caption,
  onZoom,
  perspective = false,
  children,
}) => {
  return (
    <figure className={`group m-0 w-full ${perspective ? '[perspective:1200px]' : ''}`}>
      <div
        onClick={() => src && onZoom?.(src, alt)}
        role={src && onZoom ? 'button' : undefined}
        tabIndex={src && onZoom ? 0 : undefined}
        onKeyDown={(e) => {
          if (src && onZoom && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onZoom(src, alt);
          }
        }}
        className={`relative mx-auto w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          perspective
            ? '[transform:rotateY(-7deg)_rotateX(3deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)_translateY(-3px)]'
            : ''
        } ${src && onZoom ? 'cursor-zoom-in hover:-translate-y-1' : ''}`}
      >
        {/* Outer Anodized Aluminum Lid */}
        <div className="rounded-t-[18px] bg-gradient-to-b from-[#3A3A3F] via-[#1C1C20] to-[#111113] p-[2.5px] pb-0 shadow-[0_24px_48px_-18px_rgba(20,20,19,0.28)]">
          {/* Inner Jet-Black Glass Bezel */}
          <div className="rounded-t-[16px] bg-[#0B0B0D] px-2.5 pt-2.5 pb-3 ring-1 ring-inset ring-white/10">
            {/* Webcam Housing */}
            <div className="mx-auto mb-2 flex h-1.5 w-1.5 items-center justify-center rounded-full bg-[#27272A] ring-1 ring-white/10">
              <span className="h-[2px] w-[2px] rounded-full bg-emerald-400/70" />
            </div>

            {/* Clean Clipped Screen (zero white edge leakage) */}
            <div className="relative overflow-hidden rounded-[8px] bg-[#0B0B0D]">
              {src ? (
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className="block w-full object-cover"
                />
              ) : (
                children
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/[0.04]"
              />
              {src && onZoom && (
                <span className="absolute right-3 bottom-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* MacBook Aluminum Unibody Base + Thumb Notch */}
        <div className="relative mx-auto h-3.5 w-[104%] -ml-[2%] rounded-b-xl border border-t-0 border-black/20 bg-gradient-to-b from-[#E2E0D9] via-[#D2CFC7] to-[#B7B4AC] shadow-sm">
          <div
            aria-hidden="true"
            className="mx-auto h-1.5 w-16 rounded-b-md bg-gradient-to-b from-[#9E9B93] to-[#C2BFB7]"
          />
        </div>
      </div>
      {caption && (
        <figcaption className="mt-4 text-center text-[13px] leading-snug text-[#52514C]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
