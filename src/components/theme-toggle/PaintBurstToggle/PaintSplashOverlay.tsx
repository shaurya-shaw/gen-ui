import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import type { PaintBurstEvent, SplashPalette } from './paintBurstMotion';

interface PaintSplashOverlayProps {
  event: PaintBurstEvent | null;
}

const SPARK_PALETTES: Record<SplashPalette, { dark: string[]; light: string[] }> = {
  monochrome: {
    dark: ['#27272a', '#52525b', '#71717a', '#18181b'],
    light: ['#d4d4d8', '#a1a1aa', '#e4e4e7', '#71717a'],
  },
  ink: {
    dark: ['#a78bfa', '#6366f1', '#38bdf8', '#27272a'],
    light: ['#6366f1', '#06b6d4', '#818cf8', '#a1a1aa'],
  },
  chromatic: {
    dark: ['#f43f5e', '#a855f7', '#06b6d4', '#f59e0b'],
    light: ['#ec4899', '#6366f1', '#0ea5e9', '#f97316'],
  },
};

export function PaintSplashOverlay({ event }: PaintSplashOverlayProps) {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      aria-hidden="true"
      className={[
        event ? 'paint-burst-overlay' : '',
        'pointer-events-none fixed inset-0 z-[9999] overflow-hidden',
      ].join(' ')}
    >
      <AnimatePresence>
        {event && <SplashChainLayer key={event.id} event={event} />}
      </AnimatePresence>
    </div>,
    document.body
  );
}

/**
 * Framer Motion impact layer: fires crisp paint-bag shockwave rings and flying
 * splash droplets right at each mini-explosion's exact (x, y) and detonation time.
 */
function SplashChainLayer({ event }: { event: PaintBurstEvent }) {
  const toDark = event.toTheme === 'dark';
  const durationSec = event.durationMs / 1000;
  const colors = SPARK_PALETTES[event.palette][toDark ? 'dark' : 'light'];

  return (
    <div className="absolute inset-0">
      {event.blasts.map((blast) => {
        const delaySec = blast.tDetonate * durationSec;
        const ringColor = colors[blast.id % colors.length];
        const ringDiameter = Math.round(blast.splatRadius * 1.45);

        return (
          <div
            key={blast.id}
            style={{ left: blast.x, top: blast.y }}
            className="absolute h-0 w-0"
          >
            {/* Paint-bag pop shockwave ring */}
            <motion.span
              initial={{ scale: 0.12, opacity: 0 }}
              animate={{ scale: 1, opacity: [0, 0.72, 0] }}
              transition={{
                delay: delaySec,
                duration: 0.34,
                times: [0, 0.18, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                left: -ringDiameter / 2,
                top: -ringDiameter / 2,
                width: ringDiameter,
                height: ringDiameter,
                borderColor: ringColor,
              }}
              className="absolute rounded-full border-[1.5px]"
            />

            {/* Flying micro paint droplets shooting radially off the impact */}
            {blast.fxSparks.map((spark, sIdx) => {
              const targetX = Math.cos(spark.angle) * spark.distance;
              const targetY = Math.sin(spark.angle) * spark.distance;
              const rotDeg = (spark.angle * 180) / Math.PI;
              const dropColor = colors[spark.colorIndex % colors.length];
              const dropW = spark.radius * spark.stretch;
              const dropH = spark.radius;

              return (
                <motion.span
                  key={sIdx}
                  initial={{ x: 0, y: 0, scale: 0.2, opacity: 0 }}
                  animate={{
                    x: targetX,
                    y: targetY,
                    scale: [0.2, 1.15, 0.4],
                    opacity: [0, 0.9, 0],
                  }}
                  transition={{
                    delay: delaySec,
                    duration: 0.38,
                    times: [0, 0.22, 1],
                    ease: [0.14, 0.92, 0.28, 1],
                  }}
                  style={{
                    left: -dropW / 2,
                    top: -dropH / 2,
                    width: dropW,
                    height: dropH,
                    rotate: rotDeg,
                    backgroundColor: dropColor,
                    borderRadius: '60% 40% 50% 50% / 50%',
                  }}
                  className="absolute block"
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
