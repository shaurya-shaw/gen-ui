import type React from 'react';

export type ThreadLayoutMode = 'staggered' | 'even';
export type BubbleShapeMode = 'orb' | 'pill';
export type BubbleVisualStyle = 'obsidian' | 'soap' | 'paper' | 'neon';

export interface HangingNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  /** Optional custom thread length in px (overrides preset) */
  threadLength?: number;
}

// ============================================================================
// Physics & Feel Controls (tweak these to tune the flexible string & bounce)
// ============================================================================

/** Artful staggered thread lengths (px) like a hanging kinetic mobile */
export const STAGGERED_THREAD_LENGTHS = [38, 62, 46, 70, 40, 56];

/** Uniform thread length (px) for "even" layout mode */
export const EVEN_THREAD_LENGTH = 50;

/** Gentle backward 3D tilt (deg) on a normal click */
export const PUSH_BACK_TILT_DEG = 9;

/** Gentle scale compression on a normal click */
export const PUSH_BACK_SCALE = 0.95;

/** Gentle backward Z depth (px) on a normal click */
export const PUSH_BACK_Z_PX = -12;

/** Pointer movement (px) before a press becomes a playful elastic drag */
export const DRAG_THRESHOLD_PX = 6;

/** Soft rubber-band stretch limits (px) via smooth tanh resistance */
export const MAX_STRETCH_X = 120;
export const MAX_STRETCH_DOWN = 140;

/** Real spring physics when releasing a stretched bubble so it bounces back */
export const ELASTIC_BOUNCE_SPRING = {
  type: 'spring' as const,
  stiffness: 250,
  damping: 12,
  mass: 0.85,
};

/** Slightly looser spring for the SVG cord midpoint so the string visibly twangs */
export const STRING_TWANG_SPRING = {
  stiffness: 185,
  damping: 10,
  mass: 0.55,
};

/**
 * Smooth rubber-band clamp: 1:1 near 0, increasingly taut as displacement nears max.
 */
export function softRubberClamp(value: number, max: number): number {
  if (max <= 0) return 0;
  return max * Math.tanh(value / max);
}

/**
 * Real pendulum period scales with sqrt(length):
 * shorter threads sway gently faster, longer threads sway slower.
 */
export function getBreezeDurationSec(threadLengthPx: number): number {
  return Number((2.8 + Math.sqrt(threadLengthPx) * 0.25).toFixed(2));
}
