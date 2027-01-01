export type PaintTheme = 'light' | 'dark';
export type BlastDensity = 'few' | 'chain' | 'chaos';
export type SplashPalette = 'monochrome' | 'ink' | 'chromatic';

export interface PaintDropletSpec {
  /** Flight direction (radians) */
  angle: number;
  /** Distance droplet shoots outward from blast center (px) */
  distance: number;
  /** Droplet radius (px) */
  radius: number;
  /** Slight stretch factor along flight direction */
  stretch: number;
  /** Optional accent color index for chromatic/ink sparks */
  colorIndex: number;
}

export interface PaintBlastSpec {
  id: number;
  x: number;
  y: number;
  /** Normalized detonation time within [0, 0.56] */
  tDetonate: number;
  /** Initial mini-explosion splat radius (px) */
  splatRadius: number;
  /** Radius needed during the final flood merge to guarantee full coverage */
  floodRadius: number;
  /** Organic paint-lobe harmonic phases & amplitudes */
  phases: [number, number, number, number];
  amps: [number, number, number, number];
  /** Detached paint droplets that shoot off the bag explosion */
  droplets: PaintDropletSpec[];
  /** Extra micro-sparks rendered by Framer Motion */
  fxSparks: PaintDropletSpec[];
}

export interface PaintBurstEvent {
  id: number;
  fromTheme: PaintTheme;
  toTheme: PaintTheme;
  durationMs: number;
  density: BlastDensity;
  palette: SplashPalette;
  blasts: PaintBlastSpec[];
  usedViewTransition: boolean;
}

// ============================================================================
// Speed & Choreography Controls (tweak these to tune the paint explosions)
// ============================================================================

/** Total duration (mini explosions + final full-screen paint flood) in ms */
export const DEFAULT_PAINT_DURATION_MS = 1300;

/** Normalized time when the final flood-merge starts swallowing the rest of the screen */
export const FLOOD_START_TIME = 0.58;

/** Number of sampled keyframes interpolated smoothly by the browser */
export const PAINT_PATH_SAMPLES = 30;

/** Number of explosions per density preset */
export const BLAST_COUNT_MAP: Record<BlastDensity, number> = {
  few: 5,
  chain: 9,
  chaos: 14,
};

/** Deterministic seeded PRNG (Mulberry32) */
function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a choreographed chain reaction of mini paint-bag explosions
 * spread evenly across the viewport (first blast right at click point,
 * subsequent blasts stratified across screen sectors so every region pops).
 */
