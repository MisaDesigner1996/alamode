import { motion } from 'motion/react';
import LuxuryWatchCanvas from './LuxuryWatchCanvas';

interface Option2HeroBannerProps {
  onShopNow: () => void;
}

export default function Option2HeroBanner({ onShopNow }: Option2HeroBannerProps) {
  return (
    <section id="o2-top" className="w-full bg-white">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="relative h-[310px] w-full overflow-hidden bg-[#000000] sm:h-[460px] lg:h-[540px]">
          <LuxuryWatchCanvas />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-6 left-5 z-10 max-w-[440px] sm:bottom-12 sm:left-12 lg:bottom-14 lg:left-14"
          >
            <h1 className="text-[28px] font-semibold uppercase leading-[1.12] tracking-[0.04em] text-white sm:text-[40px] lg:text-[46px]">
              A LA MODE STORES
            </h1>
            <motion.button
              type="button"
              onClick={onShopNow}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-4 inline-flex h-[38px] min-w-[175px] items-center justify-center rounded-[3px] bg-[#FFFFFF] px-6 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#000000] transition-colors hover:bg-[#EFEFEF] sm:mt-6 sm:h-[42px] sm:min-w-[205px] sm:px-8"
            >
              SHOP NOW
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
