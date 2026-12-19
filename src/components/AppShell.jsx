import React from 'react';
import {
  Home,
  LayoutGrid,
  Sparkles,
  ShoppingBag,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import { BRAND } from '../data/catalog';

const TABS = [
  { id: 'home', label: 'Home', desktopLabel: 'Atelier', icon: Home },
  { id: 'shop', label: 'Shop', desktopLabel: 'Collection', icon: LayoutGrid },
  { id: 'custom', label: 'Custom', desktopLabel: 'Bespoke Request', icon: Sparkles },
  { id: 'bag', label: 'Bag', desktopLabel: 'Commission Bag', icon: ShoppingBag },
];

export default function AppShell({ activeTab, onSelectTab, bagCount, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] font-sans text-[#1F1815]">
      {/* Subtle announcement bar */}
      <div className="bg-[#1F1815] px-3 py-1.5 text-center text-[10px] tracking-[0.16em] text-[#FAF6F0] uppercase sm:py-2 sm:text-[11px] sm:tracking-[0.2em]">
        <span className="sm:hidden">Made to Measure · Harare Pickup &amp; Courier</span>
        <span className="hidden sm:inline">
          {BRAND.tagline}
          <span className="mx-3 text-[#C99B93]">·</span>
          Made to Measure in Harare
          <span className="mx-3 text-[#C99B93]">·</span>
          Private Quote &amp; Schedule via WhatsApp Concierge
        </span>
      </div>

      {/* Top Navigation (Compact on mobile, full editorial header on desktop) */}
      <header className="sticky top-0 z-40 border-b border-[#E4D8CB] bg-[#FAF6F0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:py-4 lg:px-8">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="group flex min-w-0 flex-col text-left cursor-pointer"
          >
            <span className="truncate font-serif text-lg font-semibold tracking-[0.06em] text-[#1F1815] sm:text-2xl sm:tracking-[0.08em]">
              FINE ESTHETIC CROCHET
            </span>
            <span className="text-[10px] tracking-[0.2em] text-[#8A786E] uppercase">
              {BRAND.subTagline}
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {TABS.slice(0, 3).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`relative py-1 text-xs font-semibold tracking-[0.14em] uppercase transition cursor-pointer ${
                    active ? 'text-[#1F1815]' : 'text-[#8A786E] hover:text-[#1F1815]'
                  }`}
                >
                  {tab.desktopLabel}
                  {active && (
                    <span className="absolute right-0 -bottom-1 left-0 h-[1.5px] bg-[#A65E69]" />
                  )}
                </button>
              );
            })}

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-[#5E4F47] transition hover:text-[#A65E69]"
            >
              <Instagram className="h-4 w-4" />
              <span>{BRAND.instagramHandle}</span>
            </a>

            <button
              type="button"
              onClick={() => onSelectTab('bag')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition cursor-pointer ${
                activeTab === 'bag'
                  ? 'bg-[#A65E69] text-white'
                  : 'bg-[#1F1815] text-[#FAF6F0] hover:bg-[#362B26]'
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag</span>
              {bagCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold text-[#1F1815]">
                  {bagCount}
                </span>
              )}
            </button>
          </nav>

          {/* Mobile Quick Actions */}
          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4D8CB] bg-white text-[#1F1815] active:scale-95"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area (padded on mobile so bottom tab bar never covers content) */}
      <main className="flex-1 pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
        {children}
      </main>

      {/* Editorial Footer (Visible on desktop & scrollable end of mobile Home/Shop) */}
      <footer className="hidden border-t border-[#E4D8CB] bg-[#1F1815] text-[#FAF6F0] md:block">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl font-semibold tracking-[0.06em]">
              FINE ESTHETIC CROCHET
            </p>
            <p className="mt-1.5 text-xs tracking-[0.18em] text-[#D8C5B8] uppercase">
              {BRAND.tagline} · {BRAND.subTagline}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#B5A398]">
              {BRAND.locationNote}. Every piece is crocheted by hand to your
              exact palette and fit. Deposit confirms crafting; delivery
              arranged via Harare pickup or courier.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-xs text-[#D8C5B8] lg:col-span-3">
            <span className="mb-1 text-[10px] font-semibold tracking-[0.18em] text-[#9E8A7E] uppercase">
              Explore
            </span>
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTab(t.id)}
                className="w-fit transition hover:text-white cursor-pointer"
              >
                {t.desktopLabel}
              </button>
            ))}
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#9E8A7E] uppercase">
              Private Concierge
            </span>
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#1D6F45] px-5 py-2.5 text-xs font-semibold tracking-wider text-white transition hover:bg-[#165A37]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp: {BRAND.whatsappDisplay}</span>
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#D8C5B8] transition hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{BRAND.instagramHandle}</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Native Mobile Bottom Tab Bar */}
      <nav
        aria-label="Primary mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E4D8CB] bg-[#FAF6F0]/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_rgb(31,24,21,0.06)] backdrop-blur-md md:hidden"
      >
        <div className="grid h-16 grid-cols-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-1 transition active:scale-95 cursor-pointer ${
                  active ? 'text-[#1F1815]' : 'text-[#8A786E]'
                }`}
              >
                {active && (
                  <span className="absolute top-0 h-[2px] w-10 rounded-full bg-[#A65E69]" />
                )}
                <span className="relative">
                  <Icon
                    className="h-[21px] w-[21px]"
                    strokeWidth={active ? 2.2 : 1.7}
                  />
                  {tab.id === 'bag' && bagCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A65E69] px-1 text-[10px] font-bold text-white">
                      {bagCount}
                    </span>
                  )}
                </span>
                <span
                  className={`text-[10px] tracking-[0.06em] ${
                    active ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
