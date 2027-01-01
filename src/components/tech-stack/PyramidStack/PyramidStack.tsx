import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  buildPyramidRows,
  PYRAMID_SKILLS,
  type PyramidSkill,
} from './pyramidSkillsData';
import { EgyptianStickman, type DanceTempo } from './EgyptianStickman';

export type DanceTriggerMode = 'always' | 'hover';

export interface PyramidStackProps {
  /** Custom skill list (defaults to the 15-icon developer stack) */
  skills?: PyramidSkill[];
  /** Number of pyramid rows: 4 rows (10 icons) or 5 rows (15 icons) */
  rows?: 4 | 5;
  /** Whether stickmen dance continuously or only while hovering the pyramid */
  danceTrigger?: DanceTriggerMode;
  /** Dance groove speed */
  tempo?: DanceTempo;
  /** Number of Egyptian stickmen on EACH side of the pyramid (1 = duo, 2 = chorus) */
  dancersPerSide?: 1 | 2;
  className?: string;
}

/**
 * Pyramid Tech Stack with Flanking Dancing Stickman Egyptians.
 * Tech icons stack like pyramid stones (1, 2, 3, 4[, 5]) with tactile hover lift,
 * brand glow, and click inspection — flanked on both sides by articulated Framer Motion
 * Egyptian stickmen dancing the classic Egyptian groove.
 */
