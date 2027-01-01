export type CatTheme = "light" | "dark";
export type CatPhase = "idle" | "topple" | "pouring";

// ============================================================================
// Speed & Physics Controls (tweak these to dial the topple, gap & pour feel)
// ============================================================================

/**
 * Time (ms) for the cat's gentle push + bucket toppling 90° sideways + brief pause
 * BEFORE any paint starts falling out of the bucket.
 */
export const CAT_TOPPLE_DURATION_MS = 540;

/** Total duration (ms) for paint pouring down -> floor splash -> upward flood */
export const DEFAULT_CAT_POUR_DURATION_MS = 1350;

/** Normalized time [0..1] when the pouring paint stream hits the bottom of the screen */
export const FLOOR_IMPACT_TIME = 0.42;

/** Subtle horizontal curl (px) as liquid paint pours out of the sideways mouth */
export const POUR_ARC_OFFSET = 4;

/** Number of sampled clip-path keyframes interpolated smoothly by the browser */
export const CAT_PATH_SAMPLES = 36;

/**
 * Subpath 1: Organic vertical pouring paint stream flowing directly out of the
 * sideways bucket's mouth, curling slightly over the lip and falling straight
 * down to the bottom of the screen.
 * Strictly clockwise, fixed 24 vertices.
 */
function buildPouringStreamSubpath(
  t: number,
  mouthX: number,
  mouthY: number,
  w: number,
  h: number,
): string {
  const segs = 11; // 12 points down right side + 12 points up left side = 24 vertices
  const totalVerts = (segs + 1) * 2;

  if (t <= 0.01) {
    const sx = mouthX.toFixed(1);
    const sy = mouthY.toFixed(1);
    let deg = `M${sx} ${sy}`;
    for (let i = 1; i < totalVerts; i++) deg += `L${sx} ${sy}`;
    return `${deg}Z`;
  }

  const fallP = Math.max(0, Math.min(1, t / FLOOR_IMPACT_TIME));
  const postImpactP = Math.max(
    0,
    Math.min(1, (t - FLOOR_IMPACT_TIME) / (1 - FLOOR_IMPACT_TIME)),
  );
  const floodEase = postImpactP * postImpactP;

  // Starts right inside the sideways bucket mouth and pours downward under gravity
  const topY = mouthY - floodEase * (mouthY + 30);
  const bottomY = mouthY + (h + 24 - mouthY) * (fallP * fallP);

  // Narrow at the sideways mouth, widens slightly as paint pours, then merges into flood
  const baseHalfW = 10 + fallP * 18 + floodEase * (w * 0.24);

  const rightPts: { x: number; y: number }[] = [];
  const leftPts: { x: number; y: number }[] = [];

  for (let i = 0; i <= segs; i++) {
    const u = i / segs; // 0 (sideways mouth) -> 1 (falling paint head)
    const y = topY + (bottomY - topY) * u;
    // Gentle liquid arc right out of the horizontal mouth, then straight vertical fall
    const arcX =
      POUR_ARC_OFFSET * Math.sin(Math.min(1, u * 2.5) * (Math.PI / 2));
    const centerX = mouthX + arcX;

    // Tapered neck at mouth -> steady pouring column -> rounded bulbous falling drop head
    const profile =
      0.42 +
      0.55 * Math.pow(u, 0.45) +
      (u > 0.86 ? Math.sin(((u - 0.86) / 0.14) * Math.PI) * 0.34 : 0);
    const wobbleR = Math.sin(u * 13 - t * 14) * 5.5 * (1 - floodEase * 0.65);
    const wobbleL =
      Math.cos(u * 11 - t * 12 + 1.4) * 5.5 * (1 - floodEase * 0.65);

    const halfWR = Math.max(2.5, baseHalfW * profile + wobbleR);
    const halfWL = Math.max(2.5, baseHalfW * profile + wobbleL);

    rightPts.push({ x: centerX + halfWR, y });
    leftPts.push({ x: centerX - halfWL, y });
  }

  let d = `M${rightPts[0].x.toFixed(1)} ${rightPts[0].y.toFixed(1)}`;
  for (let i = 1; i <= segs; i++) {
    d += `L${rightPts[i].x.toFixed(1)} ${rightPts[i].y.toFixed(1)}`;
  }
  for (let i = segs; i >= 0; i--) {
    d += `L${leftPts[i].x.toFixed(1)} ${leftPts[i].y.toFixed(1)}`;
  }
  return `${d}Z`;
}

/**
 * Subpath 2: Floor Impact Splash -> Rising Wavy Liquid Paint Flood.
 * Pools rapidly left & right from impactX once the poured paint hits the bottom,
 * then rises smoothly upward in a pixel-stepped sloshing wave to fill the screen.
 * Strictly clockwise, fixed 24 vertices.
 */
