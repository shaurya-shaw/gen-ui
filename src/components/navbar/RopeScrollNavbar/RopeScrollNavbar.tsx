import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  animate,
  LayoutGroup,
  motion,
  useMotionValue,
  type AnimationPlaybackControls,
} from 'framer-motion';
import {
  computeRopeScrollDurationSec,
  DEFAULT_ROPE_SPEED_SCALE,
  ROPE_SCROLL_EASE,
  type RopeNavItem,
  type StickmanAction,
  type StickmanSide,
} from './ropeNavMotion';
import { StickmanRopeRig } from './StickmanRopeRig';

export interface RopeScrollSection extends RopeNavItem {
  content: React.ReactNode;
}

export interface RopeScrollViewportProps {
  /** Ordered single-page sections rendered vertically inside the scroll container */
  sections: RopeScrollSection[];
  /** Side of the viewport where the stickman appears on desktop/laptop */
  side?: StickmanSide;
  /** Scroll speed multiplier (0.5 = slower cinematic haul, 1.5 = snappier) */
  speedScale?: number;
  /** Optional className for the outer viewport frame */
  className?: string;
}

const COMPACT_BREAKPOINT_PX = 640;

/**
 * Self-contained Single-Page Portfolio Scrollable Viewport + Stickman Rope Navbar.
 *
 * - Minimal floating top navbar at rest (stickman hidden)
 * - Hovering the navbar reveals an articulated vector stickman gripping a rope
 *   anchored to a top-edge pulley (left/right side on desktop, right next to the
 *   navbar on mobile view)
 * - Clicking a section below makes the stickman pull the rope hand-over-hand as
 *   the page scrolls smoothly down in 1:1 lockstep
 * - Clicking a section above makes the stickman ease/release the rope upward bit
 *   by bit as the page glides smoothly back up
 * - Automatically disappears cleanly right after finishing the scroll
 */
