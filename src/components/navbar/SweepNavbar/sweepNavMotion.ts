export type SweepReturnStyle = 'glide-back' | 'wrap-top';
export type SweepWidthMode = 'beam' | 'pill';

export interface SweepNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

// ============================================================================
// Speed & Feel Controls (tweak these to dial the sweep feel)
// ============================================================================

/** Default duration (ms) for the top-to-bottom page-revealing sweep */
export const DEFAULT_SWEEP_DURATION_MS = 680;

/** Smooth, silky ease for sweeping downward across the page */
export const SWEEP_DOWN_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

/** Silky return ease for gliding the navbar back to the top */
export const SWEEP_RETURN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
