import React from 'react';
import {
  ArrowRight,
  Clock,
  Sparkles,
  ShieldCheck,
  Truck,
  MessageCircle,
} from 'lucide-react';
import { BRAND, ORDER_POLICIES, PRODUCTS, YARN_COLORS } from '../data/catalog';
import ProductMedia from '../components/ProductMedia';

const POLICY_ICONS = {
  quote: MessageCircle,
  deposit: ShieldCheck,
  delivery: Truck,
};

export default function HomeView({ onNavigate, onOpenTailor }) {
  const featured = PRODUCTS.slice(0, 4);
  const crownJewel = PRODUCTS.find((p) => p.isCouture);

  return (
    <div className="view-enter">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#E4D8CB] bg-gradient-to-br from-[#FAF6F0] via-[#F5EDE3] to-[#EFE2D8]">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 py-7 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          {/* Copy */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#DECFC2] bg-white/80 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#A65E69] uppercase">
              <Sparkles className="h-3 w-3" />
              <span>{BRAND.instagramHandle} · Handmade With Love</span>
            </p>

            <h1 className="font-serif text-[2.5rem] font-semibold leading-[1.04] tracking-tight text-[#1F1815] sm:text-5xl lg:text-[4rem]">
              Made to Measure.{' '}
              <span className="block italic text-[#A65E69]">
                Crocheted for You.
              </span>
            </h1>

            <p className="max-w-lg text-sm leading-relaxed text-[#5E4F47] sm:text-base">
              Handcrafted crochet wearables, two-piece sets, and statement bags
              tailored to your exact yarn palette and silhouette. Curate your
              pieces and receive a private quote and crafting schedule on
              WhatsApp.
            </p>

            <div className="grid grid-cols-1 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1F1815] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#FAF6F0] uppercase shadow-md transition hover:bg-[#A65E69] active:scale-[0.98] cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('custom')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1F1815] bg-white/80 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#1F1815] uppercase transition hover:bg-[#1F1815] hover:text-white active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#A65E69]" />
                <span>Request Custom Design</span>
              </button>
            </div>
          </div>

          {/* Lookbook Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E4D8CB] bg-white p-2 shadow-xl sm:p-2.5">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#F1E9DF]">
                <img
                  src={BRAND.heroImage}
                  alt="Fine Esthetic Crochet handmade editorial lookbook"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl bg-[#FAF6F0] px-4 py-3 sm:absolute sm:right-5 sm:bottom-5 sm:left-5 sm:mt-0 sm:bg-white/94 sm:backdrop-blur-md sm:shadow-lg">
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-[#A65E69] uppercase">
                    Signature Look · 7–12 days
                  </p>
                  <p className="truncate font-serif text-lg font-semibold text-[#1F1815]">
                    Tie-Front Top &amp; Skirt Set
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenTailor(
                      PRODUCTS[0],
                      PRODUCTS[0].defaultPrimary,
                      PRODUCTS[0].defaultTrim
                    )
                  }
                  className="min-h-[38px] shrink-0 rounded-full bg-[#1F1815] px-4 py-2 text-[10px] font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#A65E69] active:scale-95 cursor-pointer"
                >
                  Tailor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Silhouettes (Horizontal app rail on mobile, grid on desktop) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A65E69] uppercase sm:text-[11px]">
              Curated Edit
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1F1815] sm:text-4xl">
              Signature Silhouettes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-[#1F1815] uppercase transition hover:text-[#A65E69] cursor-pointer"
          >
            <span>View All ({PRODUCTS.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0">
          {featured.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() =>
                onOpenTailor(
                  product,
                  product.defaultPrimary,
                  product.defaultTrim
                )
              }
              className="group flex w-[72vw] max-w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E4D8CB] bg-white text-left shadow-[0_6px_24px_rgb(31,24,21,0.04)] transition hover:-translate-y-0.5 hover:shadow-md md:w-auto md:max-w-none cursor-pointer"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1E9DF]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#FAF6F0]/95 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#1F1815] backdrop-blur-sm">
                  <Clock className="h-3 w-3 text-[#A65E69]" />
                  {product.turnaround}
                </span>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8A786E] uppercase">
                  {product.category}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[#1F1815] group-hover:text-[#A65E69]">
                  {product.name}
                </h3>
                <p className="mt-1.5 text-[11px] font-medium text-[#A65E69]">
                  Quote on WhatsApp · Made to order
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Atelier Red-Carpet Showroom — Piece #25 Crown Jewel */}
      {crownJewel && (
        <section className="relative overflow-hidden bg-[#120E0C] py-14 text-[#FAF6F0] sm:py-20">
          {/* Subtle warm champagne spotlight glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#C9A66B]/12 blur-3xl" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#8C3B47]/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col items-start justify-between gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] text-[#D8BA82] uppercase sm:text-[11px]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>The Red-Carpet Showroom · Private Commission</span>
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#FAF6F0] sm:text-5xl">
                  {crownJewel.name}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8BA82]/35 bg-[#D8BA82]/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#E8CFA0] uppercase">
                <Clock className="h-3.5 w-3.5" />
                {crownJewel.turnaround}
              </span>
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Spotlight Pedestal Image */}
              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-3xl border border-[#D8BA82]/30 bg-gradient-to-b from-[#201916] to-[#120E0C] p-2.5 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#1A1412]">
                    <ProductMedia
                      src={crownJewel.image}
                      alt={crownJewel.name}
                      primaryColorId={crownJewel.defaultPrimary}
                      trimColorId={crownJewel.defaultTrim}
                      supportsTrim={crownJewel.supportsTrimColor}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-[10px] tracking-[0.18em] text-[#C8B8A8] uppercase">
                    <span>Archive No. 25</span>
                    <span className="text-[#D8BA82]">Hand-Beaded &amp; Crocheted</span>
                  </div>
                </div>
              </div>

              {/* Couture Story & Dossier */}
              <div className="space-y-6 lg:col-span-6">
                <p className="font-serif text-xl italic leading-relaxed text-[#E9DACB] sm:text-2xl">
                  “Sculpted stitch by stitch, weighted with luminous hand-sewn
                  beading, and built for the moment every lens turns.”
                </p>

                <p className="text-sm leading-relaxed text-[#C8B8A8]">
                  {crownJewel.description}
                </p>

                {/* Craftsmanship Pillars */}
                <div className="grid grid-cols-3 gap-3 border-y border-white/10 py-5">
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#E8CFA0] sm:text-3xl">
                      8 Wks
                    </p>
                    <p className="mt-0.5 text-[10px] tracking-[0.14em] text-[#B09F90] uppercase">
                      Creation Time
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#E8CFA0] sm:text-3xl">
                      Beads
                    </p>
                    <p className="mt-0.5 text-[10px] tracking-[0.14em] text-[#B09F90] uppercase">
                      &amp; Fine Yarn
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#E8CFA0] sm:text-3xl">
                      1 of 1
                    </p>
                    <p className="mt-0.5 text-[10px] tracking-[0.14em] text-[#B09F90] uppercase">
                      Private Slot
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 text-xs text-[#DFD2C5]">
                  {crownJewel.details.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D8BA82]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenTailor(
                        crownJewel,
                        crownJewel.defaultPrimary,
                        crownJewel.defaultTrim
                      )
                    }
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D8BA82] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#14100E] uppercase shadow-lg transition hover:bg-[#E8CFA0] active:scale-[0.98] cursor-pointer"
                  >
                    <span>Reserve Private Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                      `*FINE ESTHETIC CROCHET — PRIVATE COUTURE SHOWROOM*\nHello, I would like to inquire privately about *${crownJewel.name}* (2-month bespoke commission).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D8BA82]/50 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#E8CFA0] uppercase transition hover:bg-[#D8BA82]/10 active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Concierge Direct</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Simple Commission Policies (A6) */}
      <section className="border-y border-[#E4D8CB] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-xl">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A65E69] uppercase sm:text-[11px]">
              How It Works
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1F1815] sm:text-3xl">
              Personal Concierge Ordering
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {ORDER_POLICIES.map((policy, idx) => {
              const Icon = POLICY_ICONS[policy.id] || Sparkles;
              return (
                <div
                  key={policy.id}
                  className="rounded-2xl border border-[#EFE6DC] bg-[#FAF6F0] p-5"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F1815] text-[#F2D5CE]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-serif text-lg font-semibold text-[#B9A699]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1F1815]">
                    {policy.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E4F47]">
                    {policy.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Atelier Yarn Palette Strip */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A65E69] uppercase sm:text-[11px]">
              12 Signature Shades
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1F1815] sm:text-3xl">
              Atelier Yarn Palette
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#5E4F47]">
            Pair any primary and contrast shade—or note a custom hue in your
            bespoke request.
          </p>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {YARN_COLORS.map((color) => (
            <div
              key={color.id}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-[#E4D8CB] bg-white px-3.5 py-2 sm:rounded-2xl sm:p-3"
            >
              <span
                className="h-5 w-5 shrink-0 rounded-full border sm:h-6 sm:w-6"
                style={{
                  backgroundColor: color.hex,
                  borderColor: color.border,
                }}
              />
              <span className="whitespace-nowrap text-xs font-medium text-[#1F1815]">
                {color.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Off-Catalog Custom Request Callout */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-16 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#1F1815] p-7 text-[#FAF6F0] sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E6B8AF] uppercase">
              Beyond the Collection
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Have an Inspiration Piece in Mind?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#D5C3B6] sm:text-sm">
              Share your vision, preferred yarn shades, and measurements in our
              Bespoke Request studio—then attach your reference photo directly
              in WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('custom')}
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#FAF6F0] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#1F1815] uppercase transition hover:bg-[#E6B8AF] active:scale-[0.98] cursor-pointer"
          >
            <span>Start Custom Brief</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
