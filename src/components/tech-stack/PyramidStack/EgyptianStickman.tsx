import { motion } from 'framer-motion';

export type DanceTempo = 'chill' | 'groovy' | 'turbo';

interface EgyptianStickmanProps {
  /** Which side of the pyramid the dancer stands on */
  side: 'left' | 'right';
  /** Whether the stickman is currently dancing */
  dancing: boolean;
  /** Hype boost when the user hovers/clicks a brick in the pyramid */
  hyped?: boolean;
  /** Beat tempo preset */
  tempo?: DanceTempo;
  /** Slight phase offset so multiple dancers look organic */
  delayOffset?: number;
  className?: string;
}

const TEMPO_BEAT_SEC: Record<DanceTempo, number> = {
  chill: 1.45,
  groovy: 0.96,
  turbo: 0.62,
};

/**
 * Articulated Framer Motion Stickman Egyptian Dancer!
 * Performs the classic "Walk Like an Egyptian" groove:
 * - Golden striped Nemes pharaoh headdress
 * - Horizontal Egyptian neck/head slide
 * - Alternating 90-degree zigzag arms with flat horizontal palms
 * - Rhythmic knee bounce & step-slide feet
 */
export function EgyptianStickman({
  side,
  dancing,
  hyped = false,
  tempo = 'groovy',
  delayOffset = 0,
  className = '',
}: EgyptianStickmanProps) {
  const baseCycle = TEMPO_BEAT_SEC[tempo];
  const cycleSec = hyped ? baseCycle * 0.72 : baseCycle;
  const isRight = side === 'right';

  // Classic 90° Egyptian zigzag arm poses:
  // Pose A: Right arm UP-right with flat palm, Left arm DOWN-left with flat palm
  // Pose B: Right arm DOWN-right with flat palm, Left arm UP-left with flat palm
  const rightArmPoseA = 'M 40 39 L 55 39 L 55 24 L 64 24';
  const rightArmPoseB = 'M 40 39 L 55 39 L 55 53 L 64 53';

  const leftArmPoseA = 'M 40 39 L 25 39 L 25 53 L 16 53';
  const leftArmPoseB = 'M 40 39 L 25 39 L 25 24 L 16 24';

  // Rhythmic Egyptian step-slide legs
  const leftLegPoseA = 'M 40 69 L 31 86 L 27 101 L 20 101';
  const leftLegPoseB = 'M 40 69 L 34 85 L 33 101 L 26 101';

  const rightLegPoseA = 'M 40 69 L 50 84 L 54 101 L 61 101';
  const rightLegPoseB = 'M 40 69 L 47 86 L 46 101 L 53 101';

  const loopTransition = {
    duration: cycleSec,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    delay: delayOffset,
  };

  return (
    <div
      style={{ transform: isRight ? 'scaleX(-1)' : undefined }}
      className={['relative select-none', className].join(' ')}
    >
      <svg
        width="88"
        height="116"
        viewBox="0 0 80 110"
        fill="none"
        className="overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle desert floor shadow beneath feet */}
        <motion.ellipse
          cx="40"
          cy="104"
          rx="18"
          ry="2.6"
          className="fill-amber-500/20 dark:fill-amber-400/15"
          animate={dancing ? { rx: [18, 22, 18], opacity: [0.6, 0.9, 0.6] } : { rx: 17 }}
          transition={dancing ? { ...loopTransition, duration: cycleSec * 0.5 } : { duration: 0.3 }}
        />

        {/* Tiny floating musical / hieroglyph sparkle when hyped */}
        {dancing && (
          <motion.g
            initial={{ opacity: 0, y: 4 }}
            animate={
              hyped
                ? { opacity: [0, 1, 0], y: [4, -10, -16], x: [0, 4, 8] }
                : { opacity: [0, 0.65, 0], y: [2, -6, -10] }
            }
            transition={{
              duration: cycleSec * 1.1,
              repeat: Infinity,
              delay: delayOffset,
              ease: 'easeOut',
            }}
          >
            <text
              x="56"
              y="14"
              fontSize="11"
              className="fill-amber-500 dark:fill-amber-400"
              fontFamily="Inter, sans-serif"
            >
              {hyped ? '✦' : '♪'}
            </text>
          </motion.g>
        )}

        {/* Whole body vertical knee-bob groove */}
        <motion.g
          animate={
            dancing
              ? {
                  y: [0, 3.2, 0, 3.2, 0],
                  x: [0, 2.2, 0, -2.2, 0],
                }
              : { y: 0, x: 0 }
          }
          transition={dancing ? loopTransition : { duration: 0.3 }}
        >
          {/* Head + Golden Pharaoh Nemes Headdress (classic horizontal Egyptian head-glide!) */}
          <motion.g
            animate={
              dancing
                ? {
                    x: [-3.2, 3.5, -3.2],
                    rotate: [-3, 3, -3],
                  }
                : { x: 0, rotate: 0 }
            }
            transition={dancing ? loopTransition : { duration: 0.3 }}
            style={{ transformOrigin: '40px 26px' }}
          >
            {/* Iconic Nemes pharaoh headdress flaps */}
            <path
              d="M 30 22 L 32 13 L 48 13 L 50 22 L 52 30 L 47 30 L 46 23 L 34 23 L 33 30 L 28 30 Z"
              className="fill-amber-400/90 stroke-zinc-900 dark:fill-amber-400 dark:stroke-zinc-950"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Royal blue/obsidian headdress stripes */}
            <line x1="33" y1="16.5" x2="47" y2="16.5" stroke="#1e3a8a" strokeWidth="1.4" />
            <line x1="31.5" y1="19.5" x2="48.5" y2="19.5" stroke="#1e3a8a" strokeWidth="1.3" />
            {/* Tiny golden cobra crest on forehead */}
            <circle cx="40" cy="13.5" r="1.5" fill="#f59e0b" stroke="#18181b" strokeWidth="0.9" />

            {/* Stickman head */}
            <circle
              cx="40"
              cy="24.5"
              r="7.2"
              className="fill-[var(--bg-surface)] stroke-zinc-900 dark:stroke-zinc-100"
              strokeWidth="2.4"
            />
            {/* Classic Egyptian side-profile eye (kohl eyeliner flick!) */}
            <circle cx="42.5" cy="24" r="1.2" className="fill-zinc-900 dark:fill-zinc-100" />
            <path
              d="M 43.5 23.8 L 45.8 23.4"
              className="stroke-zinc-900 dark:stroke-zinc-100"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            {/* Cheeky smile */}
            <path
              d="M 40.5 27.5 Q 42.8 28.8 44.5 27.3"
              className="stroke-zinc-900 dark:stroke-zinc-100"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
            />
          </motion.g>

          {/* Torso spine + tiny golden pharaoh waist belt */}
          <line
            x1="40"
            y1="32"
            x2="40"
            y2="69"
            className="stroke-zinc-900 dark:stroke-zinc-100"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 35 66 L 45 66 L 47 72 L 33 72 Z"
            className="fill-amber-400/90 stroke-zinc-900 dark:stroke-zinc-950"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* RIGHT ZIGZAG EGYPTIAN ARM (alternates 90° UP <-> 90° DOWN) */}
          <motion.path
            d={rightArmPoseA}
            animate={
              dancing
                ? { d: [rightArmPoseA, rightArmPoseB, rightArmPoseA] }
                : { d: rightArmPoseA }
            }
            transition={dancing ? loopTransition : { duration: 0.3 }}
            className="stroke-zinc-900 dark:stroke-zinc-100"
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* LEFT ZIGZAG EGYPTIAN ARM (opposite 90° DOWN <-> 90° UP) */}
          <motion.path
            d={leftArmPoseA}
            animate={
              dancing
                ? { d: [leftArmPoseA, leftArmPoseB, leftArmPoseA] }
                : { d: leftArmPoseA }
            }
            transition={dancing ? loopTransition : { duration: 0.3 }}
            className="stroke-zinc-900 dark:stroke-zinc-100"
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* LEFT DANCING LEG */}
          <motion.path
            d={leftLegPoseA}
            animate={
              dancing
                ? { d: [leftLegPoseA, leftLegPoseB, leftLegPoseA] }
                : { d: leftLegPoseA }
            }
            transition={dancing ? loopTransition : { duration: 0.3 }}
            className="stroke-zinc-900 dark:stroke-zinc-100"
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* RIGHT DANCING LEG */}
          <motion.path
            d={rightLegPoseA}
            animate={
              dancing
                ? { d: [rightLegPoseA, rightLegPoseB, rightLegPoseA] }
                : { d: rightLegPoseA }
            }
            transition={dancing ? loopTransition : { duration: 0.3 }}
            className="stroke-zinc-900 dark:stroke-zinc-100"
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>
      </svg>
    </div>
  );
}
