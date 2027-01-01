import { motion } from 'framer-motion';
import type { ProjectItem } from './projectVaultData';

interface ProjectVideoSurfaceProps {
  project: ProjectItem;
  /** Enlarged showcase mode renders slightly richer detail */
  enlarged?: boolean;
  className?: string;
}

/**
 * Renders a real auto-playing muted looping <video> when `project.videoSrc` is provided,
 * and falls back to a crisp, auto-playing live animated UI reel unique to each project
 * so the showcase looks genuinely alive right out of the box.
 */
export function ProjectVideoSurface({
  project,
  enlarged = false,
  className = '',
}: ProjectVideoSurfaceProps) {
  if (project.videoSrc) {
    return (
      <div
        className={[
          'relative h-full w-full overflow-hidden bg-black',
          className,
        ].join(' ')}
      >
        <video
          src={project.videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={[
        'relative h-full w-full overflow-hidden bg-black text-zinc-100 select-none',
        className,
      ].join(' ')}
    >
      {/* Minimal top window bar + LIVE AUTOPLAY indicator */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] bg-black px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span
              style={{ backgroundColor: project.accent }}
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
            />
            <span
              style={{ backgroundColor: project.accent }}
              className="relative inline-flex h-2 w-2 rounded-full"
            />
          </span>
          <span className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-400">
            {enlarged ? 'PREVIEW REEL · 60FPS' : 'AUTOPLAY'}
          </span>
        </div>
      </div>

      {/* Live animated preview scene per project */}
      <div className="relative flex h-[calc(100%-34px)] w-full items-center justify-center p-4 sm:p-6">
        {project.previewKind === 'agentflow' && (
          <AgentFlowReel accent={project.accent} enlarged={enlarged} />
        )}
        {project.previewKind === 'vectordocs' && (
          <VectorDocsReel accent={project.accent} enlarged={enlarged} />
        )}
        {project.previewKind === 'motionlab' && (
          <MotionLabReel accent={project.accent} enlarged={enlarged} />
        )}
      </div>
    </div>
  );
}

function AgentFlowReel({
  accent,
  enlarged,
}: {
  accent: string;
  enlarged: boolean;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 320 150"
        fill="none"
        className={
          enlarged
            ? 'h-full max-h-[340px] w-full max-w-[640px]'
            : 'h-full max-h-[300px] w-full max-w-[580px]'
        }
        aria-hidden="true"
      >
        {/* Connecting edges */}
        <path
          d="M 68 75 C 102 75 102 42 138 42"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        <path
          d="M 68 75 C 102 75 102 108 138 108"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        <path
          d="M 196 42 C 228 42 228 75 252 75"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        <path
          d="M 196 108 C 228 108 228 75 252 75"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />

        {/* Animated data packets flowing across graph */}
        <motion.circle
          r="3.2"
          fill={accent}
          animate={{
            cx: [68, 102, 138, 196, 228, 252],
            cy: [75, 58, 42, 42, 58, 75],
            opacity: [0, 1, 1, 1, 1, 0],
          }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          r="3"
          fill="#38bdf8"
          animate={{
            cx: [68, 102, 138, 196, 228, 252],
            cy: [75, 92, 108, 108, 92, 75],
            opacity: [0, 1, 1, 1, 1, 0],
          }}
          transition={{
            duration: 2.6,
            delay: 0.7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Nodes */}
        {[
          { x: 14, y: 58, label: 'ROUTER', sub: 'input' },
          { x: 138, y: 25, label: 'PLANNER', sub: 'graph' },
          { x: 138, y: 91, label: 'VECTOR', sub: 'memory' },
          { x: 252, y: 58, label: 'STREAM', sub: 'output' },
        ].map((node, idx) => (
          <motion.g
            key={node.label}
            animate={{ y: [0, -2, 0] }}
            transition={{
              duration: 2.4,
              delay: idx * 0.35,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <rect
              x={node.x}
              y={node.y}
              width="58"
              height="34"
              rx="8"
              fill="#14141c"
              stroke={idx === 1 ? accent : 'rgba(255,255,255,0.16)'}
              strokeWidth="1.2"
            />
            <text
              x={node.x + 29}
              y={node.y + 15}
              textAnchor="middle"
              fill="#f4f4f5"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              {node.label}
            </text>
            <text
              x={node.x + 29}
              y={node.y + 25}
              textAnchor="middle"
              fill="#71717a"
              fontSize="6.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {node.sub}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

function VectorDocsReel({
  accent,
  enlarged,
}: {
  accent: string;
  enlarged: boolean;
}) {
  return (
    <div
      className={[
        'flex w-full flex-col',
        enlarged ? 'max-w-xl gap-3.5' : 'max-w-md gap-2.5',
      ].join(' ')}
    >
      {/* Animated query bar */}
      <div
        className={[
          'flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04]',
          enlarged ? 'px-4 py-3' : 'px-3.5 py-2',
        ].join(' ')}
      >
        <span className="font-mono-code text-xs text-zinc-300">
          semantic_search(&quot;hybrid rag&quot;)
        </span>
        <motion.span
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          style={{ backgroundColor: accent }}
          className="h-3.5 w-1.5 rounded-xs"
        />
      </div>

      {/* Live ranked retrieval rows */}
      {[
        { title: 'architecture.md', score: '0.96', w: '92%' },
        { title: 'embeddings_pipeline.py', score: '0.91', w: '78%' },
        { title: 'reranker_config.ts', score: '0.84', w: '64%' },
      ].map((row, idx) => (
        <motion.div
          key={row.title}
          animate={{
            borderColor: [
              'rgba(255,255,255,0.08)',
              idx === 0 ? `${accent}88` : 'rgba(255,255,255,0.2)',
              'rgba(255,255,255,0.08)',
            ],
          }}
          transition={{
            duration: 2.8,
            delay: idx * 0.45,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={[
            'rounded-xl border bg-white/[0.025]',
            enlarged ? 'px-4 py-3' : 'px-3.5 py-2',
          ].join(' ')}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-xs text-zinc-200">
              {row.title}
            </span>
            <span
              style={{ color: accent }}
              className="font-mono-code text-xs font-semibold"
            >
              {row.score}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={{ width: ['20%', row.w, '20%'] }}
              transition={{
                duration: 3.4,
                delay: idx * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ backgroundColor: accent }}
              className="h-full rounded-full"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function MotionLabReel({
  accent,
  enlarged,
}: {
  accent: string;
  enlarged: boolean;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-6 sm:gap-8">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, i === 1 ? -18 : 14, 0],
            rotate: [0, i === 0 ? -8 : i === 2 ? 8 : 0, 0],
            scale: [1, i === 1 ? 1.12 : 0.96, 1],
          }}
          transition={{
            duration: 2.6,
            delay: i * 0.25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            borderColor: i === 1 ? `${accent}88` : 'rgba(255,255,255,0.14)',
            boxShadow: i === 1 ? `0 0 32px -4px ${accent}55` : undefined,
          }}
          className={[
            'flex flex-col items-center justify-center rounded-2xl border bg-white/[0.04]',
            enlarged ? 'h-32 w-32 sm:h-36 sm:w-36' : 'h-24 w-24 sm:h-32 sm:w-32',
          ].join(' ')}
        >
          <span
            style={{ backgroundColor: i === 1 ? accent : '#a1a1aa' }}
            className="h-3.5 w-3.5 rounded-full"
          />
          <span className="font-mono-code mt-3 text-[11px] text-zinc-400">
            0{i + 1}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
