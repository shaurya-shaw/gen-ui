import { motion } from 'framer-motion';
import type { ProjectItem } from './projectVaultData';
import { ProjectVideoSurface } from './ProjectVideoSurface';

interface ProjectVaultCardProps {
  project: ProjectItem;
  onDiveDeeper: (project: ProjectItem) => void;
}

/**
 * Generous Vertically-Stacked Project Card:
 * - Large auto-playing 16:9 video preview on top
 * - Clean project overview below
 * - 3 action buttons at bottom: Dive Deeper, Live Link, GitHub
 * - Smooth spring expansion on hover
 */
export function ProjectVaultCard({
  project,
  onDiveDeeper,
}: ProjectVaultCardProps) {
  return (
    <motion.article
      whileHover={{ scale: 1.022, y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={[
        'group relative flex flex-col overflow-hidden rounded-2xl',
        'border border-[var(--border-hairline)] bg-[var(--bg-surface)]',
        'shadow-[0_4px_18px_rgba(0,0,0,0.05)] transition-[box-shadow,border-color] duration-300',
        'hover:shadow-[0_24px_56px_-18px_rgba(0,0,0,0.2)]',
        'dark:border-white/[0.1] dark:bg-black dark:shadow-none',
        'dark:hover:border-white/[0.22] dark:hover:shadow-none',
      ].join(' ')}
    >
      {/* Top Large Auto-Playing Video Preview */}
      <div className="relative aspect-video max-h-[48vh] min-h-[220px] w-full overflow-hidden border-b border-[var(--border-hairline)]">
        <ProjectVideoSurface project={project} />
        <span className="font-mono-code pointer-events-none absolute bottom-3 left-3 rounded-md border border-white/15 bg-black/60 px-2.5 py-0.5 text-[11px] text-zinc-200 backdrop-blur-xs">
          {project.number} · {project.year}
        </span>
      </div>

      {/* Spacious Text Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:px-6 sm:py-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
                {project.title}
              </h3>
            </div>
            <span
              style={{ color: project.accent }}
              className="font-mono-code text-xs"
            >
              {project.tagline}
            </span>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>
        </div>

        {/* Bottom Row: 3 Buttons — Dive Deeper, Live Link, GitHub */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          {/* 1. Dive Deeper (triggers the sliding architectural doors & hanging showcase) */}
          <motion.button
            type="button"
            onClick={() => onDiveDeeper(project)}
            whileTap={{ scale: 0.96 }}
            className={[
              'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium',
              'bg-zinc-900 text-zinc-50 transition-colors hover:bg-zinc-800',
              'dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
            ].join(' ')}
          >
            <span>Dive Deeper</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </motion.button>

          <div className="flex items-center gap-2.5">
            {/* 2. Live Link */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open ${project.title} live site`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-zinc-400/50 hover:bg-[var(--bg-surface)] dark:border-white/12 dark:bg-black dark:hover:border-white/25 dark:hover:bg-zinc-950"
            >
              <span>Live Link</span>
              <span aria-hidden="true" className="text-xs opacity-75">
                ↗
              </span>
            </a>

            {/* 3. GitHub */}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open ${project.title} on GitHub`}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-zinc-400/50 hover:bg-[var(--bg-surface)] dark:border-white/12 dark:bg-black dark:hover:border-white/25 dark:hover:bg-zinc-950"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
