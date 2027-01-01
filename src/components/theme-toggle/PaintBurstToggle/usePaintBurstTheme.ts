import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import './paint-burst.css';
import {
  buildPaintBurstPathKeyframes,
  DEFAULT_PAINT_DURATION_MS,
  generatePaintBlasts,
  type BlastDensity,
  type PaintBurstEvent,
  type PaintTheme,
  type SplashPalette,
} from './paintBurstMotion';

const STORAGE_KEY = 'reality-theme';

function readDomTheme(): PaintTheme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function applyThemeToDom(next: PaintTheme) {
  const root = document.documentElement;
  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors
  }
}

export interface TriggerPaintBurstOptions {
  x?: number;
  y?: number;
  durationMs?: number;
  density?: BlastDensity;
  palette?: SplashPalette;
}

/**
 * Standalone, zero-provider hook powering PaintBurstToggle.
 * Syncs automatically with <html class="dark"> via MutationObserver.
 */
export function usePaintBurstTheme() {
  const [theme, setTheme] = useState<PaintTheme>(readDomTheme);
  const [isBursting, setIsBursting] = useState(false);
  const [burstCount, setBurstCount] = useState(0);
  const [activeEvent, setActiveEvent] = useState<PaintBurstEvent | null>(null);

  const endTimerRef = useRef<number | null>(null);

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

  const triggerPaintBurst = useCallback(
    (options?: TriggerPaintBurstOptions) => {
      const current = readDomTheme();
      const nextTheme: PaintTheme = current === 'dark' ? 'light' : 'dark';
      const durationMs = options?.durationMs ?? DEFAULT_PAINT_DURATION_MS;
      const density: BlastDensity = options?.density ?? 'chain';
      const palette: SplashPalette = options?.palette ?? 'ink';

      const w = window.innerWidth;
      const h = window.innerHeight;
      const x = options?.x ?? w * 0.5;
      const y = options?.y ?? h * 0.5;

      setBurstCount((c) => c + 1);

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        applyThemeToDom(nextTheme);
        setTheme(nextTheme);
        return;
      }

      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);

      const eventId = Date.now() + Math.random();
      const seed = Math.floor(eventId % 100000);
      const blasts = generatePaintBlasts(x, y, w, h, density, seed);

      const startViewTransition = (
        document as Document & {
          startViewTransition?: (cb: () => void) => {
            ready: Promise<void>;
            finished: Promise<void>;
          };
        }
      ).startViewTransition?.bind(document);

      const eventPayload: PaintBurstEvent = {
        id: eventId,
        fromTheme: current,
        toTheme: nextTheme,
        durationMs,
        density,
        palette,
        blasts,
        usedViewTransition: Boolean(startViewTransition),
      };

      if (startViewTransition) {
        setIsBursting(true);
        const keyframes = buildPaintBurstPathKeyframes(blasts);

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
          setIsBursting(false);
        });

        endTimerRef.current = window.setTimeout(() => {
          setActiveEvent((curr) => (curr?.id === eventId ? null : curr));
        }, durationMs + 140);
      } else {
        setIsBursting(true);
        applyThemeToDom(nextTheme);
        setTheme(nextTheme);
        setActiveEvent(eventPayload);

        endTimerRef.current = window.setTimeout(() => {
          setIsBursting(false);
          setActiveEvent((curr) => (curr?.id === eventId ? null : curr));
        }, durationMs + 100);
      }
    },
    []
  );

  return {
    theme,
    isDark: theme === 'dark',
    isBursting,
    burstCount,
    activeEvent,
    triggerPaintBurst,
  };
}
