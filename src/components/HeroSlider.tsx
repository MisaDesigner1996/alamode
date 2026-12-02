import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import AnimatedImage from './AnimatedImage';
import { OPTION1_HERO_SLIDES } from '../data/homepageData';

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = OPTION1_HERO_SLIDES[activeIndex];

  const prevSlide = () =>
    setActiveIndex((prev) => (prev === 0 ? OPTION1_HERO_SLIDES.length - 1 : prev - 1));
  const nextSlide = () =>
    setActiveIndex((prev) => (prev === OPTION1_HERO_SLIDES.length - 1 ? 0 : prev + 1));

  return (
    <section
      id="o1-top"
      className="relative aspect-[16/10] min-h-[250px] w-full overflow-hidden bg-[#000000] sm:aspect-auto sm:h-[480px] lg:h-[570px]"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.mediaSrc}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full"
        >
          {slide.mediaType === 'video' ? (
            <video
              src={slide.mediaSrc}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <AnimatedImage
              src={slide.mediaSrc}
              alt="A La Mode Featured Collection"
              ambientDrift
              alwaysVisible
              containerClassName="h-full w-full"
              className="object-cover"
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-black/25" />

      {/* Centered SHOP NOW CTA matching original A La Mode Hero Banner */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <motion.a
          href={slide.ctaHref}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex h-[40px] items-center justify-center rounded-[4px] bg-[#FFFFFF] px-7 text-[11px] font-medium tracking-[0.12em] text-[#000000] shadow-lg transition-colors hover:bg-[#F2F1EC] sm:h-[44px] sm:px-9 sm:text-[12px]"
        >
          {slide.ctaLabel}
        </motion.a>
      </div>

      {/* Bottom Slider Indicators & Arrows */}
      <div className="absolute bottom-3.5 left-0 right-0 z-10 mx-auto flex max-w-[1360px] items-center justify-center gap-4 px-5 sm:bottom-6">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="p-1 text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
        </button>

        <div className="flex items-center gap-2">
          {OPTION1_HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 w-2 rounded-full border border-white transition-all ${
                idx === activeIndex ? 'bg-white' : 'bg-transparent hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="p-1 text-white/80 transition-colors hover:text-white"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>
    </section>
  );
}
