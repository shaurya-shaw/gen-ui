import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useScreenTearTheme } from './useScreenTearTheme';
import type { TearIntensity } from './screenTearMotion';

export interface ScreenTearToggleProps {
  /** Number of stretch-mark tears across the screen */
  intensity?: TearIntensity;
  /** Override total rip duration in ms */
  durationMs?: number;
  /** Show rolling label */
  showLabel?: boolean;
  /** Button size preset */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: {
    pill: 'h-10 px-2.5 gap-2.5 text-[11px]',
    iconOnly: 'h-10 w-10',
    iconBox: 24,
  },
  md: {
    pill: 'h-12 px-3.5 gap-3 text-xs',
    iconOnly: 'h-12 w-12',
    iconBox: 28,
  },
  lg: {
    pill: 'h-14 px-4.5 gap-3.5 text-sm',
    iconOnly: 'h-14 w-14',
    iconBox: 32,
  },
} as const;

export function ScreenTearToggle({
  intensity = 'ripped',
  durationMs,
  showLabel = true,
  size = 'md',
  className = '',
}: ScreenTearToggleProps) {
  const { isDark, isTearing, triggerScreenTear } = useScreenTearTheme();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const cfg = SIZE_MAP[size];

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    const isKeyboard = e.clientX === 0 && e.clientY === 0;
    const x = isKeyboard && rect ? rect.left + rect.width / 2 : e.clientX;
    const y = isKeyboard && rect ? rect.top + rect.height / 2 : e.clientY;

    triggerScreenTear({ x, y, intensity, durationMs });
  };

  const label = isDark ? 'TEAR // DARK' : 'TEAR // LIGHT';
  const splitOffset = isTearing ? 3.5 : isHovered ? 2.1 : 0;

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      aria-label={`Tear screen into ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={[
        'group relative inline-flex select-none items-center justify-center rounded-full',
        'cursor-pointer border border-[var(--border-hairline)]',
        'bg-[var(--bg-surface)] text-[var(--text-primary)]',
        'shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.14)]',
        'dark:shadow-[0_1px_2px_rgba(0,0,0,0.45),0_12px_30px_-14px_rgba(0,0,0,0.85)]',
        'transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:focus-visible:outline-zinc-400',
        showLabel ? cfg.pill : cfg.iconOnly,
        className,
      ].join(' ')}
    >
      {/* Split-Seam Fabric Tear Icon — pulls apart along a jagged crack on hover */}
      <span
        style={{ width: cfg.iconBox, height: cfg.iconBox }}
        className="relative flex items-center justify-center overflow-hidden rounded-full bg-[var(--bg-subtle)] ring-1 ring-inset ring-[var(--border-hairline)]"
      >
        <svg
          width={cfg.iconBox}
          height={cfg.iconBox}
          viewBox="0 0 28 28"
          fill="none"
          className="overflow-visible"
          aria-hidden="true"
        >
          {/* Left torn half */}
          <motion.path
            d="M7 7H14.5L12.5 11L15.8 15.5L13 21H7V7Z"
            fill="currentColor"
            fillOpacity="0.88"
            initial={false}
            animate={{
              x: -splitOffset,
              rotate: isHovered || isTearing ? -4 : 0,
            }}
            style={{ originX: '10px', originY: '14px' }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          />

          {/* Right torn half */}
          <motion.path
            d="M14.5 7H21V21H13L15.8 15.5L12.5 11L14.5 7Z"
            fill="currentColor"
            fillOpacity="0.42"
            initial={false}
            animate={{
              x: splitOffset,
              rotate: isHovered || isTearing ? 4 : 0,
            }}
            style={{ originX: '18px', originY: '14px' }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          />
        </svg>
      </span>

      {/* Rolling label */}
      {showLabel && (
        <span className="relative flex items-center pr-1">
          <span className="relative inline-flex h-[1.25em] min-w-[10.5ch] items-center overflow-hidden font-mono-code font-medium tracking-wider">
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
  );
}
