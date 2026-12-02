import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import AnimatedImage from '../AnimatedImage';
import { OPTION1_HERO_SLIDES, STORES_INTRO } from '../../data/homepageData';

interface Option4HeroProps {
  onShopNow: () => void;
}

export default function Option4Hero({ onShopNow }: Option4HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSlide = OPTION1_HERO_SLIDES[activeIndex];

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? OPTION1_HERO_SLIDES.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev === OPTION1_HERO_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="o4-top" className="w-full bg-white">
      {/* Full-Width Monochrome Editorial Hero Banner matching the A La Mode Logo */}
      <div
        id="o4-stores-intro"
        className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden bg-[#000000] py-12 sm:h-[500px] sm:py-0 lg:h-[540px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {currentSlide.mediaType === 'video' ? (
              <video
                src={currentSlide.mediaSrc}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover opacity-50 grayscale"
              />
            ) : (
              <AnimatedImage
                src={currentSlide.mediaSrc}
                alt="A La Mode Stores Showcase"
                ambientDrift
                alwaysVisible
                containerClassName="h-full w-full"
                className="object-cover opacity-55 grayscale"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Deep Black Monochrome Scrim matching Logo Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/62 to-black/82"
        />

        {/* Thin Left / Right Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous hero slide"
          className="absolute left-1.5 top-1/2 z-10 -translate-y-1/2 p-2 text-white/75 transition-colors hover:text-white sm:left-8"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.2} />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next hero slide"
          className="absolute right-1.5 top-1/2 z-10 -translate-y-1/2 p-2 text-white/75 transition-colors hover:text-white sm:right-8"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.2} />
        </button>

        {/* Centered Editorial Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto flex max-w-[720px] flex-col items-center justify-center px-10 text-center text-white"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/80 sm:text-[10.5px]">
            BAHRAIN &amp; GCC
          </p>
          <h1 className="font-mo-serif mt-2.5 text-[30px] font-normal leading-[1.08] tracking-[0.03em] sm:mt-3 sm:text-[52px] lg:text-[58px]">
            <span className="text-white">A LA MODE</span>{' '}
            <span className="text-white/85">STORES</span>
          </h1>
          <p className="mt-3 max-w-[540px] text-[12px] leading-[1.6] text-white/88 sm:mt-4 sm:text-[13.5px]">
            {STORES_INTRO.body}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-5 sm:mt-6 sm:gap-6">
            <motion.button
              type="button"
              onClick={onShopNow}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-white underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              SHOP NOW
            </motion.button>
            <a
              href="#o4-our-brands"
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/85 underline underline-offset-4 transition-opacity hover:text-white"
            >
              {STORES_INTRO.ctaLabel}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Centered Pagination Dots Directly Below Hero Banner */}
      <div className="flex items-center justify-center gap-2 py-4">
        {OPTION1_HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Hero slide ${idx + 1}`}
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              idx === activeIndex ? 'bg-[#1C1C1C]' : 'bg-[#CCCCCC]'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
