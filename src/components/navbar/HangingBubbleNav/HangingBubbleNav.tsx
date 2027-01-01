import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  DRAG_THRESHOLD_PX,
  ELASTIC_BOUNCE_SPRING,
  EVEN_THREAD_LENGTH,
  getBreezeDurationSec,
  MAX_STRETCH_DOWN,
  MAX_STRETCH_X,
  PUSH_BACK_SCALE,
  PUSH_BACK_TILT_DEG,
  PUSH_BACK_Z_PX,
  softRubberClamp,
  STAGGERED_THREAD_LENGTHS,
  STRING_TWANG_SPRING,
  type BubbleShapeMode,
  type BubbleVisualStyle,
  type HangingNavItem,
  type ThreadLayoutMode,
} from './hangingBubbleMotion';

export interface HangingBubbleNavProps {
  items: HangingNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  /** Staggered mobile heights vs uniform thread length */
  threadLayout?: ThreadLayoutMode;
  /** Round glass orbs vs sleek suspended capsule bubbles */
  bubbleShape?: BubbleShapeMode;
  /** Visual material treatment for the hanging bubbles */
  visualStyle?: BubbleVisualStyle;
  /** Gentle continuous pendulum breeze sway when idle */
  breeze?: boolean;
  className?: string;
}

interface HangingBubbleItemProps {
  item: HangingNavItem;
  index: number;
  isActive: boolean;
  threadLength: number;
  bubbleShape: BubbleShapeMode;
  visualStyle: BubbleVisualStyle;
  breeze: boolean;
  onSelect: (id: string) => void;
}

const SVG_HALF_W = 180;
const SVG_W = SVG_HALF_W * 2;
const SVG_H = 300;

