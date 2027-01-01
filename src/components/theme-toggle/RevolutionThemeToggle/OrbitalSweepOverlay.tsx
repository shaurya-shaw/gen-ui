import { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  buildSemicirclePixelCloud,
  type RevolutionEvent,
} from './revolutionMotion';

interface OrbitalSweepOverlayProps {
  event: RevolutionEvent | null;
}

export function OrbitalSweepOverlay({ event }: OrbitalSweepOverlayProps) {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      aria-hidden="true"
      className={[
        event ? 'revolution-sweep-overlay' : '',
        'pointer-events-none fixed inset-0 z-[9999] overflow-hidden',
      ].join(' ')}
    >
      <AnimatePresence>
        {event && <FrontierPixelGlints key={event.id} event={event} />}
      </AnimatePresence>
    </div>,
    document.body
  );
}

/**
 * Lightweight, translucent Framer Motion frontier pixel shimmer that rides
 * right along the revolving 180° semicircular cloud edge — NEVER opaque,
 * so your page content stays 100% readable and visible at every frame.
 */
function FrontierPixelGlints({ event }: { event: RevolutionEvent }) {
  const durationSec = event.durationMs / 1000;
  const toDark = event.toTheme === 'dark';

  const glintCells = useMemo(() => {
    const all = buildSemicirclePixelCloud(
      event.viewportWidth,
      event.viewportHeight,
      toDark,
      event.pixelScale,
      event.cloudChaos,
      event.seed
    );
    return all.filter((c) => c.hasGlint);
  }, [
    event.cloudChaos,
    event.pixelScale,
    event.seed,
    event.viewportHeight,
    event.viewportWidth,
    toDark,
  ]);

  const borderColor = toDark
    ? 'rgba(167, 139, 250, 0.42)'
    : 'rgba(99, 102, 241, 0.34)';
  const tintBg = toDark
    ? 'rgba(139, 92, 246, 0.08)'
    : 'rgba(99, 102, 241, 0.06)';

  return (
    <div className="absolute inset-0">
      {glintCells.map((cell) => {
        const tMid = cell.tStart + (cell.tEnd - cell.tStart) * 0.45;
        const times = [
          0,
          Math.max(0.001, cell.tStart),
          Math.min(0.998, Math.max(cell.tStart + 0.002, tMid)),
          Math.min(0.999, Math.max(tMid + 0.002, cell.tEnd)),
          1,
        ];

        return (
          <motion.div
            key={cell.id}
            initial={{
              scale: 0.4,
              opacity: 0,
              x: -cell.driftX,
              y: -cell.driftY,
            }}
            animate={{
              scale: [0.4, 0.4, 1.02, 0.9, 0.9],
              opacity: [0, 0, 0.9, 0, 0],
              x: [-cell.driftX, -cell.driftX, 0, cell.driftX * 0.4, cell.driftX * 0.4],
              y: [-cell.driftY, -cell.driftY, 0, cell.driftY * 0.4, cell.driftY * 0.4],
            }}
            transition={{
              duration: durationSec,
              times,
              ease: 'easeOut',
            }}
            style={{
              left: cell.cx - cell.width / 2,
              top: cell.cy - cell.height / 2,
              width: cell.width,
              height: cell.height,
              borderColor,
              backgroundColor: tintBg,
              willChange: 'transform, opacity',
            }}
            className="absolute border"
          />
        );
      })}
    </div>
  );
}
