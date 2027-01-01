import { motion, type MotionValue } from 'framer-motion';

export type DealerMachineStatus = 'ready' | 'dealing' | 'dealt' | 'recalling';

interface CardDealerMachineProps {
  /** Live rotation angle (deg CW): 0 = South, 90 = West, 180 = North, 270 = East */
  rotateDeg: MotionValue<number>;
  /** Number of cards still inside the top tray (0..4) */
  remainingCards: number;
  status: DealerMachineStatus;
  /** Brief subtle kickback pulse each time a card fires out of the front chute */
  ejectTick: number;
  onClick: () => void;
}

/**
 * Top-down automatic rotating Card Dealer machine inspired by a table poker/UNO dealer.
 * Front chute sits at the bottom face (pointing South at 0°), rotating clockwise
 * to aim at South -> West -> North -> East as each Ace domain card is dealt.
 */
export function CardDealerMachine({
  rotateDeg,
  remainingCards,
  status,
  ejectTick,
  onClick,
}: CardDealerMachineProps) {
  const isBusy = status === 'dealing' || status === 'recalling';
  const oledText =
    status === 'dealing'
      ? `DEAL 0${Math.max(1, 4 - remainingCards)}`
      : status === 'recalling'
        ? 'RECALL'
        : status === 'dealt'
          ? 'DEALT'
          : '04 STACK';

  return (
    <motion.div
      style={{ rotate: rotateDeg }}
      className="relative z-30 flex items-center justify-center"
    >
      {/* Subtle ejection recoil kickback */}
      <motion.button
        key={`dealer-kick-${ejectTick}`}
        type="button"
        onClick={onClick}
        disabled={isBusy}
        aria-label={
          status === 'dealt'
            ? 'Recall and re-deal the 4 tech stack poker cards'
            : 'Deal the 4 tech stack poker cards'
        }
        initial={ejectTick > 0 ? { y: -3, scale: 0.98 } : false}
        animate={{ y: 0, scale: 1 }}
        whileHover={!isBusy ? { scale: 1.04 } : undefined}
        whileTap={!isBusy ? { scale: 0.95 } : undefined}
        transition={{ type: 'spring', stiffness: 460, damping: 24 }}
        className={[
          'group relative flex h-[118px] w-[124px] flex-col items-center justify-between',
          'cursor-pointer select-none rounded-2xl border border-zinc-700/70 bg-zinc-900 p-2.5 text-zinc-100',
          'shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)]',
          'dark:border-zinc-700 dark:bg-[#141418]',
          'dark:shadow-[0_16px_38px_-10px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)]',
          'disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500',
        ].join(' ')}
      >
        {/* Left & Right sculptural card-guide wing guards */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 top-4 h-16 w-2.5 rounded-l-md border border-r-0 border-zinc-700/70 bg-zinc-800 shadow-sm dark:bg-zinc-900"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2.5 top-4 h-16 w-2.5 rounded-r-md border border-l-0 border-zinc-700/70 bg-zinc-800 shadow-sm dark:bg-zinc-900"
        />

        {/* Top card-deck tray window showing how many cards remain inside */}
        <div className="relative flex h-[54px] w-[72px] items-center justify-center overflow-hidden rounded-lg border border-zinc-700/80 bg-zinc-950/90 shadow-inner">
          {remainingCards > 0 ? (
            <div className="relative flex h-10 w-12 items-center justify-center">
              {Array.from({ length: remainingCards }).map((_, idx) => (
                <span
                  key={idx}
                  style={{
                    transform: `translateY(${(remainingCards - 1 - idx) * -1.8}px)`,
                  }}
                  className="absolute inset-0 rounded-[4px] border border-zinc-300/80 bg-gradient-to-br from-indigo-950 via-zinc-900 to-rose-950 shadow-xs"
                >
                  <span className="absolute inset-[2px] rounded-[2px] border border-amber-400/35" />
                </span>
              ))}
              <span className="relative z-10 font-mono-code text-[10px] font-semibold text-amber-200/90">
                ♠♥
              </span>
            </div>
          ) : (
            <span className="font-mono-code text-[9px] uppercase tracking-widest text-zinc-600">
              EMPTY
            </span>
          )}
        </div>

        {/* Front Control Panel: OLED Status Screen + Tactile Red Deal/Recall Button */}
        <div className="flex w-full items-center justify-between gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1.5">
          <div className="flex flex-col items-start">
            <span className="font-mono-code text-[7px] uppercase tracking-widest text-zinc-500">
              AUTO DEAL
            </span>
            <span className="font-mono-code text-[9.5px] font-medium tracking-wider text-emerald-400">
              {oledText}
            </span>
          </div>

          {/* Tactile red play/deal button */}
          <span
            aria-hidden="true"
            className={[
              'flex h-6 w-6 items-center justify-center rounded-full text-[9px] text-white transition-transform',
              status === 'dealing'
                ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)]'
                : 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.55)] group-hover:scale-105',
            ].join(' ')}
          >
            {status === 'dealt' ? '↺' : '▶'}
          </span>
        </div>

        {/* Front Ejection Chute Lip */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[3px] left-1/2 h-1.5 w-14 -translate-x-1/2 rounded-b-md bg-zinc-950 ring-1 ring-zinc-700/80"
        />
      </motion.button>
    </motion.div>
  );
}
