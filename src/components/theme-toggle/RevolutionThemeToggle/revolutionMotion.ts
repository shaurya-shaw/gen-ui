export type RevolutionTheme = 'light' | 'dark';
export type PixelScale = 'fine' | 'medium' | 'chunky';
export type CloudChaos = 'balanced' | 'billowy' | 'scattered';

export interface RevolutionEvent {
  id: number;
  seed: number;
  fromTheme: RevolutionTheme;
  toTheme: RevolutionTheme;
  durationMs: number;
  pixelScale: PixelScale;
  cloudChaos: CloudChaos;
  viewportWidth: number;
  viewportHeight: number;
  usedViewTransition: boolean;
}

export interface SemicircleCloudCell {
  id: number;
  cx: number;
  cy: number;
  width: number;
  height: number;
  /** Single-pass activation window [tStart, tEnd] within [0, 1] */
  tStart: number;
  tEnd: number;
  /** Tangential orbital drift vector (px) along the 180° semicircular arc */
  driftX: number;
  driftY: number;
  /** Whether this cell emits a subtle translucent Framer Motion frontier glint */
  hasGlint: boolean;
}

// ============================================================================
// Speed & Feel Controls (tweak these to dial the semicircle pixel revolution)
// ============================================================================

/** Total single-pass revolution duration in ms */
export const DEFAULT_REVOLUTION_DURATION_MS = 1100;

/** Number of sampled path keyframes interpolated smoothly by the browser */
export const CLOUD_PATH_SAMPLES = 26;

/** Target cell size (px) per pixel scale preset */
export const PIXEL_SCALE_PX: Record<PixelScale, number> = {
  fine: 48,
  medium: 64,
  chunky: 88,
};

/** Cloud noise amplitude & detached pixel scatter per preset */
const CHAOS_CONFIG: Record<
  CloudChaos,
  { cloudAmp: number; scatterAmp: number; noiseFreq: number }
> = {
  balanced: { cloudAmp: 0.16, scatterAmp: 0.06, noiseFreq: 0.22 },
  billowy: { cloudAmp: 0.26, scatterAmp: 0.1, noiseFreq: 0.19 },
  scattered: { cloudAmp: 0.2, scatterAmp: 0.18, noiseFreq: 0.26 },
};

