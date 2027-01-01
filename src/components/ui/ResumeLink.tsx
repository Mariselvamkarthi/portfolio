import React, { useEffect, useState } from 'react';
import { Check, Download, ExternalLink, FileText, X } from 'lucide-react';

interface ResumeLinkProps {
  className?: string;
  label?: string;
  showRightIcon?: React.ReactNode;
  onClickExtra?: () => void;
  onHoverChange?: (hovered: boolean) => void;
}

export const ResumeLink: React.FC<ResumeLinkProps> = ({
  className = '',
  label = 'Resume',
  showRightIcon,
  onClickExtra,
  onHoverChange,
}) => {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'done'>('idle');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (status === 'idle') {
      setProgress(0);
      return;
    }
    if (status === 'downloading') {
      const t1 = setTimeout(() => setProgress(65), 40);
      const t2 = setTimeout(() => setProgress(100), 420);
      const t3 = setTimeout(() => setStatus('done'), 720);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
    const tDone = setTimeout(() => setStatus('idle'), 3200);
    return () => clearTimeout(tDone);
  }, [status]);

  const handleClick = () => {
    onClickExtra?.();
    setStatus('downloading');
  };

  return (
    <>
      <a
        href="/assets/Resume.pdf"
        download="Mariselvam_M_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        onMouseEnter={() => onHoverChange?.(true)}
        onMouseLeave={() => onHoverChange?.(false)}
        onFocus={() => onHoverChange?.(true)}
        onBlur={() => onHoverChange?.(false)}
        className={`group relative overflow-hidden ${className}`}
      >
        {status === 'downloading' ? (
          <Download className="h-4 w-4 animate-bounce text-[#1E3A8A]" strokeWidth={1.75} />
        ) : status === 'done' ? (
          <Check className="h-4 w-4 text-emerald-700" strokeWidth={2.25} />
        ) : (
          <FileText
            className="h-4 w-4 text-[#1E3A8A] transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
          />
        )}
        <span>
          {status === 'downloading'
            ? 'Preparing...'
            : status === 'done'
            ? 'Resume Ready'
            : label}
        </span>
        {showRightIcon}
      </a>

      {status !== 'idle' && (
        <div
          role="status"
          aria-live="polite"
          className="animate-lens-in fixed right-5 bottom-5 z-50 w-[300px] max-w-[calc(100vw-40px)] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white p-4 shadow-[0_20px_45px_-12px_rgba(20,20,19,0.22)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                  status === 'done'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-[#1E3A8A]/10 text-[#1E3A8A]'
                }`}
              >
                {status === 'done' ? (
                  <Check className="h-4.5 w-4.5" strokeWidth={2.25} />
                ) : (
                  <Download className="h-4.5 w-4.5 animate-bounce" strokeWidth={1.75} />
                )}
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-[#141413]">
                  Mariselvam_M_Resume.pdf
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[#76746D]">
                  {status === 'done'
                    ? 'Ready in your downloads · 1.48 MB'
                    : 'Downloading PDF · 1.48 MB'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStatus('idle')}
              aria-label="Dismiss notification"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#76746D] transition hover:bg-black/5 hover:text-[#141413]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>

          {/* Smooth Progress Bar */}
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#F2F0EB]">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                status === 'done' ? 'bg-emerald-600' : 'bg-[#1E3A8A]'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          {status === 'done' && (
            <div className="mt-2.5 flex justify-end">
              <a
                href="/assets/Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1E3A8A] no-underline hover:underline"
              >
                <span>Open in new tab</span>
                <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
              </a>
            </div>
          )}
        </div>
      )}
    </>
  );
};
