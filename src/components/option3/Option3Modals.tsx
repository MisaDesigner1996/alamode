import { useEffect, useState } from 'react';
import { Heart, Search, ShoppingBag, X } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import { HoverAddToBagControl, ProductStatusBadge } from '../ProductCardControls';
import { ALL_CATALOG_ITEMS, type ProductItem } from '../../data/homepageData';

interface Option3ProductModalProps {
  product: ProductItem | null;
  wishlisted: boolean;
  serifHeadings?: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (product: ProductItem) => void;
}

export function Option3ProductModal({
  product,
  wishlisted,
  serifHeadings = false,
  onClose,
  onToggleWishlist,
  onAddToBag,
}: Option3ProductModalProps) {
  if (!product) return null;
  const isOutOfStock = product.badge === 'OUT OF STOCK';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/55" onClick={onClose} />
      <div className="relative z-10 grid w-full max-w-[800px] grid-cols-1 overflow-hidden rounded-[4px] bg-white shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 p-1.5 text-[#555555] hover:text-[#222222]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-[#F6F6F6] p-8 md:rounded-l-[4px]">
          <ProductStatusBadge badge={product.badge} />
          <img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            className={`max-h-full max-w-full ${
              product.isStudioCutout
                ? 'object-contain mix-blend-multiply'
                : 'h-full w-full object-cover'
            } ${isOutOfStock ? 'opacity-65 grayscale-[25%]' : ''}`}
          />
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-9">
          <div>
            <p className="text-[11px] uppercase tracking-[0.06em] text-[#757575]">
              {product.category}
            </p>
            <h3
              className={`mt-1 text-[18px] uppercase tracking-[0.02em] text-[#222222] ${
                serifHeadings ? 'font-mo-serif font-normal' : 'font-bold'
              }`}
            >
              {product.brand}
            </h3>
            <p className="mt-0.5 text-[15px] text-[#444444]">{product.name}</p>
            <p className="mt-3 text-[16px] font-medium text-[#222222] tabular-nums">
              {product.priceBHD}
              {product.originalPriceBHD && (
                <span className="ml-2 text-[13px] text-[#757575] line-through">
                  {product.originalPriceBHD}
                </span>
              )}
            </p>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#444444]">
              {product.description}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-[#E5E5E5] pt-4 text-[12px] text-[#555555]">
              {product.specs.map((spec) => (
                <li key={spec}>&middot; {spec}</li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex gap-3">
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={() => {
                if (isOutOfStock) return;
                onAddToBag(product);
                onClose();
              }}
              className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[4px] px-5 text-[13px] font-medium transition-colors ${
                isOutOfStock
                  ? 'cursor-not-allowed border border-[#DFDDD5] bg-[#F2F1EC] text-[#75736C]'
                  : 'bg-[#000000] text-white hover:bg-[#222222]'
              }`}
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
              {isOutOfStock ? 'Out of Stock' : 'Add to Bag'}
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label="Toggle saved item"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-[4px] border transition-colors ${
                wishlisted
                  ? 'border-[#000000] bg-[#000000] text-white'
                  : 'border-[#D4D4D4] text-[#222222] hover:border-[#000000]'
              }`}
            >
              <Heart
                className="h-4 w-4"
                strokeWidth={1.6}
                fill={wishlisted ? 'currentColor' : 'none'}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface Option3CatalogModalProps {
  open: boolean;
  initialMode: 'all' | 'search' | 'wishlist';
  initialQuery?: string;
  wishlistIds: string[];
  serifHeadings?: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
}

export function Option3CatalogModal({
  open,
  initialMode,
  initialQuery = '',
  wishlistIds,
  serifHeadings = false,
  onClose,
  onSelectProduct,
  onAddToBag,
}: Option3CatalogModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
    }
  }, [open, initialQuery]);

  if (!open) return null;

  const categories = ['ALL', 'Watches', 'Fragrances', 'Accessories'];

  const filtered = ALL_CATALOG_ITEMS.filter((item) => {
    if (initialMode === 'wishlist' && !wishlistIds.includes(item.id)) return false;
    if (activeCategory !== 'ALL' && item.category !== activeCategory) return false;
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
      <div className="relative z-10 w-full max-w-[1080px] rounded-[4px] bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
          <h3
            className={`text-[18px] uppercase tracking-[0.03em] text-[#222222] ${
              serifHeadings ? 'font-mo-serif font-normal' : 'font-medium'
            }`}
          >
            {initialMode === 'wishlist'
              ? 'SAVED PIECES'
              : initialMode === 'search'
                ? 'SEARCH A LA MODE'
                : 'ALL PRODUCTS'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close catalog"
            className="p-1.5 text-[#555555] hover:text-[#222222]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#757575]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Aigner, Roberto Cavalli, Rabanne..."
              className="h-10 w-full rounded-[4px] border border-[#D4D4D4] pl-10 pr-4 text-[13px] text-[#222222] focus:border-[#222222] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-[4px] px-3.5 py-1.5 text-[11.5px] font-medium uppercase tracking-[0.05em] transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#000000] text-white'
                    : 'border border-[#D4D4D4] text-[#444444] hover:border-[#000000]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-14 text-center text-[15px] text-[#757575]">
            No matching products found.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {filtered.map((item) => {
              const isOutOfStock = item.badge === 'OUT OF STOCK';
              return (
                <div key={item.id} className="group text-left">
                  <div className="relative aspect-[305/375] w-full overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#F6F6F6]">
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
                        containerClassName="h-full w-full bg-[#F6F6F6]"
                        className={`${
                          item.isStudioCutout
                            ? 'object-contain p-4 mix-blend-multiply'
                            : 'object-cover'
                        } ${isOutOfStock ? 'opacity-65 grayscale-[25%]' : ''}`}
                      />
                    </button>

                    <HoverAddToBagControl product={item} onAddToBag={onAddToBag} />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(item);
                    }}
                    className="mt-2.5 block w-full text-left"
                  >
                    <p className="text-[13px] font-bold uppercase tracking-[0.02em] text-[#222222]">
                      {item.brand}
                    </p>
                    <p className="line-clamp-1 text-[13px] text-[#444444]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[13px] text-[#222222] tabular-nums">
                      {item.priceBHD}
                      {item.originalPriceBHD && (
                        <span className="ml-2 text-[12px] text-[#757575] line-through">
                          {item.originalPriceBHD}
                        </span>
                      )}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
