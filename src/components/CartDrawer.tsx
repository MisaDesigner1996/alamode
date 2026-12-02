import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import type { ProductItem } from '../data/homepageData';

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.product.numericPrice * entry.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E6E4DC] bg-[#FCFCF9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6E4DC] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#1D1D1B]" strokeWidth={1.7} />
            <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#1D1D1B]">
              Boutique Bag ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#5C5A55] transition-colors hover:text-black"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-4 py-16 text-center">
              <ShoppingBag className="h-10 w-10 text-[#D4D1C7]" strokeWidth={1.25} />
              <p className="text-[14px] text-[#5C5A55]">
                Your boutique bag is currently empty.
              </p>
              <a
                href="#highlights"
                onClick={onClose}
                className="inline-flex h-[38px] items-center justify-center rounded-[4px] bg-[#000000] px-7 text-[12px] font-medium text-white transition-colors hover:bg-[#222222]"
              >
                Explore Collection
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#ECEAE2]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-[2px] bg-[#F5F4F0] p-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[11.5px] font-medium text-[#1D1D1B]">
                          {product.brand}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          className="text-[#8A8780] hover:text-black"
                          aria-label={`Remove ${product.name}`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 truncate text-[12px] text-[#6B6963]">
                        {product.name}
                      </p>
                      <p className="mt-1 text-[12px] font-medium text-[#1D1D1B] tabular-nums">
                        {product.priceBHD}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-3">
                      <div className="inline-flex items-center rounded-[3px] border border-[#DDDAD0]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="flex h-7 w-7 items-center justify-center text-[#1D1D1B] hover:bg-[#EFECE4]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="flex h-7 w-7 items-center justify-center text-[#1D1D1B] hover:bg-[#EFECE4]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-4 border-t border-[#E6E4DC] bg-[#F2F1EC] p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[12px] font-medium text-[#5C5A55]">
                Subtotal
              </span>
              <span className="font-semibold text-[#1D1D1B] tabular-nums">
                BHD {subtotal.toFixed(3)}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-[4px] bg-[#000000] py-3 text-[12px] font-medium text-white transition-colors hover:bg-[#222222]"
            >
              Secure Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
