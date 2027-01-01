import React, { useEffect, useState } from 'react';
import { KeyRound, Lock, ShieldCheck, Unlock } from 'lucide-react';

// SHA-256 of default interview passcode ("2027")
const NDA_HASH_HEX =
  '2f55346cd0b6bc212a36094d1e2b88685c30cb2442e8125f0078b1b321c1bc06';
const SESSION_KEY = 'portfolio_nda_unlocked';

async function sha256Hex(input: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(input.trim());
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Simple fallback if SubtleCrypto is unavailable on insecure non-localhost HTTP
  return input.trim() === '2027' ? NDA_HASH_HEX : '';
}

interface NdaGateProps {
  children: React.ReactNode;
}

export const NdaGate: React.FC<NdaGateProps> = ({ children }) => {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('nda');
    if (token) {
      sha256Hex(token).then((hash) => {
        if (hash === NDA_HASH_HEX) {
          setUnlocked(true);
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // ignore
          }
        }
      });
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const hash = await sha256Hex(code);
    if (hash === NDA_HASH_HEX) {
      setUnlocked(true);
      setError(false);
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore
      }
    } else {
      setError(true);
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setCode('');
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  };

  if (unlocked) {
    return (
      <div className="space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-900">
          <span className="inline-flex items-center gap-2 font-semibold">
            <Unlock className="h-3.5 w-3.5 text-emerald-700" strokeWidth={1.75} />
            <span>Interview Access Unlocked - NDA screens visible for this session</span>
          </span>
          <button
            type="button"
            onClick={handleLock}
            className="rounded-full border border-emerald-300 bg-white px-3 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-100"
          >
            Lock Case Study
          </button>
        </div>
        {children}
      </div>
    );
  }

  return (
    <section className="rounded-3xl border border-[var(--border-hairline)] bg-white p-8 sm:p-12">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F766E]/10 text-[#0F766E]">
          <Lock className="h-5 w-5" strokeWidth={1.75} />
        </div>

        <h2 className="mt-5 mb-2 text-2xl font-bold tracking-tight text-[#141413]">
          Protected Under NDA
        </h2>
        <p className="m-0 text-sm leading-relaxed text-[#52514C]">
          Detailed screens, stakeholder pivot comparisons, and dual-mode architecture for this enterprise B2B platform are restricted to private interviews.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <KeyRound
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#76746D]"
              strokeWidth={1.75}
            />
            <input
              type="password"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Enter interview passcode"
              aria-label="Interview passcode"
              className={`h-11 w-full rounded-xl border bg-[#F9F8F6] pr-4 pl-10 text-sm text-[#141413] outline-none transition focus:bg-white ${
                error
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-[var(--border-hairline)] focus:border-[#0F766E]'
              }`}
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] px-6 text-sm font-semibold text-white transition hover:bg-[#0D625B] active:scale-[0.98]"
          >
            Unlock Case Study
          </button>
        </form>

        {error && (
          <p className="mt-2.5 mb-0 text-xs font-medium text-rose-600">
            Incorrect passcode. Request access via email or LinkedIn.
          </p>
        )}

        <div className="mt-6 flex items-center justify-center gap-2 border-t border-[var(--border-hairline)] pt-5 text-xs text-[#76746D]">
          <ShieldCheck className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
          <span>Public summary &amp; key metrics remain visible above.</span>
        </div>
      </div>
    </section>
  );
};
