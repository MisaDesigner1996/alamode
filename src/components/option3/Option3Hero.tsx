import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import AnimatedImage from '../AnimatedImage';
import { OPTION1_HERO_SLIDES, STORES_INTRO } from '../../data/homepageData';

interface Option3HeroProps {
  onShopNow: () => void;
}

export default function Option3Hero({ onShopNow }: Option3HeroProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const currentSlide = OPTION1_HERO_SLIDES[activeSlideIndex];

  return (
    <section id="o3-top" className="w-full bg-white pt-4 pb-6 sm:pt-8 sm:pb-12">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Farfetch Asymmetric Split Hero: Left White Editorial Column / Right Full-Bleed Visual */}
        <div
          id="o3-stores-intro"
          className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:pr-4"
          >
            <h1 className="text-[28px] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-[#222222] sm:text-[38px]">
              {STORES_INTRO.heading}
            </h1>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#222222] sm:mt-4 sm:text-[15px]">
              {STORES_INTRO.body}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              <motion.button
                type="button"
                onClick={onShopNow}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[#000000] px-6 text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#222222]"
              >
                SHOP NOW
              </motion.button>
              <a
                href="#o3-our-brands"
                className="inline-flex h-10 items-center justify-center rounded-[4px] border border-transparent px-3 text-[12px] font-medium uppercase tracking-[0.06em] text-[#222222] underline underline-offset-4 hover:opacity-75"
              >
                {STORES_INTRO.ctaLabel}
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#E5E5E5] bg-[#F6F6F6] sm:aspect-[16/9]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full"
                >
                  {currentSlide.mediaType === 'video' ? (
                    <video
                      src={currentSlide.mediaSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <AnimatedImage
                      src={currentSlide.mediaSrc}
                      alt="A La Mode Featured Showcase"
                      ambientDrift
                      alwaysVisible
                      containerClassName="h-full w-full"
                      className="object-cover"
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Subtle Slide Dots to Cycle Video & Editorial Slides */}
              <div className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-1.5 rounded-[4px] border border-[#E5E5E5] bg-white/95 px-2.5 py-1.5 backdrop-blur-xs">
                {OPTION1_HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    aria-label={`View hero slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeSlideIndex
                        ? 'w-5 bg-[#000000]'
                        : 'w-2 bg-[#222222]/30 hover:bg-[#222222]/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
