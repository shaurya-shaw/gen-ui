import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import './reality-bleed.css';
import { IncursionWaveOverlay } from './IncursionWaveOverlay';
import {
  BOOM_EASE_CSS,
  BOOM_SPLIT_PROGRESS,
  BOOM_SPLIT_TIME,
  DEFAULT_DURATION_MS,
  GLIDE_EASE_CSS,
  type BleedEvent,
  type BleedVariant,
  type RealityTheme,
} from './bleedMotion';

export type { BleedEvent, BleedVariant, RealityTheme };

interface ToggleOptions {
  x?: number;
  y?: number;
  variant?: BleedVariant;
  durationMs?: number;
}

interface RealityThemeContextValue {
  theme: RealityTheme;
  isDark: boolean;
  isTransitioning: boolean;
  toggleCount: number;
  toggleTheme: (options?: ToggleOptions) => void;
}

const STORAGE_KEY = 'reality-theme';

const RealityThemeContext = createContext<RealityThemeContextValue | null>(null);

function getInitialTheme(): RealityTheme {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyThemeToDom(next: RealityTheme) {
  const root = document.documentElement;
  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors
  }
}

export function RealityThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<RealityTheme>(getInitialTheme);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [bleedEvent, setBleedEvent] = useState<BleedEvent | null>(null);
  const [toggleCount, setToggleCount] = useState(0);
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const toggleTheme = useCallback(
    (options?: ToggleOptions) => {
      const nextTheme: RealityTheme = theme === 'dark' ? 'light' : 'dark';
      const variant: BleedVariant = options?.variant ?? 'rift';
      const durationMs = options?.durationMs ?? DEFAULT_DURATION_MS;

      const x = options?.x ?? window.innerWidth / 2;
      const y = options?.y ?? window.innerHeight / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      setToggleCount((c) => c + 1);

      if (prefersReducedMotion) {
        applyThemeToDom(nextTheme);
        setTheme(nextTheme);
        return;
      }

      const startViewTransition = (
        document as Document & {
          startViewTransition?: (cb: () => void) => {
            ready: Promise<void>;
            finished: Promise<void>;
          };
        }
      ).startViewTransition?.bind(document);

      const eventId = Date.now() + Math.random();

      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }

      if (startViewTransition) {
        setIsTransitioning(true);

        const nextEvent: BleedEvent = {
          id: eventId,
          x,
          y,
          maxRadius,
          fromTheme: theme,
          toTheme: nextTheme,
          variant,
          durationMs,
          usedViewTransition: true,
        };

        const transition = startViewTransition(() => {
          flushSync(() => {
            applyThemeToDom(nextTheme);
            setTheme(nextTheme);
            setBleedEvent(nextEvent);
          });
        });

        transition.ready
          .then(() => {
            const boomRadius = Math.round(maxRadius * BOOM_SPLIT_PROGRESS);
            const fullRadius = Math.ceil(maxRadius);

            const keyframes: Keyframe[] =
              variant === 'fracture'
                ? x >= window.innerWidth / 2
                  ? [
                      {
                        clipPath: 'polygon(122% 0%, 122% 0%, 100% 100%, 100% 100%)',
                        offset: 0,
                        easing: BOOM_EASE_CSS,
                      },
                      {
                        clipPath: 'polygon(87% 0%, 100% 0%, 100% 100%, 65% 100%)',
                        offset: BOOM_SPLIT_TIME,
                        easing: GLIDE_EASE_CSS,
                      },
                      {
                        clipPath: 'polygon(-3% 0%, 100% 0%, 100% 100%, -25% 100%)',
                        offset: 1,
                      },
                    ]
                  : [
                      {
                        clipPath: 'polygon(0% 0%, 0% 0%, -22% 100%, -22% 100%)',
                        offset: 0,
                        easing: BOOM_EASE_CSS,
                      },
                      {
                        clipPath: 'polygon(0% 0%, 35% 0%, 13% 100%, 0% 100%)',
                        offset: BOOM_SPLIT_TIME,
                        easing: GLIDE_EASE_CSS,
                      },
                      {
                        clipPath: 'polygon(0% 0%, 125% 0%, 103% 100%, 0% 100%)',
                        offset: 1,
                      },
                    ]
                : [
                    {
                      clipPath: `circle(0px at ${x}px ${y}px)`,
                      offset: 0,
                      easing: BOOM_EASE_CSS,
                    },
                    {
                      clipPath: `circle(${boomRadius}px at ${x}px ${y}px)`,
                      offset: BOOM_SPLIT_TIME,
                      easing: GLIDE_EASE_CSS,
                    },
                    {
                      clipPath: `circle(${fullRadius}px at ${x}px ${y}px)`,
                      offset: 1,
                    },
                  ];

            document.documentElement.animate(keyframes, {
              duration: durationMs,
              pseudoElement: '::view-transition-new(root)',
            });
          })
          .catch(() => {
            // View transition aborted or unavailable
          });

        transition.finished.finally(() => {
          setIsTransitioning(false);
        });

        transitionTimerRef.current = window.setTimeout(() => {
          setBleedEvent((curr) => (curr?.id === eventId ? null : curr));
        }, durationMs + 160);
      } else {
        setIsTransitioning(true);
        const nextEvent: BleedEvent = {
          id: eventId,
          x,
          y,
          maxRadius,
          fromTheme: theme,
          toTheme: nextTheme,
          variant,
          durationMs,
          usedViewTransition: false,
        };
        setBleedEvent(nextEvent);
        applyThemeToDom(nextTheme);
        setTheme(nextTheme);

        transitionTimerRef.current = window.setTimeout(() => {
          setIsTransitioning(false);
          setBleedEvent((curr) => (curr?.id === eventId ? null : curr));
        }, durationMs + 160);
      }
    },
    [theme]
  );

  return (
    <RealityThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        isTransitioning,
        toggleCount,
        toggleTheme,
      }}
    >
      {children}
      <IncursionWaveOverlay event={bleedEvent} />
    </RealityThemeContext.Provider>
  );
}

export function useRealityTheme() {
  const ctx = useContext(RealityThemeContext);
  if (!ctx) {
    throw new Error('useRealityTheme must be used inside a <RealityThemeProvider>');
  }
  return ctx;
}
