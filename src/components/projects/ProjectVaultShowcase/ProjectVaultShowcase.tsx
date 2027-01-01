import { useState } from 'react';
import { SAMPLE_PROJECTS, type ProjectItem } from './projectVaultData';
import { ProjectVaultCard } from './ProjectVaultCard';
import { ProjectDeepDiveDoors } from './ProjectDeepDiveDoors';

export interface ProjectVaultShowcaseProps {
  projects?: ProjectItem[];
  className?: string;
}

/**
 * Self-contained Projects Showcase:
 * Mid-size auto-playing video cards that expand on hover, paired with the
 * full-screen sliding architectural doors + hanging twin-string video deep dive.
 */
export function ProjectVaultShowcase({
  projects = SAMPLE_PROJECTS,
  className = '',
}: ProjectVaultShowcaseProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <div className={['w-full', className].join(' ')}>
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-9">
        {projects.map((project) => (
          <ProjectVaultCard
            key={project.id}
            project={project}
            onDiveDeeper={setActiveProject}
          />
        ))}
      </div>

      {/* Full-screen sliding doors + hanging video portal */}
      <ProjectDeepDiveDoors
        project={activeProject}
        onCloseComplete={() => setActiveProject(null)}
      />
    </div>
  );
}
