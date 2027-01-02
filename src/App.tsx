import { useState, type ComponentType } from 'react';
import { motion } from 'framer-motion';
import {
  CatBucketDemo,
  CatBucketToggle,
  PaintBurstDemo,
  PaintBurstToggle,
  RealityBleedDemo,
  RealityBleedToggle,
  RevolutionThemeDemo,
  RevolutionThemeToggle,
  ScreenTearDemo,
  ScreenTearToggle,
} from './components/theme-toggle';
import {
  CatFlipNavbarDemo,
  HangingBubbleNavDemo,
  RopeScrollNavbarDemo,
  SweepNavbarDemo,
} from './components/navbar';
import { PokerDealerDemo, PyramidStackDemo } from './components/tech-stack';
import { PixelBenchFisherDemo, WallSignboardsDemo } from './components/miscellaneous';
import { ProjectVaultDemo } from './components/projects';

type PartId =
  | 'theme-toggle'
  | 'navbar'
  | 'tech-stack'
  | 'miscellaneous'
  | 'projects';

interface LabEntry {
  id: string;
  part: PartId;
  number: string;
  name: string;
  Demo: ComponentType;
}

const LAB_PARTS: { id: PartId; label: string; tag: string }[] = [
  { id: 'theme-toggle', label: 'Theme Toggles', tag: 'PART 01' },
  { id: 'navbar', label: 'Navbars', tag: 'PART 02' },
  { id: 'tech-stack', label: 'Tech Stack', tag: 'PART 03' },
  { id: 'miscellaneous', label: 'Misc', tag: 'PART 04' },
  { id: 'projects', label: 'Projects', tag: 'PART 05' },
];

/**
 * Component Lab Registry — organized by Part, with every component isolated in its own folder.
 */
const LAB_COMPONENTS: LabEntry[] = [
  {
    id: 'reality-bleed-toggle',
    part: 'theme-toggle',
    number: '01',
    name: 'Reality-Bleed',
    Demo: RealityBleedDemo,
  },
  {
    id: 'revolution-theme-toggle',
    part: 'theme-toggle',
    number: '02',
    name: 'Semicircle Cloud',
    Demo: RevolutionThemeDemo,
  },
  {
    id: 'paint-burst-toggle',
    part: 'theme-toggle',
    number: '03',
    name: 'Paint Burst',
    Demo: PaintBurstDemo,
  },
  {
    id: 'screen-tear-toggle',
    part: 'theme-toggle',
    number: '04',
    name: 'Screen Tear',
    Demo: ScreenTearDemo,
  },
  {
    id: 'cat-bucket-toggle',
    part: 'theme-toggle',
    number: '05',
    name: 'Cat Bucket',
    Demo: CatBucketDemo,
  },
  {
    id: 'sweep-navbar',
    part: 'navbar',
    number: '01',
    name: 'Sweep Navbar',
    Demo: SweepNavbarDemo,
  },
  {
    id: 'hanging-bubble-nav',
    part: 'navbar',
    number: '02',
    name: 'Hanging Bubbles',
    Demo: HangingBubbleNavDemo,
  },
  {
    id: 'cat-flip-navbar',
    part: 'navbar',
    number: '03',
    name: 'Cat Flip',
    Demo: CatFlipNavbarDemo,
  },
  {
    id: 'rope-scroll-navbar',
    part: 'navbar',
    number: '04',
    name: 'Rope Scroll',
    Demo: RopeScrollNavbarDemo,
  },
  {
    id: 'pyramid-stack',
    part: 'tech-stack',
    number: '01',
    name: 'Pyramid Stack',
    Demo: PyramidStackDemo,
  },
  {
    id: 'poker-dealer-stack',
    part: 'tech-stack',
    number: '02',
    name: 'Poker Dealer',
    Demo: PokerDealerDemo,
  },
  {
    id: 'wall-signboards',
    part: 'miscellaneous',
    number: '01',
    name: 'Wall Signboards',
    Demo: WallSignboardsDemo,
  },
  {
    id: 'pixel-bench-fisher',
    part: 'miscellaneous',
    number: '02',
    name: 'Bench Fisher',
    Demo: PixelBenchFisherDemo,
  },
  {
    id: 'project-vault',
    part: 'projects',
    number: '01',
    name: 'Project Vault',
    Demo: ProjectVaultDemo,
  },
];

export default function App() {
  const [activePart, setActivePart] = useState<PartId>('navbar');
  const [activeId, setActiveId] = useState('rope-scroll-navbar');

  const partItems = LAB_COMPONENTS.filter((c) => c.part === activePart);
  const current = partItems.find((c) => c.id === activeId) ?? partItems[0];
  const ActiveDemo = current.Demo;

  const handleSelectPart = (part: PartId) => {
    setActivePart(part);
    const first = LAB_COMPONENTS.find((c) => c.part === part);
    if (first) setActiveId(first.id);
  };

  return (
    <div className="bg-dot-matrix relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Shared Component Lab Header */}
      <header className="mx-auto flex max-w-4xl flex-col gap-3 px-6 py-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-indigo-500 dark:bg-violet-400" />
            <span className="font-mono-code text-xs tracking-wider text-[var(--text-secondary)]">
              COMPONENT LAB
            </span>

            {/* Part Switcher */}
            <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5">
              {LAB_PARTS.map((p) => {
                const isSelected = p.id === activePart;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectPart(p.id)}
                    className={[
                      'relative cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors',
                      isSelected
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                    ].join(' ')}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="lab-part-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--bg-subtle)] ring-1 ring-[var(--border-hairline)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span className="font-mono-code text-[9px] text-[var(--text-muted)]">
                        {p.tag}
                      </span>
                      <span>{p.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Corner theme toggle */}
          {current.id === 'cat-bucket-toggle' ? (
            <CatBucketToggle size="sm" />
          ) : current.id === 'screen-tear-toggle' ? (
            <ScreenTearToggle size="sm" showLabel={false} />
          ) : current.id === 'paint-burst-toggle' ? (
            <PaintBurstToggle size="sm" showLabel={false} />
          ) : current.id === 'revolution-theme-toggle' ? (
            <RevolutionThemeToggle size="sm" showLabel={false} />
          ) : (
            <RealityBleedToggle size="sm" showLabel={false} />
          )}
        </div>

        {/* Component Switcher within Active Part */}
        <nav
          aria-label="Component switcher"
          className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
        >
          {partItems.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={[
                  'relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                {active && (
                  <motion.span
                    layoutId="lab-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--bg-subtle)] ring-1 ring-[var(--border-hairline)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    {item.number}
                  </span>
                  <span>{item.name}</span>
                </span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-20 pt-4">
        <ActiveDemo />
      </main>
    </div>
  );
}
