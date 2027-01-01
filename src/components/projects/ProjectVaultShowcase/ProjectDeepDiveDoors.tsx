import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import type { ProjectItem } from './projectVaultData';
import { ProjectVideoSurface } from './ProjectVideoSurface';

interface ProjectDeepDiveDoorsProps {
  project: ProjectItem | null;
  onCloseComplete: () => void;
}

type DoorStagePhase =
  | 'closing-doors'
  | 'open'
  | 'closing-stage'
  | 'opening-doors';

const DOOR_CLOSE_MS = 460;
const STAGE_EXIT_MS = 480;
const DOOR_OPEN_MS = 480;

const DOOR_EASE: [number, number, number, number] = [0.65, 0, 0.22, 1];
const OPEN_EASE: [number, number, number, number] = [0.28, 0.78, 0.14, 1];

/**
 * Full-screen Minimal Architectural Sliding Doors + Hanging Twin-String Video Showcase.
 *
 * Open sequence:
 *  1) Left & Right architectural doors slide shut to the center seam
 *  2) Enlarged video frame drops down on 2 ceiling strings through 2 top punch-holes
 *  3) Technologies (left), Project Brief (right), Live/GitHub buttons (bottom) & Close (✕) reveal
 *
 * Close sequence (✕ or Esc):
 *  1) Text, buttons & Close fade out while the hanging video smoothly pulls straight up on its strings
 *  2) Both sliding doors glide smoothly back open to left & right, revealing the cards underneath
 */
