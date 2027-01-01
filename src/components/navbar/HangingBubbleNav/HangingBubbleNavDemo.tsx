import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HangingBubbleNav } from './HangingBubbleNav';
import type {
  BubbleShapeMode,
  BubbleVisualStyle,
  HangingNavItem,
  ThreadLayoutMode,
} from './hangingBubbleMotion';

const BUBBLE_ITEMS: HangingNavItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" />
      </svg>
    ),
  },
  {
    id: 'work',
    label: 'Work',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3h6" />
        <path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3" />
      </svg>
    ),
  },
  {
    id: 'about',
    label: 'About',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
      </svg>
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

const PAGE_COPY: Record<
  string,
  { tag: string; title: string; body: string; accent: string }
> = {
  home: {
    tag: '01 / HOME',
    title: 'Suspended, elastic navigation.',
    body: 'Click any bubble to switch pages calmly — or grab and drag any bubble to stretch its flexible string and let it bounce back with real spring physics.',
    accent: 'text-indigo-600 dark:text-violet-400',
  },
  work: {
    tag: '02 / WORK',
    title: 'Selected builds & case studies.',
    body: 'Each bubble hangs independently with no solid container bar — letting your content breathe all the way up to the top edge.',
    accent: 'text-amber-600 dark:text-amber-400',
  },
  lab: {
    tag: '03 / LAB',
    title: 'Interactive motion experiments.',
    body: 'Shorter threads sway slightly faster than longer ones, following real pendulum proportions.',
    accent: 'text-cyan-600 dark:text-sky-400',
  },
  about: {
    tag: '04 / ABOUT',
    title: 'Minimal surfaces, playful physics.',
    body: 'Switch between Staggered mobile heights and Even lengths, or switch Orb bubbles into sleek hanging Pills below.',
    accent: 'text-emerald-600 dark:text-emerald-400',
  },
  contact: {
    tag: '05 / CONTACT',
    title: 'Say hi anytime.',
    body: 'Try Preview Full-Screen to watch the bubbles hang directly from the top edge of your browser window.',
    accent: 'text-rose-600 dark:text-rose-400',
  },
};

function HangingStageContent({ pageId }: { pageId: string }) {
  const info = PAGE_COPY[pageId] ?? PAGE_COPY.home;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pageId}
        initial={{ opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.985 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-xl flex-col items-center gap-3 px-6 text-center"
      >
        <span
          className={`font-mono-code text-[11px] uppercase tracking-[0.2em] ${info.accent}`}
        >
          {info.tag}
        </span>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {info.title}
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          {info.body}
        </p>
      </motion.div>
    </AnimatePresence>
  );
}

export function HangingBubbleNavDemo() {
  const [activeId, setActiveId] = useState('home');
  const [threadLayout, setThreadLayout] =
    useState<ThreadLayoutMode>('staggered');
  const [bubbleShape, setBubbleShape] = useState<BubbleShapeMode>('orb');
  const [visualStyle, setVisualStyle] = useState<BubbleVisualStyle>('obsidian');
  const [breeze, setBreeze] = useState(true);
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
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-indigo-500 dark:text-violet-400">
            Part 02 · Component 02 · Kinetic Mobile Navigation
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Hanging Bubble Navbar
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            No solid horizontal bar. Each link hangs on a flexible elastic SVG
            string. Click any bubble for a calm push-back page switch, or hold
            &amp; drag to stretch the string and watch it bounce back.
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

      {/* Interactive Hanging Stage */}
      <section className="bg-dot-matrix relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] pb-14 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
        {/* Hanging bubbles anchored directly to the top edge of the stage */}
        <HangingBubbleNav
          items={BUBBLE_ITEMS}
          activeId={activeId}
          onSelect={setActiveId}
          threadLayout={threadLayout}
          bubbleShape={bubbleShape}
          visualStyle={visualStyle}
          breeze={breeze}
        />

        {/* Active page content below */}
        <div className="pt-10">
          <HangingStageContent pageId={activeId} />
        </div>
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Visual Style */}
        <div className="space-y-2 sm:col-span-2 lg:col-span-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Bubble Style
          </label>
          <div className="inline-flex flex-wrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'obsidian', label: 'Glass' },
                { id: 'soap', label: 'Soap' },
                { id: 'paper', label: 'Editorial' },
                { id: 'neon', label: 'Incursion' },
              ] as const
            ).map((opt) => {
              const active = visualStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVisualStyle(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="bubble-visual-pill"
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

        {/* Thread Layout */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Threads
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'staggered', label: 'Staggered' },
                { id: 'even', label: 'Even' },
              ] as const
            ).map((opt) => {
              const active = threadLayout === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setThreadLayout(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="bubble-thread-pill"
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

        {/* Bubble Shape */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Bubble Shape
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'orb', label: 'Orb' },
                { id: 'pill', label: 'Pill' },
              ] as const
            ).map((opt) => {
              const active = bubbleShape === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBubbleShape(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="bubble-shape-pill"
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

        {/* Breeze Toggle */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Idle Motion
          </label>
          <button
            type="button"
            onClick={() => setBreeze((v) => !v)}
            className={[
              'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
              breeze
                ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:border-violet-400/40 dark:bg-violet-400/10 dark:text-violet-300'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]',
            ].join(' ')}
          >
            Gentle Breeze: {breeze ? 'On' : 'Off'}
          </button>
        </div>
      </section>

        {/* Usage snippet */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          USAGE
        </span>
        <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<HangingBubbleNav
  items={NAV_ITEMS}
  activeId={activeId}
  onSelect={setActiveId}
  visualStyle="${visualStyle}"
  threadLayout="${threadLayout}"
  bubbleShape="${bubbleShape}"
  breeze={${breeze}}
/>`}
        </pre>
      </section>

      {/* Optional Full-Screen Modal — bubbles hang straight from the top of the browser window */}
      {isFullScreen && (
        <div className="bg-dot-matrix fixed inset-0 z-[9990] flex flex-col justify-between bg-[var(--bg-canvas)] pb-20">
          <HangingBubbleNav
            items={BUBBLE_ITEMS}
            activeId={activeId}
            onSelect={setActiveId}
            visualStyle={visualStyle}
            threadLayout={threadLayout}
            bubbleShape={bubbleShape}
            breeze={breeze}
          />
          <div className="flex flex-1 items-center justify-center">
            <HangingStageContent pageId={activeId} />
          </div>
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
