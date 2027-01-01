import React, { useEffect, useRef, useState } from 'react';

export type AvatarExpression = 'normal' | 'wow' | 'curious' | 'happy' | 'thanks';

interface InteractiveAvatarProps {
  expression: AvatarExpression;
  bubbleText?: string | null;
  variant?: 'hero' | 'contact';
}

const AVATAR_EXPRESSIONS: AvatarExpression[] = [
  'normal',
  'wow',
  'curious',
  'happy',
  'thanks',
];

const AVATAR_SRC: Record<AvatarExpression, string> = {
  normal: '/assets/avatar/avatar-normal.webp',
  wow: '/assets/avatar/avatar-wow.webp',
  curious: '/assets/avatar/avatar-curious.webp',
  happy: '/assets/avatar/avatar-happy.webp',
  thanks: '/assets/avatar/avatar-thanks.webp',
};

export const InteractiveAvatar: React.FC<InteractiveAvatarProps> = ({
  expression,
  bubbleText,
  variant = 'hero',
}) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const trackLayerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  // Preload all 5 expression WebPs on mount so switching never flickers
  useEffect(() => {
    AVATAR_EXPRESSIONS.forEach((key) => {
      const img = new Image();
      img.src = AVATAR_SRC[key];
    });
  }, []);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(pointer: fine)');

    const syncFlags = () => {
      setReducedMotion(motionMq.matches);
      setIsFinePointer(pointerMq.matches);
    };
    syncFlags();

    motionMq.addEventListener('change', syncFlags);
    pointerMq.addEventListener('change', syncFlags);
    return () => {
      motionMq.removeEventListener('change', syncFlags);
      pointerMq.removeEventListener('change', syncFlags);
    };
  }, []);

  // Smooth rAF + lerp mouse tracking (max 6px translate, max 3deg tilt)
  useEffect(() => {
    const layer = trackLayerRef.current;
    if (!layer) return;

    if (reducedMotion || !isFinePointer) {
      layer.style.transform = 'translate3d(0px, 0px, 0px) rotate(0deg) scale(1.04)';
      return;
    }

    const target = { x: 0, y: 0, rot: 0 };
    const current = { x: 0, y: 0, rot: 0 };
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const frame = frameRef.current;
      if (!frame) return;
      const rect = frame.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const maxRadius = Math.max(window.innerWidth * 0.45, 320);

      // Clamp normalized offset to [-1, 1]
      const nx = Math.max(-1, Math.min(1, dx / maxRadius));
      const ny = Math.max(-1, Math.min(1, dy / maxRadius));

      target.x = nx * 6;
      target.y = ny * 6;
      target.rot = nx * 3;
    };

    const handleMouseLeaveWindow = () => {
      target.x = 0;
      target.y = 0;
      target.rot = 0;
    };

    const tick = () => {
      const ease = 0.12;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      current.rot += (target.rot - current.rot) * ease;

      layer.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0px) rotate(${current.rot.toFixed(2)}deg) scale(1.06)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    window.addEventListener('blur', handleMouseLeaveWindow);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      window.removeEventListener('blur', handleMouseLeaveWindow);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, isFinePointer]);

  const sizeClass =
    variant === 'hero'
      ? 'h-40 w-40 md:h-60 md:w-60'
      : 'h-[120px] w-[120px]';

  const shouldFloat = !reducedMotion && !isFinePointer;
  const showBubble = expression !== 'normal' && Boolean(bubbleText);

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center select-none ${
        shouldFloat ? 'animate-avatar-float' : ''
      }`}
    >
      {/* Speech bubble beside avatar (above on narrow mobile to avoid horizontal overflow) */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-full border border-[#141413]/10 bg-[#141413] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white shadow-md transition-all duration-200 ease-out bottom-full mb-2.5 left-1/2 -translate-x-1/2 md:bottom-auto md:mb-0 md:top-1/2 md:-translate-y-1/2 md:right-full md:left-auto md:mr-3.5 md:translate-x-0 ${
          showBubble
            ? 'opacity-100 scale-100'
            : 'opacity-0 scale-95'
        }`}
      >
        <span>{bubbleText || ''}</span>
      </div>

      {/* Circular gold-ring frame */}
      <div
        ref={frameRef}
        className={`relative overflow-hidden rounded-full border-[3px] border-[#D4AF37] bg-[#F9F8F6] shadow-[0_14px_34px_-12px_rgba(20,20,19,0.18)] ${sizeClass}`}
      >
        <div
          ref={trackLayerRef}
          className="relative h-full w-full will-change-transform"
          style={{
            transform: 'translate3d(0px, 0px, 0px) rotate(0deg) scale(1.06)',
          }}
        >
          {AVATAR_EXPRESSIONS.map((key) => {
            const isActive = key === expression;
            return (
              <img
                key={key}
                src={AVATAR_SRC[key]}
                alt={isActive ? 'Mariselvam avatar' : ''}
                aria-hidden={!isActive}
                width={1024}
                height={1024}
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