export function generatePaintBlasts(
  originX: number,
  originY: number,
  w: number,
  h: number,
  density: BlastDensity,
  seed: number
): PaintBlastSpec[] {
  const rand = createRng(seed);
  const count = BLAST_COUNT_MAP[density];
  const diag = Math.hypot(w, h);
  const baseUnit = Math.min(w, h);

  // Build stratified grid candidates so mini-explosions cover the whole page organically
  const gridCols = density === 'chaos' ? 4 : 3;
  const gridRows = density === 'few' ? 2 : 3;
  const candidates: { x: number; y: number }[] = [];

  for (let r = 0; r < gridRows; r++) {
    for (let c = 0; c < gridCols; c++) {
      const cellW = w / gridCols;
      const cellH = h / gridRows;
      const x = (c + 0.18 + rand() * 0.64) * cellW;
      const y = (r + 0.18 + rand() * 0.64) * cellH;
      candidates.push({ x, y });
    }
  }

  // Add extra wild scatter positions for "chaos" density
  while (candidates.length < count + 2) {
    candidates.push({
      x: (0.08 + rand() * 0.84) * w,
      y: (0.08 + rand() * 0.84) * h,
    });
  }

  // Fisher-Yates shuffle candidates so explosions jump unpredictably across the page
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = candidates[i];
    candidates[i] = candidates[j];
    candidates[j] = tmp;
  }

  // Blast 0 always detonates right at the toggle/click origin
  const positions: { x: number; y: number }[] = [{ x: originX, y: originY }];
  for (const pt of candidates) {
    if (positions.length >= count) break;
    // Skip any candidate too close to the origin click point
    if (Math.hypot(pt.x - originX, pt.y - originY) < baseUnit * 0.16) continue;
    positions.push(pt);
  }
  while (positions.length < count) {
    positions.push({
      x: (0.1 + rand() * 0.8) * w,
      y: (0.1 + rand() * 0.8) * h,
    });
  }

  return positions.map((pos, idx) => {
    const isOrigin = idx === 0;
    const progressFrac = count > 1 ? idx / (count - 1) : 0;

    // Slight rhythmic jitter makes the explosions feel like an organic chain reaction
    const jitter = isOrigin ? 0 : (rand() - 0.5) * 0.035;
    const tDetonate = isOrigin
      ? 0
      : Math.max(0.05, Math.min(0.52, 0.06 + progressFrac * 0.45 + jitter));

    const splatRadius = isOrigin
      ? baseUnit * (0.15 + rand() * 0.04)
      : baseUnit * (0.11 + rand() * 0.09);

    // Origin blast guarantees full viewport reach during the flood finale;
    // all other blasts also swell massively so the whole screen merges cleanly
    const farthestCorner = Math.hypot(
      Math.max(pos.x, w - pos.x),
      Math.max(pos.y, h - pos.y)
    );
    const floodRadius = isOrigin
      ? farthestCorner * 1.18
      : diag * (0.58 + rand() * 0.22);

    // 3 detached paint droplets baked right into the clip-path splat
    const droplets: PaintDropletSpec[] = Array.from({ length: 3 }, (_, dIdx) => ({
      angle: (dIdx / 3) * Math.PI * 2 + (rand() - 0.5) * 1.2,
      distance: splatRadius * (1.28 + rand() * 0.52),
      radius: Math.max(10, splatRadius * (0.16 + rand() * 0.14)),
      stretch: 1.15 + rand() * 0.45,
      colorIndex: dIdx,
    }));

    // 6 fine splash droplets animated by Framer Motion on each detonation
    const fxSparks: PaintDropletSpec[] = Array.from({ length: 6 }, (_, sIdx) => ({
      angle: (sIdx / 6) * Math.PI * 2 + (rand() - 0.5) * 0.7,
      distance: splatRadius * (0.95 + rand() * 0.95),
      radius: 4 + rand() * 6,
      stretch: 1.4 + rand() * 1.1,
      colorIndex: Math.floor(rand() * 4),
    }));

    return {
      id: idx,
      x: pos.x,
      y: pos.y,
      tDetonate,
      splatRadius,
      floodRadius,
      phases: [
        rand() * Math.PI * 2,
        rand() * Math.PI * 2,
        rand() * Math.PI * 2,
        rand() * Math.PI * 2,
      ],
      amps: [
        0.18 + rand() * 0.1,
        0.12 + rand() * 0.08,
        0.08 + rand() * 0.06,
        0.04 + rand() * 0.04,
      ],
      droplets,
      fxSparks,
    };
  });
}

/**
 * Emits a clockwise 20-vertex irregular organic paint-splatter blob subpath.
 */
function buildSplatSubpath(
  cx: number,
  cy: number,
  radius: number,
  lobeStrength: number,
  phases: [number, number, number, number],
  amps: [number, number, number, number]
): string {
  const verts = 20;
  if (radius <= 0.4) {
    const sx = cx.toFixed(1);
    const sy = cy.toFixed(1);
    let deg = `M${sx} ${sy}`;
    for (let i = 1; i < verts; i++) deg += `L${sx} ${sy}`;
    return `${deg}Z`;
  }

  let d = '';
  for (let i = 0; i < verts; i++) {
    const a = (i / verts) * Math.PI * 2;
    const wobble =
      1 +
      lobeStrength *
        (amps[0] * Math.sin(3 * a + phases[0]) +
          amps[1] * Math.cos(5 * a + phases[1]) +
          amps[2] * Math.sin(7 * a + phases[2]) +
          amps[3] * Math.cos(9 * a + phases[3]));
    const r = Math.max(0.5, radius * wobble);
    const px = (cx + Math.cos(a) * r).toFixed(1);
    const py = (cy + Math.sin(a) * r).toFixed(1);
    d += i === 0 ? `M${px} ${py}` : `L${px} ${py}`;
  }
  return `${d}Z`;
}

/**
 * Emits a clockwise 6-vertex stretched teardrop/paint-drop subpath.
 */
