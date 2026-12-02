import { motion } from 'motion/react';
import { BRAND_LOGOS, type BrandLogoItem } from '../data/homepageData';

interface BrandMarqueeSliderProps {
  variant: 'option1' | 'option2' | 'option3' | 'option4';
  onSelectBrand?: () => void;
}

const TOP_ROW_LOGOS = BRAND_LOGOS.slice(0, 8);
const BOTTOM_ROW_LOGOS = BRAND_LOGOS.slice(8);

interface MarqueeRowProps {
  items: BrandLogoItem[];
  direction: 'left' | 'right';
  cardBorder: string;
  onSelectBrand?: () => void;
}

function MarqueeRow({
  items,
  direction,
  cardBorder,
  onSelectBrand,
}: MarqueeRowProps) {
  const trackItems = [...items, ...items];
  const trackClass =
    direction === 'left'
      ? 'brands-marquee-track-left'
      : 'brands-marquee-track-right';

  return (
    <div className="brands-marquee-row overflow-hidden py-1.5">
      <div className={trackClass}>
        {trackItems.map((brand, index) => {
          const isDuplicate = index >= items.length;
          return (
            <div
              key={`${brand.id}-${direction}-${index}`}
              aria-hidden={isDuplicate ? true : undefined}
              className="shrink-0 px-2.5 sm:px-3.5"
            >
              <button
                type="button"
                tabIndex={isDuplicate ? -1 : undefined}
                onClick={onSelectBrand}
                aria-label={isDuplicate ? undefined : `${brand.name} brand collection`}
                className={`group relative flex h-[118px] w-[150px] items-center justify-center overflow-hidden border bg-white p-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1D1D1B]/40 hover:shadow-md sm:h-[172px] sm:w-[216px] sm:p-2.5 ${cardBorder}`}
              >
                <motion.img
                  src={brand.image}
                  alt={isDuplicate ? '' : `${brand.name} logo`}
                  loading="eager"
                  decoding="async"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-full max-w-full h-full w-full object-contain contrast-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 luxury-sheen-sweep"
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function BrandMarqueeSlider({
  variant,
  onSelectBrand,
}: BrandMarqueeSliderProps) {
  const fadeBgFrom = variant === 'option1' ? 'from-[#F2F1EC]' : 'from-white';
  const cardBorder =
    variant === 'option1'
      ? 'rounded-[2px] border-[#E5E3DB]'
      : variant === 'option3'
        ? 'rounded-[4px] border-[#E5E5E5]'
        : 'rounded-none border-[#E6E6E6]';

  return (
    <div className="relative mt-8 overflow-hidden">
      {/* Subtle edge fade masks matched to each option's section background */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r ${fadeBgFrom} to-transparent sm:w-14`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l ${fadeBgFrom} to-transparent sm:w-14`}
      />

      <div className="flex flex-col gap-3 sm:gap-4">
        <MarqueeRow
          items={TOP_ROW_LOGOS}
          direction="left"
          cardBorder={cardBorder}
          onSelectBrand={onSelectBrand}
        />
        <MarqueeRow
          items={BOTTOM_ROW_LOGOS}
          direction="right"
          cardBorder={cardBorder}
          onSelectBrand={onSelectBrand}
        />
      </div>
    </div>
  );
}
