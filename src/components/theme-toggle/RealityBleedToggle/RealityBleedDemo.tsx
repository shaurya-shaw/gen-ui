import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  useRealityTheme,
  type BleedVariant,
} from './RealityThemeContext';
import { RealityBleedToggle } from './RealityBleedToggle';

const VARIANTS: { id: BleedVariant; label: string; hint: string }[] = [
  { id: 'rift', label: 'Rift', hint: 'Circular bleed + chromatic incursion edge' },
  { id: 'portal', label: 'Portal', hint: 'Pure minimal circular wipe' },
  { id: 'fracture', label: 'Fracture', hint: 'Diagonal reality sweep + luminous seam' },
];

const SIZES = ['sm', 'md', 'lg'] as const;

export function RealityBleedDemo() {
  const { theme, isDark, toggleCount, toggleTheme } = useRealityTheme();
  const [variant, setVariant] = useState<BleedVariant>('rift');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [showLabel, setShowLabel] = useState(true);
  const [magnetic, setMagnetic] = useState(true);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 't' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        toggleTheme({ variant });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleTheme, variant]);

  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="space-y-3">
        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-indigo-500 dark:text-violet-400">
          Component 01 · Incursion Micro-Interaction
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Reality-Bleed Theme Toggle
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Calm and minimal at rest. Clicking triggers a View Transition bleed radiating
          from your exact cursor point, paired with a synchronized Framer Motion rift
          edge and morphing celestial aperture. Press{' '}
          <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-code text-[11px] text-[var(--text-primary)]">
            T
          </kbd>{' '}
          anytime.
        </p>
      </section>

      {/* Hero interactive stage */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-16 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <span className="font-mono-code pointer-events-none absolute left-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          ACTIVE: {theme.toUpperCase()}
        </span>
        <span className="font-mono-code pointer-events-none absolute right-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          SHIFTS: {String(toggleCount).padStart(2, '0')}
        </span>

        <RealityBleedToggle
          variant={variant}
          size={size}
          showLabel={showLabel}
          magnetic={magnetic}
        />

        <p className="mt-6 font-mono-code text-[11px] text-[var(--text-muted)]">
          {VARIANTS.find((v) => v.id === variant)?.hint}
        </p>
      </section>

      {/* Minimal prop controls */}
      <section className="grid gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-3">
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Bleed Style
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {VARIANTS.map((v) => {
              const active = variant === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariant(v.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="variant-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{v.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Size
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {SIZES.map((s) => {
              const active = size === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 font-mono-code text-xs uppercase transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="size-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{s}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Behavior
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowLabel((v) => !v)}
              className={[
                'cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                showLabel
                  ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:border-violet-400/40 dark:bg-violet-400/10 dark:text-violet-300'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]',
              ].join(' ')}
            >
              Label: {showLabel ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={() => setMagnetic((v) => !v)}
              className={[
                'cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                magnetic
                  ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:border-violet-400/40 dark:bg-violet-400/10 dark:text-violet-300'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]',
              ].join(' ')}
            >
              Magnetic: {magnetic ? 'On' : 'Off'}
            </button>
          </div>
        </div>
      </section>

      {/* Sample portfolio cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
              01 / STATUS
            </span>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
          </div>
          <p className="mt-4 text-sm font-medium">Available for projects</p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Building component-first interfaces with tactile micro-interactions.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            02 / ACTIVE PALETTE
          </span>
          <p className="mt-4 text-sm font-medium">
            {isDark ? 'Reality 02 — Obsidian' : 'Reality 01 — Paper'}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="h-5 w-5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]" />
            <span className="h-5 w-5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]" />
            <span className="h-5 w-5 rounded-full bg-[var(--accent-bleed-a)]" />
            <span className="h-5 w-5 rounded-full bg-[var(--accent-bleed-b)]" />
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            03 / USAGE
          </span>
          <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-2.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<RealityBleedToggle
  variant="${variant}"
  size="${size}"
/>`}
          </pre>
        </div>
      </section>
    </div>
  );
}
