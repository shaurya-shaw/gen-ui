import { useState } from 'react';
import { motion } from 'framer-motion';
import { WallSignboards } from './WallSignboards';
import type { WallAnchorStyle } from './wallSignboardsData';

const ANCHOR_STYLES: { id: WallAnchorStyle; label: string }[] = [
  { id: 'minimal', label: 'Minimal Pin' },
  { id: 'bracket', label: 'Wall Bracket' },
  { id: 'cracked', label: 'Dug-In Crack' },
];

export function WallSignboardsDemo() {
  const [anchorStyle, setAnchorStyle] = useState<WallAnchorStyle>('cracked');
  const [showFlags, setShowFlags] = useState(true);
  const [pinToViewport, setPinToViewport] = useState(false);

  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-emerald-500 dark:text-emerald-400">
            Part 04 · Component 01 · Miscellaneous
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Wall-Staked Social Signboards
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Separate angled signboards dug deep into both extreme left and right
            edges of the screen — each flexing subtly around its wall anchor on
            hover and sliding out a crisp handle flag (with one-click copy on
            Email).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPinToViewport((v) => !v)}
          className={[
            'cursor-pointer rounded-full border px-4 py-2 font-mono-code text-xs font-medium shadow-xs transition-colors',
            pinToViewport
              ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-600 dark:border-emerald-400/45 dark:text-emerald-300'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
          ].join(' ')}
        >
          {pinToViewport ? 'Pinned to Screen Edges ✓' : 'Pin to Screen Edges ↗'}
        </button>
      </section>

      {/* Interactive Contained Viewport Stage */}
      <section className="bg-dot-matrix relative flex min-h-[430px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-8 py-14 shadow-[0_2px_14px_rgba(0,0,0,0.04)]">
        <span className="font-mono-code pointer-events-none absolute left-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          ANCHOR: {anchorStyle.toUpperCase()}
        </span>
        <span className="font-mono-code pointer-events-none absolute right-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          LEFT: GITHUB · LINKEDIN · X | RIGHT: EMAIL · RESUME · IG
        </span>

        {/* Contained signboards staked into left & right walls of this stage */}
        {!pinToViewport && (
          <WallSignboards
            anchorStyle={anchorStyle}
            showFlags={showFlags}
            placement="contained"
          />
        )}

        {/* Center portfolio content breathing cleanly between both side signboards */}
        <div className="relative z-10 mx-auto max-w-md space-y-3 text-center">
          <span className="font-mono-code inline-block rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-[10px] tracking-wider text-[var(--text-secondary)]">
            {pinToViewport
              ? 'LOOK AT THE EXTREME LEFT & RIGHT BROWSER EDGES'
              : 'HOVER ANY SIGNBOARD ON EITHER WALL'}
          </span>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Staked straight into the screen walls.
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            Try switching between <strong>Minimal Pin</strong>,{' '}
            <strong>Wall Bracket</strong>, and <strong>Dug-In Crack</strong>{' '}
            below — or click <strong>Email</strong> on the right wall to test
            one-click copy.
          </p>
        </div>
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2">
        {/* Wall Anchor Style */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Wall Anchor Style
          </label>
          <div className="inline-flex flex-wrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {ANCHOR_STYLES.map((opt) => {
              const active = anchorStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAnchorStyle(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="signboard-anchor-pill"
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

        {/* Slide-out Flags Toggle */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Hover Handle Flags
          </label>
          <button
            type="button"
            onClick={() => setShowFlags((v) => !v)}
            className={[
              'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
              showFlags
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-300'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]',
            ].join(' ')}
          >
            Slide-Out Flags: {showFlags ? 'On' : 'Off'}
          </button>
        </div>
      </section>

      {/* Usage snippet */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          USAGE
        </span>
        <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<WallSignboards
  anchorStyle="${anchorStyle}"
  showFlags={${showFlags}}
  placement="fixed"
/>`}
        </pre>
      </section>

      {/* Live Fixed-to-Browser-Walls Preview when toggled on */}
      {pinToViewport && (
        <WallSignboards
          anchorStyle={anchorStyle}
          showFlags={showFlags}
          placement="fixed"
        />
      )}
    </div>
  );
}
