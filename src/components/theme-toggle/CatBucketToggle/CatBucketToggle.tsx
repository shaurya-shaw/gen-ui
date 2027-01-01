import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useCatBucketTheme } from './useCatBucketTheme';
import { CatBucketSprite } from './CatBucketSprite';
import { CatSpeechBubble } from './CatSpeechBubble';

export interface CatBucketToggleProps {
  /** Override paint pour + floor splash + upward flood duration in ms */
  durationMs?: number;
  /** Visual size preset */
  size?: 'sm' | 'md' | 'lg';
  /** Show tiny status label below the shelf */
  showHint?: boolean;
  /** Show the comic speech bubble above/below the cat */
  showSpeech?: boolean;
  /** Bubble placement ('auto' flips below if near the top edge of viewport) */
  bubblePlacement?: 'auto' | 'top' | 'bottom';
  /** Optional fixed speech text (defaults to reactive comic cat lines) */
  speechText?: string;
  className?: string;
}

const SCALE_MAP = {
  sm: 1.45,
  md: 2.2,
  lg: 2.9,
} as const;

const HOVER_LINES = [
  "don't touch me",
  'seriously?',
  'not again...',
  'i warned you.',
];

const TOPPLE_LINES = [
  'told you.',
  'oops.',
  'your fault.',
  'enjoy the mess.',
];

export function CatBucketToggle({
  durationMs,
  size = 'md',
  showHint = false,
  showSpeech = true,
  bubblePlacement = 'auto',
  speechText,
  className = '',
}: CatBucketToggleProps) {
  const { isDark, phase, pushCount, triggerCatPush } = useCatBucketTheme();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const mouthRef = useRef<SVGRectElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [resolvedPlacement, setResolvedPlacement] = useState<'top' | 'bottom'>(
    'top'
  );

  const updatePlacement = () => {
    if (bubblePlacement !== 'auto') {
      setResolvedPlacement(bubblePlacement);
      return;
    }
    const rect = buttonRef.current?.getBoundingClientRect();
    setResolvedPlacement(rect && rect.top < 76 ? 'bottom' : 'top');
  };

  const handlePointerEnter = () => {
    updatePlacement();
    setIsHovered(true);
  };

  const handleClick = () => {
    if (phase !== 'idle') return;
    updatePlacement();

    triggerCatPush({
      durationMs,
      getMouthPoint: () => {
        const mouthRect = mouthRef.current?.getBoundingClientRect();
        if (mouthRect && (mouthRect.width > 0 || mouthRect.height > 0)) {
          return {
            x: mouthRect.left + mouthRect.width * 0.5,
            y: mouthRect.top + mouthRect.height * 0.5,
          };
        }
        const btnRect = buttonRef.current?.getBoundingClientRect();
        return {
          x: btnRect ? btnRect.right - 12 : window.innerWidth * 0.5,
          y: btnRect ? btnRect.top + btnRect.height * 0.65 : 120,
        };
      },
    });
  };

  const bubbleVisible = showSpeech && (isHovered || phase === 'topple');
  const activeSpeech =
    speechText ??
    (phase === 'topple'
      ? TOPPLE_LINES[(Math.max(1, pushCount) - 1) % TOPPLE_LINES.length]
      : HOVER_LINES[pushCount % HOVER_LINES.length]);

  const tailOffsetClass =
    size === 'sm' ? 'left-4' : size === 'lg' ? 'left-9' : 'left-7';

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={() => setIsHovered(false)}
      onFocus={handlePointerEnter}
      onBlur={() => setIsHovered(false)}
      aria-label={`Topple ${isDark ? 'white' : 'black'} paint bucket to switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
      whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
      className={[
        'group relative inline-flex select-none flex-col items-center justify-center rounded-2xl',
        'cursor-pointer border border-[var(--border-hairline)]',
        'bg-[var(--bg-surface)] px-3.5 py-2.5 text-[var(--text-primary)]',
        'shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.14)]',
        'dark:shadow-[0_1px_2px_rgba(0,0,0,0.45),0_12px_30px_-14px_rgba(0,0,0,0.85)]',
        'transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:focus-visible:outline-violet-400',
        className,
      ].join(' ')}
    >
      <CatSpeechBubble
        visible={bubbleVisible}
        text={activeSpeech}
        placement={resolvedPlacement}
        tailOffsetClass={tailOffsetClass}
      />

      <CatBucketSprite
        isDark={isDark}
        isHovered={isHovered}
        phase={phase}
        mouthRef={mouthRef}
        scale={SCALE_MAP[size]}
      />

      {showHint && (
        <span className="mt-1.5 font-mono-code text-[10px] tracking-wider text-[var(--text-muted)]">
          {phase === 'topple'
            ? 'TIPPING...'
            : phase === 'pouring'
              ? 'SPILLING...'
              : isHovered
                ? 'TOPPLE BUCKET'
                : isDark
                  ? 'WHITE PAINT'
                  : 'BLACK PAINT'}
        </span>
      )}
    </motion.button>
  );
}
