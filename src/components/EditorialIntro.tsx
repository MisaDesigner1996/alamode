import { Headphones, Lock, ThumbsUp, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import SmoothReveal from './SmoothReveal';
import { STORES_INTRO } from '../data/homepageData';

const badgeIcons = {
  shipping: Truck,
  checkout: Lock,
  service: Headphones,
  guarantee: ThumbsUp,
};

export default function EditorialIntro() {
  return (
    <section id="stores-intro" className="w-full bg-[#F2F1EC]">
      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-8 sm:py-14 lg:py-16">
        <SmoothReveal className="mx-auto max-w-[780px] text-center">
          <h1 className="font-display text-[24px] font-normal text-[#1D1D1B] sm:text-[32px]">
            {STORES_INTRO.heading}
          </h1>
          <p className="mt-3 text-[13.5px] leading-[1.65] text-[#53514C] sm:mt-4 sm:text-[14px] sm:leading-[1.7]">
            {STORES_INTRO.body}
          </p>
          <a
            href="#our-brands"
            className="mt-5 inline-flex h-[38px] items-center justify-center rounded-[4px] bg-[#000000] px-6 text-[11px] font-medium tracking-[0.09em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#222222] sm:mt-6"
          >
            {STORES_INTRO.ctaLabel}
          </a>
        </SmoothReveal>

        <div className="mx-auto mt-8 grid max-w-[820px] grid-cols-2 gap-5 border-t border-[#E0DDD3] pt-6 sm:mt-10 sm:grid-cols-4 sm:gap-6 sm:pt-8">
          {STORES_INTRO.badges.map((badge, idx) => {
            const Icon = badgeIcons[badge.id as keyof typeof badgeIcons];
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center gap-2 text-center"
              >
                <Icon className="h-5 w-5 text-[#1D1D1B]" strokeWidth={1.6} />
                <span className="whitespace-pre-line text-[10.5px] font-medium tracking-[0.08em] text-[#1D1D1B]">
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
