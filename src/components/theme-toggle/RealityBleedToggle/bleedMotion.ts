export type RealityTheme = "light" | "dark";
export type BleedVariant = "rift" | "portal" | "fracture";

export interface BleedEvent {
  id: number;
  x: number;
  y: number;
  maxRadius: number;
  fromTheme: RealityTheme;
  toTheme: RealityTheme;
  variant: BleedVariant;
  durationMs: number;
  usedViewTransition: boolean;
}

// Total animation time in milliseconds (lower = faster overall fill)
export const DEFAULT_DURATION_MS = 550;

// C1-continuous 2-stage "BOOM -> slow glide" motion curve:
// BOOM_SPLIT_TIME:     fraction of total time spent on the initial boom (0.16 = first 16%)
// BOOM_SPLIT_PROGRESS: fraction of screen radius covered during the boom (0.28 = 28% of screen)
export const BOOM_SPLIT_TIME = 0.16;
export const BOOM_SPLIT_PROGRESS = 0.28;

// Stage 1 easing (the punchy initial boom) & Stage 2 easing (the smoother fill to the edges)
export const BOOM_EASE: [number, number, number, number] = [
  0.06, 0.62, 0.42, 0.68,
];
export const GLIDE_EASE: [number, number, number, number] = [
  0.32, 0.42, 0.58, 1,
];

export const BOOM_EASE_CSS = `cubic-bezier(${BOOM_EASE.join(", ")})`;
export const GLIDE_EASE_CSS = `cubic-bezier(${GLIDE_EASE.join(", ")})`;
