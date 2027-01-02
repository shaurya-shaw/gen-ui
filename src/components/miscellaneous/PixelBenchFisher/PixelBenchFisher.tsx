import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface PixelBenchFisherProps {
  /** Text displayed inside the floating pixel thought cloud above the fisher */
  thoughtText?: string;
  /** Show or hide the floating pixel thought cloud */
  showThoughtCloud?: boolean;
  /** Show subtle animated trailing ellipsis ("...") after the cloud text */
  animateEllipsis?: boolean;
  /** Optional override for previewing day or night; defaults to syncing with html.dark */
  forceTheme?: 'auto' | 'light' | 'dark';
  /** Optional subtle corner caption (e.g. "EXPERIENCE // 00") */
  cornerTag?: string;
  className?: string;
}

/**
 * Watches `<html class="dark">` so the pixel lakeside seamlessly shifts
 * between calm golden-hour afternoon (Light Mode) and moonlit midnight
 * with twinkling stars & a warm glowing bench lantern (Dark Mode).
 */
function useDocumentDarkMode(): boolean {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains('dark'));
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

interface ScenePalette {
  sky: [string, string, string, string, string, string];
  cloudMain: string;
  cloudShade: string;
  cloudHighlight: string;
  farHill: string;
  nearShore: string;
  pineDark: string;
  pineMid: string;
  water: [string, string, string, string];
  waterGlint: string;
  shimmerPrimary: string;
  shimmerSoft: string;
  bankEdge: string;
  grassTop: string;
  grassMid: string;
  grassDeep: string;
  grassTuft: string;
  reed: string;
  cattail: string;
  benchDark: string;
  benchMid: string;
  benchLight: string;
  iron: string;
  ironHighlight: string;
  hoodieDark: string;
  hoodieMid: string;
  hoodieRim: string;
  hairDark: string;
  hairMid: string;
  hairRim: string;
  pants: string;
  shoe: string;
  rodBase: string;
  rodTip: string;
  line: string;
}

const DAY_PALETTE: ScenePalette = {
  sky: ['#6aa9d9', '#85bee3', '#a6d2ec', '#cbe5ee', '#f3dec0', '#f9cba0'],
  cloudMain: '#fff8ef',
  cloudShade: '#e3d9d2',
  cloudHighlight: '#ffffff',
  farHill: '#8da9be',
  nearShore: '#53737c',
  pineDark: '#36555c',
  pineMid: '#466a70',
  water: ['#5d97b5', '#4c85a4', '#3e7391', '#315f7c'],
  waterGlint: '#d8eef7',
  shimmerPrimary: '#fff0cc',
  shimmerSoft: '#f6d4a4',
  bankEdge: '#4f4638',
  grassTop: '#567c4c',
  grassMid: '#44673d',
  grassDeep: '#324f2e',
  grassTuft: '#6d945c',
  reed: '#3c5e37',
  cattail: '#6c4932',
  benchDark: '#5b3924',
  benchMid: '#8a5937',
  benchLight: '#ae764d',
  iron: '#2b303a',
  ironHighlight: '#474f5e',
  hoodieDark: '#2c384e',
  hoodieMid: '#3f506d',
  hoodieRim: '#6d82a4',
  hairDark: '#1b1a22',
  hairMid: '#2b2833',
  hairRim: '#5a5058',
  pants: '#252936',
  shoe: '#e4e2dc',
  rodBase: '#6b472b',
  rodTip: '#3e3934',
  line: 'rgba(255, 252, 245, 0.72)',
};

const NIGHT_PALETTE: ScenePalette = {
  sky: ['#060916', '#0a1024', '#101935', '#172347', '#202e59', '#2b3a68'],
  cloudMain: '#232f52',
  cloudShade: '#18223d',
  cloudHighlight: '#32426e',
  farHill: '#17213e',
  nearShore: '#0f182e',
  pineDark: '#0a1122',
  pineMid: '#121d36',
  water: ['#142140', '#101b36', '#0c152b', '#080f20'],
  waterGlint: '#5c78a8',
  shimmerPrimary: '#e8eefc',
  shimmerSoft: '#96afd8',
  bankEdge: '#151822',
  grassTop: '#162426',
  grassMid: '#101b1e',
  grassDeep: '#0a1216',
  grassTuft: '#213536',
  reed: '#122022',
  cattail: '#382a24',
  benchDark: '#281d18',
  benchMid: '#432f24',
  benchLight: '#664833',
  iron: '#161a24',
  ironHighlight: '#2c3345',
  hoodieDark: '#1a2235',
  hoodieMid: '#27344f',
  hoodieRim: '#566d96',
  hairDark: '#0e0f17',
  hairMid: '#1a1c28',
  hairRim: '#4a5575',
  pants: '#131722',
  shoe: '#8a91a4',
  rodBase: '#453123',
  rodTip: '#7a87a6',
  line: 'rgba(216, 228, 252, 0.55)',
};

