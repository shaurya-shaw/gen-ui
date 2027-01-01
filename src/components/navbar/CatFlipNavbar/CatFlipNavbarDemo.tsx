import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CatFlipNavbarViewport } from './CatFlipNavbar';
import {
  DEFAULT_CAT_FLIP_MS,
  type CatFlipNavItem,
  type CatFlipStyle,
  type CatSideMode,
} from './catFlipMotion';

const NAV_ITEMS: CatFlipNavItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" />
      </svg>
    ),
  },
  {
    id: 'work',
    label: 'Work',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="14" y="4" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: 'lab',
    label: 'Lab',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3h6" />
        <path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3" />
      </svg>
    ),
  },
  {
    id: 'about',
    label: 'About',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
      </svg>
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

function CatFlipSamplePage({ pageId }: { pageId: string }) {
  if (pageId === 'work') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-amber-50/80 px-6 pb-8 pt-24 text-zinc-900 dark:bg-[#141009] dark:text-amber-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(217,119,6,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,119,6,0.09) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
          <div className="border-b border-amber-500/20 pb-3">
            <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              PAGE 02 / WORK
            </span>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              Selected projects &amp; builds
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {['Incursion UI Kit', 'Spatial Canvas', 'Kinetic Docs', 'Micro-Synth'].map(
              (title, idx) => (
                <div
                  key={title}
                  className="flex items-center justify-between rounded-xl border border-amber-500/25 bg-white/80 px-4 py-3.5 dark:bg-zinc-900/75"
                >
                  <div>
                    <span className="font-mono-code text-[10px] text-amber-700/70 dark:text-amber-300/60">
                      0{idx + 1}
                    </span>
                    <p className="text-sm font-medium">{title}</p>
                  </div>
                  <span className="font-mono-code text-xs text-amber-600 dark:text-amber-400">
                    ↗
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  if (pageId === 'lab') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-cyan-50/80 px-6 pb-8 pt-24 text-slate-900 dark:bg-[#071217] dark:text-cyan-50"
        style={{
          backgroundImage:
            'radial-gradient(rgba(6,182,212,0.2) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
              PAGE 03 / LAB
            </span>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              Playful micro-interaction playground
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {['Reality Bleed', 'Pixel Cloud', 'Paint Burst', 'Screen Tear', 'Cat Bucket', 'Cat Flip'].map(
              (name, i) => (
                <div
                  key={name}
                  className="rounded-xl border border-cyan-500/25 bg-white/75 p-3.5 dark:bg-cyan-950/35"
                >
                  <span className="font-mono-code text-[10px] text-cyan-700/70 dark:text-cyan-300/70">
                    #0{i + 1}
                  </span>
                  <p className="mt-3 text-xs font-semibold">{name}</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  if (pageId === 'about') {
    return (
      <div className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-emerald-50/80 px-6 pb-8 pt-24 text-zinc-900 dark:bg-[#08130d] dark:text-emerald-50">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
          <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
            PAGE 04 / ABOUT
          </span>
          <h2 className="text-3xl font-semibold tracking-tight">
            Built one absurd micro-interaction at a time.
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-emerald-100/70">
            Every tab in this portfolio is flipped over by an unbothered pixel cat
            hiding just off the corner of the viewport.
          </p>
        </div>
      </div>
    );
  }

  if (pageId === 'contact') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-rose-50/85 px-6 pb-8 pt-24 text-center text-zinc-900 dark:bg-[#16080f] dark:text-rose-50">
        <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-rose-600 dark:text-rose-400">
          PAGE 05 / CONTACT
        </span>
        <h2 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Say hello.
        </h2>
        <span className="font-mono-code mt-5 rounded-full border border-rose-500/35 bg-white/90 px-5 py-2.5 text-xs font-medium text-rose-700 dark:bg-rose-950/60 dark:text-rose-200">
          hello@yourportfolio.dev
        </span>
      </div>
    );
  }

  return (
    <div className="bg-dot-matrix relative flex h-full w-full flex-col justify-center overflow-hidden bg-indigo-50/60 px-6 pb-8 pt-24 text-zinc-900 dark:bg-[#0b0b14] dark:text-zinc-100">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-indigo-600 dark:text-violet-400">
          PAGE 01 / HOME
        </span>
        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Click any navbar icon — watch the corner cat smack the page over.
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Going forward summons the cat from the top-right to flip the page left;
          going back summons it from the top-left to flip it right.
        </p>
      </div>
    </div>
  );
}

export function CatFlipNavbarDemo() {
  const [pageId, setPageId] = useState('home');
  const [flipStyle, setFlipStyle] = useState<CatFlipStyle>('book');
  const [catSide, setCatSide] = useState<CatSideMode>('auto');
  const [flipDurationMs, setFlipDurationMs] = useState(DEFAULT_CAT_FLIP_MS);
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    if (!isFullScreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullScreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullScreen]);

  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-amber-500 dark:text-violet-400">
            Part 02 · Component 03 · Absurd Boss-Level Navbar
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Cat-Flip Navbar
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Click any icon — a pixel cat sneaks out from the top-left or top-right
            corner, smacks the page with its paw, flips the entire page 180° into
            the new section, and retreats like nothing happened.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsFullScreen(true)}
          className="cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-mono-code text-xs font-medium text-[var(--text-primary)] shadow-xs transition-colors hover:bg-[var(--bg-subtle)]"
        >
          Preview Full-Screen ↗
        </button>
      </section>

      {/* Interactive Stage */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
        <CatFlipNavbarViewport
          items={NAV_ITEMS}
          activeId={pageId}
          onChange={setPageId}
          renderPage={(id) => <CatFlipSamplePage pageId={id} />}
          flipStyle={flipStyle}
          catSide={catSide}
          flipDurationMs={flipDurationMs}
          className="h-[460px] w-full"
        />
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-3">
        {/* Flip Style */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Flip Style
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'book', label: 'Book Page' },
                { id: 'card', label: '3D Card' },
              ] as const
            ).map((opt) => {
              const active = flipStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFlipStyle(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="catflip-style-pill"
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

        {/* Cat Corner */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Cat Corner
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'auto', label: 'Auto' },
                { id: 'left', label: 'Left' },
                { id: 'right', label: 'Right' },
              ] as const
            ).map((opt) => {
              const active = catSide === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCatSide(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="catflip-side-pill"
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

        {/* Flip Speed */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="catflip-speed"
              className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
            >
              Flip Speed
            </label>
            <span className="font-mono-code text-[11px] text-[var(--text-secondary)]">
              {(flipDurationMs / 1000).toFixed(2)}s
            </span>
          </div>
          <input
            id="catflip-speed"
            type="range"
            min={380}
            max={1200}
            step={40}
            value={flipDurationMs}
            onChange={(e) => setFlipDurationMs(Number(e.target.value))}
            className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-subtle)] accent-amber-500 dark:accent-violet-400"
          />
          <div className="flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
            <span>Snappy (0.38s)</span>
            <span>Heavy (1.2s)</span>
          </div>
        </div>
      </section>

      {/* Usage snippet */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          USAGE
        </span>
        <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<CatFlipNavbarViewport
  items={NAV_ITEMS}
  activeId={pageId}
  onChange={setPageId}
  renderPage={(id) => <YourPage id={id} />}
  flipStyle="${flipStyle}"
  catSide="${catSide}"
  flipDurationMs={${flipDurationMs}}
/>`}
        </pre>
      </section>

      {/* Optional Full-Screen Modal */}
      {isFullScreen && (
        <div className="fixed inset-0 z-[9990] bg-[var(--bg-canvas)]">
          <CatFlipNavbarViewport
            items={NAV_ITEMS}
            activeId={pageId}
            onChange={setPageId}
            renderPage={(id) => <CatFlipSamplePage pageId={id} />}
            flipStyle={flipStyle}
            catSide={catSide}
            flipDurationMs={flipDurationMs}
            className="h-screen w-screen"
          />
          <button
            type="button"
            onClick={() => setIsFullScreen(false)}
            className="fixed bottom-5 right-5 z-[9995] cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-3.5 py-1.5 font-mono-code text-[11px] text-[var(--text-primary)] shadow-md backdrop-blur-sm hover:bg-[var(--bg-subtle)]"
          >
            Exit Full-Screen (Esc)
          </button>
        </div>
      )}
    </div>
  );
}
