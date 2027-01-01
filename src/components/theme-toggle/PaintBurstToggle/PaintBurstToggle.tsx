import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePaintBurstTheme } from './usePaintBurstTheme';
import { PaintSplashOverlay } from './PaintSplashOverlay';
import type { BlastDensity, SplashPalette } from './paintBurstMotion';

export interface PaintBurstToggleProps {
  /** Number of mini paint-bag explosions across the page */
  density?: BlastDensity;
  /** Color treatment for the impact droplets */
  palette?: SplashPalette;
  /** Override total chain-reaction duration in ms */
  durationMs?: number;
  /** Show rolling status label */
  showLabel?: boolean;
  /** Button size preset */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: {
    pill: 'h-10 px-2.5 gap-2.5 text-[11px]',
    iconOnly: 'h-10 w-10',
    capsule: 'h-6 w-6',
  },
  md: {
    pill: 'h-12 px-3.5 gap-3 text-xs',
    iconOnly: 'h-12 w-12',
    capsule: 'h-7 w-7',
  },
  lg: {
    pill: 'h-14 px-4.5 gap-3.5 text-sm',
    iconOnly: 'h-14 w-14',
    capsule: 'h-8 w-8',
  },
} as const;

export function PaintBurstToggle({
  density = 'chain',
  palette = 'ink',
  durationMs,
  showLabel = true,
  size = 'md',
  className = '',
}: PaintBurstToggleProps) {
  const { isDark, isBursting, activeEvent, triggerPaintBurst } =
    usePaintBurstTheme();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const cfg = SIZE_MAP[size];

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    const isKeyboard = e.clientX === 0 && e.clientY === 0;
    const x = isKeyboard && rect ? rect.left + rect.width / 2 : e.clientX;
    const y = isKeyboard && rect ? rect.top + rect.height / 2 : e.clientY;

    triggerPaintBurst({ x, y, density, palette, durationMs });
  };

  const label = isDark ? 'DARK SPLAT' : 'LIGHT SPLAT';

  return (
    <>
      <motion.button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        aria-label={`Burst paint into ${isDark ? 'light' : 'dark'} mode`}
        aria-pressed={isDark}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scaleX: 1.12, scaleY: 0.86 }}
        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
        className={[
          'group relative inline-flex select-none items-center justify-center rounded-full',
          'cursor-pointer border border-[var(--border-hairline)]',
          'bg-[var(--bg-surface)] text-[var(--text-primary)]',
          'shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.14)]',
          'dark:shadow-[0_1px_2px_rgba(0,0,0,0.45),0_12px_30px_-14px_rgba(0,0,0,0.85)]',
          'transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 dark:focus-visible:outline-violet-400',
          showLabel ? cfg.pill : cfg.iconOnly,
          className,
        ].join(' ')}
      >
        {/* Pressurized Ink Capsule Icon — swells & pops micro-droplets on hover */}
        <span
          className={[
            'relative flex items-center justify-center rounded-full',
            'bg-[var(--bg-subtle)] ring-1 ring-inset ring-[var(--border-hairline)]',
            cfg.capsule,
          ].join(' ')}
        >
          {/* Main organic ink drop */}
          <motion.span
            aria-hidden="true"
            animate={{
              scale: isBursting ? [1, 1.35, 0.85, 1] : isHovered ? 1.12 : 1,
              borderRadius: isHovered
                ? '44% 56% 48% 52% / 54% 46% 54% 46%'
                : '50% 50% 50% 50%',
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            className="h-3.5 w-3.5 bg-[var(--text-primary)]"
          />

          {/* 3 tiny satellite paint specks peeking out on hover */}
          <motion.span
            aria-hidden="true"
            animate={{
              x: isHovered || isBursting ? 9 : 0,
              y: isHovered || isBursting ? -7 : 0,
              scale: isHovered || isBursting ? 1 : 0,
              opacity: isHovered || isBursting ? 0.9 : 0,
            }}
            transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            className="absolute h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-violet-400"
          />
          <motion.span
            aria-hidden="true"
            animate={{
              x: isHovered || isBursting ? -9 : 0,
              y: isHovered || isBursting ? 6 : 0,
              scale: isHovered || isBursting ? 1 : 0,
              opacity: isHovered || isBursting ? 0.85 : 0,
            }}
            transition={{ type: 'spring', stiffness: 340, damping: 18, delay: 0.03 }}
            className="absolute h-1 w-1 rounded-full bg-cyan-500 dark:bg-sky-400"
          />
          <motion.span
            aria-hidden="true"
            animate={{
              x: isHovered || isBursting ? 7 : 0,
              y: isHovered || isBursting ? 8 : 0,
              scale: isHovered || isBursting ? 1 : 0,
              opacity: isHovered || isBursting ? 0.8 : 0,
            }}
            transition={{ type: 'spring', stiffness: 340, damping: 18, delay: 0.05 }}
            className="absolute h-1 w-1 rounded-full bg-rose-500 dark:bg-fuchsia-400"
          />
        </span>

        {/* Rolling label */}
        {showLabel && (
          <span className="relative flex items-center pr-1">
            <span className="relative inline-flex h-[1.25em] min-w-[9.5ch] items-center overflow-hidden font-mono-code font-medium tracking-wider">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={label}
                  initial={{ y: 12, opacity: 0, filter: 'blur(3px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -12, opacity: 0, filter: 'blur(3px)' }}
                  transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                  className="inline-block whitespace-nowrap"
                >
                  {label}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        )}
      </motion.button>

      {/* Self-contained Framer Motion splash impact overlay */}
      <PaintSplashOverlay event={activeEvent} />
    </>
  );
}
