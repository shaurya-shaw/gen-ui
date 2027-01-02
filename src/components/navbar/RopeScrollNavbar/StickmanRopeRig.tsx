import { useId } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import type {
  StickmanAction,
  StickmanPlacement,
  StickmanSide,
} from './ropeNavMotion';

interface StickmanRopeRigProps {
  /** Whether the stickman + rope + pulley rig is currently revealed */
  visible: boolean;
  /** Current stickman state: idle grip, pulling down, or releasing upward */
  action: StickmanAction;
  /** Synced 1:1 with page scroll delta so rope weave & top-center pulley spin match motion */
  ropeOffset: MotionValue<number>;
  /** Measured outer viewport dimensions for exact inclined rope geometry */
  viewportSize: { width: number; height: number };
  /** Measured navbar right edge (relative to viewport) for mobile next-to-navbar placement */
  navRightEdgeX?: number;
  /** Desktop side placement ('right' | 'left') */
  side?: StickmanSide;
  /** 'side' on desktop/laptop, 'top-bar' next to navbar on mobile */
  placement: StickmanPlacement;
  /** Optional status caption shown subtly while pulling/releasing */
  targetLabel?: string | null;
}

interface Pt {
  x: number;
  y: number;
}

/**
 * Analytic 2-bone IK solver for an arm from shoulder S to hand H,
 * bending the elbow naturally downward (y+) so the stickman's limbs stay
 * anatomically proportioned at any viewport aspect ratio or rope angle.
 */
function solveElbow(
  sx: number,
  sy: number,
  hx: number,
  hy: number,
  upperLen = 26,
  foreLen = 26
): Pt {
  const dx = hx - sx;
  const dy = hy - sy;
  const rawDist = Math.hypot(dx, dy);
  const maxReach = upperLen + foreLen - 0.5;
  const minReach = Math.abs(upperLen - foreLen) + 2;
  const d = Math.min(maxReach, Math.max(minReach, rawDist || 1));

  const ux = dx / (rawDist || 1);
  const uy = dy / (rawDist || 1);

  const a = (upperLen * upperLen - foreLen * foreLen + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, upperLen * upperLen - a * a));

  const mx = sx + a * ux;
  const my = sy + a * uy;

  // Pick whichever perpendicular bends the elbow downward (larger y)
  const p1 = { x: mx - h * uy, y: my + h * ux };
  const p2 = { x: mx + h * uy, y: my - h * ux };
  return p1.y >= p2.y ? p1 : p2;
}

function fmtArmPath(s: Pt, h: Pt): string {
  const e = solveElbow(s.x, s.y, h.x, h.y);
  return `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} L ${e.x.toFixed(1)} ${e.y.toFixed(1)} L ${h.x.toFixed(1)} ${h.y.toFixed(1)}`;
}

const STICK_W = 120;
const STICK_H = 140;
const SIDE_EDGE_MARGIN = 22;

/**
 * Top-Center Ceiling Pulley + Inclined Rope (behind navbar) + Vector Stickman.
 *
 * - Pulley is anchored dead-center at the top of the screen (`x = 50%`, `z-20`)
 * - Inclined rope angles diagonally behind the floating navbar (`z-30`) straight
 *   into the stickman's hands on the left/right side (desktop) or next to the
 *   navbar pill (mobile)
 * - Both arms use 2-bone IK locked directly onto the inclined rope axis for
 *   crisp hand-over-hand pulling (down) and bit-by-bit rope release (up)
 */
