import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import './revolution-theme.css';
import {
  buildSemicirclePixelCloud,
  buildSemicirclePixelPathKeyframes,
  DEFAULT_REVOLUTION_DURATION_MS,
  type CloudChaos,
  type PixelScale,
  type RevolutionEvent,
  type RevolutionTheme,
} from './revolutionMotion';

const STORAGE_KEY = 'reality-theme';

function readDomTheme(): RevolutionTheme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyThemeToDom(next: RevolutionTheme) {
  const root = document.documentElement;
  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors
  }
}

export interface TriggerRevolutionOptions {
  durationMs?: number;
  pixelScale?: PixelScale;
  cloudChaos?: CloudChaos;
}

/**
 * Standalone, zero-provider hook powering the 180° Semicircle Pixel-Cloud Revolution.
 * Uses View Transitions `clip-path: path(...)` so the live UI stays 100% visible
 * at every single frame while the irregular pixel cloud sweeps across in the background.
 */
export function useRevolutionTheme() {
  const [theme, setTheme] = useState<RevolutionTheme>(readDomTheme);
  const [isRevolving, setIsRevolving] = useState(false);
  const [revolutionCount, setRevolutionCount] = useState(0);
  const [activeEvent, setActiveEvent] = useState<RevolutionEvent | null>(null);

  const endTimerRef = useRef<number | null>(null);

  // Sync automatically if anything else toggles <html class="dark">
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setTheme(readDomTheme());
    });
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);
    };
  }, []);

  const triggerRevolution = useCallback(
    (options?: TriggerRevolutionOptions) => {
      const current = readDomTheme();
      const nextTheme: RevolutionTheme = current === 'dark' ? 'light' : 'dark';
      const durationMs = options?.durationMs ?? DEFAULT_REVOLUTION_DURATION_MS;
      const pixelScale: PixelScale = options?.pixelScale ?? 'medium';
      const cloudChaos: CloudChaos = options?.cloudChaos ?? 'billowy';

      setRevolutionCount((c) => c + 1);

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        applyThemeToDom(nextTheme);
        setTheme(nextTheme);
        return;
      }

      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);

      const w = window.innerWidth;
      const h = window.innerHeight;
      const eventId = Date.now() + Math.random();
      const seed = Math.floor(eventId % 10000);

      const startViewTransition = (
        document as Document & {
          startViewTransition?: (cb: () => void) => {
            ready: Promise<void>;
            finished: Promise<void>;
          };
        }
      ).startViewTransition?.bind(document);

      const eventPayload: RevolutionEvent = {
        id: eventId,
        seed,
        fromTheme: current,
        toTheme: nextTheme,
        durationMs,
        pixelScale,
        cloudChaos,
        viewportWidth: w,
        viewportHeight: h,
        usedViewTransition: Boolean(startViewTransition),
      };

      if (startViewTransition) {
        setIsRevolving(true);

        // Precompute the pixel cloud cells + path keyframes once before starting
        const cells = buildSemicirclePixelCloud(
          w,
          h,
          nextTheme === 'dark',
          pixelScale,
          cloudChaos,
          seed
        );
        const keyframes = buildSemicirclePixelPathKeyframes(cells);

        const transition = startViewTransition(() => {
          flushSync(() => {
            applyThemeToDom(nextTheme);
            setTheme(nextTheme);
            setActiveEvent(eventPayload);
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
          setIsRevolving(false);
        });

        endTimerRef.current = window.setTimeout(() => {
          setActiveEvent((curr) => (curr?.id === eventId ? null : curr));
        }, durationMs + 120);
      } else {
        // Fallback: instant clean theme switch + lightweight translucent frontier shimmer
        setIsRevolving(true);
        applyThemeToDom(nextTheme);
        setTheme(nextTheme);
        setActiveEvent(eventPayload);

        endTimerRef.current = window.setTimeout(() => {
          setIsRevolving(false);
          setActiveEvent((curr) => (curr?.id === eventId ? null : curr));
        }, durationMs + 80);
      }
    },
    []
  );

  return {
    theme,
    isDark: theme === 'dark',
    isRevolving,
    revolutionCount,
    activeEvent,
    triggerRevolution,
  };
}
