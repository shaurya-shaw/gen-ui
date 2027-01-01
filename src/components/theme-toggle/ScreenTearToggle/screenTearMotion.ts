export type TearTheme = 'light' | 'dark';
export type TearIntensity = 'subtle' | 'ripped' | 'shredded';

export interface ScreenTearSpec {
  id: number;
  cx: number;
  cy: number;
  /** Angle of the tear line (radians) */
  angle: number;
  /** Total spine length (px) */
  length: number;
  /** Normalized time when the stretch mark zips onto the screen */
  tAppear: number;
  /** Initial narrow stretch-mark half-width (px) before the big rip */
  stretchHalfWidth: number;
  /** Final half-width needed to rip past the farthest viewport edge */
  ripHalfWidth: number;
  /** Number of segments along the spine */
  segments: number;
  /** Perpendicular jagged spine displacements (length = segments + 1) */
  jag: number[];
  /** Asymmetric serrated teeth offsets along top & bottom torn lips */
  lipTop: number[];
  lipBot: number[];
}

// ============================================================================
// Speed & Feel Controls (tweak these to tune the stretch marks & tear pace)
// ============================================================================

/** Total duration (stretch marks appearing -> tearing the whole screen) in ms */
export const DEFAULT_TEAR_DURATION_MS = 1250;

/** Normalized time when all stretch marks start ripping wide open together */
export const RIP_OPEN_START = 0.42;

/** Number of sampled keyframes interpolated smoothly by the browser */
export const TEAR_PATH_SAMPLES = 30;

/** Number of stretch-mark tears per intensity preset */
export const TEAR_COUNT_MAP: Record<TearIntensity, number> = {
  subtle: 4,
  ripped: 7,
  shredded: 11,
};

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
 * Generates a series of organic, jagged stretch marks across the entire screen.
 * Tear #0 starts right through the click point; remaining tears streak diagonally
 * across different regions of the viewport so the whole screen looks stressed
 * before ripping wide open.
 */
export function generateScreenTears(
  originX: number,
  originY: number,
  w: number,
  h: number,
  intensity: TearIntensity,
  seed: number
): ScreenTearSpec[] {
  const rand = createRng(seed);
  const count = TEAR_COUNT_MAP[intensity];
  const diag = Math.hypot(w, h);
  const segments = 14;

  // Pick a dominant diagonal stress axis so the stretch marks feel cohesive,
  // with organic per-tear angle variation (±26°) + occasional cross-tears
  const baseAngleDeg = rand() > 0.5 ? -26 : 26;

  // Distribute tear anchors across the screen so stretch marks appear everywhere
  const anchors: { x: number; y: number; isPrimary: boolean }[] = [
    { x: originX, y: originY, isPrimary: true },
  ];

  for (let i = 1; i < count; i++) {
    const band = (i - 0.5) / (count - 1);
    const x = (0.1 + ((band + (rand() - 0.5) * 0.25 + 1) % 0.82)) * w;
    const y = (0.1 + rand() * 0.8) * h;
    anchors.push({ x, y, isPrimary: false });
  }

  return anchors.map((anchor, idx) => {
    const isPrimary = anchor.isPrimary;
    const crossTear = !isPrimary && idx % 3 === 0;
    const angleDeg = crossTear
      ? -baseAngleDeg + (rand() - 0.5) * 28
      : baseAngleDeg + (rand() - 0.5) * 34;
    const angle = (angleDeg * Math.PI) / 180;

    // Tear 0 spans past the full diagonal so it guarantees 100% coverage during final rip
    const length = isPrimary
      ? diag * 1.38
      : diag * (0.48 + rand() * 0.58);

    const progressFrac = count > 1 ? idx / (count - 1) : 0;
    const tAppear = isPrimary
      ? 0
      : Math.max(0.03, Math.min(0.36, 0.04 + progressFrac * 0.31 + (rand() - 0.5) * 0.025));

    const stretchHalfWidth = isPrimary ? 8 + rand() * 5 : 4 + rand() * 7;

    // Distance to farthest viewport corner guarantees full rip coverage
    const farthest = Math.hypot(
      Math.max(anchor.x, w - anchor.x),
      Math.max(anchor.y, h - anchor.y)
    );
    const ripHalfWidth = isPrimary ? farthest * 1.25 : diag * (0.55 + rand() * 0.25);

    // Build jagged organic spine & serrated paper/fabric tear lips
    const jag: number[] = [];
    const lipTop: number[] = [];
    const lipBot: number[] = [];
    let walk = 0;

    for (let s = 0; s <= segments; s++) {
      const u = s / segments;
      const tipPin = Math.sin(u * Math.PI); // 0 at both pointed tips, 1 in center
      // Random walk + sharp zig-zag teeth
      walk = walk * 0.55 + (rand() - 0.5) * 38;
      jag.push(walk * tipPin);
      lipTop.push((rand() * 9 + 1.5) * tipPin);
      lipBot.push((rand() * 9 + 1.5) * tipPin);
    }

    return {
      id: idx,
      cx: anchor.x,
      cy: anchor.y,
      angle,
      length,
      tAppear,
      stretchHalfWidth,
      ripHalfWidth,
      segments,
      jag,
      lipTop,
      lipBot,
    };
  });
}

/**
 * Evaluates a single tear's live geometry (length progress, half-opening width,
 * lip serration strength, and tip sharpness) at normalized time t in [0, 1].
 */
