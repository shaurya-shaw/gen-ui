import { useState } from 'react';
import { motion } from 'framer-motion';
import { RevolutionThemeToggle } from './RevolutionThemeToggle';
import {
  DEFAULT_REVOLUTION_DURATION_MS,
  type CloudChaos,
  type PixelScale,
} from './revolutionMotion';

const PIXEL_SCALES: { id: PixelScale; label: string }[] = [
  { id: 'fine', label: 'Fine' },
  { id: 'medium', label: 'Medium' },
  { id: 'chunky', label: 'Chunky' },
];

const CHAOS_MODES: { id: CloudChaos; label: string }[] = [
  { id: 'balanced', label: 'Balanced' },
  { id: 'billowy', label: 'Billowy' },
  { id: 'scattered', label: 'Scattered' },
];

export function RevolutionThemeDemo() {
  const [pixelScale, setPixelScale] = useState<PixelScale>('medium');
  const [cloudChaos, setCloudChaos] = useState<CloudChaos>('billowy');
  const [durationMs, setDurationMs] = useState(DEFAULT_REVOLUTION_DURATION_MS);
  const [showLabel, setShowLabel] = useState(true);

  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="space-y-3">
        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-amber-500 dark:text-violet-400">
          Component 02 · Semicircular Pixel-Cloud Revolution
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Revolution Theme Toggle
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Your page stays 100% visible the entire time. Pivoted from the bottom-center
          of the screen, an irregular cloud of pixels revolves in a 180° semicircle —
          transforming the background &amp; UI directly inside every pixel with a
          translucent Framer Motion frontier shimmer.
        </p>
      </section>

      {/* Main interactive stage */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-16 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        {/* Decorative bottom-origin semicircle guide arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 h-56 w-56 rounded-full border border-dashed border-[var(--border-hairline)] opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-44 h-88 w-88 rounded-full border border-[var(--border-hairline)] opacity-50"
        />

        <span className="font-mono-code pointer-events-none absolute left-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          ARC: 180° BOTTOM PIVOT
        </span>
        <span className="font-mono-code pointer-events-none absolute right-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          DURATION: {durationMs}MS
        </span>

        <div className="relative z-10">
          <RevolutionThemeToggle
            pixelScale={pixelScale}
            cloudChaos={cloudChaos}
            durationMs={durationMs}
            showLabel={showLabel}
          />
        </div>

        <p className="relative z-10 mt-6 max-w-md text-center font-mono-code text-[11px] text-[var(--text-muted)]">
          Click to revolve a pixelated cloud across the screen from the bottom horizon
        </p>
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-3">
        {/* Pixel Size */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Pixel Size
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {PIXEL_SCALES.map((item) => {
              const active = pixelScale === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPixelScale(item.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="rev-pixel-scale"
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

        {/* Cloud Shape */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Cloud Shape
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {CHAOS_MODES.map((item) => {
              const active = cloudChaos === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCloudChaos(item.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="rev-cloud-chaos"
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

        {/* Revolution Speed + Label */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="rev-speed"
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
            id="rev-speed"
            type="range"
            min={700}
            max={2400}
            step={50}
            value={durationMs}
            onChange={(e) => setDurationMs(Number(e.target.value))}
            className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-subtle)] accent-amber-500 dark:accent-violet-400"
          />
          <div className="flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
            <span>Fast (0.7s)</span>
            <span>Slow (2.4s)</span>
          </div>
        </div>
      </section>

      {/* Usage preview */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            HOW THE CLOUD REVOLVES
          </span>
          <p className="mt-3 text-sm font-medium">
            2D FBM cloud noise + 180° polar orbit
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            Every pixel computes its angle from the bottom-center pivot, warped by
            2-octave cloud noise and orbital tangent drift — so dark pixels rise from
            bottom-left, roll across the top, and cascade down the right.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            USAGE
          </span>
          <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<RevolutionThemeToggle
  pixelScale="${pixelScale}"
  cloudChaos="${cloudChaos}"
  durationMs={${durationMs}}
/>`}
          </pre>
        </div>
      </section>
    </div>
  );
}
