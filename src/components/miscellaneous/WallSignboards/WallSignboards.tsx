import {
  LEFT_WALL_SIGNBOARDS,
  RIGHT_WALL_SIGNBOARDS,
  type SignboardItem,
  type WallAnchorStyle,
} from './wallSignboardsData';
import { WallSignboardUnit } from './WallSignboardUnit';

export interface WallSignboardsProps {
  /** Separate signboards staked into the extreme left screen edge */
  leftItems?: SignboardItem[];
  /** Separate signboards staked into the extreme right screen edge */
  rightItems?: SignboardItem[];
  /** Visual wall-entry anchor treatment */
  anchorStyle?: WallAnchorStyle;
  /** Show slide-out roadside handle flags on hover */
  showFlags?: boolean;
  /** 'fixed' stakes to the browser window walls; 'contained' stakes to a parent relative stage */
  placement?: 'fixed' | 'contained';
  className?: string;
}

/**
 * Wall-Staked Social Signboards — separate angled signposts dug deep into
 * both the extreme left and extreme right edges of the screen.
 */
export function WallSignboards({
  leftItems = LEFT_WALL_SIGNBOARDS,
  rightItems = RIGHT_WALL_SIGNBOARDS,
  anchorStyle = 'cracked',
  showFlags = true,
  placement = 'contained',
  className = '',
}: WallSignboardsProps) {
  const posClass = placement === 'fixed' ? 'fixed inset-0 z-40' : 'absolute inset-0 z-20';

  return (
    <div
      aria-label="Social signboards"
      className={['pointer-events-none', posClass, className].join(' ')}
    >
      {/* EXTREME LEFT WALL SIGNBOARDS */}
      <aside
        aria-label="Left wall social links"
        className="pointer-events-none absolute bottom-0 left-0 top-0 hidden flex-col justify-center gap-7 sm:flex"
      >
        {leftItems.map((item) => (
          <WallSignboardUnit
            key={item.id}
            item={item}
            side="left"
            anchorStyle={anchorStyle}
            showFlag={showFlags}
          />
        ))}
      </aside>

      {/* EXTREME RIGHT WALL SIGNBOARDS */}
      <aside
        aria-label="Right wall social links"
        className="pointer-events-none absolute bottom-0 right-0 top-0 hidden flex-col justify-center gap-7 sm:flex"
      >
        {rightItems.map((item) => (
          <WallSignboardUnit
            key={item.id}
            item={item}
            side="right"
            anchorStyle={anchorStyle}
            showFlag={showFlags}
          />
        ))}
      </aside>

      {/* Compact mobile fallback bar so narrow screens never overlap content */}
      <div className="pointer-events-auto absolute inset-x-4 bottom-3 flex items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 px-3 py-1.5 shadow-md backdrop-blur-md sm:hidden">
        {[...leftItems, ...rightItems].map((item) =>
          item.href && !item.copyValue ? (
            <a
              key={item.id}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer noopener' : undefined}
              aria-label={item.label}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              {item.icon}
            </a>
          ) : (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                item.copyValue &&
                navigator.clipboard?.writeText(item.copyValue).catch(() => {})
              }
              aria-label={item.label}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              {item.icon}
            </button>
          )
        )}
      </div>
    </div>
  );
}
