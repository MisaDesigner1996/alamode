import { Headphones, Lock, ThumbsUp, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import AnimatedImage from '../AnimatedImage';
import BrandMarqueeSlider from '../BrandMarqueeSlider';
import SmoothReveal from '../SmoothReveal';
import {
  ACCESSORIES_CATEGORY_CONTENT,
  STORES_INTRO,
  TRADITIONAL_CATEGORY_CONTENT,
  WATCHES_CATEGORY_CONTENT,
} from '../../data/homepageData';

const badgeIcons = {
  shipping: Truck,
  checkout: Lock,
  service: Headphones,
  guarantee: ThumbsUp,
};

interface Option3CategoryEditorialProps {
  onViewAll: () => void;
}

export function Option3DualFeatureBanners({
  onViewAll,
}: Option3CategoryEditorialProps) {
  return (
    <section id="o3-watches-section" className="w-full bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Farfetch 2-Column Centered-Overlay Editorial Banners (Watches & Accessories) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <div
            onClick={onViewAll}
            className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#1D1D1B] sm:aspect-[4/4.6]"
          >
            <AnimatedImage
              src={WATCHES_CATEGORY_CONTENT.mainImage}
              alt={WATCHES_CATEGORY_CONTENT.title}
              ambientDrift
              containerClassName="h-full w-full"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/15" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-white/90 sm:text-[12px]">
                {WATCHES_CATEGORY_CONTENT.eyebrow}
              </p>
              <h3 className="mt-1 text-[24px] font-medium uppercase tracking-[0.04em] sm:text-[34px]">
                {WATCHES_CATEGORY_CONTENT.title}
              </h3>
              <span className="mt-2 text-[12.5px] font-medium uppercase tracking-[0.06em] underline underline-offset-4 sm:text-[13px]">
                {WATCHES_CATEGORY_CONTENT.ctaLabel}
              </span>
            </div>
          </div>

          <div
            onClick={onViewAll}
            className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#1D1D1B] sm:aspect-[4/4.6]"
          >
            <AnimatedImage
              src="/assets/aistudio/Alamodeslide1600x570_A_-1600x570_8bd01be5.jpg"
              alt={ACCESSORIES_CATEGORY_CONTENT.title}
              ambientDrift
              containerClassName="h-full w-full"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/15" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-white/90 sm:text-[12px]">
                {ACCESSORIES_CATEGORY_CONTENT.eyebrow}
              </p>
              <h3 className="mt-1 text-[24px] font-medium uppercase tracking-[0.04em] sm:text-[34px]">
                {ACCESSORIES_CATEGORY_CONTENT.title}
              </h3>
              <span className="mt-2 text-[12.5px] font-medium uppercase tracking-[0.06em] underline underline-offset-4 sm:text-[13px]">
                {ACCESSORIES_CATEGORY_CONTENT.ctaLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Option3TrendingStrip({
  onViewAll,
}: Option3CategoryEditorialProps) {
  const cards = [
    ...WATCHES_CATEGORY_CONTENT.subImages.map((item) => ({
      id: item.id,
      caption: item.brand,
      image: item.image,
    })),
    {
      id: 'w-aigner-signature',
      caption: 'Aigner Heritage',
      image: '/src/assets/images/watch_aigner_editorial_1796163283977.jpg',
    },
  ];

  return (
    <section className="w-full bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <SmoothReveal className="mx-auto max-w-[660px] text-center">
          <h2 className="text-[20px] font-medium uppercase tracking-[0.03em] text-[#222222] sm:text-[22px]">
            {WATCHES_CATEGORY_CONTENT.eyebrow} {WATCHES_CATEGORY_CONTENT.title}
          </h2>
          <p className="mt-2 text-[13.5px] leading-[1.55] text-[#555555]">
            {WATCHES_CATEGORY_CONTENT.description}
          </p>
        </SmoothReveal>

        {/* Horizontal Scroller on Mobile/Tablet + Farfetch 4-Column Desktop Portrait Cards */}
        <div className="no-scrollbar mt-6 flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 sm:gap-5 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {cards.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={onViewAll}
              className="group w-[58%] shrink-0 snap-start text-left sm:w-[38%] lg:w-auto"
            >
              <AnimatedImage
                src={card.image}
                alt={card.caption}
                delay={idx * 0.06}
                containerClassName="aspect-[3/3.6] w-full rounded-[4px] border border-[#E5E5E5] bg-[#F6F6F6]"
                className="object-cover"
              />
              <p className="mt-2.5 text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#222222]">
                {card.caption}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Option3TraditionalShowcase({
  onViewAll,
}: Option3CategoryEditorialProps) {
  return (
    <section id="o3-traditional-wear-section" className="w-full bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Farfetch Dual Full-Bleed Overlay Feature for Traditional Wear */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <div
            onClick={onViewAll}
            className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#1D1D1B] sm:aspect-[4/4.6]"
          >
            <AnimatedImage
              src={TRADITIONAL_CATEGORY_CONTENT.mainImage}
              alt={TRADITIONAL_CATEGORY_CONTENT.title}
              ambientDrift
              containerClassName="h-full w-full"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/15" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-white/90 sm:text-[12px]">
                {TRADITIONAL_CATEGORY_CONTENT.eyebrow}
              </p>
              <h3 className="mt-1 text-[24px] font-medium uppercase tracking-[0.04em] sm:text-[34px]">
                {TRADITIONAL_CATEGORY_CONTENT.title}
              </h3>
              <span className="mt-2 text-[12.5px] font-medium uppercase tracking-[0.06em] underline underline-offset-4 sm:text-[13px]">
                {TRADITIONAL_CATEGORY_CONTENT.ctaLabel}
              </span>
            </div>
          </div>

          <div
            onClick={onViewAll}
            className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#1D1D1B] sm:aspect-[4/4.6]"
          >
            <AnimatedImage
              src={TRADITIONAL_CATEGORY_CONTENT.subImages[0].image}
              alt={TRADITIONAL_CATEGORY_CONTENT.subImages[0].title}
              ambientDrift
              containerClassName="h-full w-full"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/15" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
              <p className="mx-auto max-w-[380px] text-[13px] leading-[1.55] text-white/95 sm:text-[14px]">
                {TRADITIONAL_CATEGORY_CONTENT.description}
              </p>
              <span className="mt-3 text-[12.5px] font-medium uppercase tracking-[0.06em] underline underline-offset-4 sm:text-[13px]">
                {TRADITIONAL_CATEGORY_CONTENT.ctaLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Scroller on Mobile + 3-Column Subgallery Strip on Tablet/Desktop */}
        <div className="no-scrollbar mt-6 flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 sm:mt-8 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:pb-0">
          {TRADITIONAL_CATEGORY_CONTENT.subImages.slice(1).map((sub, idx) => (
            <div
              key={sub.id}
              onClick={onViewAll}
              className="group relative aspect-[4/3.6] w-[70%] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#F6F6F6] sm:w-auto"
            >
              <AnimatedImage
                src={sub.image}
                alt={sub.title}
                delay={idx * 0.08}
                containerClassName="h-full w-full"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-[14px] font-medium uppercase tracking-[0.04em] text-white sm:text-[15px]">
                {sub.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Option3BrandsAndTrust({
  onViewAll,
}: Option3CategoryEditorialProps) {
  return (
    <>
      {/* OUR BRANDS — Two-Row Opposite-Direction Continuous Slider */}
      <section id="o3-our-brands" className="w-full bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <SmoothReveal className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[18px] font-medium uppercase tracking-[0.03em] text-[#222222] sm:text-[22px]">
              OUR BRANDS
            </h2>
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-[#000000] px-4 text-[12px] font-medium uppercase tracking-[0.05em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222]"
            >
              EXPLORE OUR BRANDS
            </button>
          </SmoothReveal>

          <BrandMarqueeSlider variant="option3" onSelectBrand={onViewAll} />
        </div>
      </section>

      {/* Farfetch Outlined Help / Trust Cards Row */}
      <section className="w-full bg-white pt-4 pb-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {STORES_INTRO.badges.map((badge, idx) => {
              const Icon = badgeIcons[badge.id as keyof typeof badgeIcons];
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-[4px] border border-[#E5E5E5] bg-white p-3.5 transition-shadow duration-300 hover:shadow-sm sm:p-5"
                >
                  <Icon className="h-5 w-5 text-[#222222]" strokeWidth={1.6} />
                  <p className="mt-2.5 text-[10.5px] font-semibold uppercase leading-[1.35] tracking-[0.04em] text-[#222222] sm:mt-3 sm:text-[12px]">
                    {badge.title.replace('\n', ' ')}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
