import { motion } from 'motion/react';

interface AnimatedImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  isCutout?: boolean;
  ambientDrift?: boolean;
  alwaysVisible?: boolean;
  delay?: number;
}

/**
 * Shared animated media wrapper guaranteeing smooth scroll-reveal entrances,
 * continuous subtle luxury shimmer / Ken Burns motion, and crisp hover zoom
 * across every image in both Option 1 and Option 2.
 */
export default function AnimatedImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  isCutout = false,
  ambientDrift = false,
  alwaysVisible = false,
  delay = 0,
}: AnimatedImageProps) {
  return (
    <motion.div
      initial={alwaysVisible ? false : { opacity: 0, y: 18, scale: 0.975 }}
      whileInView={alwaysVisible ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={alwaysVisible ? undefined : { once: true, amount: 0.1 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden ${containerClassName}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        whileHover={{ scale: 1.055 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full w-full will-change-transform ${ambientDrift ? 'ken-burns-drift' : ''} ${className}`}
      />

      {/* Subtle sweeping specular sheen over product/editorial imagery */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/${
          isCutout ? '45' : '20'
        } to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 luxury-sheen-sweep`}
      />
    </motion.div>
  );
}
