import React, { useMemo, useState } from 'react';
import {
  Camera,
  MessageCircle,
  Copy,
  Check,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  BRAND,
  CUSTOM_PIECE_TYPES,
  TIMELINE_OPTIONS,
  YARN_COLORS,
} from '../data/catalog';
import SwatchPairingCard from '../components/SwatchPairingCard';
import {
  buildWhatsAppUrl,
  formatCustomRequestMessage,
  generateInquiryRef,
} from '../utils/whatsapp';

export default function CustomView() {
  const [form, setForm] = useState({
    pieceType: CUSTOM_PIECE_TYPES[0],
    primaryColorId: 'ivory',
    trimColorId: 'burgundy',
    customShade: '',
    measurements: '',
    timeline: TIMELINE_OPTIONS[0],
    description: '',
    name: '',
    location: '',
  });
  const [refCode] = useState(() => generateInquiryRef());
  const [copied, setCopied] = useState(false);

  const message = useMemo(
    () => formatCustomRequestMessage(form, refCode),
    [form, refCode]
  );

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(message), [message]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section className="view-enter mx-auto max-w-4xl px-4 py-7 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-7 max-w-2xl">
        <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#A65E69] uppercase sm:text-[11px]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Off-Catalog Commissions</span>
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1F1815] sm:text-4xl">
          Bespoke Design Request
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#5E4F47] sm:text-sm">
          Inspired by a piece from Pinterest, Instagram, or your own sketch?
          Share your brief below—when WhatsApp opens, simply attach your
          inspiration photo(s) for a personal quote and crafting timeline.
        </p>
      </div>

      {/* Photo Reminder Banner */}
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#E4D8CB] bg-[#F5EDE3] p-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1F1815] text-[#E6B8AF]">
          <Camera className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-[#1F1815]">
            Have an inspiration photo ready?
          </p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-[#5E4F47]">
            Your formatted brief will be pre-filled in WhatsApp. Once the chat
            opens with <span className="font-semibold">{BRAND.whatsappDisplay}</span>,
            just tap the attachment icon to share your reference image.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Piece Type */}
          <div className="rounded-2xl border border-[#E4D8CB] bg-white p-4 sm:p-5">
            <label className="mb-3 block text-xs font-semibold tracking-[0.14em] text-[#1F1815] uppercase">
              1. Silhouette / Piece Type
            </label>
            <div className="flex flex-wrap gap-2">
              {CUSTOM_PIECE_TYPES.map((type) => {
                const active = form.pieceType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm({ ...form, pieceType: type })}
                    className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition active:scale-95 cursor-pointer ${
                      active
                        ? 'border-[#1F1815] bg-[#1F1815] text-[#FAF6F0]'
                        : 'border-[#E4D8CB] bg-[#FAF6F0] text-[#5E4F47] hover:border-[#A65E69]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Yarn Palette Picker */}
          <div className="space-y-4 rounded-2xl border border-[#E4D8CB] bg-white p-4 sm:p-5">
            <span className="block text-xs font-semibold tracking-[0.14em] text-[#1F1815] uppercase">
              2. Preferred Yarn Palette
            </span>

            <div>
              <span className="mb-2 block text-[11px] font-medium text-[#5E4F47]">
                Primary Shade
              </span>
              <div className="flex flex-wrap gap-2">
                {YARN_COLORS.map((c) => {
                  const active = form.primaryColorId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      title={c.name}
                      aria-label={`Primary ${c.name}`}
                      onClick={() => setForm({ ...form, primaryColorId: c.id })}
                      className={`h-8 w-8 rounded-full border transition active:scale-95 cursor-pointer ${
                        active
                          ? 'scale-110 ring-2 ring-[#1F1815] ring-offset-2'
                          : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex, borderColor: c.border }}
                    />
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-2 block text-[11px] font-medium text-[#5E4F47]">
                Secondary / Accent Shade
              </span>
              <div className="flex flex-wrap gap-2">
                {YARN_COLORS.map((c) => {
                  const active = form.trimColorId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      title={c.name}
                      aria-label={`Accent ${c.name}`}
                      onClick={() => setForm({ ...form, trimColorId: c.id })}
                      className={`h-7 w-7 rounded-full border transition active:scale-95 cursor-pointer ${
                        active
                          ? 'scale-110 ring-2 ring-[#A65E69] ring-offset-2'
                          : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex, borderColor: c.border }}
                    />
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                Specific / Off-Palette Shade (Optional)
              </label>
              <input
                type="text"
                value={form.customShade}
                onChange={(e) => setForm({ ...form, customShade: e.target.value })}
                placeholder="e.g., Champagne gold, cobalt blue, sage marble"
                className="min-h-[42px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
              />
            </div>
          </div>

          {/* Design Brief & Client Details */}
          <div className="space-y-4 rounded-2xl border border-[#E4D8CB] bg-white p-4 sm:p-5">
            <span className="block text-xs font-semibold tracking-[0.14em] text-[#1F1815] uppercase">
              3. Design Brief &amp; Fit
            </span>

            <div>
              <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                Describe Your Custom Piece
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Neckline, sleeve or strap style, length, fringe/scallop details, occasion..."
                className="w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2.5 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                Size or Measurements (Bust / Waist / Hip / Length)
              </label>
              <input
                type="text"
                value={form.measurements}
                onChange={(e) => setForm({ ...form, measurements: e.target.value })}
                placeholder="e.g., Size M, or Bust 35 in / Waist 28 in"
                className="min-h-[42px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                  Your Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Rutendo M."
                  className="min-h-[42px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                  Delivery / Pickup City
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g., Harare (Pickup or Courier)"
                  className="min-h-[42px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                Preferred Completion Window
              </label>
              <select
                value={form.timeline}
                onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                className="min-h-[42px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
              >
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Sticky Summary Column */}
        <div className="lg:col-span-5">
          <div className="space-y-4 lg:sticky lg:top-24">
            <SwatchPairingCard
              primaryColorId={form.primaryColorId}
              trimColorId={form.trimColorId}
              primaryLabel="Primary Shade"
              trimLabel="Accent Shade"
            />

            <div className="rounded-2xl border border-[#E4D8CB] bg-white p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.16em] text-[#8A786E] uppercase">
                  Brief Preview ({refCode})
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#5E4F47] hover:text-[#1F1815] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1D6F45]" />
                      <span className="text-[#1D6F45]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl bg-[#FAF6F0] p-3 font-sans text-[11px] leading-relaxed text-[#5E4F47]">
                {message}
              </pre>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D6F45] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-md transition hover:bg-[#165A37] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send Custom Brief on WhatsApp</span>
            </a>

            <p className="flex items-start justify-center gap-1.5 text-center text-[11px] leading-relaxed text-[#8A786E]">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D6F45]" />
              <span>
                Private quote first · Crafting starts after deposit confirmation · Pickup &amp; courier available.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
