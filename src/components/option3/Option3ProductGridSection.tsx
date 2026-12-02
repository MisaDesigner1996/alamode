import { Heart } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import SmoothReveal from '../SmoothReveal';
import { HoverAddToBagControl, ProductStatusBadge } from '../ProductCardControls';
import type { ProductItem } from '../../data/homepageData';

interface Option3ProductGridSectionProps {
  id: string;
  heading: string;
  ctaLabel: string;
  products: ProductItem[];
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
  onViewAll: () => void;
}

export default function Option3ProductGridSection({
  id,
  heading,
  ctaLabel,
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onAddToBag,
  onViewAll,
}: Option3ProductGridSectionProps) {
  return (
    <section id={id} className="w-full bg-white py-7 sm:py-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Farfetch Header Row: Left Title + Top-Right Bordered Action Button */}
        <SmoothReveal className="flex items-center justify-between gap-3">
          <h2 className="text-[18px] font-medium uppercase tracking-[0.03em] text-[#222222] sm:text-[22px]">
            {heading}
          </h2>
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex h-8 shrink-0 items-center justify-center rounded-[4px] bg-[#000000] px-3.5 text-[11.5px] font-medium uppercase tracking-[0.05em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222] sm:h-9 sm:px-4 sm:text-[12px]"
          >
            {ctaLabel}
          </button>
        </SmoothReveal>

        {/* Horizontal Scroller on Mobile/Tablet + Farfetch 4-Column Desktop Grid */}
        <div className="no-scrollbar mt-5 flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 sm:gap-5 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {products.map((product, idx) => {
            const wishlisted = wishlistIds.includes(product.id);
            const isOutOfStock = product.badge === 'OUT OF STOCK';
            return (
              <div
                key={product.id}
                className="group flex w-[58%] shrink-0 snap-start flex-col text-left sm:w-[38%] lg:w-auto"
              >
                <div className="relative aspect-[305/375] w-full overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#F6F6F6]">
                  <ProductStatusBadge badge={product.badge} />

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      wishlisted ? 'Remove from saved pieces' : 'Save piece'
                    }
                    className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center text-[#222222] transition-transform hover:scale-110"
                  >
                    <Heart
                      className="h-[17px] w-[17px]"
                      strokeWidth={1.6}
                      fill={wishlisted ? '#222222' : 'none'}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block h-full w-full text-left"
                  >
                    <AnimatedImage
                      src={product.image}
                      alt={`${product.brand} ${product.name}`}
                      isCutout={product.isStudioCutout}
                      delay={Math.min(idx * 0.04, 0.25)}
                      containerClassName="h-full w-full bg-[#F6F6F6]"
                      className={`${
                        product.isStudioCutout
                          ? 'object-contain p-5 mix-blend-multiply'
                          : 'object-cover'
                      } ${isOutOfStock ? 'opacity-65 grayscale-[25%]' : ''}`}
                    />
                  </button>

                  <HoverAddToBagControl product={product} onAddToBag={onAddToBag} />
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="mt-3 text-left"
                >
                  <p
                    className={`text-[11px] uppercase tracking-[0.05em] ${
                      product.badge === 'SALE'
                        ? 'font-semibold text-[#000000]'
                        : product.badge === 'OUT OF STOCK'
                          ? 'font-semibold text-[#6E6C66]'
                          : 'text-[#757575]'
                    }`}
                  >
                    {product.badge ? product.badge : product.category}
                  </p>
                  <p className="mt-0.5 text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#222222]">
                    {product.brand}
                  </p>
                  <p className="line-clamp-1 text-[14px] text-[#222222]">
                    {product.name}
                  </p>
                  <p className="mt-2 text-[14px] text-[#222222] tabular-nums">
                    {product.priceBHD}
                    {product.originalPriceBHD && (
                      <span className="ml-2 text-[12px] text-[#757575] line-through">
                        {product.originalPriceBHD}
                      </span>
                    )}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
