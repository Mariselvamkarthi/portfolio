import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxProps {
  image: { src: string; alt: string } | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ image, onClose }) => {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[80vh] w-auto rounded-xl object-contain"
        />
        <p className="m-0 px-3 py-2.5 text-center text-xs font-medium text-[#52514C]">
          {image.alt}
        </p>
      </div>
    </div>
  );
};
