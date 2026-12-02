import { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import SmoothReveal from '../SmoothReveal';
import { HoverAddToBagControl, ProductStatusBadge } from '../ProductCardControls';
import type { ProductItem } from '../../data/homepageData';

interface Option2CarouselProps {
  id: string;
  heading: string;
  ctaLabel: string;
  products: ProductItem[];
  showFullDetails?: boolean;
  onSelectProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
  onViewAll: () => void;
}

export function Option2ProductCarousel({
  id,
  heading,
  ctaLabel,
  products,
  showFullDetails = true,
  onSelectProduct,
  onAddToBag,
  onViewAll,
}: Option2CarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollNext = () => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.72;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: step, behavior: 'smooth' });
    }
  };

  return (
    <section id={id} className="w-full bg-white">
      <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-8 sm:py-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
          {/* Watch Pages Left Split Rail with exact A La Mode Heading & CTA */}
          <SmoothReveal className="w-full shrink-0 lg:w-[275px]">
            <h2 className="text-[20px] font-semibold uppercase leading-[1.2] tracking-[0.02em] text-[#1C1C1C] sm:text-[24px]">
              {heading}
            </h2>
            <button
              type="button"
              onClick={onViewAll}
              className="mt-4 inline-flex h-[38px] min-w-[195px] items-center justify-center rounded-[3px] bg-[#000000] px-5 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222] sm:mt-5 sm:h-[40px] sm:w-[225px]"
            >
              {ctaLabel} &rarr;
            </button>
          </SmoothReveal>

          {/* Right Scrollable 4-Card Track + Square Dark Arrow Button */}
          <div className="relative min-w-0 flex-1">
            <div
              ref={trackRef}
              className="no-scrollbar flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pr-8 pb-1 sm:gap-5 sm:pr-2"
            >
              {products.map((product, idx) => {
                const isOutOfStock = product.badge === 'OUT OF STOCK';
                return (
                  <div
                    key={product.id}
                    className="group relative w-[58%] shrink-0 snap-start text-center sm:w-[31%] lg:w-[calc(25%-15px)]"
                  >
                    <div className="relative aspect-[305/360] w-full border border-[#F0F0F0] bg-white">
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
                          isCutout={product.isStudioCutout}
                          delay={Math.min(idx * 0.05, 0.25)}
                          containerClassName="h-full w-full bg-white"
                          className={`${
                            product.isStudioCutout ? 'object-contain p-3' : 'object-cover'
                          } ${isOutOfStock ? 'opacity-65 grayscale-[25%]' : ''}`}
                        />
                      </button>

                      <HoverAddToBagControl product={product} onAddToBag={onAddToBag} />
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-3 block w-full text-center"
                    >
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#1C1C1C]">
                        {product.brand}
                      </p>
                      {showFullDetails && (
                        <>
                          <p className="mt-0.5 line-clamp-1 text-[12px] font-normal leading-[1.4] text-[#4A4A4A]">
                            {product.name}
                          </p>
                          <p className="mt-1 text-[11px] font-semibold text-[#1C1C1C] tabular-nums">
                            {product.priceBHD}{' '}
                            {product.originalPriceBHD && (
                              <span className="ml-1 text-[10px] font-normal text-[#8A8A8A] line-through">
                                {product.originalPriceBHD}
                              </span>
                            )}
                          </p>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={scrollNext}
              aria-label={`Next items in ${heading}`}
              className="absolute right-0 top-[40%] z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-[#000000] text-white transition-colors hover:bg-[#222222]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="mt-8 border-b border-[#E6E6E6] sm:mt-12" />
      </div>
    </section>
  );
}
