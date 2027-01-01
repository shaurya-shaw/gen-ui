import { useState } from "react";
import { motion } from "framer-motion";
import { CatBucketToggle } from "./CatBucketToggle";
import { DEFAULT_CAT_POUR_DURATION_MS } from "./catBucketMotion";

type ShelfAlign = "left" | "center" | "right";

const ALIGNMENTS: { id: ShelfAlign; label: string }[] = [
  { id: "left", label: "Left" },
  { id: "center", label: "Center" },
  { id: "right", label: "Right" },
];

const SIZES = ["sm", "md", "lg"] as const;

export function CatBucketDemo() {
  const [align, setAlign] = useState<ShelfAlign>("center");
  const [size, setSize] = useState<"sm" | "md" | "lg">("lg");
  const [durationMs, setDurationMs] = useState(DEFAULT_CAT_POUR_DURATION_MS);
  const [showSpeech, setShowSpeech] = useState(true);

  const alignClass =
    align === "left"
      ? "items-start"
      : align === "right"
        ? "items-end"
        : "items-center";

  return (
    <div className="flex flex-col gap-10">
      {/* Heading */}
      <section className="space-y-3">
        <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-amber-500 dark:text-violet-400">
          Component 05 · Boss-Level Micro-Interaction
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Pixel Cat &amp; Paint Bucket Toggle
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Hover and watch the pixel cat eye the paint bucket and lift its paw.
          Click to gently boop it — the bucket topples sideways onto the ledge
          first, pauses a beat, then spills paint straight down from its
          sideways mouth to splash and flood upward across the screen.
        </p>
      </section>

      {/* Elevated Cat Ledge Stage */}
      <section
        className={[
          "relative flex flex-col justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-8 pb-12 pt-16 shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
          alignClass,
        ].join(" ")}
      >
        <span className="font-mono-code pointer-events-none absolute left-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          BOOP → TOPPLE 90° → POUR → FLOOD
        </span>
        <span className="font-mono-code pointer-events-none absolute right-4 top-4 text-[10px] tracking-widest text-[var(--text-muted)]">
          POUR: {durationMs}MS
        </span>

        <div className="relative z-10 mt-3">
          <CatBucketToggle
            size={size}
            durationMs={durationMs}
            showSpeech={showSpeech}
            showHint
          />
        </div>
      </section>

      {/* Controls */}
      <section className="grid gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-3">
        {/* Shelf Position */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Pour Position
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {ALIGNMENTS.map((item) => {
              const active = align === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAlign(item.id)}
                  className={[
                    "relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {active && (
                    <motion.span
                      layoutId="cat-align-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sprite Size */}
        <div className="space-y-2">
          <label className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Cat Size
          </label>
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {SIZES.map((s) => {
              const active = size === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={[
                    "relative cursor-pointer rounded-full px-3 py-1 font-mono-code text-xs uppercase transition-colors",
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {active && (
                    <motion.span
                      layoutId="cat-size-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-surface)] shadow-xs ring-1 ring-[var(--border-hairline)]"
                    />
                  )}
                  <span className="relative z-10">{s}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Speed slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="cat-speed"
              className="font-mono-code block text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
            >
              Pour Speed
            </label>
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-[11px] text-[var(--text-secondary)]">
                {(durationMs / 1000).toFixed(2)}s
              </span>
              <button
                type="button"
                onClick={() => setShowSpeech((v) => !v)}
                className="cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                Speech: {showSpeech ? "On" : "Off"}
              </button>
            </div>
          </div>
          <input
            id="cat-speed"
            type="range"
            min={850}
            max={2400}
            step={50}
            value={durationMs}
            onChange={(e) => setDurationMs(Number(e.target.value))}
            className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-subtle)] accent-amber-500 dark:accent-violet-400"
          />
          <div className="flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
            <span>Snappy (0.85s)</span>
            <span>Dramatic (2.4s)</span>
          </div>
        </div>
      </section>

      {/* Bottom sample cards */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            TIMED BEAT
          </span>
          <p className="mt-3 text-sm font-medium">
            Topple sideways first → beat → paint pours out
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            The cat gives a gentle tap so the bucket tips 90° onto its side
            right on the shelf. Only once it settles sideways does the paint
            ooze out of the mouth, pour straight down to the floor, and flood
            upward to fill the page.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            USAGE
          </span>
          <pre className="font-mono-code mt-3 overflow-x-auto rounded-lg bg-[var(--bg-subtle)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {`<CatBucketToggle
  size="${size}"
  durationMs={${durationMs}}
  showHint
/>`}
          </pre>
        </div>
      </section>
    </div>
  );
}
