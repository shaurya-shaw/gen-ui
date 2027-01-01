import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, useInView, useMotionValue } from 'framer-motion';
import {
  POKER_DOMAIN_CARDS,
  SPEED_TIMINGS,
  type DealSpeedPreset,
  type PokerDomainCardData,
} from './pokerStackData';
import {
  CardDealerMachine,
  type DealerMachineStatus,
} from './CardDealerMachine';
import { PokerDomainCard } from './PokerDomainCard';

export interface PokerDealerStackProps {
  /** Custom 4-card deck (defaults to Frontend, Backend, Database, AI) */
  cards?: PokerDomainCardData[];
  /** Automatically deal the 4 cards on mount/entry */
  autoDeal?: boolean;
  /** Speed preset for dealer rotation + card flight */
  speed?: DealSpeedPreset;
  className?: string;
}

/**
 * Automatic Rotating Poker Card Dealer Tech Stack.
 * Center machine rotates clockwise (0° -> 90° -> 180° -> 270° -> 360°),
 * dealing exactly 4 face-up Ace poker cards to South, West, North, and East.
 * Supports both automatic dealing and click-to-deal / click-to-recall.
 */
export function PokerDealerStack({
  cards = POKER_DOMAIN_CARDS,
  autoDeal = true,
  speed = 'classic',
  className = '',
}: PokerDealerStackProps) {
  const [dealtIds, setDealtIds] = useState<string[]>([]);
  const [status, setStatus] = useState<DealerMachineStatus>('ready');
  const [ejectTick, setEjectTick] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(stageRef, { amount: 0.75 });
  const dealerRotate = useMotionValue(0);
  const runIdRef = useRef(0);
  const hasAutoDealtRef = useRef(false);

  const timing = SPEED_TIMINGS[speed];

  const sleep = (ms: number) =>
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, ms);
    });

  const runDealSequence = useCallback(async () => {
    const myRun = ++runIdRef.current;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDealtIds(cards.map((c) => c.id));
      setStatus('dealt');
      dealerRotate.set(0);
      return;
    }

    setStatus('dealing');
    setDealtIds([]);
    dealerRotate.set(0);

    for (let i = 0; i < cards.length; i++) {
      if (runIdRef.current !== myRun) return;
      const card = cards[i];

      // Rotate the dealer machine clockwise to point its front chute at the next compass direction
      if (card.aimAngle !== dealerRotate.get()) {
        await animate(dealerRotate, card.aimAngle, {
          duration: timing.rotateSec,
          ease: [0.34, 1.06, 0.64, 1],
        }).finished;
        if (runIdRef.current !== myRun) return;
      }

      // Eject this single poker card face-up to its compass slot!
      setEjectTick((t) => t + 1);
      setDealtIds((prev) => (prev.includes(card.id) ? prev : [...prev, card.id]));

      await sleep(Math.round(timing.flightSec * 520) + timing.pauseMs);
      if (runIdRef.current !== myRun) return;
    }

    // Complete the 360° mechanical spin cleanly back to home orientation (0°)
    await animate(dealerRotate, 360, {
      duration: timing.rotateSec * 1.1,
      ease: [0.22, 1, 0.36, 1],
    }).finished;
    if (runIdRef.current !== myRun) return;

    dealerRotate.set(0);
    setStatus('dealt');
  }, [cards, dealerRotate, timing.flightSec, timing.pauseMs, timing.rotateSec]);

  const runRecallSequence = useCallback(async () => {
    const myRun = ++runIdRef.current;
    setStatus('recalling');

    // Collect cards smoothly back into the center deck in reverse order
    for (let i = cards.length - 1; i >= 0; i--) {
      if (runIdRef.current !== myRun) return;
      const targetId = cards[i].id;
      setDealtIds((prev) => prev.filter((id) => id !== targetId));
      await sleep(75);
    }

    await sleep(Math.round(timing.flightSec * 700));
    if (runIdRef.current !== myRun) return;

    dealerRotate.set(0);
    setStatus('ready');
  }, [cards, dealerRotate, timing.flightSec]);

  // Wait until at least 45% of the dealer table is actually scrolled into view before auto-dealing!
  useEffect(() => {
    if (!autoDeal) {
      hasAutoDealtRef.current = false;
      return;
    }
    if (!isInView || hasAutoDealtRef.current) return;

    const timer = window.setTimeout(() => {
      hasAutoDealtRef.current = true;
      runDealSequence();
    }, 340);
    return () => window.clearTimeout(timer);
  }, [autoDeal, isInView, runDealSequence]);

  useEffect(() => {
    return () => {
      // Cancel any in-flight sequence cleanly on unmount
      runIdRef.current += 1;
    };
  }, []);

  const handleMachineClick = () => {
    if (status === 'dealing' || status === 'recalling') return;
    if (status === 'dealt') {
      runRecallSequence();
    } else {
      runDealSequence();
    }
  };

  const remainingCards = Math.max(0, cards.length - dealtIds.length);

  return (
    <div ref={stageRef} className={['relative w-full', className].join(' ')}>
      {/* DESKTOP TABLE: Rotating Dealer in Center + 4 Poker Cards */}
      <div
        style={{ perspective: 1200 }}
        className="relative hidden min-h-[690px] w-full items-center justify-center sm:flex"
      >
        {/* Subtle table ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[430px] w-[430px] rounded-full border border-dashed border-[var(--border-hairline)] opacity-75"
        />

        {/* The 4 Ace Domain Cards */}
        {cards.map((card) => (
          <PokerDomainCard
            key={card.id}
            card={card}
            isDealt={dealtIds.includes(card.id)}
            flightSec={timing.flightSec}
          />
        ))}

        {/* Center Automatic Rotating Card Dealer */}
        <CardDealerMachine
          rotateDeg={dealerRotate}
          remainingCards={remainingCards}
          status={status}
          ejectTick={ejectTick}
          onClick={handleMachineClick}
        />
      </div>

      {/* MOBILE COMPACT FALLBACK: Dealer on top + 4 cards dealt cleanly into a readable vertical stack */}
      <div className="flex flex-col items-center gap-6 py-4 sm:hidden">
        <CardDealerMachine
          rotateDeg={dealerRotate}
          remainingCards={remainingCards}
          status={status}
          ejectTick={ejectTick}
          onClick={handleMachineClick}
        />
        <div
          style={{ perspective: 1000 }}
          className="grid w-full grid-cols-1 gap-3"
        >
          {cards.map((card) => (
            <PokerDomainCard
              key={card.id}
              card={card}
              isDealt={dealtIds.includes(card.id)}
              flightSec={timing.flightSec}
              compact
            />
          ))}
        </div>
      </div>

      {/* Helper caption below table */}
      <div className="mt-2 flex items-center justify-center">
        <p className="font-mono-code text-[11px] text-[var(--text-muted)]">
          {status === 'ready'
            ? 'Click the center dealer machine to deal all 4 domain cards'
            : status === 'dealt'
              ? 'Hover any Ace card to lift · click the center machine to recall & re-deal'
              : status === 'dealing'
                ? 'Dealing cards...'
                : 'Collecting deck...'}
        </p>
      </div>
    </div>
  );
}
