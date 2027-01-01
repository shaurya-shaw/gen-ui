import { useEffect, useState, type RefObject } from 'react';
import { motion } from 'framer-motion';
import type { CatPhase } from './catBucketMotion';

interface CatBucketSpriteProps {
  /** Current active theme (light = dark cat + black paint; dark = light cat + white paint) */
  isDark: boolean;
  isHovered: boolean;
  phase: CatPhase;
  /** Ref placed right at the open mouth of the toppled sideways bucket */
  mouthRef?: RefObject<SVGRectElement | null>;
  /** Scale multiplier for crisp pixel rendering */
  scale?: number;
}

/**
 * Crisp pixel-art SVG cat sitting right beside a paint bucket on a minimal ledge.
 * Uses local <g transform="translate(x, y)"> pivot groups with transformOrigin: "0px 0px"
 * so rotations stay pixel-locked in every browser and Framer Motion version.
 */
export function CatBucketSprite({
  isDark,
  isHovered,
  phase,
  mouthRef,
  scale = 2.4,
}: CatBucketSpriteProps) {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      if (phase === 'idle') {
        setIsBlinking(true);
        blinkTimeout = window.setTimeout(() => setIsBlinking(false), 140);
      }
    }, 3600);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeout) window.clearTimeout(blinkTimeout);
    };
  }, [phase]);

  const catFur = isDark ? '#e4e4e7' : '#18181b';
  const catShade = isDark ? '#a1a1aa' : '#3f3f46';
  const earInner = isDark ? '#fda4af' : '#fb7185';
  const eyeColor = isDark ? '#18181b' : '#fbbf24';
  const bucketMetal = isDark ? '#52525b' : '#71717a';
  const bucketRim = isDark ? '#a1a1aa' : '#d4d4d8';
  const bucketDark = isDark ? '#27272a' : '#3f3f46';
  // Paint color = INCOMING theme's canvas color
  const paintColor = isDark ? '#fafaf9' : '#09090b';
  const shelfColor = isDark ? '#3f3f46' : '#a1a1aa';

  const isToppling = phase === 'topple';
  const isPouring = phase === 'pouring';
  const isKnockedOver = isToppling || isPouring;

  return (
    <svg
      width={Math.round(38 * scale)}
      height={Math.round(22 * scale)}
      viewBox="0 0 38 22"
      fill="none"
      shapeRendering="crispEdges"
      className="overflow-visible select-none"
      aria-hidden="true"
    >
      {/* Minimal pixel shelf ending right under the sideways bucket mouth */}
      <rect x="2" y="19" width="31" height="1" fill={shelfColor} />
      <rect x="3" y="20" width="29" height="1" fill={shelfColor} opacity="0.35" />

      {/* Animated swishing pixel tail (pivoted at base 6, 17) */}
      <g transform="translate(6, 17)">
        <motion.g
          initial={false}
          animate={{
            rotate: isToppling
              ? -18
              : isHovered
                ? [0, -14, 10, -10, 0]
                : [0, -6, 4, 0],
          }}
          transition={{
            duration: isToppling ? 0.25 : isHovered ? 1.1 : 3.2,
            repeat: isToppling ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '0px 0px' }}
        >
          <rect x="-1" y="-1" width="2" height="2" fill={catFur} />
          <rect x="-2" y="-3" width="2" height="2" fill={catFur} />
          <rect x="-3" y="-6" width="2" height="3" fill={catFur} />
          <rect x="-2" y="-7" width="2" height="1" fill={catShade} />
        </motion.g>
      </g>

      {/* Cat seated body */}
      <rect x="7" y="13" width="9" height="5" fill={catFur} />
      <rect x="8" y="11" width="8" height="2" fill={catFur} />
      <rect x="6" y="15" width="2" height="3" fill={catFur} />
      <rect x="7" y="14" width="2" height="3" fill={catShade} />
      <rect x="6" y="18" width="4" height="1" fill={catFur} />
      <rect x="13" y="18" width="3" height="1" fill={catFur} />

      {/* Cat head (pivoted at neck 12, 11) */}
      <g transform="translate(12, 11)">
        <motion.g
          initial={false}
          animate={{
            x: isToppling ? 1.5 : isPouring ? 1 : 0,
            y: isPouring ? 1 : isToppling ? 0.4 : 0,
            rotate: isPouring ? 10 : isToppling ? 5 : 0,
          }}
          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          style={{ transformOrigin: '0px 0px' }}
        >
          {/* Pointy pixel ears */}
          <motion.g
            initial={false}
            animate={{ y: isHovered ? -0.6 : 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
          >
            <rect x="-3" y="-8" width="1" height="1" fill={catFur} />
            <rect x="-3" y="-7" width="2" height="1" fill={catFur} />
            <rect x="-2" y="-6" width="1" height="1" fill={earInner} />

            <rect x="3" y="-8" width="1" height="1" fill={catFur} />
            <rect x="2" y="-7" width="2" height="1" fill={catFur} />
            <rect x="2" y="-6" width="1" height="1" fill={earInner} />
          </motion.g>

          {/* Round pixel head */}
          <rect x="-3" y="-6" width="7" height="6" fill={catFur} />
          <rect x="-4" y="-5" width="9" height="4" fill={catFur} />

          {/* Eyes */}
          <g transform="translate(1, -3)">
            <motion.g
              initial={false}
              animate={{
                x: isHovered || isKnockedOver ? 1 : 0,
                y: isPouring ? 0.8 : 0,
                scaleY: isBlinking ? 0.15 : 1,
              }}
              transition={{ duration: 0.12 }}
              style={{ transformOrigin: '0px 0px' }}
            >
              <rect x="-3" y="-1" width="1" height="2" fill={eyeColor} />
              <rect x="1" y="-1" width="1" height="2" fill={eyeColor} />
            </motion.g>
          </g>

          {/* Cute pixel nose */}
          <rect x="0" y="-2" width="1" height="1" fill={earInner} />
        </motion.g>
      </g>

      {/* Gentle pushing paw (pivoted at shoulder 15, 14) */}
      <g transform="translate(15, 14)">
        <motion.g
          initial={false}
          animate={{
            x: isToppling ? [0, 3.5, 3.5, 0.5] : isHovered ? 1.5 : 0,
            y: isToppling ? [0, -1, -0.8, 0] : isHovered ? -1.2 : 0,
            rotate: isToppling ? [0, -10, -6, 0] : isHovered ? -18 : 0,
          }}
          transition={
            isToppling
              ? { duration: 0.34, times: [0, 0.3, 0.55, 1], ease: 'easeInOut' }
              : { type: 'spring', stiffness: 320, damping: 18 }
          }
          style={{ transformOrigin: '0px 0px' }}
        >
          <rect x="0" y="-1" width="3" height="2" fill={catFur} />
          <rect x="2" y="0" width="2" height="1" fill={catShade} />
        </motion.g>
      </g>

      {/*
        Pixel Paint Bucket — pivoted at its exact bottom-right base (25, 19).
        Upright: x = 18..25, y = 8..19 (sitting right beside the cat!)
        Toppled 90°: lies flat on the shelf at x = 25..34, y = 12..19, with open mouth at x = 34!
      */}
      <g transform="translate(25, 19)">
        <motion.g
          initial={false}
          animate={{
            rotate: isPouring
              ? 90
              : isToppling
                ? [0, 0, 22, 90, 84, 90]
                : isHovered
                  ? [0, 2.5, -2, 0]
                  : 0,
          }}
          transition={
            isToppling
              ? {
                  duration: 0.44,
                  times: [0, 0.18, 0.4, 0.78, 0.9, 1],
                  ease: ['easeOut', 'easeIn', 'easeIn', 'easeOut', 'easeIn'],
                }
              : isPouring
                ? { duration: 0 }
                : { type: 'spring', stiffness: 220, damping: 20 }
          }
          style={{ transformOrigin: '0px 0px' }}
        >
          {/* Metal handle */}
          <rect x="-6" y="-11" width="5" height="1" fill={bucketRim} />
          <rect x="-7" y="-10" width="1" height="2" fill={bucketRim} />
          <rect x="-1" y="-10" width="1" height="2" fill={bucketRim} />

          {/* Bucket cylinder body */}
          <rect x="-7" y="-8" width="7" height="8" fill={bucketMetal} />
          <rect x="-6" y="-7" width="1" height="6" fill={bucketRim} opacity="0.7" />
          <rect x="-1" y="-8" width="1" height="8" fill={bucketDark} />
          <rect x="-7" y="-1" width="7" height="1" fill={bucketDark} />

          {/* Brimming paint at the top opening + side pixel drips */}
          <rect x="-7" y="-9" width="7" height="2" fill={paintColor} />
          <rect x="-5" y="-7" width="1" height="2" fill={paintColor} />
          <rect x="-3" y="-7" width="1" height="1" fill={paintColor} />
          <rect x="-2" y="-7" width="1" height="3" fill={paintColor} />
        </motion.g>
      </g>

      {/* Pixel paint lip oozing directly out of the sideways bucket's mouth (x = 34, y = 16..21) */}
      <g transform="translate(34, 16)">
        <motion.g
          initial={false}
          animate={{
            opacity: isPouring ? 1 : isToppling ? [0, 0, 1] : 0,
            scaleY: isPouring ? 1 : isToppling ? [0, 0, 0.7] : 0,
          }}
          transition={
            isToppling
              ? { duration: 0.52, times: [0, 0.8, 1] }
              : { duration: 0.12 }
          }
          style={{ transformOrigin: '0px 0px' }}
        >
          <rect x="-1" y="-1" width="3" height="4" fill={paintColor} />
          <rect x="0" y="2" width="2" height="3" fill={paintColor} />
        </motion.g>
      </g>

      {/* Exact anchor at the sideways bucket's open mouth where the full-screen pour starts */}
      <rect
        ref={mouthRef}
        x="34"
        y="17"
        width="2"
        height="2"
        fill="transparent"
      />
    </svg>
  );
}