const NIGHT_STARS = [
  { x: 14, y: 8, twinkle: true, delay: 0.2 },
  { x: 28, y: 18, twinkle: false, delay: 0 },
  { x: 42, y: 11, twinkle: true, delay: 1.4 },
  { x: 56, y: 6, twinkle: false, delay: 0 },
  { x: 146, y: 9, twinkle: true, delay: 0.8 },
  { x: 158, y: 20, twinkle: false, delay: 0 },
  { x: 169, y: 12, twinkle: true, delay: 2.1 },
  { x: 176, y: 31, twinkle: false, delay: 0 },
  { x: 205, y: 8, twinkle: true, delay: 0.5 },
  { x: 218, y: 19, twinkle: false, delay: 0 },
  { x: 229, y: 11, twinkle: true, delay: 1.8 },
  { x: 233, y: 29, twinkle: false, delay: 0 },
  { x: 211, y: 35, twinkle: true, delay: 2.7 },
  { x: 19, y: 33, twinkle: true, delay: 1.1 },
  { x: 36, y: 29, twinkle: false, delay: 0 },
];

const WATER_SHIMMER_BARS = [
  { x: 181, y: 58, w: 14, dx: 1.2, dur: 4.2, delay: 0 },
  { x: 183, y: 61, w: 10, dx: -1.2, dur: 4.8, delay: 0.4 },
  { x: 180, y: 64, w: 15, dx: 1.5, dur: 3.9, delay: 0.8 },
  { x: 184, y: 68, w: 9, dx: -1, dur: 5.1, delay: 0.2 },
  { x: 182, y: 72, w: 11, dx: 1.3, dur: 4.5, delay: 1.1 },
  { x: 185, y: 75, w: 6, dx: -0.8, dur: 5.4, delay: 0.6 },
];

const AMBIENT_WATER_GLINTS = [
  { x: 26, y: 62, w: 6, delay: 0.2 },
  { x: 64, y: 66, w: 5, delay: 1.5 },
  { x: 96, y: 61, w: 7, delay: 0.9 },
  { x: 132, y: 71, w: 6, delay: 2.2 },
  { x: 208, y: 65, w: 5, delay: 1.2 },
  { x: 48, y: 73, w: 4, delay: 2.8 },
];

const NIGHT_FIREFLIES = [
  { x: 22, y: 72, dx: 4, dy: -4, dur: 5.8, delay: 0 },
  { x: 48, y: 80, dx: -3, dy: -5, dur: 6.6, delay: 1.4 },
  { x: 144, y: 83, dx: 5, dy: -3, dur: 5.2, delay: 2.1 },
  { x: 214, y: 74, dx: -4, dy: -4, dur: 6.2, delay: 0.8 },
  { x: 192, y: 85, dx: 3, dy: -5, dur: 7.0, delay: 1.9 },
];

/**
 * Wide atmospheric pixel-art banner of a person sitting on a lakeside wooden bench
 * seen from behind (no face needed), peacefully fishing with a floating pixel
 * thought cloud above their head.
 *
 * Designed as an honest, memorable Experience section centerpiece when you are
 * open to opportunities. Purely chill & ambient, auto-adapting to Light & Dark mode.
 */
