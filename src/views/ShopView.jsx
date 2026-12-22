import React, { useMemo, useState } from 'react';
import { Search, Clock, SlidersHorizontal, Plus, Check } from 'lucide-react';
import { CATEGORIES, PRODUCTS, getColorById } from '../data/catalog';
import SwatchPairingCard from '../components/SwatchPairingCard';
import ProductMedia from '../components/ProductMedia';

function ShopCard({ product, onOpenTailor, onQuickReserve }) {
  const [primary, setPrimary] = useState(product.defaultPrimary);
  const [trim, setTrim] = useState(product.defaultTrim || null);
  const [added, setAdded] = useState(false);

  const primaryObj = getColorById(primary);
  const trimObj = trim ? getColorById(trim) : null;

  const handleReserve = () => {
    onQuickReserve({
      productId: product.id,
      productName: product.name,
      category: product.category,
      image: product.image,
      turnaround: product.turnaround,
      supportsTrimColor: product.supportsTrimColor,
      primaryLabel: product.primaryLabel,
      trimLabel: product.trimLabel,
      primaryColorId: primary,
      trimColorId: trim,
      size: product.sizes[1] || product.sizes[0],
      quantity: 1,
      customMeasurements: '',
      notes: '',
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4D8CB] bg-white shadow-[0_8px_28px_rgb(31,24,21,0.04)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgb(31,24,21,0.08)]">
      {/* Crisp untouched 3D studio photo */}
      <div
        onClick={() => onOpenTailor(product, primary, trim)}
        className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#F1E9DF]"
      >
        <ProductMedia
          src={product.image}
          alt={product.name}
          primaryColorId={primary}
          trimColorId={trim}
          supportsTrim={product.supportsTrimColor}
          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
        />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#FAF6F0]/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#1F1815] uppercase backdrop-blur-sm">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1F1815]/85 px-2.5 py-1 text-[10px] font-medium text-[#FAF6F0] backdrop-blur-sm">
            <Clock className="h-3 w-3 text-[#E6B8AF]" />
            {product.turnaround}
          </span>
        </div>

        {/* Clean live pairing pill (zero bleed) */}
        <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
          <SwatchPairingCard
            primaryColorId={primary}
            trimColorId={trim}
            supportsTrim={product.supportsTrimColor}
            compact
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3
          onClick={() => onOpenTailor(product, primary, trim)}
          className="cursor-pointer font-serif text-xl font-semibold leading-snug text-[#1F1815] transition group-hover:text-[#A65E69]"
        >
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5E4F47]">
          {product.description}
        </p>

        {/* Interactive Dual-Swatch Selector */}
        <div className="mt-4 space-y-2.5 rounded-xl bg-[#FAF6F0] p-3">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[10px]">
              <span className="font-semibold tracking-[0.12em] text-[#5E4F47] uppercase">
                {product.primaryLabel}
              </span>
              <span className="font-medium text-[#1F1815]">{primaryObj.name}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.availableColors.map((colorId) => {
                const c = getColorById(colorId);
                const active = primary === colorId;
                return (
                  <button
                    key={colorId}
                    type="button"
                    aria-label={`Select primary shade ${c.name}`}
                    title={c.name}
                    onClick={() => setPrimary(colorId)}
                    className={`h-7 w-7 rounded-full border transition active:scale-95 sm:h-6 sm:w-6 cursor-pointer ${
                      active
                        ? 'scale-110 ring-2 ring-[#1F1815] ring-offset-2 ring-offset-[#FAF6F0]'
                        : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex, borderColor: c.border }}
                  />
                );
              })}
            </div>
          </div>

          {product.supportsTrimColor && (
            <div className="border-t border-[#E4D8CB] pt-2">
              <div className="mb-1.5 flex items-center justify-between text-[10px]">
                <span className="font-semibold tracking-[0.12em] text-[#5E4F47] uppercase">
                  {product.trimLabel}
                </span>
                <span className="font-medium text-[#1F1815]">{trimObj?.name}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.availableColors.slice(0, 6).map((colorId) => {
                  const c = getColorById(colorId);
                  const active = trim === colorId;
                  return (
                    <button
                      key={colorId}
                      type="button"
                      aria-label={`Select contrast shade ${c.name}`}
                      title={`Contrast: ${c.name}`}
                      onClick={() => setTrim(colorId)}
                      className={`h-6 w-6 rounded-full border transition active:scale-95 sm:h-5 sm:w-5 cursor-pointer ${
                        active
                          ? 'scale-110 ring-2 ring-[#A65E69] ring-offset-2 ring-offset-[#FAF6F0]'
                          : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex, borderColor: c.border }}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-4">
          <button
            type="button"
            onClick={() => onOpenTailor(product, primary, trim)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#D4C5B7] bg-white px-3 text-xs font-semibold text-[#1F1815] transition hover:border-[#1F1815] hover:bg-[#FAF6F0] active:scale-[0.98] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Tailor</span>
          </button>

          <button
            type="button"
            onClick={handleReserve}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-white transition active:scale-[0.98] cursor-pointer ${
              added ? 'bg-[#1D6F45]' : 'bg-[#1F1815] hover:bg-[#A65E69]'
            }`}
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Reserved</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>Reserve</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ShopView({ onOpenTailor, onQuickReserve }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [activeCategory, query]);

  return (
    <section className="view-enter mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 md:mb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A65E69] uppercase sm:text-[11px]">
            The Atelier Archive
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1F1815] sm:text-4xl">
            Bespoke Collection
          </h1>
          <p className="mt-1.5 max-w-xl text-xs text-[#5E4F47] sm:text-sm">
            Every silhouette is crocheted to order. Pair your yarn shades below
            and tap <span className="font-semibold text-[#1F1815]">Tailor</span>{' '}
            for sizing and finishing notes.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A786E]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tops, sets, bags..."
            className="min-h-[44px] w-full rounded-full border border-[#D4C5B7] bg-white py-2.5 pr-4 pl-10 text-base text-[#1F1815] placeholder-[#8A786E] focus:border-[#A65E69] focus:outline-none sm:text-xs"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-8 sm:flex-wrap sm:px-0">
        {CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`min-h-[40px] shrink-0 rounded-full px-5 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition active:scale-95 cursor-pointer ${
                active
                  ? 'bg-[#1F1815] text-[#FAF6F0] shadow-xs'
                  : 'border border-[#E4D8CB] bg-white text-[#5E4F47] hover:border-[#A65E69] hover:text-[#1F1815]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D4C5B7] bg-white py-14 text-center">
          <p className="font-serif text-2xl font-semibold text-[#1F1815]">
            No matching pieces found
          </p>
          <p className="mt-1 text-xs text-[#8A786E]">
            Try clearing your search or viewing all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setQuery('');
            }}
            className="mt-4 min-h-[42px] rounded-full bg-[#1F1815] px-5 py-2 text-xs font-semibold text-white uppercase cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ShopCard
              key={product.id}
              product={product}
              onOpenTailor={onOpenTailor}
              onQuickReserve={onQuickReserve}
            />
          ))}
        </div>
      )}
    </section>
  );
}
