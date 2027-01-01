import { useState } from 'react';
import { motion } from 'framer-motion';
import { PaintBurstToggle } from './PaintBurstToggle';
import {
  BLAST_COUNT_MAP,
  DEFAULT_PAINT_DURATION_MS,
  type BlastDensity,
  type SplashPalette,
} from './paintBurstMotion';

const DENSITIES: { id: BlastDensity; label: string }[] = [
  { id: 'few', label: `Few (${BLAST_COUNT_MAP.few})` },
  { id: 'chain', label: `Chain (${BLAST_COUNT_MAP.chain})` },
  { id: 'chaos', label: `Chaos (${BLAST_COUNT_MAP.chaos})` },
];

const PALETTES: { id: SplashPalette; label: string }[] = [
  { id: 'monochrome', label: 'Mono' },
  { id: 'ink', label: 'Ink' },
  { id: 'chromatic', label: 'Chromatic' },
];

export function PaintBurstDemo() {
  const [density, setDensity] = useState<BlastDensity>('chain');
  const [palette, setPalette] = useState<SplashPalette>('ink');
  const [durationMs, setDurationMs] = useState(DEFAULT_PAINT_DURATION_MS);
  const [showLabel, setShowLabel] = useState(true);

  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="space-y-3">
        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-rose-500 dark:text-violet-400">
          Component 03 · Paint-Bag Chain Reaction
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Paint-Burst Theme Toggle
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          A rapid chain reaction of mini paint-bag explosions detonates across the
          viewport — splashing irregular dark/light pools and flying droplets right
          through the live page before all splatters surge together and flood the
          entire screen.
        </p>
      </section>

      {/* Main interactive stage */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-16 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <span className="font-mono-code pointer-events-none absolute left-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          BLASTS: {BLAST_COUNT_MAP[density]} SPLATTERS
        </span>
        <span className="font-mono-code pointer-events-none absolute right-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          DURATION: {durationMs}MS
        </span>

        <div className="relative z-10">
          <PaintBurstToggle
            density={density}
            palette={palette}
            durationMs={durationMs}
            showLabel={showLabel}
          />
        </div>

        <p className="relative z-10 mt-6 max-w-md text-center font-mono-code text-[11px] text-[var(--text-muted)]">
          Click to trigger mini paint explosions across the screen followed by full takeover
        </p>
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-3">
        {/* Blast Count */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Explosions
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {DENSITIES.map((item) => {
              const active = density === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDensity(item.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="paint-density-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Impact Spark Palette */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Splash Sparks
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {PALETTES.map((item) => {
              const active = palette === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPalette(item.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="paint-palette-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Speed slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="paint-speed"
              className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
            >
              Speed
            </label>
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-[11px] text-[var(--text-secondary)]">
                {(durationMs / 1000).toFixed(2)}s
              </span>
              <button
                type="button"
                onClick={() => setShowLabel((v) => !v)}
                className="cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {showLabel ? 'Hide Label' : 'Show Label'}
              </button>
            </div>
          </div>
          <input
            id="paint-speed"
            type="range"
            min={750}
            max={2200}
            step={50}
            value={durationMs}
            onChange={(e) => setDurationMs(Number(e.target.value))}
            className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-subtle)] accent-rose-500 dark:accent-violet-400"
          />
          <div className="flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
            <span>Fast (0.75s)</span>
            <span>Slow (2.2s)</span>
          </div>
        </div>
      </section>

      {/* Info + Usage */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            2-PHASE CHOREOGRAPHY
          </span>
          <p className="mt-3 text-sm font-medium">
            Mini paint splatters → unified flood merge
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            Blast 0 pops right where you clicked, followed by stratified paint-bag
            bursts across every sector of the screen. Each splat shoots detached
            droplets before every pool swells together to engulf the entire page —
            keeping your UI 100% visible the whole time.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            USAGE
          </span>
          <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<PaintBurstToggle
  density="${density}"
  palette="${palette}"
  durationMs={${durationMs}}
/>`}
          </pre>
        </div>
      </section>
    </div>
  );
}
