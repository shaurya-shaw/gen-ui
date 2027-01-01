import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  animate,
  LayoutGroup,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import {
  CAT_PEEK_MS,
  CAT_SWAT_IMPACT_MS,
  DEFAULT_CAT_FLIP_MS,
  PAGE_FLIP_EASE,
  type CatFlipNavItem,
  type CatFlipStyle,
  type CatSideMode,
  type CatSlapPhase,
  type ResolvedCatSide,
} from './catFlipMotion';
import { CornerCatSlapper } from './CornerCatSlapper';

export interface CatFlipNavbarViewportProps {
  items: CatFlipNavItem[];
  activeId: string;
  onChange: (nextId: string) => void;
  renderPage: (pageId: string) => React.ReactNode;
  /** 'book' = hinged book-page turn; 'card' = center 3D playing-card flip */
  flipStyle?: CatFlipStyle;
  /** Which top corner the pixel cat emerges from ('auto' picks by nav direction) */
  catSide?: CatSideMode;
  /** Duration (ms) of the 180° page flip itself */
  flipDurationMs?: number;
  className?: string;
}

/**
 * Self-contained Cat-Flip Navbar + 3D Page-Flip Viewport.
 * Click any icon -> a crisp pixel cat peeks from top-left or top-right,
 * swats the page with its paw, and flips the entire page 180° into the new page.
 */
