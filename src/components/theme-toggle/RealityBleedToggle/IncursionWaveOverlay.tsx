import { AnimatePresence, motion } from 'framer-motion';
import {
  BOOM_EASE,
  BOOM_SPLIT_PROGRESS,
  BOOM_SPLIT_TIME,
  GLIDE_EASE,
  type BleedEvent,
} from './bleedMotion';

const SEGMENT_EASES: [
  [number, number, number, number],
  [number, number, number, number],
] = [BOOM_EASE, GLIDE_EASE];
const SEGMENT_TIMES = [0, BOOM_SPLIT_TIME, 1];

interface IncursionWaveOverlayProps {
  event: BleedEvent | null;
}

export function IncursionWaveOverlay({ event }: IncursionWaveOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className="reality-bleed-overlay pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <AnimatePresence>
        {event && <WaveInstance key={event.id} event={event} />}
      </AnimatePresence>
    </div>
  );
}

function WaveInstance({ event }: { event: BleedEvent }) {
  const durationSec = event.durationMs / 1000;
  const toDark = event.toTheme === 'dark';

  // Primary & secondary chromatic hues for the dimensional seam
  const primaryColor = toDark
    ? 'rgba(167, 139, 250, 0.88)' // violet-400
    : 'rgba(99, 102, 241, 0.78)'; // indigo-500
  const secondaryColor = toDark
    ? 'rgba(56, 189, 248, 0.65)' // sky-400
    : 'rgba(6, 182, 212, 0.55)'; // cyan-500
  const glowColor = toDark
    ? 'rgba(139, 92, 246, 0.3)'
    : 'rgba(99, 102, 241, 0.22)';

  const diameter = Math.ceil(event.maxRadius * 2);

  if (event.variant === 'fracture') {
    const fromRight =
      typeof window !== 'undefined' ? event.x >= window.innerWidth / 2 : true;

    return (
      <>
        {/* Diagonal chromatic fracture seam synced to the boom -> slow glide polygon */}
        <motion.div
          initial={{ x: fromRight ? '111vw' : '-11vw', opacity: 0.95 }}
          animate={{
            x: fromRight ? ['111vw', '76vw', '-14vw'] : ['-11vw', '24vw', '114vw'],
            opacity: [0.95, 1, 0],
          }}
          transition={{
            duration: durationSec,
            times: SEGMENT_TIMES,
            ease: SEGMENT_EASES,
          }}
          className="absolute -top-[15vh] left-0 h-[130vh] w-[2px] origin-center"
          style={{
            transform: 'skewX(-12.5deg)',
            background: `linear-gradient(180deg, transparent 0%, ${primaryColor} 30%, ${secondaryColor} 70%, transparent 100%)`,
            boxShadow: `0 0 18px 3px ${glowColor}, -5px 0 0 0 ${secondaryColor}`,
          }}
        />

        {/* Punchy initial boom spark at click origin */}
        <motion.div
          initial={{ scale: 0.25, opacity: 0.95 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.32, ease: BOOM_EASE }}
          style={{
            left: event.x - 18,
            top: event.y - 18,
            borderColor: primaryColor,
          }}
          className="absolute h-9 w-9 rounded-full border-[1.5px]"
        />
      </>
    );
  }

  return (
    <>
      {/* Fallback radial wash only if View Transitions API is unavailable */}
      {!event.usedViewTransition && (
        <motion.div
          initial={{ scale: 0, opacity: 0.38 }}
          animate={{
            scale: [0, BOOM_SPLIT_PROGRESS, 1],
            opacity: [0.38, 0.24, 0],
          }}
          transition={{
            duration: durationSec,
            times: SEGMENT_TIMES,
            ease: SEGMENT_EASES,
          }}
          style={{
            left: event.x - event.maxRadius,
            top: event.y - event.maxRadius,
            width: diameter,
            height: diameter,
            background: `radial-gradient(circle, transparent 58%, ${glowColor} 92%, transparent 100%)`,
          }}
          className="absolute rounded-full"
        />
      )}

      {/* Primary Rift Wave Ring — booms outward then glides slowly along the exact View Transition edge */}
      {event.variant === 'rift' && (
        <>
          <motion.div
            initial={{ scale: 0, opacity: 0.98 }}
            animate={{
              scale: [0, BOOM_SPLIT_PROGRESS, 1],
              opacity: [0.98, 0.85, 0],
            }}
            transition={{
              duration: durationSec,
              times: SEGMENT_TIMES,
              ease: SEGMENT_EASES,
            }}
            style={{
              left: event.x - event.maxRadius,
              top: event.y - event.maxRadius,
              width: diameter,
              height: diameter,
              borderColor: primaryColor,
              boxShadow: `0 0 28px 2px ${glowColor}, inset 0 0 22px 1px ${glowColor}`,
            }}
            className="absolute rounded-full border-[1.5px]"
          />

          {/* Secondary lagging chromatic echo ring */}
          <motion.div
            initial={{ scale: 0, opacity: 0.72 }}
            animate={{
              scale: [0, BOOM_SPLIT_PROGRESS * 0.95, 0.985],
              opacity: [0.72, 0.5, 0],
            }}
            transition={{
              duration: durationSec * 1.05,
              delay: 0.025,
              times: SEGMENT_TIMES,
              ease: SEGMENT_EASES,
            }}
            style={{
              left: event.x - event.maxRadius,
              top: event.y - event.maxRadius,
              width: diameter,
              height: diameter,
              borderColor: secondaryColor,
            }}
            className="absolute rounded-full border"
          />
        </>
      )}

      {/* Localized initial "BOOM" shockwave flash at the click point */}
      <motion.div
        initial={{ scale: 0.25, opacity: 0.9 }}
        animate={{ scale: 3.6, opacity: 0 }}
        transition={{ duration: 0.28, ease: BOOM_EASE }}
        style={{
          left: event.x - 20,
          top: event.y - 20,
          borderColor:
            event.variant === 'portal'
              ? toDark
                ? 'rgba(244, 244, 245, 0.5)'
                : 'rgba(24, 24, 27, 0.35)'
              : primaryColor,
          boxShadow: event.variant === 'portal' ? 'none' : `0 0 20px 4px ${glowColor}`,
        }}
        className="absolute h-10 w-10 rounded-full border-[1.5px]"
      />
    </>
  );
}
