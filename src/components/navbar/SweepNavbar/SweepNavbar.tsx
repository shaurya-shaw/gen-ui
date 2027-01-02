import React, { useCallback, useId, useRef, useState } from 'react';
import {
  animate,
  LayoutGroup,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import {
  DEFAULT_SWEEP_DURATION_MS,
  SWEEP_DOWN_EASE,
  SWEEP_RETURN_EASE,
  type SweepNavItem,
  type SweepReturnStyle,
  type SweepWidthMode,
} from './sweepNavMotion';

export interface SweepNavbarViewportProps {
  /** Navigation items with icons & labels */
  items: SweepNavItem[];
  /** Currently active page id */
  activeId: string;
  /** Called as soon as the sweep commits to the new page */
  onChange: (nextId: string) => void;
  /** Render function for any page id (rendered for both outgoing & incoming during sweep) */
  renderPage: (pageId: string) => React.ReactNode;
  /** How the navbar returns to the top after sweeping down */
  returnStyle?: SweepReturnStyle;
  /** Whether the navbar expands into a sleek full-width wiper beam while sweeping */
  widthMode?: SweepWidthMode;
  /** Duration of the top-to-bottom sweep in ms */
  durationMs?: number;
  /** Optional className for the outer viewport frame */
  className?: string;
}

const TOP_GAP_PX = 16;

/**
 * Self-contained Sweeping Transition Navbar + Viewport.
 * Looks like a clean, minimal top navbar at rest. When an icon is clicked,
 * the navbar itself sweeps smoothly from top to bottom while revealing the
 * clicked page directly behind it in 1:1 Framer Motion lockstep.
 */
export function SweepNavbarViewport({
  items,
  activeId,
  onChange,
  renderPage,
  returnStyle = 'glide-back',
  widthMode = 'beam',
  durationMs = DEFAULT_SWEEP_DURATION_MS,
  className = '',
}: SweepNavbarViewportProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const instanceId = useId();
  const pillLayoutId = `sweep-nav-pill-${instanceId}`;

  const [incomingId, setIncomingId] = useState<string | null>(null);
  const [isSweeping, setIsSweeping] = useState(false);
  const [isReturning, setIsReturning] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Single synchronized MotionValues — zero React re-renders during the 60/120fps sweep
  const navY = useMotionValue(0);
  const revealPct = useMotionValue(0); // 0 -> 100 (% revealed from top)
  const navOpacity = useMotionValue(1);

  const incomingClipPath = useTransform(
    revealPct,
    (pct) => `inset(0% 0% ${Math.max(0, 100 - pct).toFixed(2)}% 0%)`
  );
  // Subtle settling parallax on the incoming page as the navbar sweeps over it
  const incomingParallaxY = useTransform(revealPct, [0, 100], [-10, 0]);
  const incomingScale = useTransform(revealPct, [0, 100], [0.992, 1]);
  const beamGlowOpacity = useMotionTemplate`${useTransform(
    revealPct,
    [0, 12, 88, 100],
    [0, 1, 1, 0]
  )}`;

  const handleSelect = useCallback(
    async (targetId: string) => {
      if (targetId === activeId || isSweeping || isReturning) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        onChange(targetId);
        return;
      }

      const containerH = containerRef.current?.getBoundingClientRect().height ?? 560;
      const navH = navRef.current?.getBoundingClientRect().height ?? 48;
      const sweepSec = durationMs / 1000;

      // Mount incoming page clipped at 0% (invisible above top edge)
      revealPct.set(0);
      navY.set(0);
      navOpacity.set(1);
      setIncomingId(targetId);
      setIsSweeping(true);

      // Wait one paint frame so the incoming page layer is mounted cleanly before sweeping
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => resolve())
      );

      // Phase 1: Sweep the navbar from Top -> Bottom while unveiling the clicked page behind it
      const bottomTargetY =
        returnStyle === 'wrap-top'
          ? containerH + 24
          : Math.max(0, containerH - TOP_GAP_PX - navH - 12);

      await Promise.all([
        animate(navY, bottomTargetY, {
          duration: sweepSec,
          ease: SWEEP_DOWN_EASE,
        }).finished,
        animate(revealPct, 100, {
          duration: sweepSec,
          ease: SWEEP_DOWN_EASE,
        }).finished,
      ]);

      // Commit the new active page cleanly (now 100% revealed)
      onChange(targetId);
      setIncomingId(null);
      setIsSweeping(false);
      setIsReturning(true);

      // Phase 2: Return the navbar smoothly to its resting spot at the top
      if (returnStyle === 'wrap-top') {
        navOpacity.set(0);
        navY.set(-(navH + TOP_GAP_PX + 16));
        navOpacity.set(1);
        await animate(navY, 0, {
          duration: Math.max(0.36, sweepSec * 0.62),
          ease: SWEEP_RETURN_EASE,
        }).finished;
      } else {
        await animate(navY, 0, {
          duration: Math.max(0.42, sweepSec * 0.72),
          ease: SWEEP_RETURN_EASE,
        }).finished;
      }

      setIsReturning(false);
    },
    [
      activeId,
      durationMs,
      isReturning,
      isSweeping,
      navOpacity,
      navY,
      onChange,
      revealPct,
      returnStyle,
    ]
  );

  const visualActiveId = incomingId ?? activeId;
  const expandBeam = isSweeping && widthMode === 'beam';

  return (
    <div
      ref={containerRef}
      className={[
        'relative overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]',
        className,
      ].join(' ')}
    >
      {/* Layer 1: Current (Outgoing) Page — sits cleanly underneath opaque Layer 2 */}
      <div className="relative z-0 h-full w-full bg-[var(--bg-canvas)]">
        {renderPage(activeId)}
      </div>

      {/* Layer 2: Incoming Page — opaque backing + revealed top-to-bottom in exact lockstep */}
      {incomingId && (
        <motion.div
          aria-hidden="true"
          style={{
            clipPath: incomingClipPath,
            willChange: 'clip-path',
          }}
          className="pointer-events-none absolute inset-0 z-10 bg-[var(--bg-canvas)]"
        >
          <motion.div
            style={{ y: incomingParallaxY, scale: incomingScale }}
            className="h-full w-full bg-[var(--bg-canvas)]"
          >
            {renderPage(incomingId)}
          </motion.div>
        </motion.div>
      )}

      {/* Layer 3: The Sweeping Navbar itself */}
      <motion.div
        style={{
          top: TOP_GAP_PX,
          y: navY,
          opacity: navOpacity,
          willChange: 'transform',
        }}
        className="pointer-events-none absolute inset-x-0 z-30 flex justify-center px-4"
      >
        <LayoutGroup id={instanceId}>
          <motion.nav
            ref={navRef}
            aria-label="Primary portfolio navigation"
            animate={{
              width: expandBeam ? '100%' : 'auto',
            }}
            transition={{
              width: { duration: 0.28, ease: SWEEP_RETURN_EASE },
            }}
            className={[
              'pointer-events-auto relative flex items-center justify-center gap-1 rounded-full',
              'border border-[var(--border-hairline)]',
              'bg-[var(--bg-surface)]/92 backdrop-blur-md',
              'px-2 py-1.5',
              'shadow-[0_2px_8px_rgba(0,0,0,0.05),0_12px_32px_-12px_rgba(0,0,0,0.16)]',
              'dark:shadow-[0_2px_10px_rgba(0,0,0,0.45),0_14px_36px_-12px_rgba(0,0,0,0.85)]',
            ].join(' ')}
          >
            {/* Subtle luminous wiper-edge glow along the bottom rim ONLY while actively sweeping */}
            <motion.span
              aria-hidden="true"
              style={{ opacity: isSweeping ? beamGlowOpacity : 0 }}
              className="pointer-events-none absolute inset-x-6 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent dark:via-violet-400"
            />
            <motion.span
              aria-hidden="true"
              style={{ opacity: isSweeping ? beamGlowOpacity : 0 }}
              className="pointer-events-none absolute inset-x-10 -bottom-2 h-4 rounded-full bg-indigo-500/20 blur-md dark:bg-violet-400/25"
            />

            {items.map((item) => {
              const isActive = item.id === visualActiveId;
              const isHovered = item.id === hoveredId;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  onPointerEnter={() => setHoveredId(item.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  disabled={isSweeping || isReturning}
                  aria-current={isActive ? 'page' : undefined}
                  whileTap={{ scale: 0.92 }}
                  className={[
                    'relative flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors',
                    'disabled:cursor-default',
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {/* Active pill indicator — stays strictly locked inside the navbar */}
                  {isActive && (
                    <motion.span
                      layoutId={!isSweeping && !isReturning ? pillLayoutId : undefined}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-subtle)] ring-1 ring-[var(--border-hairline)]"
                    />
                  )}

                  {/* Icon with subtle hover lift */}
                  <motion.span
                    animate={{
                      y: isHovered && !isSweeping ? -1.5 : 0,
                      scale: isActive ? 1.06 : 1,
                    }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className="relative z-10 flex items-center justify-center"
                  >
                    {item.icon}
                  </motion.span>

                  {/* Crisp label */}
                  <span className="relative z-10 hidden sm:inline">
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </motion.nav>
        </LayoutGroup>
      </motion.div>
    </div>
  );
}
