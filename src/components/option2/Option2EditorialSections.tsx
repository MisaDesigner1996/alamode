import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Headphones, Lock, ThumbsUp, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import AnimatedImage from '../AnimatedImage';
import BrandMarqueeSlider from '../BrandMarqueeSlider';
import SmoothReveal from '../SmoothReveal';
import { HoverAddToBagControl, ProductStatusBadge } from '../ProductCardControls';
import {
  ACCESSORIES_CATEGORY_CONTENT,
  ACCESSORIES_ITEMS,
  STORES_INTRO,
  TRADITIONAL_CATEGORY_CONTENT,
  WATCHES_CATEGORY_CONTENT,
  type ProductItem,
} from '../../data/homepageData';

const badgeIcons = {
  shipping: Truck,
  checkout: Lock,
  service: Headphones,
  guarantee: ThumbsUp,
};

export function Option2StoresNavyBand() {
  return (
    <section id="o2-stores-intro" className="my-4 w-full bg-[#000000]">
      <div className="relative mx-auto max-w-[1320px] px-4 py-10 text-center sm:px-8 sm:py-14">
        <SmoothReveal className="mx-auto max-w-[740px]">
          <h2 className="text-[21px] font-semibold uppercase tracking-[0.04em] text-white sm:text-[28px]">
            {STORES_INTRO.heading}
          </h2>
          <p className="mt-3 text-[13.5px] font-normal leading-[1.65] text-white/85 sm:mt-4 sm:text-[14.5px]">
            {STORES_INTRO.body}
          </p>
          <a
            href="#o2-our-brands"
            className="mt-6 inline-flex h-[40px] min-w-[230px] items-center justify-center rounded-[3px] border border-white/45 bg-[#000000] px-8 text-[11px] font-semibold uppercase tracking-[0.11em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1C1C1C]"
          >
            {STORES_INTRO.ctaLabel}
          </a>
        </SmoothReveal>

        <div className="mx-auto mt-10 grid max-w-[840px] grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
          {STORES_INTRO.badges.map((badge, idx) => {
            const Icon = badgeIcons[badge.id as keyof typeof badgeIcons];
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center gap-2 text-center text-white"
              >
                <Icon className="h-5 w-5 text-white/90" strokeWidth={1.6} />
                <span className="whitespace-pre-line text-[10.5px] font-medium uppercase tracking-[0.08em] text-white/90">
                  {badge.title}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface Option2CategoryProps {
  onSelectProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
  onViewAll: () => void;
}

function Option2AccessoriesTwoRowSlider({
  items,
  onSelectProduct,
  onAddToBag,
}: {
  items: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByDirection = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.76, 260);
    if (dir === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (dir === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative mt-9">
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByDirection(-1)}
          aria-label="Previous accessories"
          className={`flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#000000] transition-colors ${
            canScrollPrev
              ? 'bg-[#000000] text-white hover:bg-[#222222]'
              : 'bg-white text-[#000000] hover:bg-[#F5F5F5]'
          }`}
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => scrollByDirection(1)}
          aria-label="Next accessories"
          className={`flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#000000] transition-colors ${
            canScrollNext
              ? 'bg-[#000000] text-white hover:bg-[#222222]'
              : 'bg-white text-[#000000] hover:bg-[#F5F5F5]'
          }`}
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>

      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="no-scrollbar grid grid-flow-col grid-rows-1 auto-cols-[58%] gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 sm:grid-rows-2 sm:auto-cols-[calc(33.333%-13.33px)] sm:gap-5 lg:auto-cols-[calc(25%-15px)]"
      >
        {items.map((item) => {
          const isOutOfStock = item.badge === 'OUT OF STOCK';
          return (
            <div key={item.id} className="group snap-start text-center">
              <div className="relative aspect-[305/392] w-full border border-[#F0F0F0] bg-white">
                <ProductStatusBadge badge={item.badge} />

                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  aria-label={`View ${item.brand} ${item.name}`}
                  className="block h-full w-full"
                >
                  <AnimatedImage
                    src={item.image}
                    alt={item.name}
                    isCutout
                    alwaysVisible
                    containerClassName="h-full w-full bg-white"
                    className={`object-contain p-2.5 ${
                      isOutOfStock ? 'opacity-65 grayscale-[25%]' : ''
                    }`}
                  />
                </button>

                <HoverAddToBagControl product={item} onAddToBag={onAddToBag} />
              </div>

              <button
                type="button"
                onClick={() => onSelectProduct(item)}
                className="mt-2.5 block w-full text-center"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.07em] text-[#1C1C1C]">
                  {item.brand}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11.5px] font-normal text-[#4A4A4A]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#1C1C1C] tabular-nums">
                  {item.priceBHD}
                  {item.originalPriceBHD && (
                    <span className="ml-1 text-[10px] font-normal text-[#8A8A8A] line-through">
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
  );
}

export function Option2CategorySections({
  onSelectProduct,
  onAddToBag,
  onViewAll,
}: Option2CategoryProps) {
  return (
    <>
      {/* WATCHES in Watch Pages Asymmetric 7/5 Split + 3-Col Subgallery */}
      <section id="o2-watches-section" className="w-full bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <SmoothReveal className="md:col-span-5">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#666666]">
                {WATCHES_CATEGORY_CONTENT.eyebrow}
              </p>
              <h2 className="mt-1.5 text-[24px] font-semibold uppercase tracking-[0.03em] text-[#1C1C1C]">
                {WATCHES_CATEGORY_CONTENT.title}
              </h2>
              <p className="mt-3 text-[13.5px] font-normal leading-[1.65] text-[#444444]">
                {WATCHES_CATEGORY_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={onViewAll}
                className="mt-5 inline-flex h-[38px] items-center justify-center rounded-[3px] bg-[#000000] px-7 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222]"
              >
                {WATCHES_CATEGORY_CONTENT.ctaLabel} &rsaquo;
              </button>
            </SmoothReveal>

            <div className="md:col-span-7">
              <AnimatedImage
                src={WATCHES_CATEGORY_CONTENT.mainImage}
                alt="Watches Showcase"
                ambientDrift
                containerClassName="aspect-[946/512] w-full bg-[#F5F5F5]"
                className="object-cover"
              />
            </div>
          </div>

          <div className="no-scrollbar mt-6 flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 md:mt-7 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
            {WATCHES_CATEGORY_CONTENT.subImages.map((sub, idx) => (
              <div
                key={sub.id}
                onClick={onViewAll}
                className="group w-[70%] shrink-0 cursor-pointer snap-start sm:w-[46%] md:w-auto"
              >
                <AnimatedImage
                  src={sub.image}
                  alt={sub.title}
                  delay={idx * 0.08}
                  containerClassName="aspect-[261/216] w-full bg-[#F5F5F5]"
                  className="object-cover"
                />
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1C1C1C]">
                  {sub.brand}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-9 border-b border-[#E6E6E6] sm:mt-12" />
        </div>
      </section>

      {/* ACCESSORIES in Watch Pages Asymmetric Split + All 14 Newly Uploaded Aigner Items */}
      <section id="o2-accessories-section" className="w-full bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <AnimatedImage
                src={ACCESSORIES_CATEGORY_CONTENT.mainImage}
                alt="Accessories Collection"
                isCutout
                containerClassName="aspect-[16/10] w-full border border-[#EFEFEF] bg-white p-8"
                className="object-contain"
              />
            </div>

            <SmoothReveal delay={0.08} className="md:col-span-5 md:pl-4">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#666666]">
                {ACCESSORIES_CATEGORY_CONTENT.eyebrow}
              </p>
              <h2 className="mt-1.5 text-[24px] font-semibold uppercase tracking-[0.03em] text-[#1C1C1C]">
                {ACCESSORIES_CATEGORY_CONTENT.title}
              </h2>
              <p className="mt-3 text-[13.5px] font-normal leading-[1.65] text-[#444444]">
                {ACCESSORIES_CATEGORY_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={onViewAll}
                className="mt-5 inline-flex h-[38px] items-center justify-center rounded-[3px] bg-[#000000] px-7 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222]"
              >
                {ACCESSORIES_CATEGORY_CONTENT.ctaLabel} &rsaquo;
              </button>
            </SmoothReveal>
          </div>

          <Option2AccessoriesTwoRowSlider
            items={ACCESSORIES_ITEMS.slice(1)}
            onSelectProduct={onSelectProduct}
            onAddToBag={onAddToBag}
          />
          <div className="mt-12 border-b border-[#E6E6E6]" />
        </div>
      </section>

      {/* TRADITIONAL WEAR in Watch Pages Full-Width Editorial Split */}
      <section id="o2-traditional-wear-section" className="w-full bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-8">
          <AnimatedImage
            src={TRADITIONAL_CATEGORY_CONTENT.mainImage}
            alt="Traditional Wear Showcase"
            ambientDrift
            containerClassName="aspect-[16/10] w-full bg-[#F5F5F5] sm:aspect-[16/9] md:aspect-[21/9]"
            className="object-cover"
          />

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-5">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#666666]">
                {TRADITIONAL_CATEGORY_CONTENT.eyebrow}
              </p>
              <h2 className="mt-1 text-[22px] font-semibold uppercase tracking-[0.03em] text-[#1C1C1C] sm:text-[24px]">
                {TRADITIONAL_CATEGORY_CONTENT.title}
              </h2>
            </div>
            <div className="md:col-span-7">
              <p className="text-[13.5px] font-normal leading-[1.65] text-[#444444] sm:text-[14px]">
                {TRADITIONAL_CATEGORY_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={onViewAll}
                className="mt-4 inline-flex h-[38px] items-center justify-center rounded-[3px] bg-[#000000] px-7 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-white hover:bg-[#222222]"
              >
                {TRADITIONAL_CATEGORY_CONTENT.ctaLabel} &rsaquo;
              </button>
            </div>
          </div>

          <div className="no-scrollbar mt-7 flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 md:mt-8 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:pb-0">
            {TRADITIONAL_CATEGORY_CONTENT.subImages.map((sub, idx) => (
              <div
                key={sub.id}
                className="w-[62%] shrink-0 snap-start sm:w-[42%] md:w-auto"
              >
                <AnimatedImage
                  src={sub.image}
                  alt={sub.title}
                  delay={idx * 0.07}
                  containerClassName="aspect-[4/3] w-full bg-[#F5F5F5]"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="mt-9 border-b border-[#E6E6E6] sm:mt-12" />
        </div>
      </section>

      {/* OUR BRANDS in Watch Pages Centered Discovery Style */}
      <section id="o2-our-brands" className="w-full bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-12 text-center sm:px-8">
          <SmoothReveal>
            <h2 className="text-[22px] font-semibold uppercase tracking-[0.05em] text-[#1C1C1C]">
              OUR BRANDS
            </h2>
          </SmoothReveal>

          <BrandMarqueeSlider variant="option2" onSelectBrand={onViewAll} />
        </div>
      </section>
    </>
  );
}
