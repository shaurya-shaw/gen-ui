import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useRevolutionTheme } from './useRevolutionTheme';
import { OrbitalSweepOverlay } from './OrbitalSweepOverlay';
import type { CloudChaos, PixelScale } from './revolutionMotion';

export interface RevolutionThemeToggleProps {
  /** Pixel block granularity of the cloud */
  pixelScale?: PixelScale;
  /** How irregular/billowy the cloud edge is */
  cloudChaos?: CloudChaos;
  /** Override total revolution duration in ms */
  durationMs?: number;
  /** Show orbital readout text alongside the dial */
  showLabel?: boolean;
  /** Button size preset */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: {
    pill: 'h-10 px-2.5 gap-2.5 text-[11px]',
    dialOnly: 'h-10 w-10',
    dialPx: 26,
  },
  md: {
    pill: 'h-12 px-3.5 gap-3 text-xs',
    dialOnly: 'h-12 w-12',
    dialPx: 32,
  },
  lg: {
    pill: 'h-14 px-4.5 gap-3.5 text-sm',
    dialOnly: 'h-14 w-14',
    dialPx: 38,
  },
} as const;

export function RevolutionThemeToggle({
  pixelScale = 'medium',
  cloudChaos = 'billowy',
  durationMs,
  showLabel = true,
  size = 'md',
  className = '',
}: RevolutionThemeToggleProps) {
  const { isDark, isRevolving, activeEvent, triggerRevolution } =
    useRevolutionTheme();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Subtle gyroscopic 3D tilt following cursor
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const rotateY = useSpring(useTransform(normX, [-1, 1], [-10, 10]), {
    stiffness: 260,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(normY, [-1, 1], [10, -10]), {
    stiffness: 260,
    damping: 20,
  });

  const cfg = SIZE_MAP[size];

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    normX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    normY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    normX.set(0);
    normY.set(0);
  };

  const handleClick = () => {
    triggerRevolution({ pixelScale, cloudChaos, durationMs });
  };

  const label = isDark ? 'NIGHT ARC' : 'DAY ARC';

  // Revolve along the upper 180° semicircle (-70° on left horizon -> +70° on right horizon)
  const orbArcAngle = isDark ? (isHovered ? 56 : 70) : isHovered ? -56 : -70;

  return (
    <>
      <motion.button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`Revolve to ${isDark ? 'light' : 'dark'} mode`}
        aria-pressed={isDark}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 500,
        }}
        whileTap={{ scale: 0.94 }}
        className={[
          'group relative inline-flex select-none items-center justify-center rounded-full',
          'cursor-pointer border border-[var(--border-hairline)]',
          'bg-[var(--bg-surface)] text-[var(--text-primary)]',
          'shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.14)]',
          'dark:shadow-[0_1px_2px_rgba(0,0,0,0.45),0_12px_30px_-14px_rgba(0,0,0,0.85)]',
          'transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:focus-visible:outline-violet-400',
          showLabel ? cfg.pill : cfg.dialOnly,
          className,
        ].join(' ')}
      >
        {/* Miniature 180° Bottom-Origin Semicircle Horizon Dial */}
        <span
          style={{ width: cfg.dialPx, height: cfg.dialPx }}
          className="relative flex items-center justify-center overflow-hidden rounded-full bg-[var(--bg-subtle)] ring-1 ring-inset ring-[var(--border-hairline)]"
        >
          <svg
            width={cfg.dialPx}
            height={cfg.dialPx}
            viewBox="0 0 36 36"
            fill="none"
            className="overflow-visible"
            aria-hidden="true"
          >
            {/* Bottom horizon baseline */}
            <line
              x1="6"
              y1="25"
              x2="30"
              y2="25"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Upper 180° semicircular orbital track */}
            <path
              d="M 7.5 25 A 10.5 10.5 0 0 1 28.5 25"
              stroke="currentColor"
              strokeOpacity="0.24"
              strokeWidth="1.2"
              strokeDasharray="2 2.2"
              strokeLinecap="round"
            />

            {/* Revolving pixel-orb sweeping along the 180° semicircle anchored at bottom-center (18, 25) */}
            <motion.g
              initial={false}
              animate={{ rotate: orbArcAngle }}
              style={{ originX: '18px', originY: '25px' }}
              transition={{
                type: 'spring',
                stiffness: 110,
                damping: 16,
                mass: 0.9,
              }}
            >
              {/* Tiny trailing pixel cluster */}
              <rect
                x="15.5"
                y="12"
                width="5"
                height="5"
                rx="0.6"
                fill={isDark ? '#a78bfa' : '#f59e0b'}
              />
              <rect
                x="12.5"
                y="14.5"
                width="2.2"
                height="2.2"
                fill={isDark ? '#c4b5fd' : '#fbbf24'}
                opacity={isHovered || isRevolving ? 0.9 : 0.45}
              />
              <rect
                x="21.3"
                y="14.5"
                width="2.2"
                height="2.2"
                fill={isDark ? '#c4b5fd' : '#fbbf24'}
                opacity={isHovered || isRevolving ? 0.9 : 0.45}
              />
            </motion.g>

            {/* Bottom-center pivot dot */}
            <circle
              cx="18"
              cy="25"
              r="1.6"
              fill="currentColor"
              opacity="0.55"
            />
          </svg>
        </span>

        {/* Optional rolling readout */}
        {showLabel && (
          <span className="relative flex items-center gap-2 pr-1">
            <span className="relative inline-flex h-[1.25em] min-w-[8.5ch] items-center overflow-hidden font-mono-code font-medium tracking-wider">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={label}
                  initial={{ y: 12, opacity: 0, filter: 'blur(3px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -12, opacity: 0, filter: 'blur(3px)' }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="inline-block whitespace-nowrap"
                >
                  {label}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        )}
      </motion.button>

      {/* Pure Framer Motion 180° Semicircle Pixel-Cloud Portal */}
      <OrbitalSweepOverlay event={activeEvent} />
    </>
  );
}