/** Deterministic integer 2D hash -> [0, 1) */
function hash2D(ix: number, iy: number, seed: number): number {
  let n =
    Math.imul(ix, 374761393) +
    Math.imul(iy, 668265263) +
    Math.imul(seed, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/** Smooth 2D value noise -> [0, 1] */
function valueNoise2D(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

/** Two-octave fractional Brownian motion for organic billowing cloud lobes -> [-1, 1] */
function fbmCloud2D(x: number, y: number, seed: number): number {
  const low = valueNoise2D(x, y, seed);
  const high = valueNoise2D(x * 2.15 + 7.3, y * 2.15 - 4.1, seed + 37);
  return (low * 0.68 + high * 0.32) * 2 - 1;
}

/**
 * Generates the pixel grid whose activation sweeps in a 180° SEMICIRCLE
 * anchored at the bottom-center of the screen, warped by 2D cloud noise + scatter.
 */
export function buildSemicirclePixelCloud(
  w: number,
  h: number,
  toDark: boolean,
  pixelScale: PixelScale,
  cloudChaos: CloudChaos,
  seed: number
): SemicircleCloudCell[] {
  const targetPx = PIXEL_SCALE_PX[pixelScale];
  const cols = Math.max(10, Math.min(26, Math.ceil(w / targetPx)));
  const rows = Math.max(7, Math.min(15, Math.ceil(h / targetPx)));
  const cellW = w / cols;
  const cellH = h / rows;

  const { cloudAmp, scatterAmp, noiseFreq } = CHAOS_CONFIG[cloudChaos];

  // Semicircle revolution pivot anchored right at the bottom-center of the screen
  const pivotX = w * 0.5;
  const pivotY = h * 1.04;
  const dir = toDark ? 1 : -1;

  interface RawCell {
    col: number;
    row: number;
    cx: number;
    cy: number;
    score: number;
    theta: number;
    glintRoll: number;
  }

  const raw: RawCell[] = [];
  let minScore = Infinity;
  let maxScore = -Infinity;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = (col + 0.5) * cellW;
      const cy = (row + 0.5) * cellH;

      const dx = cx - pivotX;
      const dy = pivotY - cy; // Strictly > 0 (above bottom edge)

      // Exact 180° semicircle angle from bottom-center:
      // 0 = bottom-left, PI/2 = top-center, PI = bottom-right
      const theta = Math.atan2(dy, -dx);
      const angleNorm = toDark ? theta / Math.PI : 1 - theta / Math.PI;

      const cloudNoise = fbmCloud2D(col * noiseFreq, row * noiseFreq, seed);
      const pixelScatter = (hash2D(col, row, seed + 101) - 0.5) * 2;
      const score = angleNorm + cloudNoise * cloudAmp + pixelScatter * scatterAmp;

      if (score < minScore) minScore = score;
      if (score > maxScore) maxScore = score;

      raw.push({
        col,
        row,
        cx,
        cy,
        score,
        theta,
        glintRoll: hash2D(col, row, seed + 251),
      });
    }
  }

  const span = Math.max(0.0001, maxScore - minScore);
  const cells: SemicircleCloudCell[] = [];

  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    const u = (item.score - minScore) / span; // [0, 1]

    // Single-pass opening window: sweeps smoothly from 0% -> 100%
    const tStart = u * 0.72;
    const tEnd = Math.min(1, tStart + 0.28);

    // Semicircular orbital tangent drift:
    // bottom-left -> UP, top -> RIGHT, bottom-right -> DOWN (reversed when returning to light)
    const driftMag = Math.min(18, cellW * 0.26);
    const driftX = Math.sin(item.theta) * dir * driftMag;
    const driftY = -Math.cos(item.theta) * dir * driftMag;

    cells.push({
      id: i,
      cx: item.cx,
      cy: item.cy,
      width: cellW,
      height: cellH,
      tStart,
      tEnd,
      driftX,
      driftY,
      hasGlint: item.glintRoll < 0.22,
    });
  }

  return cells;
}

/**
 * Builds multi-subpath CSS `clip-path: path(...)` keyframes for `::view-transition-new(root)`.
 * Each subpath is a clockwise square pixel that blooms open along the 180° semicircular
 * cloud path — revealing the real incoming UI directly inside every cloud pixel without
 * EVER hiding the page content behind an opaque overlay.
 */
export function buildSemicirclePixelPathKeyframes(
  cells: SemicircleCloudCell[]
): Keyframe[] {
  const keyframes: Keyframe[] = [];

  for (let frame = 0; frame <= CLOUD_PATH_SAMPLES; frame++) {
    const t = frame / CLOUD_PATH_SAMPLES;
    const parts: string[] = new Array(cells.length);

    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const rawLocal = (t - cell.tStart) / Math.max(0.001, cell.tEnd - cell.tStart);
      const local = Math.max(0, Math.min(1, rawLocal));
      // Smooth ease-out cubic bloom
      const s = 1 - Math.pow(1 - local, 3);

      if (s <= 0.001) {
        const x = cell.cx.toFixed(1);
        const y = cell.cy.toFixed(1);
        parts[i] = `M${x} ${y}L${x} ${y}L${x} ${y}L${x} ${y}Z`;
      } else {
        const inv = 1 - s;
        const px = cell.cx - cell.driftX * inv;
        const py = cell.cy - cell.driftY * inv;
        // +0.85px overlap with consistent clockwise winding ensures zero hairline seams
        const hw = (cell.width * 0.5 + 0.85) * s;
        const hh = (cell.height * 0.5 + 0.85) * s;

        const x1 = (px - hw).toFixed(1);
        const y1 = (py - hh).toFixed(1);
        const x2 = (px + hw).toFixed(1);
        const y2 = (py + hh).toFixed(1);
        parts[i] = `M${x1} ${y1}L${x2} ${y1}L${x2} ${y2}L${x1} ${y2}Z`;
      }
    }

    keyframes.push({
      clipPath: `path("${parts.join('')}")`,
      offset: t,
    });
  }

  return keyframes;
}