function buildDropletSubpath(
  cx: number,
  cy: number,
  radius: number,
  angle: number,
  stretch: number
): string {
  const verts = 6;
  if (radius <= 0.4) {
    const sx = cx.toFixed(1);
    const sy = cy.toFixed(1);
    let deg = `M${sx} ${sy}`;
    for (let i = 1; i < verts; i++) deg += `L${sx} ${sy}`;
    return `${deg}Z`;
  }

  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  let d = '';

  for (let i = 0; i < verts; i++) {
    const theta = (i / verts) * Math.PI * 2;
    const lx = Math.cos(theta) * radius * stretch;
    const ly = Math.sin(theta) * radius;
    const px = (cx + lx * cosA - ly * sinA).toFixed(1);
    const py = (cy + lx * sinA + ly * cosA).toFixed(1);
    d += i === 0 ? `M${px} ${py}` : `L${px} ${py}`;
  }
  return `${d}Z`;
}

/**
 * Builds multi-subpath `clip-path: path(...)` keyframes for `::view-transition-new(root)`.
 * Phase 1 (0 -> FLOOD_START_TIME): Individual paint bags explode one by one across the page,
 *   splashing organic irregular dark/light pools + detached paint droplets.
 * Phase 2 (FLOOD_START_TIME -> 1): All paint pools swell together and flood the entire screen.
 */
export function buildPaintBurstPathKeyframes(blasts: PaintBlastSpec[]): Keyframe[] {
  const keyframes: Keyframe[] = [];

  for (let frame = 0; frame <= PAINT_PATH_SAMPLES; frame++) {
    const t = frame / PAINT_PATH_SAMPLES;
    const subpaths: string[] = [];

    // Global flood merge progress [0, 1] starting at FLOOD_START_TIME
    const rawFlood = (t - FLOOD_START_TIME) / (1 - FLOOD_START_TIME);
    const floodLinear = Math.max(0, Math.min(1, rawFlood));
    // Smooth dramatic surge that accelerates into full screen takeover
    const floodEase =
      floodLinear < 0.5
        ? 4 * floodLinear * floodLinear * floodLinear
        : 1 - Math.pow(-2 * floodLinear + 2, 3) / 2;

    for (let b = 0; b < blasts.length; b++) {
      const blast = blasts[b];

      // Individual mini paint-bag burst progress [0, 1] (snappy 15% duration pop!)
      const rawPop = (t - blast.tDetonate) / 0.14;
      const popLinear = Math.max(0, Math.min(1, rawPop));
      // Explosive quartic ease-out: instant paint-bag burst!
      const popEase = 1 - Math.pow(1 - popLinear, 4);

      // Gently creep outward slightly between pop and flood so the paint feels alive
      const creep = popLinear >= 1 ? Math.min(1, (t - (blast.tDetonate + 0.14)) * 0.3) * 0.12 : 0;

      const miniRadius = blast.splatRadius * (popEase + creep);
      const currentRadius =
        miniRadius + (blast.floodRadius - miniRadius) * floodEase;

      // Keep super organic paint lobes during mini explosions, then relax gently during final flood
      const lobeStrength = 1 - floodEase * 0.72;

      subpaths.push(
        buildSplatSubpath(
          blast.x,
          blast.y,
          currentRadius,
          lobeStrength,
          blast.phases,
          blast.amps
        )
      );

      // Detached paint droplets fly outward on detonation and get absorbed by the flood
      for (let d = 0; d < blast.droplets.length; d++) {
        const drop = blast.droplets[d];
        const dropFlight = Math.max(0, Math.min(1, (t - blast.tDetonate) / 0.18));
        const dropEase = 1 - Math.pow(1 - dropFlight, 3);
        const dropDist = drop.distance * dropEase;
        const dropRadius = drop.radius * dropEase * (1 - floodEase * 0.5);

        const dx = blast.x + Math.cos(drop.angle) * dropDist;
        const dy = blast.y + Math.sin(drop.angle) * dropDist;

        subpaths.push(
          buildDropletSubpath(dx, dy, dropRadius, drop.angle, drop.stretch)
        );
      }
    }

    keyframes.push({
      clipPath: `path("${subpaths.join('')}")`,
      offset: t,
    });
  }

  return keyframes;
}
