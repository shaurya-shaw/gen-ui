import type React from 'react';

export type StickmanSide = 'right' | 'left';
export type StickmanAction = 'idle' | 'pulling' | 'releasing';
export type StickmanPlacement = 'side' | 'top-bar';

export interface RopeNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

// ============================================================================
// Scroll & Rope Physics Controls
// ============================================================================

/** Base scroll speed multiplier (1 = default smooth cadence) */
export const DEFAULT_ROPE_SPEED_SCALE = 1;

/** Smooth, weighted ease for stickman-driven scrolling */
export const ROPE_SCROLL_EASE: [number, number, number, number] = [
  0.34, 0.08, 0.22, 1,
];

/** Compute a natural scroll duration proportional to pixel distance */
export function computeRopeScrollDurationSec(
  distancePx: number,
  speedScale = DEFAULT_ROPE_SPEED_SCALE
): number {
  const clampedDist = Math.max(120, Math.abs(distancePx));
  // Short hop (~400px) -> ~0.68s, long cross-page haul (~2000px) -> ~1.35s
  const base = Math.min(1.45, Math.max(0.58, 0.45 + clampedDist / 2100));
  return base / Math.max(0.4, speedScale);
}
