import { useState } from 'react';
import { motion } from 'framer-motion';
import { PokerDealerStack } from './PokerDealerStack';
import type { DealSpeedPreset } from './pokerStackData';

export function PokerDealerDemo() {
  const [autoDeal, setAutoDeal] = useState(true);
  const [speed, setSpeed] = useState<DealSpeedPreset>('classic');
  // Key lets switching Auto <-> Click cleanly reset the deck to demonstrate both modes
  const [resetKey, setResetKey] = useState(0);

  const handleModeChange = (nextAuto: boolean) => {
    setAutoDeal(nextAuto);
    setResetKey((k) => k + 1);
  };

  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="space-y-3">
        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-rose-500 dark:text-rose-400">
          Part 03 · Component 02 · Tech Stack
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Poker Dealer Tech Stack
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          An automatic rotating card dealer in the center spins clockwise to deal
          exactly 4 face-up Ace cards — Frontend, Backend, Database, and AI.
          Supports both automatic dealing and click-to-deal / recall.
        </p>
      </section>

      {/* Poker Table Stage */}
      <section className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-6 shadow-[0_2px_14px_rgba(0,0,0,0.05)] sm:px-6">
        <span className="font-mono-code pointer-events-none absolute left-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          MODE: {autoDeal ? 'AUTO DEAL' : 'CLICK DEAL'}
        </span>
        <span className="font-mono-code pointer-events-none absolute right-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          4 ACE DOMAINS
        </span>

        <PokerDealerStack
          key={resetKey}
          autoDeal={autoDeal}
          speed={speed}
        />
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2">
        {/* Auto vs Click Deal */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Deal Trigger
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: true, label: 'Auto-Deal' },
                { id: false, label: 'Click to Deal' },
              ] as const
            ).map((opt) => {
              const active = autoDeal === opt.id;
              return (
                <button
                  key={String(opt.id)}
                  type="button"
                  onClick={() => handleModeChange(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="poker-trigger-pill"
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

        {/* Speed Preset */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Dealer Speed
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'snappy', label: 'Snappy' },
                { id: 'classic', label: 'Classic' },
                { id: 'dramatic', label: 'Dramatic' },
              ] as const
            ).map((opt) => {
              const active = speed === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSpeed(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="poker-speed-pill"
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
{`<PokerDealerStack
  autoDeal={${autoDeal}}
  speed="${speed}"
/>`}
        </pre>
      </section>
    </div>
  );
}
