import { useState } from 'react';
import { PixelBenchFisher } from './PixelBenchFisher';

const THOUGHT_PRESETS = [
  'looking for opportunities',
  'open to full-stack & AI roles',
  'casting lines for my first role',
];

export function PixelBenchFisherDemo() {
  const [thoughtText, setThoughtText] = useState(THOUGHT_PRESETS[0]);
  const [showCloud, setShowCloud] = useState(true);
  const [sceneMode, setSceneMode] = useState<'auto' | 'light' | 'dark'>('auto');

  return (
    <div className="flex flex-col gap-9">
      {/* Header */}
      <section className="space-y-3">
        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-indigo-500 dark:text-violet-400">
          Part 04 · Component 02 · Miscellaneous / Experience
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Pixel Bench Fisher
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          A calm, wide atmospheric pixel-art banner built for your{' '}
          <strong className="font-medium text-[var(--text-primary)]">
            Experience
          </strong>{' '}
          section — viewing the character from behind sitting peacefully on a
          lakeside bench, fishing with a floating pixel thought cloud above
          their head. Automatically shifts between golden afternoon (Light) and
          moonlit lake with a glowing camp lantern (Dark).
        </p>
      </section>

      {/* Experience Section Preview Frame */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              EXPERIENCE
            </span>
            <h2 className="mt-0.5 text-xl font-semibold tracking-tight">
              Where I&apos;ve Worked
            </h2>
          </div>
          <span className="font-mono-code text-xs text-[var(--text-muted)]">
            0 roles so far · actively building
          </span>
        </div>

        {/* Wide Atmospheric Banner */}
        <PixelBenchFisher
          thoughtText={thoughtText}
          showThoughtCloud={showCloud}
          forceTheme={sceneMode}
        />
      </section>

      {/* Live Customizer Controls */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-col gap-5">
          {/* Cloud copy presets */}
          <div className="space-y-2.5">
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              THOUGHT CLOUD TEXT
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {THOUGHT_PRESETS.map((preset) => {
                const active = thoughtText === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setThoughtText(preset);
                      setShowCloud(true);
                    }}
                    className={[
                      'cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors',
                      active
                        ? 'border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                    ].join(' ')}
                  >
                    &ldquo;{preset}&rdquo;
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setShowCloud((v) => !v)}
                className="cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {showCloud ? 'Hide Cloud' : 'Show Cloud'}
              </button>
            </div>
          </div>

          {/* Lighting preview toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              LIGHTING MODE
            </span>
            <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
              {(['auto', 'light', 'dark'] as const).map((mode) => {
                const active = sceneMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSceneMode(mode)}
                    className={[
                      'cursor-pointer rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors',
                      active
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                    ].join(' ')}
                  >
                    {mode === 'auto'
                      ? 'Auto (Site Theme)'
                      : mode === 'light'
                        ? 'Afternoon'
                        : 'Midnight'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Drop-in Usage */}
          <pre className="font-mono-code overflow-x-auto rounded-xl bg-[var(--bg-subtle)] p-3.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<PixelBenchFisher thoughtText="${thoughtText}" />`}
          </pre>
        </div>
      </section>
    </div>
  );
}
