import { useState } from 'react';
import { motion } from 'framer-motion';
import { PyramidStack, type DanceTriggerMode } from './PyramidStack';
import type { DanceTempo } from './EgyptianStickman';

export function PyramidStackDemo() {
  const [rows, setRows] = useState<4 | 5>(5);
  const [danceTrigger, setDanceTrigger] = useState<DanceTriggerMode>('always');
  const [tempo, setTempo] = useState<DanceTempo>('groovy');
  const [dancersPerSide, setDancersPerSide] = useState<1 | 2>(1);

  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="space-y-3">
        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-amber-500 dark:text-amber-400">
          Part 03 · Component 01 · Tech Stack
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Egyptian Pyramid Tech Stack
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Your tech icons stacked like pyramid blocks (1 → 2 → 3 → 4 → 5), flanked
          on both sides by articulated Framer Motion stickman Egyptians doing the
          classic Egyptian dance. Hover any stone to hype the dancers.
        </p>
      </section>

      {/* Main Interactive Pyramid Stage */}
      <section className="relative flex flex-col items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 pb-8 pt-14 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:px-8">
        <span className="font-mono-code pointer-events-none absolute left-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          PYRAMID: {rows === 5 ? '15 BLOCKS (5 ROWS)' : '10 BLOCKS (4 ROWS)'}
        </span>
        <span className="font-mono-code pointer-events-none absolute right-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          TEMPO: {tempo.toUpperCase()}
        </span>

        <PyramidStack
          rows={rows}
          danceTrigger={danceTrigger}
          tempo={tempo}
          dancersPerSide={dancersPerSide}
        />
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Pyramid Size */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Pyramid Rows
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {([4, 5] as const).map((r) => {
              const active = rows === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRows(r)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="pyramid-rows-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">
                    {r} ({r === 5 ? 15 : 10})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dance Trigger */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Dance Mode
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'always', label: 'Always' },
                { id: 'hover', label: 'On Hover' },
              ] as const
            ).map((opt) => {
              const active = danceTrigger === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDanceTrigger(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="pyramid-trigger-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tempo */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Groove Tempo
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'chill', label: 'Chill' },
                { id: 'groovy', label: 'Groovy' },
                { id: 'turbo', label: 'Turbo' },
              ] as const
            ).map((opt) => {
              const active = tempo === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTempo(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="pyramid-tempo-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dancers per side */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Dancers
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 1, label: 'Duo (2)' },
                { id: 2, label: 'Chorus (4)' },
              ] as const
            ).map((opt) => {
              const active = dancersPerSide === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDancersPerSide(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="pyramid-dancers-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Usage */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          USAGE
        </span>
        <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<PyramidStack
  rows={${rows}}
  danceTrigger="${danceTrigger}"
  tempo="${tempo}"
  dancersPerSide={${dancersPerSide}}
/>`}
        </pre>
      </section>
    </div>
  );
}
