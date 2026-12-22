import React, { useMemo, useState } from 'react';
import {
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  Copy,
  Check,
  ShieldCheck,
  Eye,
  EyeOff,
  Clock,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';
import { BRAND, TIMELINE_OPTIONS, getColorById } from '../data/catalog';
import ProductMedia from '../components/ProductMedia';
import {
  buildWhatsAppUrl,
  formatOrderInquiryMessage,
  generateInquiryRef,
} from '../utils/whatsapp';

export default function BagView({
  items,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  onNavigate,
}) {
  const [customer, setCustomer] = useState({
    name: '',
    location: '',
    fulfillment: 'Harare Pickup',
    timeline: TIMELINE_OPTIONS[0],
    notes: '',
  });
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [refCode] = useState(() => generateInquiryRef());

  const message = useMemo(
    () => formatOrderInquiryMessage(items, customer, refCode),
    [items, customer, refCode]
  );

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(message), [message]);
  const totalPieces = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  if (items.length === 0) {
    return (
      <section className="view-enter mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1E9DF] text-[#1F1815]">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-[#1F1815]">
          Your Commission Bag is Empty
        </h1>
        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5E4F47] sm:text-sm">
          Explore the collection to reserve pieces in your preferred yarn
          shades, or submit an off-catalog inspiration brief.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1F1815] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#FAF6F0] uppercase transition hover:bg-[#A65E69] cursor-pointer"
          >
            <span>Explore Collection</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('custom')}
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#1F1815] bg-white px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#1F1815] uppercase transition hover:bg-[#FAF6F0] cursor-pointer"
          >
            Request Custom Design
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="view-enter mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A65E69] uppercase sm:text-[11px]">
            Reference {refCode}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1F1815] sm:text-4xl">
            Commission Bag
          </h1>
          <p className="mt-1 text-xs text-[#5E4F47]">
            {totalPieces} {totalPieces === 1 ? 'piece' : 'pieces'} reserved ·
            Itemized quote &amp; crafting schedule via WhatsApp
          </p>
        </div>

        <button
          type="button"
          onClick={onClearBag}
          className="text-xs font-medium text-[#A65E69] hover:underline cursor-pointer"
        >
          Clear bag
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Reserved Pieces */}
        <div className="space-y-3 lg:col-span-7">
          {items.map((item) => {
            const primary = getColorById(item.primaryColorId);
            const trim = item.trimColorId ? getColorById(item.trimColorId) : null;

            return (
              <div
                key={item.lineId}
                className="flex gap-3.5 rounded-2xl border border-[#E4D8CB] bg-white p-3.5 shadow-xs sm:p-4"
              >
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F1E9DF] sm:h-28 sm:w-24">
                  <ProductMedia
                    src={item.image}
                    alt={item.productName}
                    primaryColorId={item.primaryColorId}
                    trimColorId={item.trimColorId}
                    supportsTrim={item.supportsTrimColor}
                    showPendingLabel={false}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="font-serif text-lg font-semibold leading-tight text-[#1F1815] sm:text-xl">
                        {item.productName}
                      </h2>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E4F47]">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="h-3 w-3 rounded-full border"
                            style={{
                              backgroundColor: primary.hex,
                              borderColor: primary.border,
                            }}
                          />
                          {primary.name}
                        </span>
                        {item.supportsTrimColor && trim && (
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="h-3 w-3 rounded-full border"
                              style={{
                                backgroundColor: trim.hex,
                                borderColor: trim.border,
                              }}
                            />
                            {trim.name}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-[#1F1815]">
                        Sizing: {item.size}
                      </p>
                      {item.turnaround && (
                        <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#8A786E]">
                          <Clock className="h-3 w-3 text-[#A65E69]" />
                          Typical turnaround: {item.turnaround}
                        </p>
                      )}
                      {item.customMeasurements && (
                        <p className="mt-1 text-[11px] text-[#5E4F47]">
                          Measurements: {item.customMeasurements}
                        </p>
                      )}
                      {item.notes && (
                        <p className="mt-0.5 text-[11px] italic text-[#5E4F47]">
                          Note: {item.notes}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.lineId)}
                      aria-label={`Remove ${item.productName}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8A786E] transition hover:text-[#B8293D] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#A65E69]">
                      Quote via Concierge
                    </span>
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4D8CB] bg-[#FAF6F0] px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.lineId, item.quantity - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-md text-[#5E4F47] hover:text-[#1F1815] active:bg-white cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-5 text-center text-xs font-semibold text-[#1F1815]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.lineId, item.quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-md text-[#5E4F47] hover:text-[#1F1815] active:bg-white cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Client Details & Concierge Submit */}
        <div className="lg:col-span-5">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="space-y-3.5 rounded-2xl border border-[#E4D8CB] bg-white p-4 sm:p-5">
              <h2 className="text-xs font-semibold tracking-[0.14em] text-[#1F1815] uppercase">
                Client &amp; Delivery Preferences
              </h2>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="e.g., Rutendo M."
                    className="min-h-[42px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                    City / Area
                  </label>
                  <input
                    type="text"
                    value={customer.location}
                    onChange={(e) =>
                      setCustomer({ ...customer, location: e.target.value })
                    }
                    placeholder="e.g., Borrowdale, Harare"
                    className="min-h-[42px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-medium text-[#5E4F47]">
                  Fulfillment Preference
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Harare Pickup', 'Courier Delivery'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setCustomer({ ...customer, fulfillment: opt })}
                      className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                        customer.fulfillment === opt
                          ? 'border-[#1F1815] bg-[#1F1815] text-[#FAF6F0]'
                          : 'border-[#E4D8CB] bg-[#FAF6F0] text-[#5E4F47]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                  Preferred Completion Window
                </label>
                <select
                  value={customer.timeline}
                  onChange={(e) =>
                    setCustomer({ ...customer, timeline: e.target.value })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
                >
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#5E4F47]">
                  Event Date / Additional Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  placeholder="Occasion date, fit preferences, or courier note..."
                  className="w-full rounded-xl border border-[#D4C5B7] bg-[#FAF6F0] px-3 py-2 text-base text-[#1F1815] focus:border-[#A65E69] focus:outline-none sm:text-xs"
                />
              </div>
            </div>

            {/* Collapsible Dossier Preview */}
            <div className="rounded-2xl border border-[#E4D8CB] bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-semibold text-[#1F1815] hover:text-[#A65E69] cursor-pointer"
                >
                  {showPreview ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {showPreview ? 'Hide Dossier Preview' : 'Preview WhatsApp Dossier'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[34px] items-center gap-1 text-xs font-medium text-[#5E4F47] hover:text-[#1F1815] cursor-pointer"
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

              {showPreview && (
                <pre className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl bg-[#FAF6F0] p-3 font-sans text-[11px] leading-relaxed text-[#5E4F47]">
                  {message}
                </pre>
              )}
            </div>

            {/* Concierge CTA + Policy */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D6F45] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-md transition hover:bg-[#165A37] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send Dossier on WhatsApp ({BRAND.whatsappDisplay})</span>
            </a>

            <div className="rounded-xl border border-[#E4D8CB] bg-[#F5EDE3] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#5E4F47]">
              <p className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D6F45]" />
                <span>
                  No upfront payment on this website. Receive your itemized quote
                  on WhatsApp—crafting begins once your deposit is confirmed,
                  with Harare pickup or courier delivery.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
