import React, { useEffect, useState } from 'react';

const LOADER_SEEN_KEY = 'portfolio_loader_seen';

export const IntroLoader: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    try {
      if (sessionStorage.getItem(LOADER_SEEN_KEY) === '1') return 'done';
    } catch {
      // ignore
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const fadeTimer = setTimeout(() => setPhase('fading'), 680);
    const doneTimer = setTimeout(() => {
      setPhase('done');
      try {
        sessionStorage.setItem(LOADER_SEEN_KEY, '1');
      } catch {
        // ignore
      }
    }, 1050);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F9F8F6] transition-opacity duration-350 ease-out ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-3 px-6 text-center">
        <div className="text-xl font-extrabold tracking-[-0.03em] text-[#141413] sm:text-2xl">
          Mariselvam <span className="text-[#1E3A8A]">M</span>
        </div>
        <div className="h-[2px] w-36 overflow-hidden rounded-full bg-black/10">
          <div className="animate-ribbon-sweep h-full w-full bg-[#1E3A8A]" />
        </div>
      </div>
    </div>
  );
};
