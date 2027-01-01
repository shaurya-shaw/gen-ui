import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import "./cat-bucket.css";
import {
  buildCatBucketPathKeyframes,
  CAT_TOPPLE_DURATION_MS,
  DEFAULT_CAT_POUR_DURATION_MS,
  type CatPhase,
  type CatTheme,
} from "./catBucketMotion";

const STORAGE_KEY = "reality-theme";

function readDomTheme(): CatTheme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyThemeToDom(next: CatTheme) {
  const root = document.documentElement;
  root.classList.toggle("dark", next === "dark");
  root.style.colorScheme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors
  }
}

export interface TriggerCatToppleOptions {
  /** Getter evaluated right AFTER the bucket topples sideways to grab exact mouth coordinates */
  getMouthPoint: () => { x: number; y: number };
  durationMs?: number;
}

/**
 * Standalone, zero-provider hook orchestrating:
 * 1) Cat gently taps bucket -> bucket topples 90° sideways onto the shelf + brief pause (CAT_TOPPLE_DURATION_MS)
 * 2) ONLY AFTER it has toppled sideways, paint pours out of the sideways mouth -> hits floor -> floods up!
 */
export function useCatBucketTheme() {
  const [theme, setTheme] = useState<CatTheme>(readDomTheme);
  const [phase, setPhase] = useState<CatPhase>("idle");
  const [pushCount, setPushCount] = useState(0);

  const toppleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setTheme(readDomTheme());
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (toppleTimerRef.current) window.clearTimeout(toppleTimerRef.current);
    };
  }, []);

  const triggerCatPush = useCallback((options: TriggerCatToppleOptions) => {
    const current = readDomTheme();
    const nextTheme: CatTheme = current === "dark" ? "light" : "dark";
    const durationMs = options.durationMs ?? DEFAULT_CAT_POUR_DURATION_MS;

    setPushCount((c) => c + 1);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      applyThemeToDom(nextTheme);
      setTheme(nextTheme);
      return;
    }

    if (toppleTimerRef.current) window.clearTimeout(toppleTimerRef.current);

    // Beat 1 & 2: Gentle push + bucket topples 90° sideways on the shelf + comedic pause
    // NO paint pours yet!
    setPhase("topple");

    toppleTimerRef.current = window.setTimeout(() => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mouth = options.getMouthPoint();
      const mouthX = Math.max(16, Math.min(w - 16, mouth.x));
      const mouthY = Math.max(16, Math.min(h - 40, mouth.y));

      const startViewTransition = (
        document as Document & {
          startViewTransition?: (cb: () => void) => {
            ready: Promise<void>;
            finished: Promise<void>;
          };
        }
      ).startViewTransition?.bind(document);

      // Lock the bucket cleanly in its 90° sideways pouring pose before the snapshot
      flushSync(() => {
        setPhase("pouring");
      });

      if (startViewTransition) {
        const paintKeyframes = buildCatBucketPathKeyframes(
          mouthX,
          mouthY,
          w,
          h,
        );

        const transition = startViewTransition(() => {
          flushSync(() => {
            applyThemeToDom(nextTheme);
            setTheme(nextTheme);
          });
        });

        transition.ready
          .then(() => {
            document.documentElement.animate(paintKeyframes, {
              duration: durationMs,
              easing: "linear",
              pseudoElement: "::view-transition-new(root)",
            });
          })
          .catch(() => {
            // Transition aborted or unsupported
          });

        transition.finished.finally(() => {
          setPhase("idle");
        });
      } else {
        applyThemeToDom(nextTheme);
        setTheme(nextTheme);
        setPhase("idle");
      }
    }, CAT_TOPPLE_DURATION_MS);
  }, []);

  return {
    theme,
    isDark: theme === "dark",
    phase,
    pushCount,
    triggerCatPush,
  };
}