function buildRisingFloodSubpath(
  t: number,
  impactX: number,
  w: number,
  h: number,
): string {
  const waveCols = 21;
  const totalVerts = waveCols + 3;

  if (t <= FLOOR_IMPACT_TIME - 0.02) {
    const sx = impactX.toFixed(1);
    const sy = (h + 12).toFixed(1);
    let deg = `M${sx} ${sy}`;
    for (let i = 1; i < totalVerts; i++) deg += `L${sx} ${sy}`;
    return `${deg}Z`;
  }

  const spreadRaw = (t - (FLOOR_IMPACT_TIME - 0.02)) / 0.22;
  const spreadP = Math.max(0, Math.min(1, spreadRaw));
  const spreadEase = 1 - Math.pow(1 - spreadP, 3);

  const leftEdge = impactX - (impactX + 24) * spreadEase;
  const rightEdge = impactX + (w - impactX + 24) * spreadEase;

  const riseRaw = (t - FLOOR_IMPACT_TIME) / (1 - FLOOR_IMPACT_TIME);
  const riseP = Math.max(0, Math.min(1, riseRaw));
  const riseEase =
    riseP < 0.35 ? 1.7 * riseP * riseP : 1 - Math.pow(1 - riseP, 2.5) * 1.15;
  const riseClamped = Math.max(0, Math.min(1, riseEase));

  const baseLevelY = h + 10 - (h + 64) * riseClamped;
  const waveAmp =
    Math.sin(riseClamped * Math.PI) * Math.min(72, h * 0.1) +
    (1 - riseClamped) * 18 * spreadEase;

  const topPts: { x: number; y: number }[] = [];
  for (let i = 0; i <= waveCols; i++) {
    const u = i / waveCols;
    const x = leftEdge + (rightEdge - leftEdge) * u;

    const distFromImpact = Math.abs(x - impactX) / Math.max(1, w);
    const impactMound =
      Math.exp(-distFromImpact * distFromImpact * 14) *
      (1 - riseClamped) *
      Math.min(115, h * 0.16) *
      spreadEase;

    const slosh =
      (Math.sin(u * 10.5 + t * 11) * 0.55 +
        Math.cos(u * 19.2 - t * 8.5) * 0.3 +
        Math.sin(i * 2.4) * 0.15) *
      waveAmp;

    const rawY = baseLevelY - impactMound + slosh;
    const y = riseClamped > 0.94 ? rawY : Math.round(rawY / 6) * 6;
    topPts.push({ x, y });
  }

  let d = `M${topPts[0].x.toFixed(1)} ${topPts[0].y.toFixed(1)}`;
  for (let i = 1; i <= waveCols; i++) {
    d += `L${topPts[i].x.toFixed(1)} ${topPts[i].y.toFixed(1)}`;
  }
  d += `L${rightEdge.toFixed(1)} ${(h + 24).toFixed(1)}`;
  d += `L${leftEdge.toFixed(1)} ${(h + 24).toFixed(1)}Z`;
  return d;
}

/**
 * Subpath 3..6: 4 chunky pixel splash droplets arcing upward on floor impact.
 */
function buildSplashSquareSubpath(
  t: number,
  impactX: number,
  h: number,
  dx: number,
  peakY: number,
  size: number,
): string {
  const dropStart = FLOOR_IMPACT_TIME;
  const dropDur = 0.34;
  const p = (t - dropStart) / dropDur;

  if (p <= 0 || p >= 1) {
    const sx = impactX.toFixed(1);
    const sy = (h + 10).toFixed(1);
    return `M${sx} ${sy}L${sx} ${sy}L${sx} ${sy}L${sx} ${sy}Z`;
  }

  const cx = impactX + dx * p;
  const cy = h - 4 * peakY * p * (1 - p);
  const half = size * 0.5 * Math.sin(p * Math.PI);

  const x1 = (cx - half).toFixed(1);
  const y1 = (cy - half).toFixed(1);
  const x2 = (cx + half).toFixed(1);
  const y2 = (cy + half).toFixed(1);
  return `M${x1} ${y1}L${x2} ${y1}L${x2} ${y2}L${x1} ${y2}Z`;
}

/**
 * Builds the complete View Transition `clip-path: path(...)` keyframes:
 * Pouring paint stream out of the sideways bucket + Floor impact splash + Rising wavy flood.
 */
export function buildCatBucketPathKeyframes(
  mouthX: number,
  mouthY: number,
  w: number,
  h: number,
): Keyframe[] {
  const keyframes: Keyframe[] = [];
  const impactX = Math.max(20, Math.min(w - 20, mouthX + POUR_ARC_OFFSET));

  const clipDrops = [
    { dx: -145, peakY: 135, size: 32 },
    { dx: -68, peakY: 175, size: 26 },
    { dx: 76, peakY: 165, size: 28 },
    { dx: 158, peakY: 125, size: 34 },
  ];

  for (let frame = 0; frame <= CAT_PATH_SAMPLES; frame++) {
    const t = frame / CAT_PATH_SAMPLES;
    const stream = buildPouringStreamSubpath(t, mouthX, mouthY, w, h);
    const flood = buildRisingFloodSubpath(t, impactX, w, h);
    const drops = clipDrops
      .map((d) =>
        buildSplashSquareSubpath(t, impactX, h, d.dx, d.peakY, d.size),
      )
      .join("");

    keyframes.push({
      clipPath: `path("${stream}${flood}${drops}")`,
      offset: t,
    });
  }

  return keyframes;
}
