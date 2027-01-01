import React from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { UxAnnotation } from '../../types/portfolio';

interface UxLensNoteProps {
  annotation: UxAnnotation;
  visible: boolean;
  className?: string;
}

export const UxLensNote: React.FC<UxLensNoteProps> = ({
  annotation,
  visible,
  className = '',
}) => {
  if (!visible) return null;

  return (
    <aside
      aria-label={`UX Psychology Note: ${annotation.law}`}
      className={`animate-lens-in rounded-xl border border-amber-500/40 bg-amber-50/95 p-4 text-left text-xs leading-relaxed text-amber-950 shadow-sm transition-all ${className}`}
    >
      <div className="mb-1.5 flex items-center gap-2 font-bold uppercase tracking-wider text-amber-800">
        <Eye className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
        <span>{annotation.law}</span>
        <span className="text-amber-500">·</span>
        <span className="font-semibold normal-case tracking-normal text-amber-900">
          {annotation.principle}
        </span>
      </div>
      <p className="m-0 text-[12.5px] leading-relaxed text-amber-950/90">
        {annotation.rationale}
      </p>
      <div className="mt-2 flex items-start gap-1.5 border-t border-amber-500/20 pt-2 text-[11.5px] font-medium text-amber-900">
        <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-amber-700" strokeWidth={1.75} />
        <span>
          <strong className="font-semibold">Audience impact:</strong> {annotation.impact}
        </span>
      </div>
    </aside>
  );
};
