import { useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import AnimatedImage from './AnimatedImage';
import { HoverAddToBagControl, ProductStatusBadge } from './ProductCardControls';
import { ALL_CATALOG_ITEMS, type ProductItem } from '../data/homepageData';

interface ProductQuickModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToBag: (product: ProductItem) => void;
}

export function ProductQuickModal({
  product,
  onClose,
  onAddToBag,
}: ProductQuickModalProps) {
  if (!product) return null;
  const isOutOfStock = product.badge === 'OUT OF STOCK';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/55" onClick={onClose} />
      <div className="relative z-10 grid w-full max-w-[780px] grid-cols-1 overflow-hidden rounded-[4px] bg-[#FCFCF9] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 p-1.5 text-[#5C5A55] hover:text-black"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative flex aspect-square items-center justify-center bg-[#F5F4F0] p-8">
          <ProductStatusBadge badge={product.badge} />
          <img
            src={product.image}
            alt={product.name}
            className={`max-h-full max-w-full ${
              product.isStudioCutout
                ? 'object-contain mix-blend-multiply'
                : 'h-full w-full object-cover'
            } ${isOutOfStock ? 'opacity-65 grayscale-[25%]' : ''}`}
          />
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-9">
          <div>
            <p className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#6E6C66]">
              {product.category}
            </p>
            <h3 className="font-display mt-1.5 text-[22px] text-[#1D1D1B]">
              {product.brand}
            </h3>
            <p className="mt-1 text-[14px] text-[#53514C]">{product.name}</p>
            <p className="mt-3 text-[15px] font-semibold text-[#1D1D1B] tabular-nums">
              {product.priceBHD}
              {product.originalPriceBHD && (
                <span className="ml-2 text-[13px] font-normal text-[#8E8B82] line-through">
                  {product.originalPriceBHD}
                </span>
              )}
            </p>
            <p className="mt-4 text-[13.5px] leading-[1.6] text-[#5C5A55]">
              {product.description}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-[#E6E4DC] pt-4 text-[11.5px] text-[#6B6963]">
              {product.specs.map((spec) => (
                <li key={spec}>&middot; {spec}</li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => {
              if (isOutOfStock) return;
              onAddToBag(product);
              onClose();
            }}
            className={`mt-7 inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-[4px] px-5 text-[12px] font-medium transition-colors ${
              isOutOfStock
                ? 'cursor-not-allowed border border-[#DFDDD5] bg-[#F2F1EC] text-[#75736C]'
                : 'bg-[#000000] text-white hover:bg-[#222222]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
            {isOutOfStock ? 'Out of Stock' : 'Add to Bag'}
          </button>
        </div>
      </div>
    </div>
  );
}

interface CatalogModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
}

export function CatalogModal({
  open,
  onClose,
  onSelectProduct,
  onAddToBag,
}: CatalogModalProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  if (!open) return null;

  const categories = ['All', 'Watches', 'Fragrances', 'Accessories', 'Traditional Wear'];
  const filtered = ALL_CATALOG_ITEMS.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.brand.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:py-10">
      <div className="fixed inset-0 bg-black/55" onClick={onClose} />
      <div className="relative z-10 w-full max-w-[1040px] rounded-[4px] bg-[#FCFCF9] p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between border-b border-[#E6E4DC] pb-4">
          <h3 className="font-display text-[22px] text-[#1D1D1B]">
            A La Mode Products
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close catalog"
            className="p-1.5 text-[#5C5A55] hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8780]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Aigner, Roberto Cavalli, Rabanne..."
              className="h-10 w-full rounded-[4px] border border-[#DDDAD0] bg-white pl-10 pr-4 text-[13px] text-[#1D1D1B] focus:border-[#000000] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-[4px] px-3 py-1.5 text-[11.5px] font-medium transition-colors ${
                  category === cat
                    ? 'bg-[#000000] text-white'
                    : 'border border-[#DDDAD0] bg-white text-[#53514C] hover:border-[#000000]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {filtered.map((item) => {
            const isOutOfStock = item.badge === 'OUT OF STOCK';
            return (
              <div key={item.id} className="group text-left">
                <div className="relative aspect-[305/392] w-full rounded-[2px] border border-[#EEECE5] bg-white">
                  <ProductStatusBadge badge={item.badge} />

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(item);
                    }}
                    aria-label={`View ${item.brand} ${item.name}`}
                    className="block h-full w-full"
                  >
                    <AnimatedImage
                      src={item.image}
                      alt={item.name}
                      isCutout={item.isStudioCutout}
                      containerClassName="h-full w-full bg-white"
                      className={`${
                        item.isStudioCutout ? 'object-contain p-3' : 'object-cover'
                      } ${isOutOfStock ? 'opacity-65 grayscale-[25%]' : ''}`}
                    />
                  </button>

                  <HoverAddToBagControl
                    product={item}
                    onAddToBag={onAddToBag}
                    compact
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(item);
                  }}
                  className="mt-2.5 block w-full text-left"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#1D1D1B]">
                    {item.brand}
                  </p>
                  <p className="truncate text-[11.5px] text-[#6B6963]">{item.name}</p>
                  <p className="mt-1 text-[11.5px] font-medium text-[#1D1D1B] tabular-nums">
                    {item.priceBHD}
                    {item.originalPriceBHD && (
                      <span className="ml-1 text-[10.5px] font-normal text-[#8E8B82] line-through">
                        {item.originalPriceBHD}
                      </span>
                    )}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
