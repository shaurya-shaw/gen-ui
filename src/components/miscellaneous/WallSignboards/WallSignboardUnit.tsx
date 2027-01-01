import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type {
  SignboardItem,
  WallAnchorStyle,
  WallSide,
} from './wallSignboardsData';

interface WallSignboardUnitProps {
  item: SignboardItem;
  side: WallSide;
  anchorStyle: WallAnchorStyle;
  showFlag: boolean;
}

/**
 * A single standalone angled signboard staked/dug deep into the extreme
 * left or right edge of the viewport (matching Figure 1: angled pole + circular sign).
 */
export function WallSignboardUnit({
  item,
  side,
  anchorStyle,
  showFlag,
}: WallSignboardUnitProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const isLeft = side === 'left';
  const baseTilt = item.angleOffset ?? 0;

  const handleActivate = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (item.copyValue) {
      e.preventDefault();
      navigator.clipboard?.writeText(item.copyValue).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  // Pole geometry inside a 92x74 SVG flush against the wall edge:
  // Wall seam is at x = 0 (left side; mirrored via scaleX(-1) on right side)
  // Pole enters wall deeply at (0, 56) and angles upward-inward to circle center (58, 24)
  const SignBadge = (
    <motion.div
      animate={{
        scale: isHovered ? 1.07 : 1,
      }}
      whileTap={{ scale: 0.93 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      style={{
        boxShadow: isHovered
          ? `0 0 0 1.5px ${item.accent}88, 0 8px 22px -6px ${item.accent}55`
          : undefined,
      }}
      className={[
        'relative flex h-11 w-11 items-center justify-center rounded-full',
        'border-[1.5px] border-zinc-900/20 bg-[var(--bg-surface)] text-[var(--text-primary)]',
        'shadow-[0_4px_14px_-4px_rgba(0,0,0,0.16)]',
        'dark:border-zinc-100/22 dark:shadow-[0_6px_18px_-4px_rgba(0,0,0,0.85)]',
        'transition-colors duration-200',
      ].join(' ')}
    >
      {/* Crisp inner street-sign ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] rounded-full border border-zinc-900/[0.08] dark:border-zinc-100/[0.09]"
      />
      <span className="relative z-10 flex items-center justify-center">
        {copied ? (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          item.icon
        )}
      </span>
    </motion.div>
  );

  const actionClasses =
    'pointer-events-auto relative flex cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 rounded-full';

  return (
    <div
      className={[
        'pointer-events-none relative flex h-[74px] w-[100px] items-center',
        isLeft ? 'justify-start' : 'justify-end',
      ].join(' ')}
    >
      {/* Pivoted right at the wall entry point (0, 56) so the entire staked sign gently flexes on hover! */}
      <motion.div
        animate={{
          rotate: isHovered
            ? isLeft
              ? baseTilt - 3.5
              : baseTilt + 3.5
            : baseTilt,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 16 }}
        style={{
          transformOrigin: isLeft ? '0px 56px' : '100px 56px',
        }}
        className="relative h-[74px] w-[100px]"
      >
        {/* Angled Pole + Wall-Anchor Socket SVG */}
        <svg
          width="100"
          height="74"
          viewBox="0 0 100 74"
          fill="none"
          aria-hidden="true"
          style={{ transform: isLeft ? undefined : 'scaleX(-1)' }}
          className="pointer-events-none absolute inset-0 overflow-visible"
        >
          {/* Wall Anchor Style 1: Minimal Pin / Flush Seam Socket */}
          {anchorStyle === 'minimal' && (
            <g>
              <line
                x1="1"
                y1="44"
                x2="1"
                y2="68"
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="2"
                cy="56"
                r="3"
                className="fill-[var(--bg-surface)] stroke-current"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Wall Anchor Style 2: Industrial Metal Bracket + Support Gusset */}
          {anchorStyle === 'bracket' && (
            <g>
              <rect
                x="0"
                y="42"
                width="6"
                height="28"
                rx="1.5"
                className="fill-zinc-300 stroke-zinc-700 dark:fill-zinc-700 dark:stroke-zinc-400"
                strokeWidth="1.2"
              />
              {/* Top & bottom mounting bolts */}
              <circle cx="3" cy="47" r="1.1" className="fill-zinc-700 dark:fill-zinc-200" />
              <circle cx="3" cy="65" r="1.1" className="fill-zinc-700 dark:fill-zinc-200" />
              {/* Diagonal under-brace strut */}
              <line
                x1="6"
                y1="64"
                x2="25"
                y2="43"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Wall Anchor Style 3: Dug-In / Cracked Wall Fissures */}
          {anchorStyle === 'cracked' && (
            <g>
              {/* Dark entry cavity where the pole is rammed deep into the wall */}
              <ellipse
                cx="1.5"
                cy="56"
                rx="3.5"
                ry="6.5"
                className="fill-zinc-900/75 dark:fill-black"
              />
              {/* Jagged fracture cracks radiating into the screen edge */}
              <path
                d="M 1 49 L 7 44 L 12 45 M 1 52 L 9 50 M 1 62 L 8 65 L 13 69 M 1 59 L 6 62"
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Tiny chipped wall rubble specks */}
              <rect x="9" y="59" width="2" height="2" rx="0.5" fill="currentColor" fillOpacity="0.45" />
              <rect x="13" y="47" width="1.8" height="1.8" rx="0.4" fill="currentColor" fillOpacity="0.35" />
            </g>
          )}

          {/* Main Angled Signboard Pole (rising diagonally from wall entry to sign badge) */}
          <line
            x1="2"
            y1="56"
            x2="52"
            y2="27"
            stroke="currentColor"
            strokeOpacity={isHovered ? 0.92 : 0.62}
            strokeWidth="2.2"
            strokeLinecap="round"
            className="transition-opacity duration-200"
          />

          {/* Tiny collar ring where pole connects to circular signboard */}
          <circle
            cx="50"
            cy="28.2"
            r="2.2"
            className="fill-[var(--bg-surface)] stroke-current"
            strokeWidth="1.4"
          />
        </svg>

        {/* Circular Signboard + Slide-Out Roadside Flag positioned at the pole tip */}
        <div
          style={{
            top: 2,
            left: isLeft ? 46 : undefined,
            right: isLeft ? undefined : 46,
          }}
          className={[
            'absolute flex items-center',
            isLeft ? 'flex-row' : 'flex-row-reverse',
          ].join(' ')}
        >
          {item.href && !item.copyValue ? (
            <a
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer noopener' : undefined}
              aria-label={`${item.label} (${item.handle})`}
              onPointerEnter={() => setIsHovered(true)}
              onPointerLeave={() => setIsHovered(false)}
              onFocus={() => setIsHovered(true)}
              onBlur={() => setIsHovered(false)}
              className={actionClasses}
            >
              {SignBadge}
            </a>
          ) : (
            <button
              type="button"
              onClick={handleActivate}
              aria-label={
                item.copyValue
                  ? `Copy ${item.label}: ${item.copyValue}`
                  : item.label
              }
              onPointerEnter={() => setIsHovered(true)}
              onPointerLeave={() => setIsHovered(false)}
              onFocus={() => setIsHovered(true)}
              onBlur={() => setIsHovered(false)}
              className={actionClasses}
            >
              {SignBadge}
            </button>
          )}

          {/* Slide-Out Roadside Handle / Action Flag */}
          <AnimatePresence>
            {showFlag && (isHovered || copied) && (
              <motion.div
                initial={{
                  opacity: 0,
                  x: isLeft ? -10 : 10,
                  scale: 0.92,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  x: isLeft ? -8 : 8,
                  scale: 0.94,
                }}
                transition={{ type: 'spring', stiffness: 440, damping: 26 }}
                className={[
                  'pointer-events-none z-30 flex items-center gap-1.5 whitespace-nowrap rounded-lg',
                  'border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-2.5 py-1.5 shadow-lg backdrop-blur-md',
                  isLeft ? 'ml-2' : 'mr-2',
                ].join(' ')}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: copied ? '#10b981' : item.accent }}
                />
                <span className="font-mono-code text-[11px] font-medium text-[var(--text-primary)]">
                  {copied ? 'Copied!' : item.label}
                </span>
                {!copied && (
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    {item.copyValue ? 'copy' : `${item.handle} ↗`}
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
