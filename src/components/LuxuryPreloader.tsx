import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface LuxuryPreloaderProps {
  onComplete: () => void;
}

const PRELOADER_HOLD_MS = 2050;
const TICK_ANGLES = Array.from({ length: 24 }, (_, idx) => idx * 15);

export default function LuxuryPreloader({ onComplete }: LuxuryPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;

    const update = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / PRELOADER_HOLD_MS, 1);
      // Luxury ease-out-cubic progression from 0 to 100
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(update);
      } else {
        setExiting(true);
      }
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!exiting) return;
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 760);
    return () => window.clearTimeout(doneTimer);
  }, [exiting, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        role="status"
        aria-live="polite"
        aria-label="Loading A La Mode Luxury Boutique"
        className="fixed inset-0 z-[120] overflow-hidden select-none"
      >
        {/* Top & Bottom Split Obsidian Curtains */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: exiting ? '-100%' : '0%' }}
          transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#000000]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.08)_0%,transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
        </motion.div>

        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: exiting ? '100%' : '0%' }}
          transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[#000000]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08)_0%,transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
        </motion.div>

        {/* Corner Architectural Hairlines */}
        <motion.div
          animate={{ opacity: exiting ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-4 z-10 sm:inset-8"
        >
          <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-white/25" />
          <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-white/25" />
          <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/25" />
          <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-white/25" />
        </motion.div>

        {/* Center Horological Rings + Dynamic Logo Reveal */}
        <motion.div
          animate={
            exiting
              ? { opacity: 0, scale: 1.06, filter: 'blur(4px)' }
              : { opacity: 1, scale: 1, filter: 'blur(0px)' }
          }
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6 text-center"
        >
          {/* Ambient Rotating Horology Rings */}
          <div className="relative flex items-center justify-center">
            <motion.svg
              viewBox="0 0 320 320"
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
              className="pointer-events-none h-[240px] w-[240px] sm:h-[310px] sm:w-[310px]"
            >
              <circle
                cx="160"
                cy="160"
                r="150"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.75"
              />
              {TICK_ANGLES.map((deg) => (
                <line
                  key={deg}
                  x1="160"
                  y1="10"
                  x2="160"
                  y2={deg % 90 === 0 ? '20' : '15'}
                  stroke="rgba(255,255,255,0.32)"
                  strokeWidth={deg % 90 === 0 ? '1.1' : '0.75'}
                  transform={`rotate(${deg} 160 160)`}
                />
              ))}
            </motion.svg>

            <motion.svg
              viewBox="0 0 260 260"
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, ease: 'linear', repeat: Infinity }}
              className="pointer-events-none absolute h-[194px] w-[194px] sm:h-[246px] sm:w-[246px]"
            >
              <circle
                cx="130"
                cy="130"
                r="118"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="0.8"
                strokeDasharray="6 10"
              />
              <path
                d="M 130 12 A 118 118 0 0 1 248 130"
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </motion.svg>

            {/* Logo Optical Reveal & Specular Sweep */}
            <motion.div
              initial={{ opacity: 0, scale: 0.84, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="absolute flex flex-col items-center justify-center"
            >
              <div className="relative overflow-hidden px-4 py-2">
                <motion.img
                  src="/assets/aistudio/logo_adc77c6c.png"
                  alt="A La Mode"
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)' }}
                  transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="h-10 w-auto object-contain brightness-0 invert sm:h-13"
                />

                {/* Animated Silver-White Diagonal Sheen */}
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-140%' }}
                  animate={{ x: '240%' }}
                  transition={{
                    duration: 1.4,
                    delay: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
              </div>
            </motion.div>
          </div>

          {/* Subtitle + Kinetic Progress Counter */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex w-full max-w-[260px] flex-col items-center sm:max-w-[300px]"
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/75 sm:text-[10.5px]">
              BAHRAIN &amp; GCC · LUXURY HOUSE
            </p>

            {/* Razor-Thin Expanding Hairline Track */}
            <div className="mt-4 h-[1.5px] w-full overflow-hidden bg-white/15">
              <div
                className="h-full origin-left bg-white transition-transform duration-75 ease-out"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            <div className="mt-2.5 flex w-full items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/60 tabular-nums">
              <span>CURATING COLLECTIONS</span>
              <span className="font-semibold text-white">{String(progress).padStart(2, '0')}%</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Subtle Skip Action */}
        <motion.button
          type="button"
          onClick={() => setExiting(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: exiting ? 0 : 0.65 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.45 }}
          className="absolute bottom-6 right-6 z-30 rounded-[3px] border border-white/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-white/70 sm:bottom-8 sm:right-8"
        >
          SKIP
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
}