export function PixelBenchFisher({
  thoughtText = 'looking for opportunities',
  showThoughtCloud = true,
  animateEllipsis = true,
  forceTheme = 'auto',
  cornerTag,
  className = '',
}: PixelBenchFisherProps) {
  const docDark = useDocumentDarkMode();
  const prefersReducedMotion = useReducedMotion();
  const isDark =
    forceTheme === 'auto' ? docDark : forceTheme === 'dark';
  const p = isDark ? NIGHT_PALETTE : DAY_PALETTE;
  const calm = !prefersReducedMotion;

  return (
    <div
      className={[
        'relative w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)]',
        'shadow-[0_12px_40px_-20px_rgba(0,0,0,0.22)] dark:border-white/12 dark:shadow-none',
        className,
      ].join(' ')}
    >
      {/* Crisp 240x100 Wide Pixel-Art Scene */}
      <div className="relative aspect-[24/10] min-h-[230px] w-full select-none bg-[#060916]">
        <svg
          viewBox="0 0 240 100"
          preserveAspectRatio="xMidYMid slice"
          shapeRendering="crispEdges"
          role="img"
          aria-label={`Pixel art scene of a person sitting on a lakeside bench from behind, fishing calmly${showThoughtCloud ? `, with a thought cloud saying ${thoughtText}` : ''}`}
          className="block h-full w-full"
        >
          {/* ===============================================================
              1. PIXEL SKY BANDS + SUBTLE HORIZON DITHER
             =============================================================== */}
          <rect x="0" y="0" width="240" height="11" fill={p.sky[0]} />
          <rect x="0" y="11" width="240" height="10" fill={p.sky[1]} />
          <rect x="0" y="21" width="240" height="10" fill={p.sky[2]} />
          <rect x="0" y="31" width="240" height="9" fill={p.sky[3]} />
          <rect x="0" y="40" width="240" height="8" fill={p.sky[4]} />
          <rect x="0" y="48" width="240" height="9" fill={p.sky[5]} />

          {/* Subtle pixel dither pixels along sky band transitions */}
          {[10, 26, 44, 68, 92, 118, 144, 170, 196, 222].map((dx, i) => (
            <g key={`dither-${dx}`}>
              <rect x={dx} y="10" width="4" height="1" fill={p.sky[1]} opacity="0.55" />
              <rect x={dx + 7} y="20" width="4" height="1" fill={p.sky[2]} opacity="0.55" />
              <rect x={dx + 3} y="30" width="5" height="1" fill={p.sky[3]} opacity="0.55" />
              <rect x={dx + (i % 2) * 5} y="39" width="5" height="1" fill={p.sky[4]} opacity="0.55" />
              <rect x={dx + 4} y="47" width="6" height="1" fill={p.sky[5]} opacity="0.6" />
            </g>
          ))}

          {/* ===============================================================
              2. CELESTIAL BODY (Warm Pixel Sun in Light / Moon + Stars in Dark)
             =============================================================== */}
          {isDark ? (
            <g>
              {/* Twinkling night stars */}
              {NIGHT_STARS.map((s, idx) =>
                s.twinkle && calm ? (
                  <motion.rect
                    key={`star-${idx}`}
                    x={s.x}
                    y={s.y}
                    width="1"
                    height="1"
                    fill="#e2e8ff"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{
                      duration: 3.6 + (idx % 3) * 0.9,
                      delay: s.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ) : (
                  <rect
                    key={`star-${idx}`}
                    x={s.x}
                    y={s.y}
                    width="1"
                    height="1"
                    fill="#cbd5f5"
                    opacity="0.72"
                  />
                )
              )}

              {/* Pixel Crescent Moon with soft stepped aura */}
              <rect x="181" y="15" width="14" height="14" fill="#89a5e6" opacity="0.08" />
              <rect x="183" y="17" width="10" height="10" fill="#b4caf8" opacity="0.14" />
              {/* Moon crescent pixels */}
              <rect x="186" y="18" width="4" height="1" fill="#f1f5ff" />
              <rect x="185" y="19" width="3" height="1" fill="#f1f5ff" />
              <rect x="184" y="20" width="3" height="2" fill="#f8faff" />
              <rect x="184" y="22" width="3" height="2" fill="#f8faff" />
              <rect x="185" y="24" width="3" height="1" fill="#e5ecff" />
              <rect x="186" y="25" width="4" height="1" fill="#dbe5ff" />
              <rect x="190" y="19" width="1" height="1" fill="#dbe5ff" />
              <rect x="190" y="24" width="1" height="1" fill="#dbe5ff" />
            </g>
          ) : (
            <g>
              {/* Warm Golden-Hour Pixel Sun */}
              <rect x="178" y="28" width="20" height="16" fill="#ffdf9e" opacity="0.22" />
              <rect x="181" y="30" width="14" height="12" fill="#ffebb8" opacity="0.4" />
              <rect x="184" y="31" width="8" height="10" fill="#fff5d4" />
              <rect x="183" y="32" width="10" height="8" fill="#fff8df" />
              <rect x="185" y="33" width="6" height="6" fill="#ffffff" />

              {/* Two tiny distant pixel birds gliding lazily */}
              <motion.g
                animate={calm ? { x: [0, 8, 0], y: [0, -1, 0] } : undefined}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect x="150" y="23" width="2" height="1" fill="#6b7e91" />
                <rect x="152" y="24" width="1" height="1" fill="#6b7e91" />
                <rect x="153" y="23" width="2" height="1" fill="#6b7e91" />

                <rect x="160" y="28" width="1" height="1" fill="#7c8f9f" />
                <rect x="161" y="29" width="1" height="1" fill="#7c8f9f" />
                <rect x="162" y="28" width="1" height="1" fill="#7c8f9f" />
              </motion.g>
            </g>
          )}

          {/* ===============================================================
              3. SLOW DRIFTING PIXEL CLOUDS
             =============================================================== */}
          <motion.g
            animate={calm ? { x: [0, 11, 0] } : undefined}
            transition={{ duration: 38, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Left distant cloud */}
            <rect x="12" y="21" width="12" height="2" fill={p.cloudHighlight} />
            <rect x="8" y="23" width="22" height="3" fill={p.cloudMain} />
            <rect x="5" y="25" width="28" height="2" fill={p.cloudMain} />
            <rect x="7" y="27" width="24" height="1" fill={p.cloudShade} />
          </motion.g>

          <motion.g
            animate={calm ? { x: [0, -13, 0] } : undefined}
            transition={{ duration: 46, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Right upper cloud */}
            <rect x="205" y="12" width="10" height="2" fill={p.cloudHighlight} />
            <rect x="200" y="14" width="21" height="2" fill={p.cloudMain} />
            <rect x="197" y="16" width="26" height="2" fill={p.cloudMain} />
            <rect x="199" y="18" width="22" height="1" fill={p.cloudShade} />
          </motion.g>

          {/* ===============================================================
              4. DISTANT HILLS & FAR-SHORE PINE TREELINE
             =============================================================== */}
          {/* Far atmospheric hill ridge */}
          <path
            d="M0 57 V48 H8 V46 H18 V44 H32 V45 H45 V47 H60 V49 H76 V52 H96 V54 H138 V53 H156 V51 H172 V53 H196 V50 H210 V47 H224 V45 H240 V57 Z"
            fill={p.farHill}
          />

          {/* Nearer far-shore dark treeline silhouette */}
          <path
            d="M0 57 V51 H5 V49 H8 V51 H12 V48 H15 V50 H19 V52 H25 V51 H31 V49 H34 V51 H39 V50 H43 V52 H52 V51 H57 V53 H72 V54 H114 V55 H166 V54 H196 V53 H204 V51 H208 V52 H214 V49 H217 V51 H223 V48 H226 V50 H232 V49 H236 V51 H240 V57 Z"
            fill={p.nearShore}
          />

          {/* Crisp little pine tips along left & right shore */}
          {[6, 13, 32, 41, 215, 224, 234].map((tx, idx) => (
            <g key={`pine-${tx}`}>
              <rect x={tx} y={47 + (idx % 2)} width="1" height="2" fill={p.pineDark} />
              <rect x={tx - 1} y={49 + (idx % 2)} width="3" height="2" fill={p.pineMid} />
              <rect x={tx - 2} y={51 + (idx % 2)} width="5" height="3" fill={p.pineDark} />
            </g>
          ))}

          {/* Tiny distant lakeside cabin on left shore with warm glowing window at night */}
          <rect x="22" y="52" width="6" height="4" fill={p.pineDark} />
          <rect x="21" y="51" width="8" height="1" fill={p.pineDark} />
          <rect x="23" y="50" width="4" height="1" fill={p.pineDark} />
          <rect
            x="24"
            y="53"
            width="2"
            height="1"
            fill={isDark ? '#ffcf6b' : '#ffe8b5'}
            opacity={isDark ? 0.95 : 0.65}
          />

          {/* ===============================================================
              5. CALM PIXEL LAKE WATER + SHIMMER + BOBBER
             =============================================================== */}
          <rect x="0" y="57" width="240" height="6" fill={p.water[0]} />
          <rect x="0" y="63" width="240" height="6" fill={p.water[1]} />
          <rect x="0" y="69" width="240" height="6" fill={p.water[2]} />
          <rect x="0" y="75" width="240" height="6" fill={p.water[3]} />

          {/* Far shore subtle reflection line */}
          <rect x="0" y="57" width="240" height="1" fill={p.nearShore} opacity="0.4" />

          {/* Sun / Moon Shimmer Column across the lake */}
          {WATER_SHIMMER_BARS.map((bar, idx) => (
            <motion.rect
              key={`shimmer-${idx}`}
              x={bar.x}
              y={bar.y}
              width={bar.w}
              height="1"
              fill={idx % 2 === 0 ? p.shimmerPrimary : p.shimmerSoft}
              opacity={0.78 - idx * 0.08}
              animate={
                calm
                  ? {
                      x: [bar.x, bar.x + bar.dx, bar.x],
                      opacity: [0.45, 0.85 - idx * 0.06, 0.45],
                    }
                  : undefined
              }
              transition={{
                duration: bar.dur,
                delay: bar.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Calm ambient horizontal water glints */}
          {AMBIENT_WATER_GLINTS.map((g, idx) => (
            <motion.rect
              key={`glint-${idx}`}
              x={g.x}
              y={g.y}
              width={g.w}
              height="1"
              fill={p.waterGlint}
              animate={
                calm
                  ? { opacity: [0.1, 0.42, 0.1], x: [g.x, g.x + 2, g.x] }
                  : undefined
              }
              transition={{
                duration: 4.6 + idx * 0.4,
                delay: g.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Expanding concentric pixel ripple around the fishing bobber */}
          <motion.g
            animate={
              calm
                ? {
                    opacity: [0.05, 0.6, 0.05],
                    scaleX: [0.7, 1.35, 1.6],
                  }
                : undefined
            }
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '163px 68px' }}
          >
            <rect x="158" y="68" width="10" height="1" fill={p.waterGlint} />
            <rect x="160" y="69" width="6" height="1" fill={p.waterGlint} opacity="0.55" />
          </motion.g>

          {/* Red-and-white pixel bobber calmly floating on the water */}
          <motion.g
            animate={calm ? { y: [0, 0.9, 0] } : undefined}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <rect x="162" y="65" width="2" height="2" fill="#ef4444" />
            <rect x="162" y="65" width="1" height="1" fill="#fca5a5" />
            <rect x="162" y="67" width="2" height="1" fill="#f8fafc" />
          </motion.g>

          {/* ===============================================================
              6. FOREGROUND LAKESIDE GRASS BANK & SWAYING REEDS
             =============================================================== */}
          {/* Organic stepped shoreline edge */}
          <path
            d="M0 78 H16 V79 H44 V78 H68 V79 H138 V78 H168 V79 H206 V78 H240 V82 H0 Z"
            fill={p.bankEdge}
          />
          <path
            d="M0 79 H22 V80 H56 V79 H148 V80 H198 V79 H240 V89 H0 Z"
            fill={p.grassTop}
          />
          <rect x="0" y="86" width="240" height="7" fill={p.grassMid} />
          <rect x="0" y="93" width="240" height="7" fill={p.grassDeep} />

          {/* Pixel grass tufts & tiny pebbles across foreground */}
          {[
            [18, 84],
            [36, 89],
            [52, 83],
            [148, 85],
            [168, 90],
            [186, 83],
            [204, 88],
            [222, 84],
          ].map(([gx, gy]) => (
            <g key={`tuft-${gx}-${gy}`}>
              <rect x={gx} y={gy} width="1" height="2" fill={p.grassTuft} />
              <rect x={gx + 2} y={gy + 1} width="1" height="1" fill={p.grassTuft} />
              <rect x={gx - 1} y={gy + 1} width="1" height="1" fill={p.grassDeep} />
            </g>
          ))}

          {/* Left lakeside reeds & cattails (gentle breeze sway) */}
          <motion.g
            animate={calm ? { rotate: [-1.4, 1.4, -1.4] } : undefined}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '14px 86px' }}
          >
            <rect x="8" y="69" width="1" height="16" fill={p.reed} />
            <rect x="7" y="67" width="2" height="4" fill={p.cattail} />
            <rect x="13" y="72" width="1" height="14" fill={p.reed} />
            <rect x="12" y="71" width="1" height="2" fill={p.grassTuft} />
            <rect x="17" y="66" width="1" height="19" fill={p.reed} />
            <rect x="16" y="64" width="2" height="4" fill={p.cattail} />
            <rect x="21" y="74" width="1" height="11" fill={p.reed} />
            <rect x="22" y="73" width="1" height="2" fill={p.grassTuft} />
          </motion.g>

          {/* Right lakeside reeds & cattails */}
          <motion.g
            animate={calm ? { rotate: [1.3, -1.3, 1.3] } : undefined}
            transition={{
              duration: 5.9,
              delay: 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '226px 86px' }}
          >
            <rect x="220" y="73" width="1" height="13" fill={p.reed} />
            <rect x="224" y="68" width="1" height="17" fill={p.reed} />
            <rect x="223" y="66" width="2" height="4" fill={p.cattail} />
            <rect x="229" y="71" width="1" height="15" fill={p.reed} />
            <rect x="233" y="69" width="1" height="16" fill={p.reed} />
            <rect x="232" y="67" width="2" height="3" fill={p.cattail} />
          </motion.g>

          {/* ===============================================================
              7. BACK-VIEW PIXEL WOODEN BENCH + FISHER + TACKLE CRATE LANTERN
                 Proper back-view depth:
                 - Ground shadow & fisher legs
                 - Fisher upper body, hood, arms & fishing rod (seated on bench)
                 - Bench backrest slats & iron legs IN FRONT of fisher's lower back!
                 - Cozy lakeside tackle crate + camp lantern beside the bench
             =============================================================== */}
          {/* Ground shadow directly beneath bench & tackle crate */}
          <rect x="47" y="93" width="16" height="2" fill="#000000" opacity={isDark ? 0.42 : 0.2} />
          <rect x="65" y="93" width="70" height="3" fill="#000000" opacity={isDark ? 0.45 : 0.22} />

          {/* Night-mode warm lantern ground & bench ambient glow */}
          {isDark && (
            <motion.g
              animate={calm ? { opacity: [0.68, 0.94, 0.68] } : undefined}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="44" y="71" width="22" height="22" fill="#fbbf24" opacity="0.09" />
              <rect x="48" y="74" width="14" height="14" fill="#fcd34d" opacity="0.16" />
              <rect x="50" y="90" width="16" height="4" fill="#f59e0b" opacity="0.13" />
            </motion.g>
          )}

          {/* Cozy Wooden Tackle Box / Crate sitting beside the left side of the bench */}
          <g>
            <rect x="48" y="85" width="14" height="9" fill={p.benchMid} />
            <rect x="48" y="85" width="14" height="1" fill={p.benchLight} />
            <rect x="48" y="89" width="14" height="1" fill={p.benchDark} />
            <rect x="48" y="93" width="14" height="1" fill={p.benchDark} />
            <rect x="48" y="85" width="1" height="9" fill={p.benchDark} />
            <rect x="61" y="85" width="1" height="9" fill={p.benchDark} />
            {/* Small brass latch on crate */}
            <rect x="54" y="88" width="2" height="2" fill={p.ironHighlight} />

            {/* Camp Lantern resting securely on top of the wooden crate */}
            <rect x="53" y="78" width="2" height="1" fill={p.ironHighlight} />
            <rect x="52" y="79" width="4" height="1" fill={p.iron} />
            <rect x="52" y="80" width="4" height="4" fill={isDark ? '#f59e0b' : '#94a3b8'} />
            <rect
              x="53"
              y="81"
              width="2"
              height="2"
              fill={isDark ? '#fef08a' : '#e2e8f0'}
            />
            <rect x="51" y="80" width="1" height="4" fill={p.iron} />
            <rect x="56" y="80" width="1" height="4" fill={p.iron} />
            <rect x="51" y="84" width="6" height="1" fill={p.iron} />

            {/* Warm Coffee Mug sitting beside the lantern with gentle rising pixel steam */}
            <rect x="58" y="82" width="3" height="3" fill={isDark ? '#cbd5e1' : '#f5f0e6'} />
            <rect x="61" y="83" width="1" height="1" fill={isDark ? '#94a3b8' : '#d6cfc2'} />
            <motion.g
              animate={
                calm
                  ? { y: [0, -3, -5], opacity: [0, 0.55, 0] }
                  : undefined
              }
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <rect x="59" y="80" width="1" height="1" fill="#ffffff" opacity="0.7" />
              <rect x="60" y="78" width="1" height="1" fill="#ffffff" opacity="0.45" />
            </motion.g>
          </g>

          {/* Fisher's legs & sneakers visible beneath the bench seat */}
          <rect x="99" y="88" width="4" height="5" fill={p.pants} />
          <rect x="98" y="93" width="5" height="2" fill={p.shoe} />
          <rect x="108" y="88" width="4" height="5" fill={p.pants} />
          <rect x="108" y="93" width="5" height="2" fill={p.shoe} />

          {/* Back-View Pixel Person Sitting on the Bench (NO FACE) + Fishing Rod */}
          <motion.g
            animate={calm ? { y: [0, -0.55, 0] } : undefined}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {/* Back of head / tousled dark hair (strictly back view — no face) */}
            <rect x="102" y="55" width="7" height="1" fill={p.hairMid} />
            <rect x="101" y="56" width="9" height="2" fill={p.hairDark} />
            <rect x="100" y="58" width="11" height="5" fill={p.hairDark} />
            <rect x="101" y="63" width="9" height="2" fill={p.hairDark} />
            {/* Subtle crown & right-side rim highlight catching the sun/moon */}
            <rect x="105" y="56" width="4" height="1" fill={p.hairMid} />
            <rect x="109" y="57" width="2" height="5" fill={p.hairRim} opacity="0.75" />
            <rect x="102" y="58" width="2" height="2" fill={p.hairMid} />

            {/* Subtle neck nape beneath hair */}
            <rect x="104" y="65" width="3" height="1" fill="#cfa487" opacity={isDark ? 0.65 : 0.9} />

            {/* Hoodie back torso & relaxed shoulders (lower portion tucks behind wooden slats) */}
            <rect x="97" y="66" width="17" height="2" fill={p.hoodieMid} />
            <rect x="95" y="68" width="20" height="7" fill={p.hoodieMid} />
            <rect x="96" y="75" width="18" height="7" fill={p.hoodieDark} />
            <rect x="97" y="82" width="16" height="4" fill={p.hoodieDark} />

            {/* Left side soft shading + right shoulder sun/moon rim light */}
            <rect x="95" y="68" width="3" height="10" fill={p.hoodieDark} />
            <rect x="113" y="67" width="2" height="10" fill={p.hoodieRim} opacity="0.85" />
            <rect x="111" y="66" width="3" height="1" fill={p.hoodieRim} opacity="0.8" />

            {/* Folded hoodie hood draped cleanly across upper back */}
            <rect x="100" y="66" width="11" height="4" fill={p.hoodieDark} />
            <rect x="101" y="67" width="9" height="2" fill={p.hoodieMid} />
            <rect x="102" y="69" width="7" height="1" fill={p.hoodieRim} opacity="0.45" />

            {/* Left arm resting calmly */}
            <rect x="93" y="70" width="2" height="6" fill={p.hoodieDark} />

            {/* Right arm reaching out past the backrest holding the fishing rod */}
            <rect x="115" y="69" width="3" height="4" fill={p.hoodieMid} />
            <rect x="117" y="70" width="2" height="3" fill={p.hoodieRim} opacity="0.7" />
            <rect x="118" y="71" width="2" height="2" fill="#cfa487" opacity={isDark ? 0.72 : 0.95} />

            {/* Pixel Fishing Rod angling out across the lake */}
            <g>
              <rect x="117" y="72" width="3" height="2" fill={p.rodBase} />
              <rect x="120" y="72" width="2" height="1" fill={p.ironHighlight} />

              <rect x="120" y="70" width="3" height="2" fill={p.rodBase} />
              <rect x="123" y="68" width="3" height="2" fill={p.rodBase} />
              <rect x="126" y="66" width="3" height="2" fill={p.rodTip} />
              <rect x="129" y="64" width="3" height="2" fill={p.rodTip} />
              <rect x="132" y="62" width="3" height="1" fill={p.rodTip} />
              <rect x="135" y="60" width="3" height="1" fill={p.rodTip} />
              <rect x="138" y="58" width="3" height="1" fill={p.rodTip} />
              <rect x="141" y="56" width="3" height="1" fill={p.rodTip} />
              <rect x="144" y="54" width="3" height="1" fill={p.rodTip} />
              <rect x="147" y="52" width="3" height="1" fill={p.rodTip} />
              <rect x="150" y="50" width="4" height="1" fill={p.rodTip} />
              <rect x="154" y="49" width="4" height="1" fill={p.rodTip} />
              <rect x="158" y="48" width="3" height="1" fill={p.rodTip} />

              {/* Delicate fishing line descending from rod tip to bobber */}
              <path
                d="M 160.5 48.5 Q 160.2 57.5 163 65.5"
                fill="none"
                stroke={p.line}
                strokeWidth="0.6"
                shapeRendering="geometricPrecision"
              />
            </g>
          </motion.g>

          {/* Bench Cast-Iron Legs, Backrest Slats & Seat Edge (foreground of back view!) */}
          <rect x="70" y="74" width="3" height="20" fill={p.iron} />
          <rect x="70" y="74" width="1" height="19" fill={p.ironHighlight} opacity="0.5" />
          <rect x="125" y="74" width="3" height="20" fill={p.iron} />
          <rect x="127" y="74" width="1" height="19" fill={p.ironHighlight} opacity="0.5" />

          {/* Curved side armrests */}
          <rect x="65" y="81" width="5" height="2" fill={p.iron} />
          <rect x="65" y="83" width="2" height="5" fill={p.iron} />
          <rect x="128" y="81" width="5" height="2" fill={p.iron} />
          <rect x="131" y="83" width="2" height="5" fill={p.iron} />

          {/* Bench seat plank (back edge) */}
          <rect x="65" y="86" width="68" height="1" fill={p.benchLight} />
          <rect x="65" y="87" width="68" height="2" fill={p.benchDark} />

          {/* Lower wooden backrest slat (crosses behind fisher's lower back) */}
          <rect x="66" y="80" width="66" height="1" fill={p.benchLight} />
          <rect x="66" y="81" width="66" height="2" fill={p.benchMid} />
          <rect x="66" y="83" width="66" height="1" fill={p.benchDark} />

          {/* Top wooden backrest slat (crosses behind fisher's mid-back) */}
          <rect x="66" y="74" width="66" height="1" fill={p.benchLight} />
          <rect x="66" y="75" width="66" height="2" fill={p.benchMid} />
          <rect x="66" y="77" width="66" height="1" fill={p.benchDark} />

          {/* Iron rivets securing the backrest slats */}
          <rect x="71" y="75" width="1" height="1" fill={p.ironHighlight} />
          <rect x="71" y="81" width="1" height="1" fill={p.ironHighlight} />
          <rect x="126" y="75" width="1" height="1" fill={p.ironHighlight} />
          <rect x="126" y="81" width="1" height="1" fill={p.ironHighlight} />

          {/* ===============================================================
              9. AMBIENT DRIFTING FIREFLIES (Dark Mode) / WARM MOTES (Light)
             =============================================================== */}
          {isDark &&
            NIGHT_FIREFLIES.map((f, idx) => (
              <motion.rect
                key={`firefly-${idx}`}
                x={f.x}
                y={f.y}
                width="1"
                height="1"
                fill="#fde047"
                animate={
                  calm
                    ? {
                        x: [f.x, f.x + f.dx, f.x],
                        y: [f.y, f.y + f.dy, f.y],
                        opacity: [0.15, 0.95, 0.15],
                      }
                    : undefined
                }
                transition={{
                  duration: f.dur,
                  delay: f.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
        </svg>

        {/* =================================================================
            FLOATING PIXEL THOUGHT CLOUD ABOVE THE CHARACTER
            ("looking for opportunities...")
           ================================================================= */}
        {showThoughtCloud && (
          <motion.div
            animate={calm ? { y: [0, -4, 0] } : undefined}
            transition={{
              duration: 4.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute bottom-[47%] left-[44%] z-10 flex -translate-x-1/2 flex-col items-center"
          >
            {/* Fluffy Pixel Thought-Cloud Frame + Crisp Text */}
            <div className="relative flex items-center justify-center px-6 py-3 sm:px-8 sm:py-3.5">
              {/* Pixel-Art Scalloped Thought Cloud SVG Backdrop */}
              <svg
                viewBox="0 0 144 42"
                preserveAspectRatio="none"
                shapeRendering="crispEdges"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_6px_14px_rgba(0,0,0,0.6)]"
              >
                {/* Crisp outer pixel border silhouette */}
                <path
                  d="M20 4 H46 V2 H98 V4 H124 V7 H134 V11 H140 V16 H142 V28 H140 V33 H134 V37 H124 V40 H20 V37 H10 V33 H4 V28 H2 V16 H4 V11 H10 V7 H20 Z"
                  fill={isDark ? '#94a3c8' : '#27303f'}
                />
                {/* Main cloud body fill */}
                <path
                  d="M21 6 H47 V4 H97 V6 H123 V9 H133 V12 H138 V17 H140 V27 H138 V32 H133 V35 H123 V38 H21 V35 H11 V32 H6 V27 H4 V17 H6 V12 H11 V9 H21 Z"
                  fill={isDark ? '#12192e' : '#fffdf9'}
                />
                {/* Soft lower inner pixel shade inside cloud */}
                <rect
                  x="11"
                  y="33"
                  width="122"
                  height="2"
                  fill={isDark ? '#1c2745' : '#ede7dc'}
                />
                <rect
                  x="21"
                  y="36"
                  width="102"
                  height="2"
                  fill={isDark ? '#1c2745' : '#ede7dc'}
                />
              </svg>

              {/* Native retina-crisp label centered inside the pixel cloud */}
              <span
                className={[
                  'font-mono-code relative z-10 whitespace-nowrap text-[10px] font-medium tracking-tight sm:text-xs md:text-[13px]',
                  isDark ? 'text-slate-100' : 'text-zinc-800',
                ].join(' ')}
              >
                {thoughtText}
                {animateEllipsis && (
                  <span aria-hidden="true" className="inline-flex w-[1.4em] justify-start">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={calm ? { opacity: [0.15, 1, 0.15] } : undefined}
                        transition={{
                          duration: 2.4,
                          delay: dot * 0.45,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        .
                      </motion.span>
                    ))}
                  </span>
                )}
              </span>
            </div>

            {/* 3 Descending Pixel Thought-Bubble Puffs trailing down to the fisher's head */}
            <svg
              width="28"
              height="26"
              viewBox="0 0 28 26"
              shapeRendering="crispEdges"
              aria-hidden="true"
              className="-mt-0.5 block h-5 w-6 sm:h-6 sm:w-7"
            >
              {/* Largest puff */}
              <rect x="10" y="1" width="8" height="6" fill={isDark ? '#94a3c8' : '#27303f'} />
              <rect x="9" y="2" width="10" height="4" fill={isDark ? '#94a3c8' : '#27303f'} />
              <rect x="11" y="2" width="6" height="4" fill={isDark ? '#12192e' : '#fffdf9'} />

              {/* Medium puff */}
              <rect x="12" y="10" width="6" height="5" fill={isDark ? '#94a3c8' : '#27303f'} />
              <rect x="13" y="11" width="4" height="3" fill={isDark ? '#12192e' : '#fffdf9'} />

              {/* Smallest puff right above fisher's head */}
              <rect x="14" y="18" width="4" height="4" fill={isDark ? '#94a3c8' : '#27303f'} />
              <rect x="15" y="19" width="2" height="2" fill={isDark ? '#12192e' : '#fffdf9'} />
            </svg>
          </motion.div>
        )}

        {/* Optional subtle top-left corner index tag */}
        {cornerTag && (
          <span className="font-mono-code pointer-events-none absolute left-3.5 top-3 z-10 rounded-md border border-white/15 bg-black/35 px-2 py-0.5 text-[10px] tracking-widest text-white/85 backdrop-blur-xs">
            {cornerTag}
          </span>
        )}
      </div>
    </div>
  );
}
