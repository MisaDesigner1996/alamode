import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import LuxuryPreloader from './components/LuxuryPreloader';
import ScrollProgressBar from './components/ScrollProgressBar';
import Option1View from './Option1View';
import Option2View from './Option2View';
import Option3View from './Option3View';
import Option4View from './Option4View';
import type { CartEntry } from './components/CartDrawer';
import type { ProductItem } from './data/homepageData';

type DesignOption = 'option1' | 'option2' | 'option3' | 'option4';

function getInitialOption(): DesignOption {
  const params = new URLSearchParams(window.location.search);
  const opt = params.get('option');
  if (opt === '1') return 'option1';
  if (opt === '2') return 'option2';
  if (opt === '3') return 'option3';
  if (opt === '4') return 'option4';
  return 'option1';
}

export default function App() {
  const [activeOption, setActiveOption] = useState<DesignOption>(getInitialOption);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [preloaderVisible, setPreloaderVisible] = useState(true);

  useEffect(() => {
    const url = new URL(window.location.href);
    const paramVal =
      activeOption === 'option1'
        ? '1'
        : activeOption === 'option2'
          ? '2'
          : activeOption === 'option3'
            ? '3'
            : '4';
    url.searchParams.set('option', paramVal);
    window.history.replaceState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeOption]);

  const handleAddToBag = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.product.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemove = (id: string) => {
    setCart((prev) => prev.filter((entry) => entry.product.id !== id));
  };

  return (
    <MotionConfig reducedMotion="user">
      {preloaderVisible && (
        <LuxuryPreloader onComplete={() => setPreloaderVisible(false)} />
      )}

      <ScrollProgressBar />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeOption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeOption === 'option1' ? (
            <Option1View
              cart={cart}
              onAddToBag={handleAddToBag}
              onUpdateQty={handleUpdateQty}
              onRemove={handleRemove}
            />
          ) : activeOption === 'option2' ? (
            <Option2View
              cart={cart}
              onAddToBag={handleAddToBag}
              onUpdateQty={handleUpdateQty}
              onRemove={handleRemove}
            />
          ) : activeOption === 'option3' ? (
            <Option3View
              cart={cart}
              onAddToBag={handleAddToBag}
              onUpdateQty={handleUpdateQty}
              onRemove={handleRemove}
            />
          ) : (
            <Option4View
              cart={cart}
              onAddToBag={handleAddToBag}
              onUpdateQty={handleUpdateQty}
              onRemove={handleRemove}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Centered Design Option Switcher for Option 1 through Option 4 */}
      <div
        role="group"
        aria-label="Design option switcher"
        className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center justify-center gap-1 whitespace-nowrap rounded-[4px] border border-black/15 bg-white/95 p-1 shadow-lg backdrop-blur-sm"
      >
        <button
          type="button"
          onClick={() => setActiveOption('option1')}
          className={`rounded-[2px] px-2.5 py-1.5 text-[11px] font-medium tracking-[0.04em] transition-colors sm:px-3.5 ${
            activeOption === 'option1'
              ? 'bg-[#000000] text-white'
              : 'text-[#333333] hover:bg-[#F2F1EC]'
          }`}
        >
          Option 1
        </button>
        <button
          type="button"
          onClick={() => setActiveOption('option2')}
          className={`rounded-[2px] px-2.5 py-1.5 text-[11px] font-medium tracking-[0.04em] transition-colors sm:px-3.5 ${
            activeOption === 'option2'
              ? 'bg-[#000000] text-white'
              : 'text-[#333333] hover:bg-[#F5F5F5]'
          }`}
        >
          Option 2
        </button>
        <button
          type="button"
          onClick={() => setActiveOption('option3')}
          className={`rounded-[2px] px-2.5 py-1.5 text-[11px] font-medium tracking-[0.04em] transition-colors sm:px-3.5 ${
            activeOption === 'option3'
              ? 'bg-[#000000] text-white'
              : 'text-[#333333] hover:bg-[#F6F6F6]'
          }`}
        >
          Option 3
        </button>
        <button
          type="button"
          onClick={() => setActiveOption('option4')}
          className={`rounded-[2px] px-2.5 py-1.5 text-[11px] font-medium tracking-[0.04em] transition-colors sm:px-3.5 ${
            activeOption === 'option4'
              ? 'bg-[#000000] text-white'
              : 'text-[#333333] hover:bg-[#F6F6F6]'
          }`}
        >
          Option 4
        </button>
      </div>
    </MotionConfig>
  );
}