export function RopeScrollViewport({
  sections,
  side = 'right',
  speedScale = DEFAULT_ROPE_SPEED_SCALE,
  className = '',
}: RopeScrollViewportProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const scrollAnimRef = useRef<AnimationPlaybackControls | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const instanceId = useId();
  const pillLayoutId = `rope-nav-pill-${instanceId}`;

  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const [isNavHovered, setIsNavHovered] = useState(false);
  const [dismissedAfterScroll, setDismissedAfterScroll] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [action, setAction] = useState<StickmanAction>('idle');
  const [targetLabel, setTargetLabel] = useState<string | null>(null);
  const [viewportSize, setViewportSize] = useState({ width: 840, height: 490 });
  const [navRightEdgeX, setNavRightEdgeX] = useState<number | undefined>(undefined);
  const isCompact = viewportSize.width < COMPACT_BREAKPOINT_PX;

  // Synced 1:1 with scrollTop so rope weave dashes & top-center pulley spin match page travel
  const ropeOffset = useMotionValue(0);

  // Measure outer viewport & navbar pill edge via ResizeObserver so the inclined rope
  // always connects the exact top-center pulley behind the navbar to the stickman's hands
  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const updateSize = () => {
      const outerRect = el.getBoundingClientRect();
      setViewportSize({
        width: outerRect.width || 840,
        height: outerRect.height || 490,
      });
      if (navRef.current) {
        const navRect = navRef.current.getBoundingClientRect();
        setNavRightEdgeX(navRect.right - outerRect.left);
      }
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    if (navRef.current) ro.observe(navRef.current);
    return () => ro.disconnect();
  }, []);

  // Scroll-spy for manual scrolling + live rope sync when visible
  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const handleScroll = () => {
      const st = scroller.scrollTop;
      ropeOffset.set(st);

      if (isProgrammaticScrollRef.current) return;

      // Highlight the section nearest to the upper third of the scroll viewport
      const anchorY = st + scroller.clientHeight * 0.34;
      let current = sections[0]?.id ?? '';
      for (const sec of sections) {
        const node = sectionRefs.current[sec.id];
        if (!node) continue;
        if (node.offsetTop <= anchorY) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    const cancelOnManualInput = () => {
      if (!isProgrammaticScrollRef.current) return;
      scrollAnimRef.current?.stop();
      scrollAnimRef.current = null;
      isProgrammaticScrollRef.current = false;
      setIsScrolling(false);
      setAction('idle');
      setTargetLabel(null);
    };

    scroller.addEventListener('scroll', handleScroll, { passive: true });
    scroller.addEventListener('wheel', cancelOnManualInput, { passive: true });
    scroller.addEventListener('touchstart', cancelOnManualInput, { passive: true });

    return () => {
      scroller.removeEventListener('scroll', handleScroll);
      scroller.removeEventListener('wheel', cancelOnManualInput);
      scroller.removeEventListener('touchstart', cancelOnManualInput);
    };
  }, [ropeOffset, sections]);

  // Cleanup any running animation or hide timer on unmount
  useEffect(() => {
    return () => {
      scrollAnimRef.current?.stop();
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback(
    (target: RopeScrollSection) => {
      const scroller = scrollRef.current;
      const targetEl = sectionRefs.current[target.id];
      if (!scroller || !targetEl) return;

      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }

      const startY = scroller.scrollTop;
      const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const targetY = Math.min(maxScroll, Math.max(0, targetEl.offsetTop));
      const delta = targetY - startY;

      setActiveId(target.id);
      setDismissedAfterScroll(false);

      // Already right on this section — do a quick calm vanish
      if (Math.abs(delta) < 6) {
        setAction('idle');
        setTargetLabel(null);
        hideTimerRef.current = window.setTimeout(() => {
          setDismissedAfterScroll(true);
        }, 280);
        return;
      }

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        scroller.scrollTop = targetY;
        ropeOffset.set(targetY);
        setDismissedAfterScroll(true);
        return;
      }

      // Stop any in-flight scroll seamlessly before starting the new pull/release
      scrollAnimRef.current?.stop();

      const nextAction: StickmanAction = delta > 0 ? 'pulling' : 'releasing';
      const durationSec = computeRopeScrollDurationSec(delta, speedScale);

      isProgrammaticScrollRef.current = true;
      setIsScrolling(true);
      setAction(nextAction);
      setTargetLabel(target.label.toUpperCase());

      const controls = animate(startY, targetY, {
        duration: durationSec,
        ease: ROPE_SCROLL_EASE,
        onUpdate: (latest) => {
          scroller.scrollTop = latest;
          ropeOffset.set(latest);
        },
        onComplete: () => {
          isProgrammaticScrollRef.current = false;
          setAction('idle');
          setTargetLabel(null);

          // Hold a tiny calm beat so the stickman finishes gripping, then smoothly vanish
          hideTimerRef.current = window.setTimeout(() => {
            setIsScrolling(false);
            setDismissedAfterScroll(true);
          }, 340);
        },
      });

      scrollAnimRef.current = controls;
    },
    [ropeOffset, speedScale]
  );

  // Stickman appears on navbar hover OR while actively scrolling,
  // and cleanly disappears right after finishing a click-scroll!
  const showStickman = isScrolling || (isNavHovered && !dismissedAfterScroll);

  return (
    <div
      ref={outerRef}
      className={[
        'relative overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]',
        className,
      ].join(' ')}
    >
      {/* ===================================================================
          TOP-CENTER PULLEY + INCLINED ROPE (z-20: strictly BEHIND navbar z-30!)
          + ARTICULATED STICKMAN (Right/Left side on Desktop, Next to Navbar on Mobile)
         =================================================================== */}
      <StickmanRopeRig
        visible={showStickman}
        action={action}
        ropeOffset={ropeOffset}
        viewportSize={viewportSize}
        navRightEdgeX={navRightEdgeX}
        side={side}
        placement={isCompact ? 'top-bar' : 'side'}
        targetLabel={targetLabel}
      />

      {/* ===================================================================
          STICKY MINIMAL FLOATING TOP NAVBAR (z-30: sits cleanly IN FRONT OF rope!)
         =================================================================== */}
      <div className="pointer-events-none absolute inset-x-0 top-6 z-30 flex items-start justify-center px-3">
        <div
          onPointerEnter={() => {
            setIsNavHovered(true);
            setDismissedAfterScroll(false);
          }}
          onPointerLeave={() => {
            setIsNavHovered(false);
          }}
          className="pointer-events-auto flex items-start"
        >
          <LayoutGroup id={instanceId}>
            <nav
              ref={navRef}
              aria-label="Single-page rope scroll navigation"
              className={[
                'relative flex items-center gap-0.5 rounded-full sm:gap-1',
                'border border-[var(--border-hairline)]',
                'bg-[var(--bg-surface)]/95 backdrop-blur-md',
                'px-1.5 py-1.5 sm:px-2',
                'shadow-[0_2px_8px_rgba(0,0,0,0.05),0_12px_32px_-12px_rgba(0,0,0,0.16)]',
                'dark:shadow-[0_2px_10px_rgba(0,0,0,0.45),0_14px_36px_-12px_rgba(0,0,0,0.85)]',
              ].join(' ')}
            >
              {sections.map((sec) => {
                const isActive = sec.id === activeId;
                return (
                  <motion.button
                    key={sec.id}
                    type="button"
                    onClick={() => handleNavigate(sec)}
                    onPointerEnter={() => {
                      // Moving cursor onto another nav item wakes the stickman right back up
                      if (dismissedAfterScroll) setDismissedAfterScroll(false);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    whileTap={{ scale: 0.93 }}
                    className={[
                      'relative flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-medium transition-colors sm:px-3.5',
                      isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                    ].join(' ')}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={pillLayoutId}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--bg-subtle)] ring-1 ring-[var(--border-hairline)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center justify-center">
                      {sec.icon}
                    </span>
                    {!isCompact && (
                      <span className="relative z-10">{sec.label}</span>
                    )}
                  </motion.button>
                );
              })}
            </nav>
          </LayoutGroup>
        </div>
      </div>

      {/* ===================================================================
          REAL SINGLE-PAGE SCROLLABLE PORTFOLIO CONTENT
         =================================================================== */}
      <div
        ref={scrollRef}
        className="h-full w-full overflow-y-auto scroll-auto"
      >
        {sections.map((sec) => (
          <section
            key={sec.id}
            ref={(el) => {
              sectionRefs.current[sec.id] = el;
            }}
            id={`rope-sec-${sec.id}`}
            className="min-h-full w-full"
          >
            {sec.content}
          </section>
        ))}
      </div>
    </div>
  );
}
