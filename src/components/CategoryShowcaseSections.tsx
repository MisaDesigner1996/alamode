import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedImage from './AnimatedImage';
import BrandMarqueeSlider from './BrandMarqueeSlider';
import SmoothReveal from './SmoothReveal';
import { HoverAddToBagControl, ProductStatusBadge } from './ProductCardControls';
import {
  ACCESSORIES_CATEGORY_CONTENT,
  ACCESSORIES_ITEMS,
  TRADITIONAL_CATEGORY_CONTENT,
  WATCHES_CATEGORY_CONTENT,
  type ProductItem,
} from '../data/homepageData';

interface CategoryShowcaseProps {
  onSelectProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem) => void;
  onViewAll: () => void;
}

export default function CategoryShowcaseSections({
  onSelectProduct,
  onAddToBag,
  onViewAll,
}: CategoryShowcaseProps) {
  const accessoriesTrackRef = useRef<HTMLDivElement | null>(null);

  const scrollAccessories = (dir: -1 | 1) => {
    const el = accessoriesTrackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.65;
    if (dir === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (dir === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
  };
  return (
    <>
      {/* 1. WATCHES Showcase matching original section sequence */}
      <section id="watches-section" className="w-full border-t border-[#ECEAE2] bg-[#FCFCF9]">
        <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-8 sm:py-14">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
            <SmoothReveal className="text-center lg:col-span-5 lg:px-6">
              <p className="text-[11px] font-medium tracking-[0.08em] text-[#6E6C66]">
                {WATCHES_CATEGORY_CONTENT.eyebrow}
              </p>
              <h2 className="font-display mt-1 text-[24px] font-normal tracking-[0.04em] text-[#1D1D1B] sm:text-[28px]">
                {WATCHES_CATEGORY_CONTENT.title}
              </h2>
              <p className="mx-auto mt-3 max-w-[400px] text-[13.5px] leading-[1.6] text-[#53514C]">
                {WATCHES_CATEGORY_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={onViewAll}
                className="mt-5 inline-flex h-[36px] items-center gap-1 rounded-[4px] bg-[#000000] px-5 text-[11.5px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222]"
              >
                {WATCHES_CATEGORY_CONTENT.ctaLabel} &rsaquo;
              </button>

              <div className="no-scrollbar mt-6 flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
                {WATCHES_CATEGORY_CONTENT.subImages.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={onViewAll}
                    className="group w-[48%] shrink-0 snap-start text-center sm:w-auto"
                  >
                    <AnimatedImage
                      src={item.image}
                      alt={item.title}
                      delay={idx * 0.08}
                      containerClassName="aspect-[261/216] w-full rounded-[2px] bg-[#F2F1EC]"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </SmoothReveal>

            <div className="lg:col-span-7">
              <AnimatedImage
                src={WATCHES_CATEGORY_CONTENT.mainImage}
                alt="A La Mode Watches Collection"
                ambientDrift
                containerClassName="aspect-[946/512] w-full rounded-[2px] bg-[#F2F1EC]"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACCESSORIES Showcase + Newly Uploaded Aigner Jewelry & Pens */}
      <section
        id="accessories-section"
        className="w-full border-t border-[#ECEAE2] bg-[#F2F1EC]"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-8 sm:py-14">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <AnimatedImage
                src={ACCESSORIES_CATEGORY_CONTENT.mainImage}
                alt="A La Mode Fine Accessories"
                isCutout
                containerClassName="aspect-[261/216] w-full rounded-[2px] bg-white p-5 sm:p-6"
                className="object-contain"
              />
            </div>

            <SmoothReveal delay={0.08} className="text-center lg:col-span-7 lg:px-6">
              <p className="text-[11px] font-medium tracking-[0.08em] text-[#6E6C66]">
                {ACCESSORIES_CATEGORY_CONTENT.eyebrow}
              </p>
              <h2 className="font-display mt-1 text-[24px] font-normal tracking-[0.04em] text-[#1D1D1B] sm:text-[28px]">
                {ACCESSORIES_CATEGORY_CONTENT.title}
              </h2>
              <p className="mx-auto mt-3 max-w-[440px] text-[13.5px] leading-[1.6] text-[#53514C]">
                {ACCESSORIES_CATEGORY_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={onViewAll}
                className="mt-4 inline-flex h-[36px] items-center gap-1 rounded-[4px] bg-[#000000] px-5 text-[11.5px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222]"
              >
                {ACCESSORIES_CATEGORY_CONTENT.ctaLabel} &rsaquo;
              </button>
            </SmoothReveal>
          </div>

          {/* All 14 Newly Uploaded Aigner Jewelry & Executive Pens in Single-Row Horizontal Slider */}
          <div className="mt-8 sm:mt-10">
            <div className="mb-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => scrollAccessories(-1)}
                aria-label="Previous accessories"
                className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#DFDDD5] bg-white text-[#1D1D1B] transition-colors hover:bg-[#FCFCF9]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollAccessories(1)}
                aria-label="Next accessories"
                className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#DFDDD5] bg-white text-[#1D1D1B] transition-colors hover:bg-[#FCFCF9]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={accessoriesTrackRef}
              className="no-scrollbar flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 sm:gap-5"
            >
              {ACCESSORIES_ITEMS.slice(1).map((item, idx) => {
                const isOutOfStock = item.badge === 'OUT OF STOCK';
                return (
                  <div
                    key={item.id}
                    className="group relative w-[58%] shrink-0 snap-start text-center sm:w-[31%] lg:w-[calc(20%-16px)]"
                  >
                    <div className="relative aspect-[305/392] w-full rounded-[2px] border border-[#E6E4DC] bg-white">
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
                          delay={Math.min(idx * 0.04, 0.3)}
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
                      className="mt-2 block w-full text-center"
                    >
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#1D1D1B]">
                        {item.brand}
                      </p>
                      <p className="truncate text-[11.5px] text-[#5C5A55]">{item.name}</p>
                      <p className="mt-0.5 text-[11.5px] font-medium text-[#1D1D1B] tabular-nums">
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
      </section>

      {/* 3. TRADITIONAL WEAR Showcase */}
      <section
        id="traditional-wear-section"
        className="w-full border-t border-[#ECEAE2] bg-[#FCFCF9]"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-8 sm:py-14">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
            <SmoothReveal className="text-center lg:col-span-5 lg:px-6">
              <p className="text-[11px] font-medium tracking-[0.08em] text-[#6E6C66]">
                {TRADITIONAL_CATEGORY_CONTENT.eyebrow}
              </p>
              <h2 className="font-display mt-1 text-[24px] font-normal tracking-[0.04em] text-[#1D1D1B] sm:text-[28px]">
                {TRADITIONAL_CATEGORY_CONTENT.title}
              </h2>
              <p className="mx-auto mt-3 max-w-[440px] text-[13.5px] leading-[1.6] text-[#53514C]">
                {TRADITIONAL_CATEGORY_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={onViewAll}
                className="mt-5 inline-flex h-[36px] items-center gap-1 rounded-[4px] bg-[#000000] px-5 text-[11.5px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222]"
              >
                {TRADITIONAL_CATEGORY_CONTENT.ctaLabel} &rsaquo;
              </button>

              <div className="no-scrollbar mt-6 flex gap-2.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0">
                {TRADITIONAL_CATEGORY_CONTENT.subImages.map((img, idx) => (
                  <div
                    key={img.id}
                    className="w-[42%] shrink-0 snap-start sm:w-auto"
                  >
                    <AnimatedImage
                      src={img.image}
                      alt={img.title}
                      delay={idx * 0.08}
                      containerClassName="aspect-square w-full rounded-[2px] bg-[#F2F1EC]"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </SmoothReveal>

            <div className="lg:col-span-7">
              <AnimatedImage
                src={TRADITIONAL_CATEGORY_CONTENT.mainImage}
                alt="Aigner Signature Red and White Shmagh"
                ambientDrift
                containerClassName="aspect-[946/512] w-full rounded-[2px] bg-[#F2F1EC]"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR BRANDS matching original section verbatim */}
      <section
        id="our-brands"
        className="w-full border-t border-[#ECEAE2] bg-[#F2F1EC]"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-10 text-center sm:px-8 sm:py-12">
          <SmoothReveal>
            <h2 className="font-display text-[22px] font-normal tracking-[0.06em] text-[#1D1D1B] sm:text-[24px]">
              OUR BRANDS
            </h2>
          </SmoothReveal>

          <BrandMarqueeSlider variant="option1" onSelectBrand={onViewAll} />
        </div>
      </section>
    </>
  );
}
