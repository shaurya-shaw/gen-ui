import { AnimatePresence, motion } from 'framer-motion';
import type { CatSlapPhase, ResolvedCatSide } from './catFlipMotion';

interface CornerCatSlapperProps {
  side: ResolvedCatSide;
  phase: CatSlapPhase;
  /** Unique counter so each swat replays the comic pixel impact spark cleanly */
  slapTick: number;
}

/**
 * Crisp pixel-art SVG cat that peeks out from the top-left or top-right corner,
 * winds up its pixel paw, smacks the corner of the page, and retreats innocently.
 */
export function CornerCatSlapper({
  side,
  phase,
  slapTick,
}: CornerCatSlapperProps) {
  const isRight = side === 'right';
  const isVisible = phase !== 'hidden';
  const isSwatting = phase === 'swat';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={`${side}-${slapTick}`}
          aria-hidden="true"
          initial={{
            x: isRight ? 115 : -115,
            y: -14,
            rotate: isRight ? 14 : -14,
            opacity: 0,
          }}
          animate={
            phase === 'retreat'
              ? {
                  x: isRight ? 120 : -120,
                  y: -10,
                  rotate: isRight ? 10 : -10,
                  opacity: 0,
                }
              : {
                  x: isRight ? 6 : -6,
                  y: 0,
                  rotate: 0,
                  opacity: 1,
                }
          }
          exit={{
            x: isRight ? 120 : -120,
            opacity: 0,
          }}
          transition={
            phase === 'retreat'
              ? { duration: 0.24, ease: [0.4, 0, 1, 1] }
              : { type: 'spring', stiffness: 360, damping: 24 }
          }
          className={[
            'pointer-events-none absolute top-14 z-50 select-none',
            isRight ? 'right-0' : 'left-0',
          ].join(' ')}
        >
          {/* Mirror cleanly on the left side so the cat always faces inward toward the page */}
          <div style={{ transform: isRight ? undefined : 'scaleX(-1)' }}>
            <svg
              width="108"
              height="84"
              viewBox="0 0 36 28"
              fill="none"
              shapeRendering="crispEdges"
              className="overflow-visible drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)]"
            >
              {/* Cat body clinging to the right screen edge */}
              <rect x="24" y="9" width="12" height="12" className="fill-zinc-900 dark:fill-zinc-100" />
              <rect x="26" y="10" width="10" height="10" className="fill-zinc-800 dark:fill-zinc-200" />

              {/* Cat head leaning out horizontally from the corner */}
              <motion.g
                initial={false}
                animate={{
                  x: isSwatting ? -2.5 : 0,
                  rotate: isSwatting ? -7 : 0,
                }}
                transition={{ type: 'spring', stiffness: 460, damping: 18 }}
                style={{ transformOrigin: '24px 14px' }}
              >
                {/* Pointy ears */}
                <rect x="20" y="3" width="2" height="2" className="fill-zinc-900 dark:fill-zinc-100" />
                <rect x="19" y="5" width="3" height="2" className="fill-zinc-900 dark:fill-zinc-100" />
                <rect x="20" y="5" width="1" height="2" fill="#fb7185" />

                <rect x="26" y="4" width="2" height="2" className="fill-zinc-900 dark:fill-zinc-100" />
                <rect x="25" y="6" width="3" height="2" className="fill-zinc-900 dark:fill-zinc-100" />
                <rect x="26" y="6" width="1" height="1" fill="#fb7185" />

                {/* Round pixel head */}
                <rect x="16" y="7" width="11" height="10" className="fill-zinc-900 dark:fill-zinc-100" />
                <rect x="15" y="9" width="13" height="6" className="fill-zinc-900 dark:fill-zinc-100" />

                {/* Cheeky determined eyes looking inward at the page */}
                <rect x="17" y="10" width="2" height="2" className="fill-amber-400 dark:fill-zinc-900" />
                <rect x="22" y="10" width="2" height="2" className="fill-amber-400 dark:fill-zinc-900" />
                {/* Slight mischievous brow slant during swat */}
                {isSwatting && (
                  <>
                    <rect x="17" y="10" width="2" height="1" className="fill-zinc-900 dark:fill-zinc-100" />
                    <rect x="22" y="10" width="2" height="1" className="fill-zinc-900 dark:fill-zinc-100" />
                  </>
                )}

                {/* Tiny pink nose */}
                <rect x="19" y="13" width="2" height="1" fill="#fb7185" />
              </motion.g>

              {/* Swatting pixel paw — winds up on peek, then SMACKS inward/downward! */}
              <g transform="translate(22, 18)">
                <motion.g
                  initial={{ rotate: 32, x: 2, y: -2 }}
                  animate={
                    isSwatting
                      ? {
                          rotate: [32, -46, -24],
                          x: [2, -10, -5],
                          y: [-2, 3, 1],
                        }
                      : { rotate: 28, x: 1, y: -2 }
                  }
                  transition={
                    isSwatting
                      ? {
                          duration: 0.22,
                          times: [0, 0.45, 1],
                          ease: [0.14, 0.96, 0.26, 1],
                        }
                      : { type: 'spring', stiffness: 320, damping: 20 }
                  }
                  style={{ transformOrigin: '0px 0px' }}
                >
                  {/* Arm */}
                  <rect x="-8" y="-2" width="9" height="4" className="fill-zinc-900 dark:fill-zinc-100" />
                  {/* Fluffy pixel paw pad */}
                  <rect x="-11" y="-3" width="4" height="5" className="fill-zinc-900 dark:fill-zinc-100" />
                  <rect x="-10" y="-1" width="2" height="2" fill="#fda4af" />
                </motion.g>
              </g>

              {/* Comic 3-ray pixel SMACK impact burst right when the paw connects! */}
              {isSwatting && (
                <motion.g
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: [0.3, 1.25, 1.4], opacity: [0, 1, 0] }}
                  transition={{
                    delay: 0.06,
                    duration: 0.28,
                    times: [0, 0.35, 1],
                    ease: 'easeOut',
                  }}
                  style={{ transformOrigin: '5px 20px' }}
                >
                  {/* Top-left pixel ray */}
                  <rect x="2" y="13" width="2" height="2" fill="#f59e0b" />
                  <rect x="0" y="11" width="2" height="2" fill="#fbbf24" />
                  {/* Far-left pixel ray */}
                  <rect x="-2" y="19" width="3" height="2" fill="#f59e0b" />
                  <rect x="-5" y="19" width="2" height="2" fill="#fbbf24" />
                  {/* Bottom-left pixel ray */}
                  <rect x="2" y="24" width="2" height="2" fill="#f59e0b" />
                  <rect x="0" y="26" width="2" height="2" fill="#fbbf24" />
                </motion.g>
              )}
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
