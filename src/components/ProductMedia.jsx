import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { getColorById } from '../data/catalog';

export default function ProductMedia({
  src,
  alt,
  primaryColorId,
  trimColorId,
  supportsTrim = true,
  className = '',
  showPendingLabel = true,
}) {
  const [failed, setFailed] = useState(false);

  if (!failed && src) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }

  const primary = getColorById(primaryColorId || 'ivory');
  const trim = trimColorId ? getColorById(trimColorId) : null;

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4ECE2] via-[#ECE1D4] to-[#E5D6C7] p-6 text-center ${className}`}
    >
      {/* Subtle woven swatch composition while 3D mannequin photo renders */}
      <div className="mb-4 flex items-center justify-center">
        <div
          className="h-16 w-16 rounded-full border-2 border-white/80 shadow-md transition-colors duration-300"
          style={{ backgroundColor: primary.hex }}
        />
        {supportsTrim && trim && (
          <div
            className="-ml-5 h-16 w-16 rounded-full border-2 border-white/80 shadow-md transition-colors duration-300"
            style={{ backgroundColor: trim.hex }}
          />
        )}
      </div>

      {showPendingLabel && (
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#A65E69] uppercase backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            Studio Render Pending
          </span>
          <p className="font-serif text-base font-semibold leading-snug text-[#1F1815]">
            {alt}
          </p>
        </div>
      )}
    </div>
  );
}
