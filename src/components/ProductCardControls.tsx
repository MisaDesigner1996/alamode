import { useEffect, useRef, useState } from 'react';
import { Check, Plus, ShoppingBag } from 'lucide-react';
import type { ProductItem } from '../data/homepageData';

interface ProductStatusBadgeProps {
  badge?: ProductItem['badge'];
}

export function ProductStatusBadge({ badge }: ProductStatusBadgeProps) {
  if (!badge) return null;

  if (badge === 'SALE') {
    return (
      <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 inline-flex items-center rounded-[2px] bg-[#000000] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white shadow-xs">
        SALE
      </span>
    );
  }

  if (badge === 'OUT OF STOCK') {
    return (
      <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 inline-flex items-center rounded-[2px] border border-[#D4D1C7] bg-[#F2F1EC]/95 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.09em] text-[#4A4842] backdrop-blur-[2px]">
        OUT OF STOCK
      </span>
    );
  }

  return (
    <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 inline-flex items-center rounded-[2px] bg-[#000000] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white">
      {badge}
    </span>
  );
}

interface HoverAddToBagControlProps {
  product: ProductItem;
  onAddToBag: (product: ProductItem) => void;
  compact?: boolean;
}

export function HoverAddToBagControl({
  product,
  onAddToBag,
  compact = false,
}: HoverAddToBagControlProps) {
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const isOutOfStock = product.badge === 'OUT OF STOCK';

  if (isOutOfStock) {
    return (
      <span
        aria-label={`${product.name} is out of stock`}
        className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 inline-flex h-8 items-center rounded-[3px] border border-[#D4D1C7] bg-white/95 px-2.5 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#6E6C66] opacity-0 transition-all duration-200 group-hover:opacity-100"
      >
        Out of Stock
      </span>
    );
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onAddToBag(product);
    setJustAdded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1400);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Add ${product.brand} ${product.name} to bag`}
      title={justAdded ? 'Added to bag' : 'Add to bag'}
      className={`absolute bottom-2.5 right-2.5 z-10 inline-flex items-center justify-center gap-1.5 rounded-[3px] bg-[#000000] text-white shadow-md transition-all duration-200 hover:bg-[#222222] active:scale-[0.97] focus-visible:opacity-100 focus-visible:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000] ${
        justAdded
          ? 'opacity-100 translate-y-0'
          : 'opacity-100 sm:translate-y-1.5 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100'
      } ${compact ? 'h-8 px-2.5 text-[9.5px]' : 'h-9 px-2.5 sm:px-3 text-[10px]'} font-semibold uppercase tracking-[0.08em] whitespace-nowrap`}
    >
      {justAdded ? (
        <>
          <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
          <span className={compact ? 'hidden sm:inline' : 'hidden sm:inline'}>
            Added
          </span>
        </>
      ) : (
        <>
          <span className="relative inline-flex items-center">
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
            <Plus
              className=" -ml-1 -mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#000000]"
              strokeWidth={2.6}
            />
          </span>
          <span className={compact ? 'hidden xl:inline' : 'hidden sm:inline'}>
            Add to Bag
          </span>
        </>
      )}
    </button>
  );
}
