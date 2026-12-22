import React, { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  MessageCircle,
  Clock,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { getColorById } from '../data/catalog';
import SwatchPairingCard from './SwatchPairingCard';
import ProductMedia from './ProductMedia';
import {
  buildWhatsAppUrl,
  formatSingleItemWhatsAppMessage,
} from '../utils/whatsapp';

export default function TailorSheet({
  product,
  initialPrimary,
  initialTrim,
  onClose,
  onReserve,
}) {
  const [primaryColorId, setPrimaryColorId] = useState(
    initialPrimary || product.defaultPrimary
  );
  const [trimColorId, setTrimColorId] = useState(
    initialTrim || product.defaultTrim || null
  );
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [customMeasurements, setCustomMeasurements] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setPrimaryColorId(initialPrimary || product.defaultPrimary);
    setTrimColorId(initialTrim || product.defaultTrim || null);
    setSize(product.sizes[1] || product.sizes[0]);
    setQuantity(1);
    setCustomMeasurements('');
    setNotes('');
  }, [product, initialPrimary, initialTrim]);

  const primaryObj = getColorById(primaryColorId);
  const trimObj = trimColorId ? getColorById(trimColorId) : null;
  const isCustomFit = size.toLowerCase().includes('measure');

  const selection = {
    productId: product.id,
    productName: product.name,
    category: product.category,
    image: product.image,
    turnaround: product.turnaround,
    supportsTrimColor: product.supportsTrimColor,
    primaryLabel: product.primaryLabel,
    trimLabel: product.trimLabel,
    primaryColorId,
    trimColorId,
    size,
    quantity,
    customMeasurements,
    notes,
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    formatSingleItemWhatsAppMessage(selection)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onReserve(selection);
    onClose();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1F1815]/60 backdrop-blur-sm md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Tailor ${product.name}`}
    >
      <form
        onSubmit={handleSubmit}
        className="sheet-enter relative flex h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-[#FAF6F0] shadow-2xl md:h-[min(90dvh,840px)] md:rounded-3xl"
      >
        {/* Mobile Top Drag Bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E4D8CB] bg-[#FAF6F0] px-4 py-2.5 md:hidden">
          <div className="w-9" />
          <span className="h-1 w-10 rounded-full bg-[#CFC0B2]" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tailoring sheet"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4D8CB] bg-white text-[#1F1815] active:scale-95 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tailoring sheet"
          className="absolute top-4 right-4 z-20 hidden h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1F1815] shadow-sm transition hover:bg-[#1F1815] hover:text-white active:scale-95 md:flex cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Main Content: Single seamless scroll on mobile, generous 2-column grid on desktop */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain md:grid md:grid-cols-12 md:overflow-hidden">
          {/* Left: Studio Photo & Live Dual-Swatch Pairing Card */}
          <div className="flex flex-col bg-[#F1E9DF] md:col-span-5 md:min-h-0 md:overflow-hidden md:border-r md:border-[#E4D8CB]">
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] md:aspect-auto md:min-h-0 md:flex-1">
              <ProductMedia
                src={product.image}
                alt={product.name}
                primaryColorId={primaryColorId}
                trimColorId={trimColorId}
                supportsTrim={product.supportsTrimColor}
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#1F1815]/85 px-2.5 py-1 text-[10px] font-medium text-[#FAF6F0] backdrop-blur-sm">
                <Clock className="h-3 w-3 text-[#E6B8AF]" />
                Typical craft: {product.turnaround}
              </span>
            </div>

            <div className="border-t border-[#E4D8CB] bg-[#FAF6F0] p-3.5 md:p-4">
              <SwatchPairingCard
                primaryColorId={primaryColorId}
                trimColorId={trimColorId}
                primaryLabel={product.primaryLabel}
                trimLabel={product.trimLabel}
                supportsTrim={product.supportsTrimColor}
              />
            </div>
          </div>

          {/* Right: Spacious Tailoring Controls */}
          <div className="space-y-6 p-5 sm:p-6 md:col-span-7 md:overflow-y-auto md:overscroll-contain md:p-8">
            <div className="md:pr-10">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#A65E69] uppercase">
                {product.category} · {product.badge}
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold leading-tight text-[#1F1815]">
                {product.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5E4F47]">
                {product.description}
              </p>

              {product.details?.length > 0 && (
                <ul className="mt-3.5 space-y-1.5 rounded-xl bg-white/80 p-3.5 border border-[#EFE6DC]">
                  {product.details.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 text-xs text-[#5E4F47]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A65E69]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Primary Yarn Shade */}
            <div className="rounded-2xl border border-[#E4D8CB] bg-white p-4">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-semibold tracking-[0.12em] text-[#1F1815] uppercase">
                  1. {product.primaryLabel}
                </span>
                <span className="font-semibold text-[#A65E69]">{primaryObj.name}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.availableColors.map((colorId) => {
                  const c = getColorById(colorId);
                  const active = primaryColorId === colorId;
                  return (
                    <button
                      key={colorId}
                      type="button"
                      onClick={() => setPrimaryColorId(colorId)}
                      className={`flex min-h-[40px] items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition active:scale-95 cursor-pointer ${
                        active
                          ? 'border-[#1F1815] bg-[#1F1815] text-white'
                          : 'border-[#E4D8CB] bg-[#FAF6F0] text-[#5E4F47] hover:border-[#A65E69]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border"
                        style={{ backgroundColor: c.hex, borderColor: c.border }}
                      />
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contrast / Trim Shade */}
            {product.supportsTrimColor && (
              <div className="rounded-2xl border border-[#E4D8CB] bg-white p-4">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-semibold tracking-[0.12em] text-[#1F1815] uppercase">
                    2. {product.trimLabel}
                  </span>
                  <span className="font-semibold text-[#A65E69]">{trimObj?.name}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.availableColors.map((colorId) => {
                    const c = getColorById(colorId);
                    const active = trimColorId === colorId;
                    return (
                      <button
                        key={colorId}
                        type="button"
                        onClick={() => setTrimColorId(colorId)}
                        title={c.name}
                        aria-label={`Select contrast ${c.name}`}
                        className={`flex min-h-[38px] items-center gap-2 rounded-full border px-2.5 py-1 text-xs transition active:scale-95 cursor-pointer ${
                          active
                            ? 'border-[#A65E69] bg-[#FAF6F0] font-semibold text-[#1F1815] ring-1 ring-[#A65E69]'
                            : 'border-[#E4D8CB] bg-white text-[#5E4F47] hover:border-[#A65E69]'
                        }`}
                      >
                        <span
                          className="h-4 w-4 rounded-full border"
                          style={{ backgroundColor: c.hex, borderColor: c.border }}
                        />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizing & Edition */}
            <div className="space-y-4 rounded-2xl border border-[#E4D8CB] bg-white p-4">
              <div>
                <span className="mb-2.5 block text-xs font-semibold tracking-[0.12em] text-[#1F1815] uppercase">
                  {product.supportsTrimColor ? '3.' : '2.'} Sizing &amp; Edition
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`min-h-[42px] rounded-xl border px-4 py-2 text-xs font-semibold transition active:scale-95 cursor-pointer ${
                        size === s
                          ? 'border-[#1F1815] bg-[#1F1815] text-white'
                          : 'border-[#E4D8CB] bg-[#FAF6F0] text-[#5E4F47] hover:border-[#1F1815]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {isCustomFit && (
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.1em] text-[#1F1815] uppercase">
                    Measurements (Bust / Waist / Length)
                  </label>
                  <input
                    type="text"
                    value={customMeasurements}
                    onChange={(e) => setCustomMeasurements(e.target.value)}
                    placeholder="e.g., Bust 34 in, Waist 27 in, Crop length 15 in"
                    className="min-h-[44px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3.5 py-2.5 text-base text-[#1F1815] placeholder-[#8A786E] focus:border-[#A65E69] focus:outline-none sm:text-sm"
                  />
                </div>
              )}

              <div className="grid gap-4 pt-1 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.1em] text-[#1F1815] uppercase">
                    Quantity
                  </label>
                  <div className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-2.5 py-1.5">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-[#5E4F47] hover:text-[#1F1815] active:bg-white cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="text-sm font-semibold text-[#1F1815]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-[#5E4F47] hover:text-[#1F1815] active:bg-white cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.1em] text-[#1F1815] uppercase">
                    Tailoring Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Longer ties, matching scrunchie"
                    className="min-h-[44px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3.5 py-2.5 text-base text-[#1F1815] placeholder-[#8A786E] focus:border-[#A65E69] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek Single-Row Sticky Action Footer */}
        <div className="shrink-0 border-t border-[#E4D8CB] bg-white/98 px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:px-6 sm:py-3.5">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#1F1815] px-3 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#FAF6F0] uppercase transition hover:bg-[#A65E69] active:scale-[0.98] sm:text-xs sm:tracking-[0.12em] cursor-pointer"
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span>Add to Bag</span>
            </button>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#1D6F45] px-3 py-3 text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition hover:bg-[#165A37] active:scale-[0.98] sm:text-xs sm:tracking-[0.12em]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>WhatsApp Quote</span>
            </a>
          </div>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[10px] text-[#8A786E] sm:text-[11px]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1D6F45]" />
            <span>
              Quote first · Deposit starts crafting · Pickup &amp; courier available.
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}
