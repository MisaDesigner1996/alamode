import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import SmoothReveal from '../SmoothReveal';
import { HoverAddToBagControl, ProductStatusBadge } from '../ProductCardControls';
import { WATCHES_CATEGORY_CONTENT, type ProductItem } from '../../data/homepageData';

interface Option4ProductCarouselProps {
  id: string;
  heading: string;
  ctaLabel: string;
  products: ProductItem[];
  wishlistIds: string[];
  showCollectionTag?: string;
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
  onViewAll: () => void;
}

export function Option4ProductCarousel({
  id,
  heading,
  ctaLabel,
  products,
  wishlistIds,
  showCollectionTag,
  onToggleWishlist,
  onSelectProduct,
  onAddToBag,
  onViewAll,
}: Option4ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section id={id} className="w-full bg-white py-8 sm:py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* Centered Moda Operandi Serif Section Heading + Underlined Sub-Link */}
        <SmoothReveal className="text-center">
          <h2 className="font-mo-serif text-[20px] font-normal uppercase tracking-[0.06em] text-[#1C1C1C] sm:text-[26px]">
            {heading}
          </h2>
          <button
            type="button"
            onClick={onViewAll}
            className="mt-2 inline-block text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#1C1C1C] underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            {ctaLabel}
          </button>
        </SmoothReveal>

        {/* 6-Column Horizontal Carousel with Desktop Circular Arrows & Mobile Controls */}
        <div className="relative mt-6 sm:mt-8">
          <div className="mb-3 flex items-center justify-end gap-2 md:hidden">
            <button
              type="button"
              onClick={() => scrollTrack('left')}
              aria-label={`Previous ${heading}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCDCDC] bg-white text-[#1C1C1C] transition-colors hover:border-[#000000]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('right')}
              aria-label={`Next ${heading}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCDCDC] bg-white text-[#1C1C1C] transition-colors hover:border-[#000000]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => scrollTrack('left')}
            aria-label={`Previous ${heading}`}
            className="absolute -left-2 top-[38%] z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCDCDC] bg-white text-[#1C1C1C] shadow-xs transition-colors hover:border-[#1C1C1C] md:flex"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>

          <div
            ref={trackRef}
            className="no-scrollbar flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory px-1 pb-1 sm:gap-4"
          >
            {products.map((product, idx) => {
              const wishlisted = wishlistIds.includes(product.id);
              const isOutOfStock = product.badge === 'OUT OF STOCK';
              return (
                <div
                  key={product.id}
                  className="group relative flex w-[58%] shrink-0 snap-start flex-col items-center text-center sm:w-[31%] lg:w-[calc(16.666%-13.5px)]"
                >
                  <div className="relative aspect-[305/392] w-full bg-[#FBFBFB]">
                    <ProductStatusBadge badge={product.badge} />

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={wishlisted ? 'Remove saved item' : 'Save item'}
                      className="absolute right-2 top-2 z-10 p-1.5 text-[#1C1C1C] transition-transform hover:scale-110"
                    >
                      <Heart
                        className="h-4 w-4"
                        strokeWidth={1.4}
                        fill={wishlisted ? '#1C1C1C' : 'none'}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block h-full w-full"
                    >
                      <AnimatedImage
                        src={product.image}
                        alt={`${product.brand} ${product.name}`}
                        isCutout={product.isStudioCutout}
                        delay={Math.min(idx * 0.04, 0.24)}
                        containerClassName="h-full w-full bg-[#FBFBFB]"
                        className={`${
                          product.isStudioCutout
                            ? 'object-contain p-3 mix-blend-multiply'
                            : 'object-cover'
                        } ${isOutOfStock ? 'opacity-65 grayscale-[25%]' : ''}`}
                      />
                    </button>

                    <HoverAddToBagControl
                      product={product}
                      onAddToBag={onAddToBag}
                      compact
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="mt-3 flex flex-1 flex-col items-center px-1 text-center"
                  >
                    <p
                      className={`text-[10px] font-medium uppercase tracking-[0.06em] ${
                        product.badge === 'SALE'
                          ? 'font-semibold text-[#000000]'
                          : product.badge === 'OUT OF STOCK'
                            ? 'font-semibold text-[#6E6C66]'
                            : 'text-[#666666]'
                      }`}
                    >
                      {product.badge ? product.badge : 'New Arrival'}
                    </p>
                    <p className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#1C1C1C]">
                      {product.brand}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-[1.35] text-[#444444]">
                      {product.name}
                    </p>
                    <p className="mt-1.5 text-[11.5px] font-medium text-[#1C1C1C] tabular-nums">
                      {product.priceBHD}
                      {product.originalPriceBHD && (
                        <span className="ml-1.5 text-[10px] font-normal text-[#888888] line-through">
                          {product.originalPriceBHD}
                        </span>
                      )}
                    </p>

                    {showCollectionTag && (
                      <span className="mt-3 inline-block border border-[#D8D8D8] px-3 py-1 text-[9px] uppercase tracking-[0.1em] text-[#555555]">
                        {showCollectionTag}
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollTrack('right')}
            aria-label={`Next ${heading}`}
            className="absolute -right-2 top-[38%] z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCDCDC] bg-white text-[#1C1C1C] shadow-xs transition-colors hover:border-[#1C1C1C] md:flex"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}

interface Option4ArchedShowcaseProps {
  onViewAll: () => void;
}

const ARCHED_CARDS = [
  {
    id: 'arch-1',
    kicker: 'NEW COLLECTION',
    title: WATCHES_CATEGORY_CONTENT.subImages[0].brand,
    image: WATCHES_CATEGORY_CONTENT.subImages[0].image,
  },
  {
    id: 'arch-2',
    kicker: 'SWISS HERITAGE',
    title: WATCHES_CATEGORY_CONTENT.subImages[1].brand,
    image: WATCHES_CATEGORY_CONTENT.subImages[1].image,
  },
  {
    id: 'arch-3',
    kicker: 'PARIS EDITION',
    title: WATCHES_CATEGORY_CONTENT.subImages[2].brand,
    image: WATCHES_CATEGORY_CONTENT.subImages[2].image,
  },
  {
    id: 'arch-4',
    kicker: 'TIMEPIECES',
    title: 'AIGNER',
    image: '/src/assets/images/watch_aigner_editorial_1796163283977.jpg',
  },
  {
    id: 'arch-5',
    kicker: 'LADIES COLLECTION',
    title: 'ROBERTO CAVALLI',
    image: '/src/assets/images/watch_cavalli_editorial_1796163529223.jpg',
  },
  {
    id: 'arch-6',
    kicker: 'SIGNATURE',
    title: 'FERRÉ MILANO',
    image: '/src/assets/images/watch_ferre_editorial_1796163530629.jpg',
  },
];

export function Option4ArchedShowcaseCarousel({
  onViewAll,
}: Option4ArchedShowcaseProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -el.clientWidth * 0.65 : el.clientWidth * 0.65,
      behavior: 'smooth',
    });
  };

  return (
    <section id="o4-watches-section" className="w-full bg-white py-8 sm:py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <SmoothReveal className="text-center">
          <h2 className="font-mo-serif text-[20px] font-normal uppercase tracking-[0.06em] text-[#1C1C1C] sm:text-[26px]">
            {WATCHES_CATEGORY_CONTENT.eyebrow} {WATCHES_CATEGORY_CONTENT.title}
          </h2>
          <button
            type="button"
            onClick={onViewAll}
            className="mt-2 inline-block text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#1C1C1C] underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            {WATCHES_CATEGORY_CONTENT.ctaLabel}
          </button>
        </SmoothReveal>

        {/* Alternating Arch & Rectangular Portrait Cards matching Moda Operandi's WHAT'S NEXT */}
        <div className="relative mt-6 sm:mt-8">
          <div className="mb-3 flex items-center justify-end gap-2 md:hidden">
            <button
              type="button"
              onClick={() => scrollTrack('left')}
              aria-label="Previous featured watches"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCDCDC] bg-white text-[#1C1C1C] transition-colors hover:border-[#000000]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('right')}
              aria-label="Next featured watches"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCDCDC] bg-white text-[#1C1C1C] transition-colors hover:border-[#000000]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => scrollTrack('left')}
            aria-label="Previous featured watches"
            className="absolute -left-2 top-[42%] z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCDCDC] bg-white text-[#1C1C1C] shadow-xs transition-colors hover:border-[#1C1C1C] md:flex"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>

          <div
            ref={trackRef}
            className="no-scrollbar flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory px-1 pb-1 sm:gap-4"
          >
            {ARCHED_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={onViewAll}
                className="group flex w-[58%] shrink-0 snap-start flex-col items-center text-center sm:w-[31%] lg:w-[calc(16.666%-13.5px)]"
              >
                <AnimatedImage
                  src={card.image}
                  alt={card.title}
                  delay={idx * 0.05}
                  containerClassName="aspect-[3/4.1] w-full rounded-none border border-[#EAEAEA] bg-[#F7F7F7]"
                  className="object-cover"
                />
                <p className="mt-3 text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#777777]">
                  {card.kicker}
                </p>
                <p className="font-mo-serif mt-1 text-[16px] uppercase tracking-[0.04em] text-[#1C1C1C]">
                  {card.title}
                </p>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTrack('right')}
            aria-label="Next featured watches"
            className="absolute -right-2 top-[42%] z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCDCDC] bg-white text-[#1C1C1C] shadow-xs transition-colors hover:border-[#1C1C1C] md:flex"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
