import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  RopeScrollViewport,
  type RopeScrollSection,
} from './RopeScrollNavbar';
import {
  DEFAULT_ROPE_SPEED_SCALE,
  type StickmanSide,
} from './ropeNavMotion';

const PORTFOLIO_SECTIONS: RopeScrollSection[] = [
  {
    id: 'home',
    label: 'Home',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" />
      </svg>
    ),
    content: (
      <div className="bg-dot-matrix flex min-h-full w-full flex-col justify-center bg-[#f6f7ff] px-8 pb-12 pt-28 text-zinc-900 dark:bg-[#090a12] dark:text-zinc-100 sm:px-14">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
          <span className="font-mono-code w-fit rounded-full border border-indigo-500/25 bg-white/85 px-3 py-1 text-[10px] tracking-[0.18em] text-indigo-600 dark:bg-indigo-950/50 dark:text-violet-300">
            01 / HOME · SINGLE-PAGE PORTFOLIO
          </span>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Hover the navbar to summon the{' '}
            <span className="text-indigo-600 dark:text-violet-400">
              rope-pulling stickman.
            </span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Click any section below to watch him haul the ceiling rope
            hand-over-hand while scrolling smoothly down — then click back up to
            watch him gently release the rope bit by bit.
          </p>
          <div className="pt-2 font-mono-code text-[11px] text-zinc-500 dark:text-zinc-500">
            ↓ Scroll manually or click a section in the navbar above
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'work',
    label: 'Work',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="14" y="4" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
    content: (
      <div className="flex min-h-full w-full flex-col justify-center border-t border-amber-500/15 bg-[#fdf8ed] px-8 pb-12 pt-28 text-zinc-900 dark:border-white/5 dark:bg-[#110f0a] dark:text-zinc-100 sm:px-14">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
          <div>
            <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              02 / Selected Work
            </span>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              Featured builds &amp; experiments
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { name: 'AgentFlow Studio', meta: 'LangGraph · React' },
              { name: 'VectorDocs Engine', meta: 'Hybrid RAG · Python' },
              { name: 'Gen UI Lab', meta: 'Framer Motion · SVG' },
              { name: 'Incursion Theme Kit', meta: 'View Transitions' },
            ].map((item, idx) => (
              <div
                key={item.name}
                className="rounded-xl border border-amber-600/15 bg-white/85 p-3.5 dark:border-amber-400/15 dark:bg-zinc-900/75"
              >
                <span className="font-mono-code text-[10px] text-amber-700/70 dark:text-amber-300/65">
                  0{idx + 1} · {item.meta}
                </span>
                <p className="mt-1.5 text-sm font-semibold">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'skills',
    label: 'Skills',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
    content: (
      <div className="flex min-h-full w-full flex-col justify-center border-t border-cyan-500/15 bg-[#eefbfd] px-8 pb-12 pt-28 text-slate-900 dark:border-white/5 dark:bg-[#071015] dark:text-cyan-50 sm:px-14">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
          <div>
            <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
              03 / Tech Stack
            </span>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              Tools I reach for daily
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              'React',
              'Next.js',
              'TypeScript',
              'Tailwind CSS',
              'Framer Motion',
              'Node.js',
              'Python',
              'LangGraph',
              'LangChain',
              'Vector DB',
              'MongoDB',
              'MySQL',
            ].map((skill) => (
              <span
                key={skill}
                className="font-mono-code rounded-lg border border-cyan-600/20 bg-white/85 px-3 py-1.5 text-xs text-cyan-900 dark:border-cyan-400/20 dark:bg-cyan-950/40 dark:text-cyan-100"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
    content: (
      <div className="flex min-h-full w-full flex-col justify-center border-t border-emerald-500/15 bg-[#eefaf3] px-8 pb-12 pt-28 text-zinc-900 dark:border-white/5 dark:bg-[#07120d] dark:text-emerald-50 sm:px-14">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
          <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
            04 / Experience
          </span>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Looking for opportunities
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-emerald-100/70">
            Currently shipping open-source micro-interaction components, AI agent
            workflows, and full-stack web apps — ready to join a sharp product
            team.
          </p>
          <div className="mt-1 rounded-xl border border-emerald-600/20 bg-white/80 px-4 py-3 font-mono-code text-xs text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-950/40 dark:text-emerald-200">
            STATUS // OPEN TO INTERNSHIPS &amp; FULL-STACK / AI ROLES
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
    content: (
      <div className="flex min-h-full w-full flex-col items-center justify-center border-t border-rose-500/15 bg-[#fdf2f4] px-8 pb-12 pt-28 text-center text-zinc-900 dark:border-white/5 dark:bg-[#13080e] dark:text-rose-50 sm:px-14">
        <div className="mx-auto flex max-w-md flex-col items-center gap-4">
          <span className="font-mono-code rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-rose-600 dark:text-rose-300">
            05 / Contact
          </span>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s build something memorable.
          </h2>
          <p className="text-sm text-zinc-600 dark:text-rose-100/70">
            Try hovering the navbar now and clicking <strong>Home</strong> —
            watch the stickman ease the rope back upward as you glide to the top.
          </p>
        </div>
      </div>
    ),
  },
];

export function RopeScrollNavbarDemo() {
  const [side, setSide] = useState<StickmanSide>('right');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [speedScale, setSpeedScale] = useState(DEFAULT_ROPE_SPEED_SCALE);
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
      {/* Header */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-indigo-500 dark:text-violet-400">
            Part 02 · Component 04 · Rope-Pull Single-Page Navbar
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Stickman Rope-Scroll Navbar
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Hover the minimal navbar to reveal a vector stickman gripping a
            ceiling rope (on the left/right side on desktop, or perched right
            next to the navbar on mobile). Click a lower section and he hauls
            the rope hand-over-hand to scroll down; click higher and he gently
            releases rope bit-by-bit to scroll up — then vanishes cleanly once
            done.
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

      {/* Interactive Single-Page Scrollable Stage */}
      <section className="flex justify-center">
        <div
          className={[
            'w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] shadow-[0_2px_14px_rgba(0,0,0,0.05)] transition-[max-width] duration-300 dark:shadow-none',
            viewportMode === 'mobile' ? 'max-w-[390px]' : 'max-w-full',
          ].join(' ')}
        >
          <RopeScrollViewport
            sections={PORTFOLIO_SECTIONS}
            side={side}
            speedScale={speedScale}
            className="h-[490px] w-full"
          />
        </div>
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-3">
        {/* Desktop Side Placement */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Desktop Stickman Side
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(['right', 'left'] as const).map((opt) => {
              const active = side === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSide(opt)}
                  className={[
                    'relative cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium capitalize transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="rope-side-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop vs Mobile Preview Simulator */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Responsive Preview
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'desktop', label: 'Desktop' },
                { id: 'mobile', label: 'Mobile' },
              ] as const
            ).map((opt) => {
              const active = viewportMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setViewportMode(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="rope-viewport-pill"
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

        {/* Pull Speed */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="rope-speed"
              className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
            >
              Pull Speed
            </label>
            <span className="font-mono-code text-[11px] text-[var(--text-secondary)]">
              {speedScale.toFixed(1)}×
            </span>
          </div>
          <input
            id="rope-speed"
            type="range"
            min={0.6}
            max={1.6}
            step={0.1}
            value={speedScale}
            onChange={(e) => setSpeedScale(Number(e.target.value))}
            className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-subtle)] accent-indigo-500 dark:accent-violet-400"
          />
          <div className="flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
            <span>Heavy (0.6×)</span>
            <span>Snappy (1.6×)</span>
          </div>
        </div>
      </section>

      {/* Usage Snippet */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          USAGE
        </span>
        <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<RopeScrollViewport
  sections={PORTFOLIO_SECTIONS}
  side="${side}"
  speedScale={${speedScale.toFixed(1)}}
  className="h-screen w-full"
/>`}
        </pre>
      </section>

      {/* Full-Screen Single-Page Portfolio Modal */}
      {isFullScreen && (
        <div className="fixed inset-0 z-[9990] bg-[var(--bg-canvas)]">
          <RopeScrollViewport
            sections={PORTFOLIO_SECTIONS}
            side={side}
            speedScale={speedScale}
            className="h-screen w-screen"
          />
          <button
            type="button"
            onClick={() => setIsFullScreen(false)}
            className="fixed bottom-5 left-5 z-[9995] cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-3.5 py-1.5 font-mono-code text-[11px] text-[var(--text-primary)] shadow-md backdrop-blur-sm hover:bg-[var(--bg-subtle)]"
          >
            Exit Full-Screen (Esc)
          </button>
        </div>
      )}
    </div>
  );
}
