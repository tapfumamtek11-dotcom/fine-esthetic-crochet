import React from 'react';
import { getColorById } from '../data/catalog';

export default function SwatchPairingCard({
  primaryColorId,
  trimColorId,
  primaryLabel = 'Primary',
  trimLabel = 'Contrast',
  supportsTrim = true,
  compact = false,
}) {
  const primary = getColorById(primaryColorId);
  const trim = trimColorId ? getColorById(trimColorId) : null;

  if (compact) {
    return (
      <div className="flex items-center gap-2 rounded-full border border-[#E4D8CB] bg-[#FAF6F0]/95 px-2.5 py-1.5 backdrop-blur-md">
        <div className="flex items-center">
          <span
            className="h-3.5 w-3.5 rounded-full border"
            style={{ backgroundColor: primary.hex, borderColor: primary.border }}
          />
          {supportsTrim && trim && (
            <span
              className="-ml-1.5 h-3.5 w-3.5 rounded-full border"
              style={{ backgroundColor: trim.hex, borderColor: trim.border }}
            />
          )}
        </div>
        <span className="truncate text-[11px] font-medium text-[#1F1815]">
          {primary.name}
          {supportsTrim && trim ? ` + ${trim.name}` : ''}
        </span>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E4D8CB] bg-white shadow-xs">
      {/* Live visual harmony bar */}
      <div className="flex h-11 w-full">
        <div
          className="h-full flex-[2] transition-colors duration-300"
          style={{ backgroundColor: primary.hex }}
        />
        {supportsTrim && trim && (
          <div
            className="h-full flex-1 border-l border-white/40 transition-colors duration-300"
            style={{ backgroundColor: trim.hex }}
          />
        )}
      </div>

      {/* Labels */}
      <div className="grid grid-cols-1 divide-y divide-[#F1E9DF] px-3.5 py-2.5 sm:flex sm:items-center sm:justify-between sm:divide-y-0">
        <div className="flex items-center gap-2 pb-1.5 sm:pb-0">
          <span
            className="h-3 w-3 shrink-0 rounded-full border"
            style={{ backgroundColor: primary.hex, borderColor: primary.border }}
          />
          <div className="leading-tight">
            <span className="block text-[9px] font-semibold tracking-[0.14em] text-[#8A786E] uppercase">
              {primaryLabel}
            </span>
            <span className="text-xs font-semibold text-[#1F1815]">
              {primary.name}
            </span>
          </div>
        </div>

        {supportsTrim && trim && (
          <div className="flex items-center gap-2 pt-1.5 sm:pt-0">
            <span
              className="h-3 w-3 shrink-0 rounded-full border"
              style={{ backgroundColor: trim.hex, borderColor: trim.border }}
            />
            <div className="leading-tight sm:text-right">
              <span className="block text-[9px] font-semibold tracking-[0.14em] text-[#8A786E] uppercase">
                {trimLabel}
              </span>
              <span className="text-xs font-semibold text-[#1F1815]">
                {trim.name}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