export function StickmanRopeRig({
  visible,
  action,
  ropeOffset,
  viewportSize,
  navRightEdgeX,
  side = 'right',
  placement,
  targetLabel,
}: StickmanRopeRigProps) {
  const gradId = useId();
  const isLeft = side === 'left' && placement === 'side';
  const isPulling = action === 'pulling';
  const isReleasing = action === 'releasing';
  const isMobile = placement === 'top-bar';

  const W = Math.max(320, viewportSize.width);
  const H = Math.max(360, viewportSize.height);

  // Moving rope weave offset locked 1:1 to scroll movement
  // Pulling down (ropeOffset increases) -> negative dashoffset pulls inclined rope toward stickman
  const dashOffset = useTransform(ropeOffset, (v) => -v * 0.45);
  // Opposite vertical page-load strand on the other side of the pulley moves UP as stickman pulls down!
  const loadDashOffset = useTransform(ropeOffset, (v) => v * 0.45);

  // Real pulley spin direction:
  // Pulling rope down-right spins wheel counter-clockwise (-); down-left spins clockwise (+)
  const pulleyRotate = useTransform(ropeOffset, (v) =>
    isLeft ? v * 1.9 : -v * 1.9
  );

  // ===========================================================================
  // 1. EXACT GEOMETRY: TOP-CENTER PULLEY -> STICKMAN HANDS ALONG INCLINED ROPE
  // ===========================================================================
  const pulleyX = W / 2;
  const pulleyY = isMobile ? 10 : 12;
  const pulleyR = isMobile ? 5.5 : 7;
  const ropeStartX = pulleyX;
  const ropeStartY = pulleyY + pulleyR - 0.5;

  // Stickman box placement in viewport coordinates
  const scale = isMobile ? 0.5 : 1;
  const boxW = STICK_W * scale;
  const boxH = STICK_H * scale;

  const boxLeft = isMobile
    ? Math.min(W - boxW - 6, Math.max(W / 2 + 72, (navRightEdgeX ?? W / 2 + 102) + 4))
    : isLeft
      ? SIDE_EDGE_MARGIN
      : W - SIDE_EDGE_MARGIN - boxW;

  const boxTop = isMobile
    ? 14
    : Math.max(76, H * 0.46 - boxH / 2);

  // Mid-grip point M in stickman local coords (0..120, 0..140)
  const localMid: Pt = { x: 38, y: 56 };

  // Convert local coords (lx, ly) to world viewport coords (handles horizontal mirror for left side!)
  const toWorld = (lx: number, ly: number): Pt => ({
    x: isLeft ? boxLeft + (STICK_W - lx) * scale : boxLeft + lx * scale,
    y: boxTop + ly * scale,
  });

  // Compute exact inclined rope direction from top-center pulley to stickman's mid-grip!
  const midWorld = toWorld(localMid.x, localMid.y);
  const rawDx = midWorld.x - ropeStartX;
  const rawDy = midWorld.y - ropeStartY;
  const ropeLen = Math.max(20, Math.hypot(rawDx, rawDy));

  // Unit vector pointing FROM pulley TOWARD stickman in world coords
  const uwx = rawDx / ropeLen;
  const uwy = rawDy / ropeLen;

  // Convert unit vector into stickman local coords (for left side, x is mirrored so ux stays positive!)
  const ux = isLeft ? -uwx : uwx;
  const uy = uwy;

  // Perpendicular normal pointing slightly up-right (toward stickman's chest/shoulder for release arc)
  const nx = uy;
  const ny = -ux;

  // Exact grip points ON the inclined rope axis in stickman local coords
  const gripHigh: Pt = { x: localMid.x - 18 * ux, y: localMid.y - 18 * uy };
  const gripLow: Pt = { x: localMid.x + 15 * ux, y: localMid.y + 15 * uy };
  const gripArc: Pt = { x: localMid.x + 10 * nx, y: localMid.y + 10 * ny };
  const idleUpper: Pt = { x: localMid.x - 11 * ux, y: localMid.y - 11 * uy };
  const idleLower: Pt = { x: localMid.x + 9 * ux, y: localMid.y + 9 * uy };

  // Point right past the lower hand where taut inclined rope transitions into the loose slack tail
  const ropeExitLocal: Pt = {
    x: localMid.x + 20 * ux,
    y: localMid.y + 20 * uy,
  };
  const ropeExitWorld = toWorld(ropeExitLocal.x, ropeExitLocal.y);

  // ===========================================================================
  // 2. ARTICULATED STICKMAN LIMB KEYFRAMES LOCKED TO THE INCLINED ROPE
  // ===========================================================================
  const shoulderIdle: Pt = { x: 64, y: 50 };
  const shoulderPullA: Pt = { x: 67, y: 51 };
  const shoulderPullB: Pt = { x: 72, y: 53 };
  const shoulderEaseA: Pt = { x: 60, y: 49 };
  const shoulderEaseB: Pt = { x: 58, y: 48 };

  // Arm A & Arm B alternate 180deg out of phase along the inclined rope!
  const armAPath = isPulling
    ? [
        fmtArmPath(shoulderPullA, gripHigh), // grab high up the inclined rope
        fmtArmPath(shoulderPullB, gripLow),  // haul firmly down-right along slope
        fmtArmPath(shoulderPullA, gripArc),  // release & arc cleanly back up
        fmtArmPath(shoulderPullA, gripHigh), // re-grab high
      ]
    : isReleasing
      ? [
          fmtArmPath(shoulderEaseA, gripLow),  // hold lower along slope
          fmtArmPath(shoulderEaseB, gripHigh), // ease rope smoothly up-left toward pulley
          fmtArmPath(shoulderEaseA, gripArc),  // loosen & reset downward
          fmtArmPath(shoulderEaseA, gripLow),  // catch low again
        ]
      : fmtArmPath(shoulderIdle, idleUpper);

  const armBPath = isPulling
    ? [
        fmtArmPath(shoulderPullB, gripLow),
        fmtArmPath(shoulderPullA, gripArc),
        fmtArmPath(shoulderPullA, gripHigh),
        fmtArmPath(shoulderPullB, gripLow),
      ]
    : isReleasing
      ? [
          fmtArmPath(shoulderEaseB, gripHigh),
          fmtArmPath(shoulderEaseA, gripArc),
          fmtArmPath(shoulderEaseA, gripLow),
          fmtArmPath(shoulderEaseB, gripHigh),
        ]
      : fmtArmPath(shoulderIdle, idleLower);

  const handACx = isPulling
    ? [gripHigh.x, gripLow.x, gripArc.x, gripHigh.x]
    : isReleasing
      ? [gripLow.x, gripHigh.x, gripArc.x, gripLow.x]
      : idleUpper.x;
  const handACy = isPulling
    ? [gripHigh.y, gripLow.y, gripArc.y, gripHigh.y]
    : isReleasing
      ? [gripLow.y, gripHigh.y, gripArc.y, gripLow.y]
      : idleUpper.y;

  const handBCx = isPulling
    ? [gripLow.x, gripArc.x, gripHigh.x, gripLow.x]
    : isReleasing
      ? [gripHigh.x, gripArc.x, gripLow.x, gripHigh.x]
      : idleLower.x;
  const handBCy = isPulling
    ? [gripLow.y, gripArc.y, gripHigh.y, gripLow.y]
    : isReleasing
      ? [gripHigh.y, gripArc.y, gripLow.y, gripHigh.y]
      : idleLower.y;

  const torsoPath = isPulling
    ? ['M 67 51 Q 68 66 67 81', 'M 72 53 Q 71 67 68 82', 'M 67 51 Q 68 66 67 81']
    : isReleasing
      ? ['M 60 49 Q 61 64 63 80', 'M 58 48 Q 60 63 63 80', 'M 60 49 Q 61 64 63 80']
      : 'M 64 50 Q 64 65 65 80';

  const headCx = isPulling ? [69, 74, 69] : isReleasing ? [60, 58, 60] : 64;
  const headCy = isPulling ? [37, 39, 37] : isReleasing ? [36, 35, 36] : 37;

  const frontLegPath = isPulling
    ? ['M 67 81 L 52 97 L 43 114', 'M 68 82 L 51 98 L 43 114', 'M 67 81 L 52 97 L 43 114']
    : isReleasing
      ? 'M 63 80 L 54 97 L 48 114'
      : 'M 65 80 L 55 97 L 50 114';

  const backLegPath = isPulling
    ? ['M 67 81 L 78 98 L 86 114', 'M 68 82 L 79 99 L 86 114', 'M 67 81 L 78 98 L 86 114']
    : isReleasing
      ? 'M 63 80 L 74 97 L 79 114'
      : 'M 65 80 L 75 97 L 80 114';

  // Swaying slack rope tail dropping down from ropeExitLocal under gravity
  const slackA = `M ${ropeExitLocal.x.toFixed(1)} ${ropeExitLocal.y.toFixed(1)} Q ${(ropeExitLocal.x + 4).toFixed(1)} ${(ropeExitLocal.y + 24).toFixed(1)} ${(ropeExitLocal.x - 4).toFixed(1)} ${(ropeExitLocal.y + 44).toFixed(1)}`;
  const slackB = `M ${ropeExitLocal.x.toFixed(1)} ${ropeExitLocal.y.toFixed(1)} Q ${(ropeExitLocal.x + 11).toFixed(1)} ${(ropeExitLocal.y + 22).toFixed(1)} ${(ropeExitLocal.x + 4).toFixed(1)} ${(ropeExitLocal.y + 44).toFixed(1)}`;
  const slackIdle = `M ${ropeExitLocal.x.toFixed(1)} ${ropeExitLocal.y.toFixed(1)} Q ${(ropeExitLocal.x + 5).toFixed(1)} ${(ropeExitLocal.y + 24).toFixed(1)} ${(ropeExitLocal.x + 1).toFixed(1)} ${(ropeExitLocal.y + 42).toFixed(1)}`;

  const cycleDur = isPulling ? 0.42 : 0.52;
  const armTransition =
    isPulling || isReleasing
      ? {
          duration: cycleDur,
          repeat: Infinity,
          ease: 'easeInOut' as const,
          times: [0, 0.48, 0.74, 1],
        }
      : { duration: 0.25, ease: 'easeOut' as const };

  const bodyTransition =
    isPulling || isReleasing
      ? {
          duration: cycleDur / 2,
          repeat: Infinity,
          ease: 'easeInOut' as const,
        }
      : { duration: 0.28, ease: 'easeOut' as const };

  const sw = isMobile ? 3.2 : 2.6;

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={visible ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: visible ? 0.24 : 0.28, ease: 'easeOut' }}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden text-zinc-900 dark:text-zinc-100"
    >
      {/* =====================================================================
          1. FULL-VIEWPORT TOP-CENTER PULLEY + INCLINED ROPE (Strictly z-20 BEHIND navbar z-30!)
         ===================================================================== */}
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
            <stop offset="68%" stopColor="currentColor" stopOpacity="0.55" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Top-center ceiling bracket */}
        <line
          x1={pulleyX - 16}
          y1="2"
          x2={pulleyX + 16}
          y2="2"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.45"
        />
        <line
          x1={pulleyX}
          y1="2"
          x2={pulleyX}
          y2={pulleyY - pulleyR + 1}
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.6"
        />

        {/* Vertical page-hoist strand dropping behind the center of the navbar */}
        <line
          x1={isLeft ? pulleyX + pulleyR - 1 : pulleyX - pulleyR + 1}
          y1={pulleyY}
          x2={isLeft ? pulleyX + pulleyR - 1 : pulleyX - pulleyR + 1}
          y2={pulleyY + 62}
          stroke={`url(#${gradId})`}
          strokeWidth={isMobile ? 1.8 : 2.2}
          strokeLinecap="round"
          opacity="0.28"
        />
        <motion.line
          x1={isLeft ? pulleyX + pulleyR - 1 : pulleyX - pulleyR + 1}
          y1={pulleyY}
          x2={isLeft ? pulleyX + pulleyR - 1 : pulleyX - pulleyR + 1}
          y2={pulleyY + 62}
          stroke={`url(#${gradId})`}
          strokeWidth={isMobile ? 1.8 : 2.2}
          strokeDasharray="5 6"
          strokeLinecap="round"
          style={{ strokeDashoffset: loadDashOffset }}
        />

        {/* Inclined rope coming diagonally from top-center pulley behind navbar straight into stickman's hands */}
        <line
          x1={ropeStartX}
          y1={ropeStartY}
          x2={ropeExitWorld.x}
          y2={ropeExitWorld.y}
          stroke="currentColor"
          strokeWidth={isMobile ? 2 : 2.4}
          strokeLinecap="round"
          opacity="0.24"
        />
        <motion.line
          x1={ropeStartX}
          y1={ropeStartY}
          x2={ropeExitWorld.x}
          y2={ropeExitWorld.y}
          stroke="currentColor"
          strokeWidth={isMobile ? 2 : 2.4}
          strokeDasharray="5 6"
          strokeLinecap="round"
          style={{ strokeDashoffset: dashOffset }}
        />

        {/* Spinning top-center pulley wheel synced 1:1 to scroll motion */}
        <g transform={`translate(${pulleyX}, ${pulleyY})`}>
          <motion.g
            style={{
              rotate: pulleyRotate,
              transformOrigin: '0px 0px',
            }}
          >
            <circle
              cx="0"
              cy="0"
              r={pulleyR}
              stroke="currentColor"
              strokeWidth="2"
              className="fill-[var(--bg-surface)]"
            />
            <line
              x1={-(pulleyR - 1.5)}
              y1="0"
              x2={pulleyR - 1.5}
              y2="0"
              stroke="currentColor"
              strokeWidth="1.4"
              opacity="0.65"
            />
            <line
              x1="0"
              y1={-(pulleyR - 1.5)}
              x2="0"
              y2={pulleyR - 1.5}
              stroke="currentColor"
              strokeWidth="1.4"
              opacity="0.65"
            />
            <circle cx="0" cy="0" r="1.6" fill="currentColor" />
          </motion.g>
        </g>
      </svg>

      {/* =====================================================================
          2. ARTICULATED VECTOR STICKMAN (Side edge on Desktop, Next to Navbar on Mobile)
         ===================================================================== */}
      <motion.div
        initial={false}
        animate={
          visible
            ? { x: 0, y: 0, scale: 1 }
            : isMobile
              ? { x: 14, y: -14, scale: 0.88 }
              : { x: isLeft ? -36 : 36, y: 0, scale: 0.96 }
        }
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        style={{
          left: boxLeft,
          top: boxTop,
          width: boxW,
          height: boxH,
        }}
        className="pointer-events-none absolute"
      >
        <div
          style={{ transform: isLeft ? 'scaleX(-1)' : undefined }}
          className="h-full w-full"
        >
          <svg
            viewBox={`0 0 ${STICK_W} ${STICK_H}`}
            fill="none"
            className="h-full w-full overflow-visible"
          >
            {/* Swaying slack rope tail drooping past the lower hand under gravity */}
            <motion.path
              d={slackIdle}
              animate={
                isPulling
                  ? { d: [slackA, slackB, slackA] }
                  : isReleasing
                    ? { d: [slackIdle, slackA, slackIdle] }
                    : { d: slackIdle }
              }
              transition={{
                duration: 0.44,
                repeat: isPulling || isReleasing ? Infinity : 0,
                ease: 'easeInOut',
              }}
              stroke="currentColor"
              strokeWidth={isMobile ? 3.2 : 2.2}
              strokeLinecap="round"
              opacity="0.55"
            />

            {/* Minimal hairline perch ledge beneath feet */}
            <line
              x1="34"
              y1="115"
              x2="96"
              y2="115"
              stroke="currentColor"
              strokeWidth={isMobile ? 2.2 : 1.6}
              strokeLinecap="round"
              opacity="0.32"
            />

            {/* Tiny effort motion ticks near head when pulling */}
            {isPulling && (
              <motion.g
                animate={{ opacity: [0.15, 0.85, 0.15], x: [0, 2, 0] }}
                transition={{ duration: 0.36, repeat: Infinity, ease: 'easeInOut' }}
                stroke="currentColor"
                strokeWidth={isMobile ? 2 : 1.5}
                strokeLinecap="round"
              >
                <line x1="84" y1="27" x2="89" y2="24" />
                <line x1="86" y1="34" x2="92" y2="33" />
              </motion.g>
            )}

            {/* Back Arm */}
            <motion.path
              d={Array.isArray(armBPath) ? armBPath[0] : armBPath}
              animate={{ d: armBPath }}
              transition={armTransition}
              stroke="currentColor"
              strokeWidth={sw}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.62"
            />
            <motion.circle
              r={isMobile ? 3.2 : 2.5}
              fill="currentColor"
              opacity="0.72"
              animate={{ cx: handBCx, cy: handBCy }}
              transition={armTransition}
            />

            {/* Back Leg */}
            <motion.path
              d={Array.isArray(backLegPath) ? backLegPath[0] : backLegPath}
              animate={{ d: backLegPath }}
              transition={bodyTransition}
              stroke="currentColor"
              strokeWidth={sw}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.78"
            />

            {/* Front Braced Leg */}
            <motion.path
              d={Array.isArray(frontLegPath) ? frontLegPath[0] : frontLegPath}
              animate={{ d: frontLegPath }}
              transition={bodyTransition}
              stroke="currentColor"
              strokeWidth={sw}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Torso */}
            <motion.path
              d={Array.isArray(torsoPath) ? torsoPath[0] : torsoPath}
              animate={{ d: torsoPath }}
              transition={bodyTransition}
              stroke="currentColor"
              strokeWidth={sw + 0.3}
              strokeLinecap="round"
            />

            {/* Head */}
            <motion.circle
              r={8.2}
              stroke="currentColor"
              strokeWidth={sw}
              className="fill-[var(--bg-canvas)]"
              animate={{ cx: headCx, cy: headCy }}
              transition={bodyTransition}
            />

            {/* Front Arm */}
            <motion.path
              d={Array.isArray(armAPath) ? armAPath[0] : armAPath}
              animate={{ d: armAPath }}
              transition={armTransition}
              stroke="currentColor"
              strokeWidth={sw}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.circle
              r={isMobile ? 3.4 : 2.7}
              fill="currentColor"
              animate={{ cx: handACx, cy: handACy }}
              transition={armTransition}
            />
          </svg>
        </div>

        {/* Subtle directional status badge below feet on desktop (never mirrored!) */}
        {!isMobile && (
          <div className="mt-1 flex w-full justify-center">
            <motion.span
              animate={{
                opacity: action === 'idle' ? 0.65 : 0.95,
                y:
                  action === 'pulling'
                    ? [0, 2, 0]
                    : action === 'releasing'
                      ? [0, -2, 0]
                      : 0,
              }}
              transition={{
                duration: 0.42,
                repeat: action === 'idle' ? 0 : Infinity,
              }}
              className="font-mono-code rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-2 py-0.5 text-[9px] tracking-wider text-[var(--text-secondary)] shadow-2xs backdrop-blur-xs"
            >
              {action === 'pulling'
                ? `↓ ${targetLabel ?? 'PULL'}`
                : action === 'releasing'
                  ? `↑ ${targetLabel ?? 'EASE'}`
                  : 'READY'}
            </motion.span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