export function ProjectDeepDiveDoors({
  project,
  onCloseComplete,
}: ProjectDeepDiveDoorsProps) {
  const [phase, setPhase] = useState<DoorStagePhase>('closing-doors');
  const [seamFlash, setSeamFlash] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  // Lock background page scroll while doors are mounted
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  // Run entry sequence whenever a new project opens
  useEffect(() => {
    if (!project) return;
    clearTimers();
    setPhase('closing-doors');
    setSeamFlash(false);

    const tFlash = window.setTimeout(() => {
      setSeamFlash(true);
    }, DOOR_CLOSE_MS - 60);

    const tOpen = window.setTimeout(() => {
      setPhase('open');
    }, DOOR_CLOSE_MS);

    const tFlashOff = window.setTimeout(() => {
      setSeamFlash(false);
    }, DOOR_CLOSE_MS + 260);

    timersRef.current.push(tFlash, tOpen, tFlashOff);
    return () => clearTimers();
  }, [clearTimers, project]);

  const handleClose = useCallback(() => {
    if (phase === 'closing-stage' || phase === 'opening-doors') return;
    clearTimers();
    setPhase('closing-stage');

    const tDoors = window.setTimeout(() => {
      setPhase('opening-doors');
    }, STAGE_EXIT_MS);

    const tDone = window.setTimeout(() => {
      onCloseComplete();
    }, STAGE_EXIT_MS + DOOR_OPEN_MS);

    timersRef.current.push(tDoors, tDone);
  }, [clearTimers, onCloseComplete, phase]);

  // Support Escape key to smoothly run the full reverse close choreography
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClose, project]);

  if (typeof document === 'undefined' || !project) return null;

  const doorsShut =
    phase === 'closing-doors' ||
    phase === 'open' ||
    phase === 'closing-stage';
  const showStage = phase === 'open';
  const stageVisible = phase === 'open' || phase === 'closing-stage';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} deep dive`}
      className="fixed inset-0 z-[9990] overflow-hidden"
    >
      {/* =====================================================================
          MINIMAL ARCHITECTURAL SLIDING DOORS (Left Half + Right Half)
         ===================================================================== */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '-100%' }}
        animate={{ x: doorsShut ? '0%' : '-100%' }}
        transition={{
          duration: doorsShut ? DOOR_CLOSE_MS / 1000 : DOOR_OPEN_MS / 1000,
          ease: doorsShut ? DOOR_EASE : OPEN_EASE,
        }}
        className={[
          'fixed inset-y-0 left-0 z-10 w-1/2',
          'bg-[#f5f5f3] dark:bg-[#09090c]',
          'border-r border-zinc-900/12 dark:border-white/10',
          'shadow-[16px_0_48px_rgba(0,0,0,0.18)] dark:shadow-[20px_0_60px_rgba(0,0,0,0.85)]',
        ].join(' ')}
      >
        {/* Subtle vertical architectural reveal lines */}
        <span className="pointer-events-none absolute inset-y-0 right-10 w-px bg-zinc-900/[0.04] dark:bg-white/[0.035]" />
        <span className="pointer-events-none absolute inset-y-0 left-12 w-px bg-zinc-900/[0.035] dark:bg-white/[0.03]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ x: '100%' }}
        animate={{ x: doorsShut ? '0%' : '100%' }}
        transition={{
          duration: doorsShut ? DOOR_CLOSE_MS / 1000 : DOOR_OPEN_MS / 1000,
          ease: doorsShut ? DOOR_EASE : OPEN_EASE,
        }}
        className={[
          'fixed inset-y-0 right-0 z-10 w-1/2',
          'bg-[#f5f5f3] dark:bg-[#09090c]',
          'border-l border-zinc-900/12 dark:border-white/10',
          'shadow-[-16px_0_48px_rgba(0,0,0,0.18)] dark:shadow-[-20px_0_60px_rgba(0,0,0,0.85)]',
        ].join(' ')}
      >
        <span className="pointer-events-none absolute inset-y-0 left-10 w-px bg-zinc-900/[0.04] dark:bg-white/[0.035]" />
        <span className="pointer-events-none absolute inset-y-0 right-12 w-px bg-zinc-900/[0.035] dark:bg-white/[0.03]" />
      </motion.div>

      {/* Brief crisp light-seam flash right when the two doors meet in the middle */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scaleY: 0.4 }}
        animate={{
          opacity: seamFlash ? 0.85 : 0,
          scaleY: seamFlash ? 1 : 0.6,
        }}
        transition={{ duration: 0.22 }}
        style={{ backgroundColor: project.accent }}
        className="pointer-events-none fixed inset-y-0 left-1/2 z-20 w-[2px] -translate-x-1/2 blur-[1px]"
      />

      {/* =====================================================================
          DEEP-DIVE CONTENT STAGE (Rendered on top of shut doors)
         ===================================================================== */}
      {stageVisible && (
        <div className="relative z-30 flex h-full w-full flex-col justify-between overflow-y-auto px-5 py-6 text-[var(--text-primary)] sm:px-8 lg:overflow-hidden lg:py-8">
          {/* Top-right Close (✕) Button */}
          <motion.button
            type="button"
            onClick={handleClose}
            aria-label="Close project deep dive"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={
              showStage
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.82 }
            }
            whileHover={{ scale: 1.08, rotate: 90 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={[
              'fixed right-5 top-5 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full',
              'border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 text-[var(--text-primary)]',
              'shadow-md backdrop-blur-md transition-colors hover:border-zinc-400/60',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
            ].join(' ')}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </motion.button>

          {/* Top subtle project index label */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={showStage ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.26, delay: showStage ? 0.14 : 0 }}
            className="mx-auto hidden w-full max-w-[1380px] items-center justify-between lg:flex"
          >
            <span className="font-mono-code text-[11px] tracking-[0.2em] text-[var(--text-muted)]">
              PROJECT // {project.number} · {project.year}
            </span>
            <span className="font-mono-code mr-14 text-[10px] tracking-widest text-[var(--text-muted)]">
              PRESS ESC OR ✕ TO OPEN DOORS
            </span>
          </motion.div>

          {/* 3-COLUMN HORIZONTAL STAGE: Tech Stack (Left) | Hanging Video (Center) | Brief (Right) */}
          <div className="mx-auto my-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-8 pt-12 lg:grid-cols-[220px_minmax(0,1fr)_260px] lg:gap-10 lg:pt-2">
            {/* LEFT COLUMN: Technologies Used */}
            <motion.aside
              initial={{ opacity: 0, x: -30 }}
              animate={
                showStage
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -26 }
              }
              transition={{
                duration: showStage ? 0.52 : 0.28,
                delay: showStage ? 0.38 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="order-2 space-y-4 lg:order-1"
            >
              <div className="space-y-1">
                <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                  01 / Stack
                </span>
                <h3 className="text-sm font-semibold tracking-tight">
                  Technologies Used
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={
                      showStage
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 4 }
                    }
                    transition={{
                      duration: 0.32,
                      delay: showStage ? 0.44 + idx * 0.04 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 shadow-2xs"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                    <span className="font-mono-code text-[11px] font-medium text-[var(--text-primary)]">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.aside>

            {/* CENTER COLUMN: Enlarged Video Hanging by TWO Strings through TWO Top Punch-Holes! */}
            <div className="order-1 flex w-full justify-center lg:order-2">
              <motion.div
                initial={{ y: '-170%', rotate: 1.4 }}
                animate={
                  showStage
                    ? {
                        y: ['-170%', '2.2%', '-0.6%', '0%'],
                        rotate: [1.4, -0.75, 0.28, 0],
                      }
                    : { y: '-170%', rotate: -1.1 }
                }
                transition={
                  showStage
                    ? {
                        y: {
                          duration: 1.15,
                          delay: 0.08,
                          times: [0, 0.72, 0.89, 1],
                          ease: [[0.22, 1, 0.36, 1], 'easeInOut', 'easeOut'],
                        },
                        rotate: {
                          duration: 1.45,
                          delay: 0.1,
                          times: [0, 0.52, 0.8, 1],
                          ease: 'easeInOut',
                        },
                      }
                    : {
                        y: { duration: 0.44, ease: [0.45, 0, 0.65, 1] },
                        rotate: { duration: 0.36, ease: 'easeInOut' },
                      }
                }
                style={{ transformOrigin: '50% -180px' }}
                className="relative w-full max-w-[780px]"
              >
                {/* LEFT CEILING STRING — reaches straight up from inside the left hole to y = 0 */}
                <span
                  aria-hidden="true"
                  style={{ bottom: 'calc(100% - 14px)' }}
                  className="pointer-events-none absolute left-[14%] z-0 h-[105vh] w-[1.5px] -translate-x-1/2 bg-gradient-to-t from-zinc-700/80 via-zinc-500/55 to-zinc-400/35 dark:from-zinc-300/80 dark:via-zinc-400/45 dark:to-zinc-500/25"
                />

                {/* RIGHT CEILING STRING — reaches straight up from inside the right hole to y = 0 */}
                <span
                  aria-hidden="true"
                  style={{ bottom: 'calc(100% - 14px)' }}
                  className="pointer-events-none absolute right-[14%] z-0 h-[105vh] w-[1.5px] translate-x-1/2 bg-gradient-to-t from-zinc-700/80 via-zinc-500/55 to-zinc-400/35 dark:from-zinc-300/80 dark:via-zinc-400/45 dark:to-zinc-500/25"
                />

                {/* TIGHT-MARGIN HANGING VIDEO FRAME WITH TWO TOP PUNCH-HOLES */}
                <div
                  className={[
                    'relative z-10 rounded-xl border border-zinc-900/16 bg-[var(--bg-surface)] p-2 pt-7',
                    'shadow-[0_24px_60px_-18px_rgba(0,0,0,0.28),0_4px_12px_rgba(0,0,0,0.08)]',
                    'dark:border-white/14 dark:bg-black dark:shadow-none',
                  ].join(' ')}
                >
                  {/* Top-Left Punched Hole + Metallic Grommet + String Knot */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[14%] top-[8px] flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-[1.5px] border-zinc-500/70 bg-[#f5f5f3] shadow-inner dark:border-zinc-400/60 dark:bg-[#09090c]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-700 dark:bg-zinc-300" />
                  </span>

                  {/* Top-Right Punched Hole + Metallic Grommet + String Knot */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[14%] top-[8px] flex h-3.5 w-3.5 translate-x-1/2 items-center justify-center rounded-full border-[1.5px] border-zinc-500/70 bg-[#f5f5f3] shadow-inner dark:border-zinc-400/60 dark:bg-[#09090c]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-700 dark:bg-zinc-300" />
                  </span>

                  {/* Subtle tiny frame caption centered between both holes */}
                  <span className="font-mono-code pointer-events-none absolute left-1/2 top-[9px] -translate-x-1/2 text-[9px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                    {project.title}
                  </span>

                  {/* Tight-margin enlarged auto-playing video container */}
                  <div className="aspect-video w-full overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
                    <ProjectVideoSurface project={project} enlarged />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Personal Brief & Highlights */}
            <motion.aside
              initial={{ opacity: 0, x: 30 }}
              animate={
                showStage
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 26 }
              }
              transition={{
                duration: showStage ? 0.52 : 0.28,
                delay: showStage ? 0.42 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="order-3 space-y-4"
            >
              <div className="space-y-1">
                <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                  02 / Brief
                </span>
                <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {project.title}
                </h2>
                <p
                  style={{ color: project.accent }}
                  className="font-mono-code text-[11px]"
                >
                  {project.tagline}
                </p>
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                {project.brief}
              </p>

              <ul className="space-y-2 border-t border-[var(--border-hairline)] pt-3">
                {project.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs leading-snug text-[var(--text-secondary)]"
                  >
                    <span
                      style={{ backgroundColor: project.accent }}
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.aside>
          </div>

          {/* BOTTOM ACTION BAR: Live Link + GitHub */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={
              showStage ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            transition={{
              duration: showStage ? 0.46 : 0.24,
              delay: showStage ? 0.52 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto mt-8 flex items-center justify-center gap-3 pb-2 lg:mt-0"
          >
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className={[
                'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium shadow-sm',
                'bg-zinc-900 text-zinc-50 hover:bg-zinc-800',
                'dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white',
              ].join(' ')}
            >
              <span>Visit Live Project</span>
              <span aria-hidden="true">↗</span>
            </motion.a>

            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] shadow-sm transition-colors hover:border-zinc-400/60"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
              </svg>
              <span>GitHub Repo</span>
              <span aria-hidden="true">↗</span>
            </motion.a>
          </motion.div>
        </div>
      )}
    </div>,
    document.body
  );
}
