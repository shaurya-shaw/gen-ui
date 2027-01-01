import { motion } from 'framer-motion';
import type { PokerDomainCardData } from './pokerStackData';

interface PokerDomainCardProps {
  card: PokerDomainCardData;
  isDealt: boolean;
  flightSec: number;
  /** Compact inline layout for small mobile screens */
  compact?: boolean;
}

/**
 * Luxury minimal vertical Ace Poker Card with authentic front & patterned back faces.
 * Launches face-down out of the rotating dealer machine and flips cleanly FACE-UP
 * onto its compass slot so all domain skills are immediately readable.
 */
export function PokerDomainCard({
  card,
  isDealt,
  flightSec,
  compact = false,
}: PokerDomainCardProps) {
  const isCrimson = card.suitColor === 'crimson';
  const suitTextClass = isCrimson ? 'text-rose-600' : 'text-zinc-900';
  const accentChipClass = isCrimson
    ? 'border-rose-500/20 bg-rose-500/[0.06] text-rose-800'
    : 'border-zinc-900/12 bg-zinc-900/[0.04] text-zinc-800';

  if (compact) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 18, scale: 0.92, rotateY: 160 }}
        animate={
          isDealt
            ? { opacity: 1, y: 0, scale: 1, rotateY: 0 }
            : { opacity: 0, y: 14, scale: 0.9, rotateY: 160 }
        }
        transition={{
          duration: flightSec,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative flex w-full flex-col justify-between rounded-2xl border border-zinc-900/12 bg-white p-4 text-zinc-900 shadow-[0_10px_28px_-10px_rgba(0,0,0,0.28)] dark:border-white/20 dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-1.5 font-semibold ${suitTextClass}`}>
            <span className="font-mono-code text-sm">{card.rank}</span>
            <span className="text-base leading-none">{card.suit}</span>
            <span className="ml-1 text-sm tracking-tight text-zinc-900">
              {card.domain}
            </span>
          </div>
          <span className="font-mono-code text-[10px] text-zinc-500">
            {card.tagline}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {card.skills.map((skill) => (
            <span
              key={skill}
              className={`font-mono-code rounded-md border px-2 py-0.5 text-[10.5px] font-medium ${accentChipClass}`}
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.article>
    );
  }

  return (
    <motion.div
      initial={false}
      animate={
        isDealt
          ? {
              x: card.offsetX,
              y: card.offsetY,
              scale: 1,
              opacity: 1,
              rotateZ: card.restRotate,
              rotateY: 0,
            }
          : {
              x: 0,
              y: 0,
              scale: 0.34,
              opacity: 0,
              rotateZ: card.aimAngle,
              rotateY: 180,
            }
      }
      whileHover={
        isDealt
          ? {
              y: card.offsetY - 7,
              scale: 1.045,
              rotateZ: 0,
              zIndex: 40,
            }
          : undefined
      }
      transition={{
        x: { duration: flightSec, ease: [0.22, 1, 0.36, 1] },
        y: { duration: flightSec, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: flightSec * 0.85, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: Math.min(0.18, flightSec * 0.35) },
        rotateZ: { duration: flightSec, ease: [0.22, 1, 0.36, 1] },
        rotateY: {
          duration: flightSec * 0.95,
          delay: isDealt ? flightSec * 0.08 : 0,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      style={{
        transformStyle: 'preserve-3d',
        pointerEvents: isDealt ? 'auto' : 'none',
      }}
      className="absolute z-20 h-[238px] w-[198px]"
    >
      {/* FRONT FACE (0° — crisp classic white poker card in both Light & Dark mode!) */}
      <div
        style={{ backfaceVisibility: 'hidden' }}
        className={[
          'absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl p-3.5',
          'border border-zinc-900/14 bg-white text-zinc-900',
          'shadow-[0_14px_34px_-12px_rgba(0,0,0,0.22),0_2px_6px_rgba(0,0,0,0.06)]',
          'dark:border-white/25 dark:shadow-[0_18px_42px_-10px_rgba(0,0,0,0.92),0_0_0_1px_rgba(255,255,255,0.08)]',
        ].join(' ')}
      >
        {/* Subtle luxury inner playing-card frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[6px] rounded-xl border border-zinc-900/[0.07]"
        />

        {/* Faint centered suit watermark */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[110px] leading-none opacity-[0.045] ${suitTextClass}`}
        >
          {card.suit}
        </span>

        {/* Top-left poker index (A + suit) + Domain title */}
        <div className="relative z-10 flex items-start justify-between">
          <div className={`flex flex-col items-center leading-none ${suitTextClass}`}>
            <span className="font-mono-code text-sm font-bold">{card.rank}</span>
            <span className="mt-0.5 text-sm">{card.suit}</span>
          </div>

          <div className="text-right">
            <h3 className="text-sm font-semibold tracking-tight text-zinc-900">
              {card.domain}
            </h3>
            <span className="font-mono-code block text-[9px] text-zinc-500">
              {card.skills.length} tools
            </span>
          </div>
        </div>

        {/* Center Domain Skills Grid */}
        <div className="relative z-10 my-auto flex flex-wrap justify-center gap-1.5 py-2">
          {card.skills.map((skill) => (
            <span
              key={skill}
              className={`font-mono-code rounded-md border px-2 py-0.5 text-[10px] font-medium leading-tight ${accentChipClass}`}
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Bottom tagline + inverted bottom-right poker index */}
        <div className="relative z-10 flex items-end justify-between">
          <span className="font-mono-code text-[9px] tracking-wide text-zinc-500">
            {card.tagline}
          </span>

          <div
            className={`flex rotate-180 flex-col items-center leading-none ${suitTextClass}`}
          >
            <span className="font-mono-code text-sm font-bold">{card.rank}</span>
            <span className="mt-0.5 text-sm">{card.suit}</span>
          </div>
        </div>
      </div>

      {/* BACK FACE (180° — brief ornate playing-card back seen as card ejects & flips face-up!) */}
      <div
        style={{
          transform: 'rotateY(180deg)',
          backfaceVisibility: 'hidden',
        }}
        className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-2xl border-2 border-white bg-gradient-to-br from-zinc-900 via-indigo-950 to-zinc-950 p-2.5 shadow-xl dark:border-zinc-700"
      >
        <div
          className="flex h-full w-full items-center justify-center rounded-xl border border-amber-400/40"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, rgba(251,191,36,0.08) 0px, rgba(251,191,36,0.08) 2px, transparent 2px, transparent 8px)',
          }}
        >
          <span className="font-mono-code text-lg text-amber-300/80">
            {card.suit}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