export function PyramidStack({
  skills = PYRAMID_SKILLS,
  rows = 5,
  danceTrigger = 'always',
  tempo = 'groovy',
  dancersPerSide = 1,
  className = '',
}: PyramidStackProps) {
  const [hoveredSkill, setHoveredSkill] = useState<PyramidSkill | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<PyramidSkill | null>(null);
  const [isStageHovered, setIsStageHovered] = useState(false);

  const pyramidRows = useMemo(
    () => buildPyramidRows(skills, rows),
    [rows, skills]
  );

  const isDancing = danceTrigger === 'always' || isStageHovered;
  const isHyped = hoveredSkill !== null;
  const activeInspect = hoveredSkill ?? selectedSkill;

  return (
    <div
      onPointerEnter={() => setIsStageHovered(true)}
      onPointerLeave={() => {
        setIsStageHovered(false);
        setHoveredSkill(null);
      }}
      className={[
        'relative flex w-full flex-col items-center justify-center',
        className,
      ].join(' ')}
    >
      {/* Main Scene: Left Dancers + Tech Pyramid + Right Dancers aligned on the desert ground line */}
      <div className="relative flex w-full items-end justify-center gap-2 sm:gap-6 md:gap-10">
        {/* LEFT EGYPTIAN STICKMAN DANCER(S) */}
        <div className="hidden items-end sm:flex">
          {dancersPerSide === 2 && (
            <EgyptianStickman
              side="left"
              dancing={isDancing}
              hyped={isHyped}
              tempo={tempo}
              delayOffset={0.18}
              className="-mr-5 scale-[0.82] opacity-80"
            />
          )}
          <EgyptianStickman
            side="left"
            dancing={isDancing}
            hyped={isHyped}
            tempo={tempo}
          />
        </div>

        {/* CENTER: PYRAMID OF TECH ICONS */}
        <div className="relative z-10 flex flex-col items-center gap-2 pb-2">
          {/* Subtle golden capstone glow behind pyramid apex */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 h-32 w-40 rounded-full bg-amber-400/15 blur-2xl dark:bg-amber-500/12"
          />

          {pyramidRows.map((rowItems, rowIdx) => (
            <div
              key={`row-${rowIdx}`}
              className="flex items-center justify-center gap-2"
            >
              {rowItems.map((skill, colIdx) => {
                const isHovered = hoveredSkill?.id === skill.id;
                const isSelected = selectedSkill?.id === skill.id;

                return (
                  <div key={skill.id} className="relative">
                    {/* Crisp floating tooltip above hovered brick */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 5, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 3, scale: 0.92 }}
                          transition={{ duration: 0.14 }}
                          className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 shadow-md"
                        >
                          <span className="font-mono-code text-[10px] font-medium text-[var(--text-primary)]">
                            {skill.name}
                          </span>
                          <span className="font-mono-code ml-1.5 text-[9px] text-[var(--text-muted)]">
                            {skill.category}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Individual Pyramid Stone Skill Block */}
                    <motion.button
                      type="button"
                      onPointerEnter={() => setHoveredSkill(skill)}
                      onPointerLeave={() =>
                        setHoveredSkill((curr) =>
                          curr?.id === skill.id ? null : curr
                        )
                      }
                      onFocus={() => setHoveredSkill(skill)}
                      onBlur={() => setHoveredSkill(null)}
                      onClick={() =>
                        setSelectedSkill((curr) =>
                          curr?.id === skill.id ? null : skill
                        )
                      }
                      aria-label={`${skill.name} — ${skill.category}`}
                      aria-pressed={isSelected}
                      initial={{ opacity: 0, y: 12, scale: 0.92 }}
                      animate={{
                        opacity: 1,
                        y: isHovered ? -5 : 0,
                        scale: isHovered ? 1.09 : isSelected ? 1.04 : 1,
                      }}
                      whileTap={{ scale: 0.93, y: 1 }}
                      transition={{
                        opacity: {
                          duration: 0.28,
                          delay: (rowIdx * 0.05) + colIdx * 0.025,
                        },
                        y: { type: 'spring', stiffness: 420, damping: 22 },
                        scale: { type: 'spring', stiffness: 420, damping: 22 },
                      }}
                      style={{
                        backgroundColor: skill.bg,
                        boxShadow:
                          isHovered || isSelected
                            ? `0 10px 24px -6px ${skill.glow}, 0 0 0 1.5px rgba(251, 191, 36, 0.75)`
                            : '0 2px 6px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
                      }}
                      className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl transition-shadow sm:h-13 sm:w-13 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                    >
                      {skill.icon}
                    </motion.button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* RIGHT EGYPTIAN STICKMAN DANCER(S) — mirrored cleanly facing the pyramid */}
        <div className="hidden items-end sm:flex">
          <EgyptianStickman
            side="right"
            dancing={isDancing}
            hyped={isHyped}
            tempo={tempo}
            delayOffset={0.12}
          />
          {dancersPerSide === 2 && (
            <EgyptianStickman
              side="right"
              dancing={isDancing}
              hyped={isHyped}
              tempo={tempo}
              delayOffset={0.3}
              className="-ml-5 scale-[0.82] opacity-80"
            />
          )}
        </div>
      </div>

      {/* Desert ground hairline uniting the pyramid & both dancing stickmen */}
      <div
        aria-hidden="true"
        className="h-px w-full max-w-2xl bg-gradient-to-r from-transparent via-amber-500/35 to-transparent dark:via-amber-400/25"
      />

      {/* Compact mobile dancers row on very narrow viewports */}
      <div className="mt-2 flex items-center justify-center gap-8 sm:hidden">
        <EgyptianStickman
          side="left"
          dancing={isDancing}
          hyped={isHyped}
          tempo={tempo}
          className="scale-75"
        />
        <EgyptianStickman
          side="right"
          dancing={isDancing}
          hyped={isHyped}
          tempo={tempo}
          delayOffset={0.15}
          className="scale-75"
        />
      </div>

      {/* Live selected/hovered skill readout bar below the pyramid */}
      <div className="mt-5 flex min-h-8 items-center justify-center">
        <AnimatePresence mode="wait">
          {activeInspect ? (
            <motion.div
              key={activeInspect.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-1"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeInspect.glow.replace(/[\d.]+\)$/, '1)') }}
              />
              <span className="font-mono-code text-[11px] font-medium text-[var(--text-primary)]">
                {activeInspect.name}
              </span>
              <span className="text-xs text-[var(--text-muted)]">·</span>
              <span className="text-xs text-[var(--text-secondary)]">
                {activeInspect.note}
              </span>
            </motion.div>
          ) : (
            <motion.p
              key="idle-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-mono-code text-[11px] text-[var(--text-muted)]"
            >
              {danceTrigger === 'hover'
                ? 'Hover the pyramid to wake the Egyptian dancers · click any block to inspect'
                : 'Hover any stone to hype the dancers · click to pin details'}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
