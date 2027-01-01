import { motion } from 'framer-motion';
import { useId } from 'react';

interface CelestialApertureIconProps {
  isDark: boolean;
  isHovered: boolean;
  sizePx?: number;
}

const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 22,
  mass: 0.7,
};

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function CelestialApertureIcon({
  isDark,
  isHovered,
  sizePx = 18,
}: CelestialApertureIconProps) {
  const maskId = useId();

  return (
    <motion.svg
      width={sizePx}
      height={sizePx}
      viewBox="0 0 24 24"
      fill="none"
      className="overflow-visible"
      animate={{
        rotate: isDark ? (isHovered ? -28 : -16) : isHovered ? 24 : 0,
      }}
      transition={SPRING_SNAPPY}
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="24" height="24" fill="white" />
          {/* Eclipse shadow circle slides in to carve a razor-clean crescent moon */}
          <motion.circle
            r="6.2"
            fill="black"
            initial={false}
            animate={{
              cx: isDark ? (isHovered ? 16.4 : 15.6) : 24,
              cy: isDark ? (isHovered ? 7.6 : 8.4) : 4,
            }}
            transition={SPRING_SNAPPY}
          />
        </mask>
      </defs>

      {/* Main celestial body */}
      <motion.circle
        cx="12"
        cy="12"
        fill="currentColor"
        mask={`url(#${maskId})`}
        initial={false}
        animate={{
          r: isDark ? 6.8 : isHovered ? 5.2 : 4.7,
        }}
        transition={SPRING_SNAPPY}
      />

      {/* Solar rays retract cleanly into the core when entering Dark Reality */}
      <motion.g
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={false}
        animate={{
          scale: isDark ? 0.35 : isHovered ? 1.08 : 1,
          opacity: isDark ? 0 : 1,
        }}
        style={{ originX: '12px', originY: '12px' }}
        transition={SPRING_SNAPPY}
      >
        {RAY_ANGLES.map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 12 + Math.cos(rad) * 7.8;
          const y1 = 12 + Math.sin(rad) * 7.8;
          const x2 = 12 + Math.cos(rad) * 9.8;
          const y2 = 12 + Math.sin(rad) * 9.8;
          return (
            <line
              key={angle}
              x1={x1.toFixed(2)}
              y1={y1.toFixed(2)}
              x2={x2.toFixed(2)}
              y2={y2.toFixed(2)}
            />
          );
        })}
      </motion.g>

      {/* Tiny incursion star spark that appears beside the crescent in Dark Reality */}
      <motion.path
        d="M18.6 4.2L19.1 5.6L20.5 6.1L19.1 6.6L18.6 8L18.1 6.6L16.7 6.1L18.1 5.6L18.6 4.2Z"
        fill="currentColor"
        initial={false}
        animate={{
          scale: isDark ? (isHovered ? 1.2 : 0.95) : 0,
          opacity: isDark ? 0.95 : 0,
          rotate: isDark ? (isHovered ? 45 : 0) : -45,
        }}
        style={{ originX: '18.6px', originY: '6.1px' }}
        transition={{ ...SPRING_SNAPPY, delay: isDark ? 0.06 : 0 }}
      />
    </motion.svg>
  );
}
