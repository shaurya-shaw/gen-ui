import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  useRealityTheme,
  type BleedVariant,
} from './RealityThemeContext';
import { CelestialApertureIcon } from './CelestialApertureIcon';

export interface RealityBleedToggleProps {
  /** Animation style of the full-screen bleed wave */
  variant?: BleedVariant;
  /** Show a minimal rolling reality label next to the aperture */
  showLabel?: boolean;
  /** Subtle magnetic cursor pull toward the pointer */
  magnetic?: boolean;
  /** Button size preset */
  size?: 'sm' | 'md' | 'lg';
  /** Custom labels for light & dark realities */
  labels?: { light: string; dark: string };
  className?: string;
}

const SIZE_CONFIG = {
  sm: {
    pill: 'h-9 px-2.5 gap-2 text-[11px]',
    iconOnly: 'h-9 w-9',
    aperture: 'h-6 w-6',
    iconPx: 14,
  },
  md: {
    pill: 'h-11 px-3.5 gap-2.5 text-xs',
    iconOnly: 'h-11 w-11',
    aperture: 'h-7 w-7',
    iconPx: 17,
  },
  lg: {
    pill: 'h-13 px-4.5 gap-3 text-sm',
    iconOnly: 'h-13 w-13',
    aperture: 'h-8 w-8',
    iconPx: 20,
  },
} as const;

export function RealityBleedToggle({
  variant = 'rift',
  showLabel = true,
  magnetic = true,
  size = 'md',
  labels = { light: 'REALITY 01', dark: 'REALITY 02' },
  className = '',
}: RealityBleedToggleProps) {
  const { isDark, isTransitioning, toggleTheme } = useRealityTheme();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Magnetic spring offset
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.5 });

  // Local cursor spotlight inside the button
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotlightBg = useMotionTemplate`radial-gradient(72px circle at ${spotX}% ${spotY}%, rgba(129, 140, 248, 0.14), transparent 72%)`;

  const cfg = SIZE_CONFIG[size];

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;

    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    spotX.set((relX / rect.width) * 100);
    spotY.set((relY / rect.height) * 100);

    if (magnetic) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      rawX.set(((relX - centerX) / centerX) * 6);
      rawY.set(((relY - centerY) / centerY) * 5);
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    // Keyboard activation (Enter/Space) fires click with clientX === 0 && clientY === 0
    const isKeyboard = e.clientX === 0 && e.clientY === 0;
    const originX = isKeyboard && rect ? rect.left + rect.width / 2 : e.clientX;
    const originY = isKeyboard && rect ? rect.top + rect.height / 2 : e.clientY;

    toggleTheme({
      x: originX,
      y: originY,
      variant,
    });
  };

  const activeLabel = isDark ? labels.dark : labels.light;

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      onPointerEnter={() => setIsHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} reality`}
      aria-pressed={isDark}
      style={{ x: magnetic ? springX : 0, y: magnetic ? springY : 0 }}
      whileTap={{ scale: 0.94 }}
      className={[
        'group relative inline-flex select-none items-center justify-center rounded-full',
        'cursor-pointer border border-[var(--border-hairline)]',
        'bg-[var(--bg-surface)] text-[var(--text-primary)]',
        'shadow-[0_1px_2px_rgba(0,0,0,0.04),0_6px_20px_-10px_rgba(0,0,0,0.12)]',
        'dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_10px_28px_-12px_rgba(0,0,0,0.75)]',
        'transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:focus-visible:outline-violet-400',
        showLabel ? cfg.pill : cfg.iconOnly,
        className,
      ].join(' ')}
    >
      {/* Subtle hover incursion aura — opposite reality peeking through the rim */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 rounded-full"
      />

      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.03 : 0.96,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -inset-[1px] rounded-full"
        style={{
          background: isDark
            ? 'linear-gradient(125deg, rgba(167,139,250,0.45), rgba(56,189,248,0.28), transparent 70%)'
            : 'linear-gradient(125deg, rgba(99,102,241,0.35), rgba(6,182,212,0.22), transparent 70%)',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          padding: '1.25px',
        }}
      />

      {/* Dimensional aperture housing for the morphing celestial icon */}
      <span
        className={[
          'relative flex items-center justify-center rounded-full overflow-hidden',
          'bg-[var(--bg-subtle)] text-[var(--text-primary)]',
          'ring-1 ring-inset ring-[var(--border-hairline)]',
          cfg.aperture,
        ].join(' ')}
      >
        {/* Opposite-reality peek dot expanding on hover inside the aperture */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            scale: isHovered ? 1.15 : 0,
            opacity: isHovered ? 0.14 : 0,
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 35% 35%, #f59e0b, #6366f1)'
              : 'radial-gradient(circle at 65% 35%, #a78bfa, #0ea5e9)',
          }}
        />

        <span className="relative z-10 flex items-center justify-center">
          <CelestialApertureIcon
            isDark={isDark}
            isHovered={isHovered}
            sizePx={cfg.iconPx}
          />
        </span>
      </span>

      {/* Optional vertical-rolling reality label */}
      {showLabel && (
        <span className="relative flex items-center gap-2 pr-1">
          <span className="relative inline-flex h-[1.25em] min-w-[7.5ch] items-center overflow-hidden font-mono-code font-medium tracking-wider">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={activeLabel}
                initial={{ y: isDark ? 14 : -14, opacity: 0, filter: 'blur(3px)' }}
                animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                exit={{ y: isDark ? -14 : 14, opacity: 0, filter: 'blur(3px)' }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 28,
                }}
                className="inline-block whitespace-nowrap"
              >
                {activeLabel}
              </motion.span>
            </AnimatePresence>
          </span>

          {/* Tiny status dot that pulses subtly on hover/transition */}
          <motion.span
            aria-hidden="true"
            animate={{
              scale: isTransitioning ? [1, 1.8, 1] : isHovered ? 1.25 : 1,
              backgroundColor: isDark ? '#a78bfa' : '#6366f1',
            }}
            transition={{ duration: 0.35 }}
            className="h-1.5 w-1.5 rounded-full"
          />
        </span>
      )}
    </motion.button>
  );
}
