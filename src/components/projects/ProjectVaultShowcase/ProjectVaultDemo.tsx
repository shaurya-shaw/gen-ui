import { ProjectVaultShowcase } from './ProjectVaultShowcase';

export function ProjectVaultDemo() {
  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="space-y-3">
        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-indigo-500 dark:text-violet-400">
          Part 05 · Component 01 · Projects Section
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Project Vault Showcase
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Spacious vertically stacked project cards with large auto-playing
          previews that expand smoothly on hover. Click{' '}
          <strong className="font-medium text-[var(--text-primary)]">
            Dive Deeper
          </strong>{' '}
          on any card to shut both architectural sliding doors across the screen,
          drop the enlarged video on twin ceiling strings with technologies on the
          left and your brief on the right, then hit <strong>✕</strong> (or{' '}
          <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-code text-[10px]">
            Esc
          </kbd>
          ) to retract and reopen the doors.
        </p>
      </section>

      {/* Interactive Project Cards Grid */}
      <ProjectVaultShowcase />

      {/* Drop-in real video hint */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          SWAP IN REAL .MP4 VIDEOS
        </span>
        <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`<ProjectVaultShowcase
  projects={[
    {
      ...project,
      videoSrc: '/videos/agentflow-demo.mp4', // auto-plays & loops muted
    },
  ]}
/>`}
        </pre>
      </section>
    </div>
  );
}
