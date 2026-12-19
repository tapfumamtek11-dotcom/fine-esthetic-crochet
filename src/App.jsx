import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import AppShell from './components/AppShell';
import TailorSheet from './components/TailorSheet';
import HomeView from './views/HomeView';
import ShopView from './views/ShopView';
import CustomView from './views/CustomView';
import BagView from './views/BagView';

const STORAGE_KEY = 'fec_commission_bag_v1';

function loadInitialBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [bagItems, setBagItems] = useState(loadInitialBag);
  const [tailorState, setTailorState] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Persist commission bag in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota/privacy errors
    }
  }, [bagItems]);

  // Lock both html and body scroll when TailorSheet is open
  useEffect(() => {
    if (!tailorState) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [tailorState]);

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const handleReserve = (newItem) => {
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.primaryColorId === newItem.primaryColorId &&
          item.trimColorId === newItem.trimColorId &&
          item.size === newItem.size &&
          item.customMeasurements === newItem.customMeasurements &&
          item.notes === newItem.notes
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + newItem.quantity,
        };
        return updated;
      }

      return [
        ...prev,
        {
          ...newItem,
          lineId: `${newItem.productId}-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 6)}`,
        },
      ];
    });

    showToast(`${newItem.productName} reserved in your bag`);
  };

  const handleUpdateQty = (lineId, nextQty) => {
    if (nextQty <= 0) {
      setBagItems((prev) => prev.filter((item) => item.lineId !== lineId));
      return;
    }
    setBagItems((prev) =>
      prev.map((item) =>
        item.lineId === lineId ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveItem = (lineId) => {
    setBagItems((prev) => prev.filter((item) => item.lineId !== lineId));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const openTailor = (product, primary, trim) => {
    setTailorState({ product, primary, trim });
  };

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={handleNavigate}
      bagCount={totalBagCount}
    >
      {activeTab === 'home' && (
        <HomeView onNavigate={handleNavigate} onOpenTailor={openTailor} />
      )}
      {activeTab === 'shop' && (
        <ShopView onOpenTailor={openTailor} onQuickReserve={handleReserve} />
      )}
      {activeTab === 'custom' && <CustomView />}
      {activeTab === 'bag' && (
        <BagView
          items={bagItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearBag={handleClearBag}
          onNavigate={handleNavigate}
        />
      )}

      {tailorState && (
        <TailorSheet
          product={tailorState.product}
          initialPrimary={tailorState.primary}
          initialTrim={tailorState.trim}
          onClose={() => setTailorState(null)}
          onReserve={handleReserve}
        />
      )}

      {toastMessage && (
        <div className="fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] left-4 z-50 flex items-center justify-between gap-3 rounded-2xl bg-[#1F1815] px-4 py-3 text-xs text-white shadow-xl md:right-6 md:bottom-6 md:left-auto">
          <div className="flex items-center gap-2.5 truncate">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6B8AF]" />
            <span className="truncate">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastMessage('');
              handleNavigate('bag');
            }}
            className="shrink-0 rounded-full bg-[#A65E69] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#8E4E58] cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </AppShell>
  );
}
