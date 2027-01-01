import type React from 'react';

export type CatFlipStyle = 'book' | 'card';
export type CatSideMode = 'auto' | 'left' | 'right';
export type ResolvedCatSide = 'left' | 'right';
export type CatSlapPhase = 'hidden' | 'peek' | 'swat' | 'retreat';

export interface CatFlipNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

// ============================================================================
// Speed & Choreography Controls (tweak these to dial the cat slap & page flip)
// ============================================================================

/** Time (ms) for the pixel cat to peek out from the corner before swatting */
export const CAT_PEEK_MS = 200;

/** Moment (ms after peek) when the paw physically strikes the page and starts the flip */
export const CAT_SWAT_IMPACT_MS = 110;

/** Default duration (ms) for the 180° 3D page flip */
export const DEFAULT_CAT_FLIP_MS = 640;

/** Smooth, weighty physical page-turn easing */
export const PAGE_FLIP_EASE: [number, number, number, number] = [0.36, 0.08, 0.2, 1];
