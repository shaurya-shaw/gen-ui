import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScreenTearToggle } from './ScreenTearToggle';
import {
  DEFAULT_TEAR_DURATION_MS,
  TEAR_COUNT_MAP,
  type TearIntensity,
} from './screenTearMotion';

const INTENSITIES: { id: TearIntensity; label: string }[] = [
  { id: 'subtle', label: `Subtle (${TEAR_COUNT_MAP.subtle})` },
  { id: 'ripped', label: `Ripped (${TEAR_COUNT_MAP.ripped})` },
  { id: 'shredded', label: `Shred (${TEAR_COUNT_MAP.shredded})` },
];

export function ScreenTearDemo() {
  const [intensity, setIntensity] = useState<TearIntensity>('ripped');
  const [durationMs, setDurationMs] = useState(DEFAULT_TEAR_DURATION_MS);
  const [showLabel, setShowLabel] = useState(true);

  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="space-y-3">
        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
          Component 04 · Fabric-of-Reality Rip
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Screen-Tear Theme Toggle
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Clean, pure jagged stretch-mark fissures zip across the entire viewport and
          rip wide open directly into the incoming theme — zero colored overlay lines,
          and your UI stays 100% visible the entire time.
        </p>
      </section>

      {/* Main interactive stage */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-16 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <span className="font-mono-code pointer-events-none absolute left-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          FISSURES: {TEAR_COUNT_MAP[intensity]} TEARS
        </span>
        <span className="font-mono-code pointer-events-none absolute right-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          DURATION: {durationMs}MS
        </span>

        <div className="relative z-10">
          <ScreenTearToggle
            intensity={intensity}
            durationMs={durationMs}
            showLabel={showLabel}
          />
        </div>

        <p className="relative z-10 mt-6 max-w-md text-center font-mono-code text-[11px] text-[var(--text-muted)]">
          Hover to pull the seam apart · click to rip stretch marks across the screen
        </p>
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2">
        {/* Tear count */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Stretch Marks
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {INTENSITIES.map((item) => {
              const active = intensity === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIntensity(item.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="tear-intensity-pill"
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
              htmlFor="tear-speed"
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
            id="tear-speed"
            type="range"
            min={750}
            max={2200}
            step={50}
            value={durationMs}
            onChange={(e) => setDurationMs(Number(e.target.value))}
            className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-subtle)] accent-zinc-700 dark:accent-zinc-300"
          />
          <div className="flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
            <span>Fast (0.75s)</span>
            <span>Slow (2.2s)</span>
          </div>
        </div>
      </section>

      {/* Usage */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          USAGE
        </span>
        <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<ScreenTearToggle
  intensity="${intensity}"
  durationMs={${durationMs}}
/>`}
        </pre>
      </section>
    </div>
  );
}
