import { AnimatePresence, motion } from 'framer-motion';

export interface CatSpeechBubbleProps {
  visible: boolean;
  text: string;
  placement?: 'top' | 'bottom';
  /** Horizontal nudge to align the speech tail right above the cat's head (left side of sprite) */
  tailOffsetClass?: string;
}

/**
 * Crisp pixel-art comic book speech bubble that floats above (or below) the pixel cat
 * without shifting layout.
 */
export function CatSpeechBubble({
  visible,
  text,
  placement = 'top',
  tailOffsetClass = 'left-7',
}: CatSpeechBubbleProps) {
  const isTop = placement === 'top';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{
            opacity: 0,
            y: isTop ? 7 : -7,
            scale: 0.78,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: isTop ? 4 : -4,
            scale: 0.84,
          }}
          transition={{
            type: 'spring',
            stiffness: 460,
            damping: 22,
            mass: 0.65,
          }}
          style={{
            transformOrigin: isTop ? '30% 100%' : '30% 0%',
          }}
          className={[
            'pointer-events-none absolute left-0 z-30 select-none whitespace-nowrap',
            isTop ? 'bottom-full mb-3' : 'top-full mt-3',
          ].join(' ')}
        >
          {/* Stepped pixel-art comic cloud box */}
          <div
            className={[
              'relative rounded-[3px] border-2 border-[var(--text-primary)]',
              'bg-[var(--bg-surface)] px-2.5 py-1',
              'font-mono-code text-[11px] font-medium tracking-tight text-[var(--text-primary)]',
              'shadow-[3px_3px_0_0_var(--text-primary)]',
            ].join(' ')}
          >
            {/* Subtle pixel corner notches for authentic comic cloud feel */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={text}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.12 }}
                className="block leading-tight"
              >
                {text}
              </motion.span>
            </AnimatePresence>

            {/* Pixel-stepped comic speech tail pointing right at the cat's head */}
            <svg
              width="12"
              height="8"
              viewBox="0 0 12 8"
              fill="none"
              shapeRendering="crispEdges"
              aria-hidden="true"
              className={[
                'absolute',
                tailOffsetClass,
                isTop ? 'top-full -mt-[2px]' : 'bottom-full -mb-[2px] rotate-180',
              ].join(' ')}
            >
              {/* Inner fill connecting seamlessly to the bubble interior */}
              <rect x="2" y="0" width="6" height="2" fill="var(--bg-surface)" />
              <rect x="3" y="2" width="4" height="2" fill="var(--bg-surface)" />
              <rect x="4" y="4" width="2" height="2" fill="var(--bg-surface)" />
              {/* Pixel border outline + comic drop-shadow edge */}
              <rect x="1" y="2" width="2" height="2" fill="var(--text-primary)" />
              <rect x="2" y="4" width="2" height="2" fill="var(--text-primary)" />
              <rect x="3" y="6" width="3" height="2" fill="var(--text-primary)" />
              <rect x="6" y="4" width="2" height="2" fill="var(--text-primary)" />
              <rect x="7" y="2" width="2" height="2" fill="var(--text-primary)" />
              <rect x="8" y="0" width="2" height="2" fill="var(--text-primary)" />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