function HangingBubbleItem({
  item,
  index,
  isActive,
  threadLength,
  bubbleShape,
  visualStyle,
  breeze,
  onSelect,
}: HangingBubbleItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const isPressedRef = useRef(false);
  const didDragRef = useRef(false);
  const handledByPointerRef = useRef(false);
  const dragOriginRef = useRef({ x: 0, y: 0 });

  // Smooth animated base thread length (when switching Staggered <-> Even)
  const baseLen = useMotionValue(threadLength);
  useEffect(() => {
    animate(baseLen, threadLength, {
      type: 'spring',
      stiffness: 260,
      damping: 24,
    });
  }, [baseLen, threadLength]);

  // Independent per-bubble click push-back MotionValues
  const rotateX = useMotionValue(0);
  const scale = useMotionValue(1);
  const z = useMotionValue(0);
  const liftY = useMotionValue(0);

  // Independent per-bubble elastic drag displacement MotionValues
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Bubble naturally angles along the taut string while being pulled & bouncing back
  const stringTiltZ = useTransform(
    dragX,
    [-MAX_STRETCH_X, 0, MAX_STRETCH_X],
    [16, 0, -16]
  );

  // Spring-lagging cord midpoint creates genuine flexible cord bow & release twang!
  const midTargetX = useTransform(dragX, (x) => x * 0.5);
  const midTargetY = useTransform([dragY, baseLen], ([y, len]) => {
    const dy = y as number;
    const base = len as number;
    // Pushing the bubble upward introduces natural slack droop in the flexible string
    const slackSag = dy < 0 ? Math.min(28, -dy * 0.55) : 0;
    return (base + dy) * 0.5 + slackSag;
  });
  const springMidX = useSpring(midTargetX, STRING_TWANG_SPRING);
  const springMidY = useSpring(midTargetY, STRING_TWANG_SPRING);

  // Live quadratic Bézier SVG string path from ceiling pin -> flexing midpoint -> bubble clasp
  const stringPath = useTransform(
    [dragX, dragY, springMidX, springMidY, baseLen],
    ([dx, dy, mx, my, len]) => {
      const endX = SVG_HALF_W + (dx as number);
      const endY = Math.max(8, (len as number) + (dy as number));
      const ctrlX = SVG_HALF_W + (mx as number);
      const ctrlY = Math.max(4, my as number);
      return `M ${SVG_HALF_W} 3 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
    }
  );

  // Subtle cord thinning & tension highlight as the string stretches
  const stringStrokeWidth = useTransform([dragX, dragY], ([dx, dy]) => {
    const dist = Math.hypot(dx as number, Math.max(0, dy as number));
    const tension = Math.min(1, dist / MAX_STRETCH_DOWN);
    return Number((1.25 - tension * 0.35).toFixed(2));
  });

  const settleCalmly = useCallback(() => {
    const calmTransition = {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    };
    animate(rotateX, 0, calmTransition);
    animate(scale, 1, calmTransition);
    animate(z, 0, calmTransition);
    animate(liftY, 0, calmTransition);
  }, [liftY, rotateX, scale, z]);

  // Global pointermove + pointerup so stretching & releasing work reliably across the whole viewport
  useEffect(() => {
    const handleGlobalMove = (e: PointerEvent) => {
      if (!isPressedRef.current) return;

      const rawDx = e.clientX - dragOriginRef.current.x;
      const rawDy = e.clientY - dragOriginRef.current.y;
      const dist = Math.hypot(rawDx, rawDy);

      if (!didDragRef.current && dist >= DRAG_THRESHOLD_PX) {
        didDragRef.current = true;
        setIsDragging(true);
        // Release the subtle click push-back so the bubble feels weightless in your hand while stretching
        settleCalmly();
      }

      if (didDragRef.current) {
        const clampedX = softRubberClamp(rawDx, MAX_STRETCH_X);
        const maxUp = Math.max(12, threadLength - 14);
        const clampedY =
          rawDy >= 0
            ? softRubberClamp(rawDy, MAX_STRETCH_DOWN)
            : -softRubberClamp(-rawDy, maxUp);

        dragX.set(clampedX);
        dragY.set(clampedY);
      }
    };

    const handleGlobalUp = () => {
      if (!isPressedRef.current) return;
      isPressedRef.current = false;
      setIsPressed(false);

      if (didDragRef.current) {
        setIsDragging(false);
        // Real elastic spring bounce-back to original resting position!
        animate(dragX, 0, ELASTIC_BOUNCE_SPRING);
        animate(dragY, 0, ELASTIC_BOUNCE_SPRING);
        // Reset drag flag on next tick so the trailing browser click event knows this was a drag
        window.setTimeout(() => {
          didDragRef.current = false;
          handledByPointerRef.current = false;
        }, 0);
      } else {
        settleCalmly();
      }
    };

    window.addEventListener('pointermove', handleGlobalMove);
    window.addEventListener('pointerup', handleGlobalUp);
    window.addEventListener('pointercancel', handleGlobalUp);
    return () => {
      window.removeEventListener('pointermove', handleGlobalMove);
      window.removeEventListener('pointerup', handleGlobalUp);
      window.removeEventListener('pointercancel', handleGlobalUp);
    };
  }, [dragX, dragY, settleCalmly, threadLength]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    isPressedRef.current = true;
    didDragRef.current = false;
    handledByPointerRef.current = true;
    dragOriginRef.current = { x: e.clientX, y: e.clientY };
    setIsPressed(true);

    // Single calm push backward (converts smoothly into free stretch if pointer moves >= 6px)
    const pressTransition = {
      duration: 0.16,
      ease: [0.25, 0.8, 0.35, 1] as [number, number, number, number],
    };
    animate(rotateX, PUSH_BACK_TILT_DEG, pressTransition);
    animate(scale, PUSH_BACK_SCALE, pressTransition);
    animate(z, PUSH_BACK_Z_PX, pressTransition);
    animate(liftY, -1.5, pressTransition);
  };

  const handleClick = () => {
    // Dragging is purely playful — never accidentally switches pages on drag release!
    if (didDragRef.current) return;

    if (handledByPointerRef.current) {
      handledByPointerRef.current = false;
    } else {
      // Keyboard activation (Enter / Space)
      const kbTransition = {
        duration: 0.46,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      };
      animate(rotateX, [0, PUSH_BACK_TILT_DEG, 0], kbTransition);
      animate(scale, [1, PUSH_BACK_SCALE, 1], kbTransition);
      animate(z, [0, PUSH_BACK_Z_PX, 0], kbTransition);
    }
    onSelect(item.id);
  };

  const breezeAmp = 1.05 + (index % 3) * 0.35;
  const breezeDuration = getBreezeDurationSec(threadLength);

  return (
    <div
      style={{ transformStyle: 'preserve-3d' }}
      className="relative flex flex-col items-center"
    >
      {/* Tiny ceiling anchor pin */}
      <motion.span
        aria-hidden="true"
        animate={{
          scale: isDragging ? 1.35 : isActive ? 1.2 : 1,
          opacity: isDragging || isActive || isHovered ? 0.95 : 0.45,
        }}
        transition={{ duration: 0.2 }}
        className={[
          'pointer-events-none relative z-10 h-1.5 w-1.5 rounded-full',
          isActive || isDragging
            ? 'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.7)] dark:bg-violet-400 dark:shadow-[0_0_8px_rgba(167,139,250,0.8)]'
            : 'bg-[var(--text-muted)]',
        ].join(' ')}
      />

      <div
        style={{ perspective: 800 }}
        className="relative flex flex-col items-center"
      >
        {/* Gentle idle pendulum breeze wrapper (pauses smoothly while actively stretching) */}
        <motion.div
          animate={{
            rotateZ:
              breeze && !isDragging
                ? [-breezeAmp, breezeAmp, -breezeAmp]
                : 0,
          }}
          transition={
            breeze && !isDragging
              ? {
                  duration: breezeDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.35,
                }
              : { duration: 0.25 }
          }
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
          }}
          className="pointer-events-none relative flex flex-col items-center"
        >
          {/* Flexible Elastic SVG String — stretches, bows, goes slack & twangs on release! */}
          <svg
            width={SVG_W}
            height={SVG_H}
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            fill="none"
            aria-hidden="true"
            style={{
              left: '50%',
              marginLeft: -SVG_HALF_W,
              top: -3,
            }}
            className="pointer-events-none absolute overflow-visible"
          >
            <motion.path
              d={stringPath}
              stroke="currentColor"
              strokeWidth={stringStrokeWidth}
              strokeLinecap="round"
              animate={{
                opacity: isDragging ? 0.92 : isActive || isHovered ? 0.72 : 0.42,
              }}
              transition={{ duration: 0.18 }}
              className={
                isActive || isDragging
                  ? 'text-indigo-500 dark:text-violet-400'
                  : 'text-[var(--text-muted)]'
              }
            />
          </svg>

          {/* Spacer reserving the resting thread height cleanly in layout */}
          <motion.div
            aria-hidden="true"
            style={{ height: baseLen }}
            className="w-px"
          />

          {/* Stretched & Bouncing Bubble Assembly */}
          <motion.div
            style={{
              x: dragX,
              y: dragY,
              rotateZ: stringTiltZ,
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
            className="flex flex-col items-center"
          >
            {/* Calm 3D push-backward wrapper (for normal clicks) */}
            <motion.div
              style={{
                rotateX,
                scale,
                z,
                y: liftY,
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
              className="flex flex-col items-center"
            >
              {/* Tiny clasp knot connecting flexible cord to bubble */}
              <span
                aria-hidden="true"
                className={[
                  '-mb-[2px] h-1.5 w-1.5 rounded-full border',
                  isActive || isDragging
                    ? 'border-indigo-500/75 bg-indigo-500/25 dark:border-violet-400/80 dark:bg-violet-400/25'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]',
                ].join(' ')}
              />

              {/* Visual floating bubble surface — 4 tailored Dark & Light Mode styles */}
              <div
                className={[
                  'relative flex select-none items-center justify-center transition-all duration-200',
                  bubbleShape === 'orb'
                    ? 'h-14 w-14 flex-col gap-1 rounded-full sm:h-16 sm:w-16'
                    : 'h-11 gap-2 rounded-full px-4',
                  // STYLE 1: OBSIDIAN (Crisp Smoked Glass Jewel — razor-thin top rim light)
                  visualStyle === 'obsidian' &&
                    (isActive || isDragging
                      ? [
                          'border border-zinc-900/15 bg-white text-zinc-950 backdrop-blur-md',
                          'shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_24px_-8px_rgba(24,24,27,0.22)]',
                          'dark:border-white/22 dark:bg-zinc-900/95 dark:text-white',
                          'dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_0_1px_rgba(167,139,250,0.35),0_12px_28px_-8px_rgba(0,0,0,0.9)]',
                        ].join(' ')
                      : [
                          'border border-zinc-900/10 bg-white/85 backdrop-blur-md',
                          isHovered ? 'text-zinc-900' : 'text-zinc-500',
                          'shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_20px_-10px_rgba(24,24,27,0.16)]',
                          'dark:border-white/10 dark:bg-zinc-950/85',
                          isHovered ? 'dark:text-zinc-100 dark:border-white/18' : 'dark:text-zinc-400',
                          'dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_10px_24px_-10px_rgba(0,0,0,0.85)]',
                        ].join(' ')),
                  // STYLE 2: SOAP (Translucent Iridescent Soap Bubble — shimmering prismatic rim)
                  visualStyle === 'soap' &&
                    (isActive || isDragging
                      ? [
                          'border border-indigo-400/50 bg-white/60 text-zinc-950 backdrop-blur-lg',
                          'shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),inset_0_-3px_8px_rgba(99,102,241,0.16),0_10px_24px_-6px_rgba(99,102,241,0.25)]',
                          'dark:border-sky-300/40 dark:bg-white/[0.07] dark:text-white',
                          'dark:shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.45),inset_0_-4px_12px_rgba(168,85,247,0.28),0_0_22px_-6px_rgba(56,189,248,0.42)]',
                        ].join(' ')
                      : [
                          'border border-zinc-400/30 bg-white/40 backdrop-blur-md',
                          isHovered ? 'text-zinc-900' : 'text-zinc-600',
                          'shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.85),inset_0_-2px_6px_rgba(6,182,212,0.1)]',
                          'dark:border-white/16 dark:bg-white/[0.03]',
                          isHovered ? 'dark:text-white dark:border-white/28' : 'dark:text-zinc-300',
                          'dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.26),inset_0_-3px_10px_rgba(99,102,241,0.16)]',
                        ].join(' ')),
                  // STYLE 3: PAPER (Crisp Minimal Editorial Tag — pure monochrome invert on active)
                  visualStyle === 'paper' &&
                    (isActive || isDragging
                      ? [
                          'border-[1.5px] border-zinc-900 bg-zinc-900 text-zinc-50',
                          'shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)]',
                          'dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950',
                          'dark:shadow-[0_6px_20px_-6px_rgba(255,255,255,0.2)]',
                        ].join(' ')
                      : [
                          'border-[1.5px] border-zinc-900/18 bg-[#fafaf9]',
                          isHovered ? 'border-zinc-900/45 text-zinc-950' : 'text-zinc-600',
                          'dark:border-zinc-100/18 dark:bg-[#0d0d10]',
                          isHovered ? 'dark:border-zinc-100/45 dark:text-zinc-100' : 'dark:text-zinc-400',
                        ].join(' ')),
                  // STYLE 4: NEON (Incursion Ring — matte core + crisp luminous accent edge)
                  visualStyle === 'neon' &&
                    (isActive || isDragging
                      ? [
                          'border border-indigo-500 bg-white text-indigo-600',
                          'shadow-[0_0_0_3px_rgba(99,102,241,0.14),0_10px_24px_-6px_rgba(99,102,241,0.35)]',
                          'dark:border-violet-400 dark:bg-[#0b0b12] dark:text-violet-200',
                          'dark:shadow-[0_0_0_3px_rgba(167,139,250,0.18),0_0_24px_-4px_rgba(139,92,246,0.65)]',
                        ].join(' ')
                      : [
                          'border border-zinc-300/80 bg-white/95',
                          isHovered ? 'border-indigo-400/70 text-indigo-600' : 'text-zinc-500',
                          'dark:border-zinc-800 dark:bg-[#0b0b10]/95',
                          isHovered ? 'dark:border-violet-400/50 dark:text-violet-300' : 'dark:text-zinc-400',
                        ].join(' ')),
                  isPressed && !isDragging ? 'brightness-95' : '',
                ].join(' ')}
              >
                {/* Soap-bubble crisp curved specular glint (only on 'soap' style — never a muddy smudge) */}
                {visualStyle === 'soap' && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 64 64"
                    fill="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M16 24 C19 15 27 11 35 12"
                      stroke="currentColor"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="text-white"
                    />
                    <circle
                      cx="14.5"
                      cy="29.5"
                      r="1.3"
                      fill="currentColor"
                      fillOpacity="0.4"
                      className="text-white"
                    />
                  </svg>
                )}

                {/* Tiny active accent dot on obsidian style */}
                {visualStyle === 'obsidian' && isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1.5 h-1 w-1 rounded-full bg-indigo-500 dark:bg-violet-400"
                  />
                )}

                <span className="relative z-10 flex items-center justify-center">
                  {item.icon}
                </span>

                <span
                  className={[
                    'relative z-10 font-medium',
                    bubbleShape === 'orb'
                      ? 'font-mono-code text-[8.5px] uppercase tracking-wider opacity-85'
                      : 'text-xs tracking-tight',
                  ].join(' ')}
                >
                  {item.label}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/*
          Stationary, full-coverage accessible hitbox pinned over the bubble's resting
          footprint — never dodges clicks on edges, and smoothly initiates elastic drag on pull.
        */}
        <button
          type="button"
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          onPointerDown={handlePointerDown}
          onClick={handleClick}
          aria-current={isActive ? 'page' : undefined}
          aria-label={item.label}
          style={{ top: threadLength + 2 }}
          className={[
            'pointer-events-auto absolute z-20 rounded-full bg-transparent touch-none',
            isDragging ? 'cursor-grabbing' : 'cursor-grab',
            'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 dark:focus-visible:outline-violet-400',
            bubbleShape === 'orb'
              ? 'h-16 w-16 sm:h-[68px] sm:w-[68px]'
              : 'h-12 w-full min-w-[96px]',
          ].join(' ')}
        />
      </div>
    </div>
  );
}

/**
 * Suspended Hanging-Bubble Navbar — zero solid horizontal bar.
 * Click any bubble for a calm push-back page switch, or hold and drag any
 * bubble to stretch its flexible elastic string and watch it spring back.
 */
export function HangingBubbleNav({
  items,
  activeId,
  onSelect,
  threadLayout = 'staggered',
  bubbleShape = 'orb',
  visualStyle = 'obsidian',
  breeze = true,
  className = '',
}: HangingBubbleNavProps) {
  return (
    <nav
      aria-label="Hanging bubble navigation"
      className={[
        'pointer-events-none flex w-full items-start justify-center gap-5 px-4 sm:gap-9',
        className,
      ].join(' ')}
    >
      {items.map((item, idx) => {
        const threadLength =
          item.threadLength ??
          (threadLayout === 'staggered'
            ? STAGGERED_THREAD_LENGTHS[idx % STAGGERED_THREAD_LENGTHS.length]
            : EVEN_THREAD_LENGTH);

        return (
          <HangingBubbleItem
            key={item.id}
            item={item}
            index={idx}
            isActive={item.id === activeId}
            threadLength={threadLength}
            bubbleShape={bubbleShape}
            visualStyle={visualStyle}
            breeze={breeze}
            onSelect={onSelect}
          />
        );
      })}
    </nav>
  );
}
