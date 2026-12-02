import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedImage from './AnimatedImage';
import SmoothReveal from './SmoothReveal';
import { HoverAddToBagControl, ProductStatusBadge } from './ProductCardControls';
import type { ProductItem } from '../data/homepageData';

interface ProductShelfSectionProps {
  id: string;
  heading: string;
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
  onViewAll: () => void;
}

export default function ProductShelfSection({
  id,
  heading,
  products,
  onSelectProduct,
  onAddToBag,
  onViewAll,
}: ProductShelfSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.65, behavior: 'smooth' });
  };

  return (
    <section id={id} className="w-full bg-[#FCFCF9]">
      <div className="mx-auto max-w-[1360px] px-4 py-9 sm:px-8 sm:py-12">
        <SmoothReveal className="flex items-center justify-between gap-4">
          <h2 className="font-display text-[20px] font-normal tracking-[0.04em] text-[#1D1D1B] sm:text-[26px]">
            {heading}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label={`Previous ${heading}`}
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#DFDDD5] bg-white text-[#1D1D1B] transition-colors hover:bg-[#F2F1EC]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label={`Next ${heading}`}
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#DFDDD5] bg-white text-[#1D1D1B] transition-colors hover:bg-[#F2F1EC]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </SmoothReveal>

        <div
          ref={trackRef}
          className="no-scrollbar mt-5 flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 sm:mt-7 sm:gap-5"
        >
          {products.map((product, index) => {
            const isOutOfStock = product.badge === 'OUT OF STOCK';
            return (
              <div
                key={product.id}
                className="group relative w-[58%] shrink-0 snap-start text-center sm:w-[31%] lg:w-[calc(20%-16px)]"
              >
                <div className="relative aspect-[305/392] w-full rounded-[2px] border border-[#EEECE5] bg-white">
                  <ProductStatusBadge badge={product.badge} />

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`View ${product.brand} ${product.name}`}
                    className="block h-full w-full"
                  >
                    <AnimatedImage
                      src={product.image}
                      alt={`${product.brand} ${product.name}`}
                      isCutout
                      delay={Math.min(index * 0.05, 0.25)}
                      containerClassName="h-full w-full bg-white"
                      className={`object-contain p-3 ${
                        isOutOfStock ? 'opacity-65 grayscale-[25%]' : ''
                      }`}
                    />
                  </button>

                  <HoverAddToBagControl product={product} onAddToBag={onAddToBag} />
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="mt-3 block w-full text-center"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1D1D1B]">
                    {product.brand}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] text-[#5C5A55]">
                    {product.name}
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-[#1D1D1B] tabular-nums">
                    {product.priceBHD}{' '}
                    {product.originalPriceBHD && (
                      <span className="ml-1 text-[11px] text-[#8E8B82] line-through">
                        {product.originalPriceBHD}
                      </span>
                    )}
                  </p>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex h-[40px] items-center justify-center rounded-[4px] bg-[#000000] px-8 text-[11.5px] font-medium tracking-[0.09em] text-white transition-colors hover:bg-[#222222]"
          >
            VIEW ALL PRODUCTS &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
