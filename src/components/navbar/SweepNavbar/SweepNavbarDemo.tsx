import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SweepNavbarViewport } from './SweepNavbar';
import {
  DEFAULT_SWEEP_DURATION_MS,
  type SweepNavItem,
  type SweepReturnStyle,
  type SweepWidthMode,
} from './sweepNavMotion';

const NAV_ITEMS: SweepNavItem[] = [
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

function SamplePortfolioPage({ pageId }: { pageId: string }) {
  if (pageId === 'work') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-amber-50/75 px-6 pb-8 pt-24 text-zinc-900 dark:bg-[#13100b] dark:text-zinc-100"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(217,119,6,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,119,6,0.08) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      >
        <span
          aria-hidden="true"
          className="font-mono-code pointer-events-none absolute -right-4 top-12 select-none text-[130px] font-semibold leading-none text-amber-500/10 dark:text-amber-400/8"
        >
          02
        </span>

        <div className="relative mx-auto flex w-full max-w-2xl flex-col gap-5">
          <div className="flex items-end justify-between border-b border-amber-500/20 pb-3">
            <div>
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                02 / Selected Work
              </span>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                Shipped products &amp; case studies
              </h2>
            </div>
            <span className="font-mono-code hidden text-[11px] text-amber-700/70 dark:text-amber-300/60 sm:inline">
              2024 — 2026
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                name: 'Incursion UI Kit',
                tag: 'Motion · 2026',
                grad: 'from-amber-400/35 via-orange-400/20 to-transparent',
              },
              {
                name: 'Spatial Canvas Notes',
                tag: 'WebGL · 2026',
                grad: 'from-yellow-400/35 via-amber-500/20 to-transparent',
              },
              {
                name: 'Kinetic Docs Engine',
                tag: 'React · 2025',
                grad: 'from-orange-400/35 via-rose-400/15 to-transparent',
              },
              {
                name: 'Micro-Audio Synth',
                tag: 'WebAudio · 2025',
                grad: 'from-amber-500/30 via-lime-400/15 to-transparent',
              },
            ].map((proj, idx) => (
              <div
                key={proj.name}
                className="overflow-hidden rounded-xl border border-amber-500/20 bg-white/80 backdrop-blur-xs dark:bg-zinc-900/75"
              >
                <div className={`h-8 w-full bg-gradient-to-r ${proj.grad} px-3 py-1.5`}>
                  <span className="font-mono-code text-[10px] text-amber-900/70 dark:text-amber-200/80">
                    0{idx + 1} · {proj.tag}
                  </span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <p className="text-sm font-medium">{proj.name}</p>
                  <span className="font-mono-code text-xs text-amber-600 dark:text-amber-400">
                    ↗
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (pageId === 'lab') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-cyan-50/80 px-6 pb-8 pt-24 text-slate-900 dark:bg-[#071116] dark:text-cyan-50"
        style={{
          backgroundImage:
            'radial-gradient(rgba(6,182,212,0.18) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-cyan-400/15 to-transparent dark:from-cyan-500/12"
        />

        <div className="relative mx-auto flex w-full max-w-2xl flex-col gap-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
                03 / Component Lab · Sandbox
              </span>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                Weird micro-interaction experiments
              </h2>
            </div>
            <span className="font-mono-code rounded border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[10px] text-cyan-700 dark:text-cyan-300">
              6 LIVE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { name: 'Reality Bleed', status: 'READY' },
              { name: 'Pixel Cloud', status: '180°' },
              { name: 'Paint Burst', status: 'CHAIN' },
              { name: 'Screen Tear', status: 'FISSURE' },
              { name: 'Cat Bucket', status: 'BOSS' },
              { name: 'Sweep Nav', status: 'ACTIVE' },
            ].map((exp, idx) => (
              <div
                key={exp.name}
                className="flex flex-col justify-between rounded-xl border border-cyan-500/25 bg-white/75 p-3.5 backdrop-blur-xs dark:bg-cyan-950/35"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[10px] text-cyan-700/70 dark:text-cyan-300/70">
                    EXP // 0{idx + 1}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                </div>
                <div className="mt-4">
                  <p className="text-xs font-semibold">{exp.name}</p>
                  <span className="font-mono-code text-[9px] text-cyan-700/60 dark:text-cyan-300/55">
                    {exp.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (pageId === 'about') {
    return (
      <div className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-emerald-50/75 px-6 pb-8 pt-24 text-zinc-900 dark:bg-[#08130e] dark:text-emerald-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/15"
        />

        <div className="relative mx-auto grid w-full max-w-2xl items-center gap-6 sm:grid-cols-[1.25fr_1fr]">
          <div className="space-y-4">
            <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
              04 / About Me
            </span>
            <h2 className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              Calm surfaces. Playful physics underneath.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-emerald-100/70">
              I engineer minimal websites that stay quiet at rest and spring to
              life when you hover, click, or navigate — built component-first.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'SVG'].map(
                (skill) => (
                  <span
                    key={skill}
                    className="font-mono-code rounded-full border border-emerald-600/25 bg-white/80 px-2.5 py-1 text-[10px] text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Mini editorial timeline card */}
          <div className="space-y-3 rounded-2xl border border-emerald-600/20 bg-white/80 p-4 dark:bg-emerald-950/40">
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Timeline
            </span>
            {[
              { yr: '2026', role: 'Creative Frontend & Motion' },
              { yr: '2025', role: 'Design Systems Engineer' },
              { yr: '2024', role: 'Full-Stack Web Builder' },
            ].map((item) => (
              <div
                key={item.yr}
                className="flex items-baseline gap-3 border-l-2 border-emerald-500/40 pl-3"
              >
                <span className="font-mono-code text-[10px] text-emerald-700 dark:text-emerald-300">
                  {item.yr}
                </span>
                <span className="text-xs font-medium">{item.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (pageId === 'contact') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-rose-50/80 px-6 pb-8 pt-24 text-center text-zinc-900 dark:bg-[#150910] dark:text-rose-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400/20 blur-3xl dark:bg-rose-500/18"
        />

        <div className="relative mx-auto flex max-w-xl flex-col items-center gap-4">
          <span className="font-mono-code rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-rose-600 dark:text-rose-300">
            05 / Contact · Open to Collabs
          </span>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Say hello.
          </h2>
          <p className="max-w-md text-sm text-zinc-600 dark:text-rose-100/70">
            Have an idea for a bold product, portfolio, or interactive web
            experiment? Drop a line anytime.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
            <span className="font-mono-code rounded-full border border-rose-500/35 bg-white/90 px-5 py-2.5 text-xs font-medium text-rose-700 shadow-xs dark:bg-rose-950/60 dark:text-rose-200">
              hello@yourportfolio.dev
            </span>
            <span className="font-mono-code rounded-full border border-rose-500/20 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-200">
              GitHub ↗
            </span>
            <span className="font-mono-code rounded-full border border-rose-500/20 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-200">
              X / Twitter ↗
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Default: 'home'
  return (
    <div className="bg-dot-matrix relative flex h-full w-full flex-col justify-center overflow-hidden bg-indigo-50/55 px-6 pb-8 pt-24 text-zinc-900 dark:bg-[#0b0b14] dark:text-zinc-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl dark:bg-violet-500/18"
      />

      <div className="relative mx-auto flex w-full max-w-2xl flex-col gap-5">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-500/25 bg-white/85 px-3 py-1 dark:bg-indigo-950/50">
          <span className="h-2 w-2 rounded-full bg-indigo-500 dark:bg-violet-400" />
          <span className="font-mono-code text-[10px] tracking-wider text-indigo-700 dark:text-violet-300">
            01 / HOME · PORTFOLIO SANDBOX
          </span>
        </div>
        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Hey, I build quiet sites with{' '}
          <span className="text-indigo-600 dark:text-violet-400">
            loud micro-interactions.
          </span>
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Click any icon in the navbar above — watch the descending bar wipe
          across the full canvas as each distinct page reveals right behind it.
        </p>
      </div>
    </div>
  );
}

export function SweepNavbarDemo() {
  const [pageId, setPageId] = useState('home');
  const [returnStyle, setReturnStyle] = useState<SweepReturnStyle>('glide-back');
  const [widthMode, setWidthMode] = useState<SweepWidthMode>('beam');
  const [durationMs, setDurationMs] = useState(DEFAULT_SWEEP_DURATION_MS);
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
            Part 02 · Component 01 · Sweeping Transition Navbar
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Sweep Navbar
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Looks like a normal minimal floating navbar at rest. Clicking any icon
            sends the navbar sweeping smoothly from top to bottom across the page,
            revealing the clicked page directly behind it via Framer Motion.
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

      {/* Interactive Preview Stage */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
        <SweepNavbarViewport
          items={NAV_ITEMS}
          activeId={pageId}
          onChange={setPageId}
          renderPage={(id) => <SamplePortfolioPage pageId={id} />}
          returnStyle={returnStyle}
          widthMode={widthMode}
          durationMs={durationMs}
          className="bg-dot-matrix h-[460px] w-full"
        />
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-3">
        {/* Return Style */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Return Motion
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'glide-back', label: 'Glide Back' },
                { id: 'wrap-top', label: 'Wrap Top' },
              ] as const
            ).map((opt) => {
              const active = returnStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setReturnStyle(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="sweep-return-pill"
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

        {/* Sweep Bar Shape */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Sweep Shape
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(
              [
                { id: 'beam', label: 'Full Beam' },
                { id: 'pill', label: 'Keep Pill' },
              ] as const
            ).map((opt) => {
              const active = widthMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWidthMode(opt.id)}
                  className={[
                    'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {active && (
                    <motion.span
                      layoutId="sweep-width-pill"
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

        {/* Speed slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="sweep-speed"
              className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
            >
              Sweep Speed
            </label>
            <span className="font-mono-code text-[11px] text-[var(--text-secondary)]">
              {(durationMs / 1000).toFixed(2)}s
            </span>
          </div>
          <input
            id="sweep-speed"
            type="range"
            min={350}
            max={1400}
            step={50}
            value={durationMs}
            onChange={(e) => setDurationMs(Number(e.target.value))}
            className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-subtle)] accent-indigo-500 dark:accent-violet-400"
          />
          <div className="flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
            <span>Snappy (0.35s)</span>
            <span>Slow (1.4s)</span>
          </div>
        </div>
      </section>

      {/* Usage snippet */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          USAGE
        </span>
        <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<SweepNavbarViewport
  items={NAV_ITEMS}
  activeId={pageId}
  onChange={setPageId}
  renderPage={(id) => <YourPage id={id} />}
  returnStyle="${returnStyle}"
  widthMode="${widthMode}"
  durationMs={${durationMs}}
/>`}
        </pre>
      </section>

      {/* Optional Full-Screen Modal to experience sweeping the entire browser window */}
      {isFullScreen && (
        <div className="fixed inset-0 z-[9990] bg-[var(--bg-canvas)]">
          <SweepNavbarViewport
            items={NAV_ITEMS}
            activeId={pageId}
            onChange={setPageId}
            renderPage={(id) => <SamplePortfolioPage pageId={id} />}
            returnStyle={returnStyle}
            widthMode={widthMode}
            durationMs={durationMs}
            className="bg-dot-matrix h-screen w-screen"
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