export function evaluateTearState(tear: ScreenTearSpec, t: number) {
  // Phase 1: Stretch-mark zip (snappy 14% duration crack appearing across screen)
  const rawZip = (t - tear.tAppear) / 0.14;
  const zipLinear = Math.max(0, Math.min(1, rawZip));
  const lenP = 1 - Math.pow(1 - zipLinear, 3);

  // Subtle tension pulse right after zipping open
  const tensionCreep =
    zipLinear >= 1
      ? Math.min(1, (t - (tear.tAppear + 0.14)) * 1.4) * 0.55
      : 0;

  // Phase 2: Rip wide open across the entire screen
  const tearRipStart = Math.max(RIP_OPEN_START, tear.tAppear + 0.12);
  const rawRip = (t - tearRipStart) / Math.max(0.08, 1 - tearRipStart);
  const ripLinear = Math.max(0, Math.min(1, rawRip));
  // Taut resistance -> sudden explosive rip -> smooth finish
  const ripEase =
    ripLinear < 0.35
      ? 2.2 * ripLinear * ripLinear
      : 1 - Math.pow(1 - ripLinear, 3) * 1.25;
  const ripClamped = Math.max(0, Math.min(1, ripEase));

  const baseOpen = tear.stretchHalfWidth * (lenP + tensionCreep);
  const openHalfWidth = baseOpen + (tear.ripHalfWidth - baseOpen) * ripClamped;

  // Keep sharp pointed needle tips while stretching, then flatten taper near finale
  // so the corners of the viewport are 100% engulfed by t = 1
  const tipSharpness = Math.max(0.02, 0.72 * (1 - ripClamped * 0.96));
  const serrationScale = 1 + ripClamped * 0.9;

  return { lenP, openHalfWidth, ripClamped, tipSharpness, serrationScale };
}

/**
 * Computes the top & bottom torn lip polylines for a tear at time t.
 * Used both for clip-path generation and Framer Motion SVG seam rendering.
 */
export function computeTearLips(tear: ScreenTearSpec, t: number) {
  const { lenP, openHalfWidth, tipSharpness, serrationScale } =
    evaluateTearState(tear, t);

  const tx = Math.cos(tear.angle);
  const ty = Math.sin(tear.angle);
  const nx = -Math.sin(tear.angle);
  const ny = Math.cos(tear.angle);

  const topPts: { x: number; y: number }[] = [];
  const botPts: { x: number; y: number }[] = [];

  for (let s = 0; s <= tear.segments; s++) {
    const u = s / tear.segments;
    const spineDist = (u - 0.5) * tear.length * lenP;
    const sinU = Math.max(0, Math.sin(u * Math.PI));
    const taper = sinU <= 0 ? 0 : Math.pow(sinU, tipSharpness);

    const jagOffset = tear.jag[s] * lenP;
    const topGap = openHalfWidth * taper + tear.lipTop[s] * lenP * serrationScale;
    const botGap = openHalfWidth * taper + tear.lipBot[s] * lenP * serrationScale;

    // Top lip (-normal) -> forward walk = clockwise in screen coords (+x right, +y down)
    topPts.push({
      x: tear.cx + tx * spineDist + nx * (jagOffset - topGap),
      y: tear.cy + ty * spineDist + ny * (jagOffset - topGap),
    });

    // Bottom lip (+normal)
    botPts.push({
      x: tear.cx + tx * spineDist + nx * (jagOffset + botGap),
      y: tear.cy + ty * spineDist + ny * (jagOffset + botGap),
    });
  }

  return { topPts, botPts, lenP, openHalfWidth };
}

/**
 * Builds multi-subpath `clip-path: path(...)` keyframes for `::view-transition-new(root)`.
 * Every tear is a strictly clockwise closed jagged fissure that zips across the screen
 * as a stretch mark and then rips wide open to expose the live incoming theme.
 */
export function buildScreenTearPathKeyframes(tears: ScreenTearSpec[]): Keyframe[] {
  const keyframes: Keyframe[] = [];

  for (let frame = 0; frame <= TEAR_PATH_SAMPLES; frame++) {
    const t = frame / TEAR_PATH_SAMPLES;
    const subpaths: string[] = [];

    for (let k = 0; k < tears.length; k++) {
      const tear = tears[k];
      const { topPts, botPts, lenP } = computeTearLips(tear, t);
      const totalVerts = tear.segments * 2;

      if (lenP <= 0.002) {
        const sx = tear.cx.toFixed(1);
        const sy = tear.cy.toFixed(1);
        let deg = `M${sx} ${sy}`;
        for (let v = 1; v < totalVerts; v++) deg += `L${sx} ${sy}`;
        subpaths.push(`${deg}Z`);
        continue;
      }

      // Clockwise closed loop: topPts[0 .. S] then botPts[S-1 .. 1]
      let d = `M${topPts[0].x.toFixed(1)} ${topPts[0].y.toFixed(1)}`;
      for (let s = 1; s <= tear.segments; s++) {
        d += `L${topPts[s].x.toFixed(1)} ${topPts[s].y.toFixed(1)}`;
      }
      for (let s = tear.segments - 1; s >= 1; s--) {
        d += `L${botPts[s].x.toFixed(1)} ${botPts[s].y.toFixed(1)}`;
      }
      subpaths.push(`${d}Z`);
    }

    keyframes.push({
      clipPath: `path("${subpaths.join('')}")`,
      offset: t,
    });
  }

  return keyframes;
}
