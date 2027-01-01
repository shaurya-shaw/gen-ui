import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import './screen-tear.css';
import {
  buildScreenTearPathKeyframes,
  DEFAULT_TEAR_DURATION_MS,
  generateScreenTears,
  type TearIntensity,
  type TearTheme,
} from './screenTearMotion';

const STORAGE_KEY = 'reality-theme';

function readDomTheme(): TearTheme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyThemeToDom(next: TearTheme) {
  const root = document.documentElement;
  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors
  }
}

export interface TriggerScreenTearOptions {
  x?: number;
  y?: number;
  durationMs?: number;
  intensity?: TearIntensity;
}

/**
 * Standalone, zero-provider hook powering ScreenTearToggle.
 * Automatically stays synced with <html class="dark"> via MutationObserver.
 */
export function useScreenTearTheme() {
  const [theme, setTheme] = useState<TearTheme>(readDomTheme);
  const [isTearing, setIsTearing] = useState(false);
  const [tearCount, setTearCount] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setTheme(readDomTheme());
    });
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const triggerScreenTear = useCallback((options?: TriggerScreenTearOptions) => {
    const current = readDomTheme();
    const nextTheme: TearTheme = current === 'dark' ? 'light' : 'dark';
    const durationMs = options?.durationMs ?? DEFAULT_TEAR_DURATION_MS;
    const intensity: TearIntensity = options?.intensity ?? 'ripped';

    const w = window.innerWidth;
    const h = window.innerHeight;
    const x = options?.x ?? w * 0.5;
    const y = options?.y ?? h * 0.5;

    setTearCount((c) => c + 1);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      applyThemeToDom(nextTheme);
      setTheme(nextTheme);
      return;
    }

    const seed = Math.floor((Date.now() + Math.random() * 1000) % 100000);
    const tears = generateScreenTears(x, y, w, h, intensity, seed);

    const startViewTransition = (
      document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      }
    ).startViewTransition?.bind(document);

    if (startViewTransition) {
      setIsTearing(true);
      const keyframes = buildScreenTearPathKeyframes(tears);

      const transition = startViewTransition(() => {
        flushSync(() => {
          applyThemeToDom(nextTheme);
          setTheme(nextTheme);
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(keyframes, {
            duration: durationMs,
            easing: 'linear',
            pseudoElement: '::view-transition-new(root)',
          });
        })
        .catch(() => {
          // Transition aborted or unsupported
        });

      transition.finished.finally(() => {
        setIsTearing(false);
      });
    } else {
      applyThemeToDom(nextTheme);
      setTheme(nextTheme);
    }
  }, []);

  return {
    theme,
    isDark: theme === 'dark',
    isTearing,
    tearCount,
    triggerScreenTear,
  };
}