export function CatFlipNavbarViewport({
  items,
  activeId,
  onChange,
  renderPage,
  flipStyle = 'book',
  catSide = 'auto',
  flipDurationMs = DEFAULT_CAT_FLIP_MS,
  className = '',
}: CatFlipNavbarViewportProps) {
  const instanceId = useId();
  const pillLayoutId = `cat-flip-pill-${instanceId}`;

  const [incomingId, setIncomingId] = useState<string | null>(null);
  const [catPhase, setCatPhase] = useState<CatSlapPhase>('hidden');
  const [resolvedSide, setResolvedSide] = useState<ResolvedCatSide>('right');
  const [slapTick, setSlapTick] = useState(0);
  const [isBusy, setIsBusy] = useState(false);

  const timersRef = useRef<number[]>([]);

  // Single 3D flip MotionValue: 0 -> -180 (slapped from right) or 0 -> +180 (slapped from left)
  const flipDeg = useMotionValue(0);

  // Outgoing front face darkens softly as it turns away (0 when flat at 0°)
  const frontShadowOpacity = useTransform(
    flipDeg,
    [-180, -90, 0, 90, 180],
    [0.26, 0.22, 0, 0.22, 0.26]
  );
  // Incoming back face starts slightly shaded at edge-on (±90°) and lands at 0 (zero dark overlay at ±180°!)
  const backShadowOpacity = useTransform(
    flipDeg,
    [-180, -105, -90, 0, 90, 105, 180],
    [0, 0.18, 0.24, 0.24, 0.24, 0.18, 0]
  );
  // Soft shadow cast onto the revealed underneath page in 'book' mode (0 when page finishes turning)
  const underShadowOpacity = useTransform(
    flipDeg,
    [-180, -110, -90, 0, 90, 110, 180],
    [0, 0.08, 0.16, 0.22, 0.16, 0.08, 0]
  );
  // Subtle perspective depth scale dip for center 'card' flip
  const cardScale = useTransform(
    flipDeg,
    [-180, -90, 0, 90, 180],
    [1, 0.93, 1, 0.93, 1]
  );

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleSelect = useCallback(
    (targetId: string) => {
      if (targetId === activeId || isBusy) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        onChange(targetId);
        return;
      }

      clearTimers();

      // Determine which top corner the pixel cat emerges from
      let side: ResolvedCatSide;
      if (catSide === 'auto') {
        const currIdx = items.findIndex((i) => i.id === activeId);
        const nextIdx = items.findIndex((i) => i.id === targetId);
        // Going forward (rightward tab) -> cat emerges from top-right to flip page left!
        // Going backward (leftward tab) -> cat emerges from top-left to flip page right!
        side = nextIdx >= currIdx ? 'right' : 'left';
      } else {
        side = catSide;
      }

      setIsBusy(true);
      setResolvedSide(side);
      setSlapTick((t) => t + 1);
      flipDeg.set(0);
      setIncomingId(targetId);

      // Beat 1: Cat peeks out from the chosen corner
      setCatPhase('peek');

      // Beat 2: Cat swings its pixel paw and strikes the page corner!
      const tSwat = window.setTimeout(() => {
        setCatPhase('swat');

        // Beat 3: Instant the paw connects, launch the 180° 3D page flip!
        const tFlip = window.setTimeout(async () => {
          const targetDeg = side === 'right' ? -180 : 180;
          const flipSec = flipDurationMs / 1000;

          // Beat 4: Cat casually retreats behind the corner midway through the flip
          const tRetreat = window.setTimeout(() => {
            setCatPhase('retreat');
          }, Math.round(flipDurationMs * 0.55));
          timersRef.current.push(tRetreat);

          await animate(flipDeg, targetDeg, {
            duration: flipSec,
            ease: PAGE_FLIP_EASE,
          }).finished;

          // Commit new active page & cleanly reset 3D stage
          onChange(targetId);
          setIncomingId(null);
          flipDeg.set(0);
          setCatPhase('hidden');
          setIsBusy(false);
        }, CAT_SWAT_IMPACT_MS);

        timersRef.current.push(tFlip);
      }, CAT_PEEK_MS);

      timersRef.current.push(tSwat);
    },
    [activeId, catSide, clearTimers, flipDeg, flipDurationMs, isBusy, items, onChange]
  );

  const visualActiveId = incomingId ?? activeId;
  const isFlipping = incomingId !== null;
  const bookHingeOrigin = resolvedSide === 'right' ? '0% 50%' : '100% 50%';

  return (
    <div
      className={[
        'relative overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]',
        className,
      ].join(' ')}
    >
      {/* Top Minimal Navbar — stays steady while the cat pops out and flips the page below */}
      <div className="pointer-events-none absolute inset-x-0 top-4 z-40 flex justify-center px-4">
        <LayoutGroup id={instanceId}>
          <nav
            aria-label="Cat-flip navigation"
            className={[
              'pointer-events-auto relative flex items-center justify-center gap-1 rounded-full',
              'border border-[var(--border-hairline)]',
              'bg-[var(--bg-surface)]/92 px-2 py-1.5 backdrop-blur-md',
              'shadow-[0_2px_8px_rgba(0,0,0,0.05),0_12px_32px_-12px_rgba(0,0,0,0.16)]',
              'dark:shadow-[0_2px_10px_rgba(0,0,0,0.45),0_14px_36px_-12px_rgba(0,0,0,0.85)]',
            ].join(' ')}
          >
            {items.map((item) => {
              const isActive = item.id === visualActiveId;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  disabled={isBusy}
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
                  {isActive && (
                    <motion.span
                      layoutId={pillLayoutId}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-subtle)] ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center">
                    {item.icon}
                  </span>
                  <span className="relative z-10 hidden sm:inline">
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </nav>
        </LayoutGroup>
      </div>

      {/* Corner Pixel Cat Slapper */}
      <CornerCatSlapper
        side={resolvedSide}
        phase={catPhase}
        slapTick={slapTick}
      />

      {/* 3D Page Flip Stage */}
      <div
        style={{ perspective: 1600 }}
        className="relative h-full w-full"
      >
        {!isFlipping ? (
          /* Resting active page */
          <div className="h-full w-full">{renderPage(activeId)}</div>
        ) : flipStyle === 'card' ? (
          /* MODE 1: Center 3D Playing-Card Flip (0° -> ±180°) */
          <motion.div
            style={{
              rotateY: flipDeg,
              scale: cardScale,
              transformOrigin: '50% 50%',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
            className="relative h-full w-full"
          >
            {/* Front face: outgoing page */}
            <div
              style={{ backfaceVisibility: 'hidden' }}
              className="absolute inset-0 h-full w-full overflow-hidden"
            >
              {renderPage(activeId)}
              <motion.div
                aria-hidden="true"
                style={{ opacity: frontShadowOpacity }}
                className="pointer-events-none absolute inset-0 bg-black"
              />
            </div>

            {/* Back face (rotated 180°): incoming page lands upright at ±180°! */}
            <div
              style={{
                transform: 'rotateY(180deg)',
                backfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 h-full w-full overflow-hidden"
            >
              {renderPage(incomingId)}
              <motion.div
                aria-hidden="true"
                style={{ opacity: backShadowOpacity }}
                className="pointer-events-none absolute inset-0 bg-black"
              />
            </div>
          </motion.div>
        ) : (
          /* MODE 2: Hinged Book-Page Turn (old page flips around opposite spine revealing new page beneath!) */
          <div className="relative h-full w-full">
            {/* Base layer underneath: the new incoming page waiting cleanly face-up */}
            <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
              {renderPage(incomingId)}
              {/* Soft shadow cast by the turning sheet lifting off the new page */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: underShadowOpacity }}
                className="pointer-events-none absolute inset-0 bg-black"
              />
            </div>

            {/* Turning sheet hinged on the opposite spine edge */}
            <motion.div
              style={{
                rotateY: flipDeg,
                transformOrigin: bookHingeOrigin,
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
              className="absolute inset-0 z-10 h-full w-full"
            >
              {/* Front of turning sheet: outgoing page */}
              <div
                style={{ backfaceVisibility: 'hidden' }}
                className="absolute inset-0 h-full w-full overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.28)]"
              >
                {renderPage(activeId)}
                <motion.div
                  aria-hidden="true"
                  style={{ opacity: frontShadowOpacity }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent"
                />
              </div>

              {/* Back of turning sheet: clean physical paper underside as the page swings past 90° */}
              <div
                style={{
                  transform: 'rotateY(180deg)',
                  backfaceVisibility: 'hidden',
                }}
                className="absolute inset-0 h-full w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)] shadow-[0_0_40px_rgba(0,0,0,0.3)]"
              >
                <div
                  className={[
                    'h-full w-full',
                    resolvedSide === 'right'
                      ? 'bg-gradient-to-r from-black/15 via-transparent to-black/5 dark:from-black/45 dark:to-white/[0.03]'
                      : 'bg-gradient-to-l from-black/15 via-transparent to-black/5 dark:from-black/45 dark:to-white/[0.03]',
                  ].join(' ')}
                />
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
