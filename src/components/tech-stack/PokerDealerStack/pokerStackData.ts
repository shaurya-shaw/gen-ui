export type CompassDirection = 'south' | 'west' | 'north' | 'east';
export type DealSpeedPreset = 'snappy' | 'classic' | 'dramatic';
export type PokerSuit = '♠' | '♣' | '♦' | '♥';

export interface PokerDomainCardData {
  id: string;
  direction: CompassDirection;
  /** Dealer rotation angle (deg CW) aiming the front chute toward this direction */
  aimAngle: number;
  /** Landing offset (px) from the center of the compass stage on desktop */
  offsetX: number;
  offsetY: number;
  /** Subtle organic resting skew (deg) so cards look freshly dealt onto a table */
  restRotate: number;
  suit: PokerSuit;
  suitColor: 'ink' | 'crimson';
  rank: string;
  domain: string;
  tagline: string;
  skills: string[];
}

export const SPEED_TIMINGS: Record<
  DealSpeedPreset,
  { rotateSec: number; flightSec: number; pauseMs: number }
> = {
  snappy: { rotateSec: 0.2, flightSec: 0.36, pauseMs: 70 },
  classic: { rotateSec: 0.28, flightSec: 0.48, pauseMs: 110 },
  dramatic: { rotateSec: 0.4, flightSec: 0.65, pauseMs: 160 },
};

/**
 * Exactly 4 Poker Cards dealt in clockwise compass order:
 * South (0°) -> West (90°) -> North (180°) -> East (270°).
 */
export const POKER_DOMAIN_CARDS: PokerDomainCardData[] = [
  {
    id: 'frontend',
    direction: 'south',
    aimAngle: 0,
    offsetX: 0,
    offsetY: 204,
    restRotate: -1.2,
    suit: '♠',
    suitColor: 'ink',
    rank: 'A',
    domain: 'Frontend',
    tagline: 'Interfaces & Motion',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Framer Motion',
    ],
  },
  {
    id: 'backend',
    direction: 'west',
    aimAngle: 90,
    offsetX: -230,
    offsetY: 0,
    restRotate: 1.8,
    suit: '♣',
    suitColor: 'ink',
    rank: 'A',
    domain: 'Backend',
    tagline: 'APIs & Systems',
    skills: ['Node.js', 'Express', 'Python', 'C++', 'REST APIs', 'Postman'],
  },
  {
    id: 'database',
    direction: 'north',
    aimAngle: 180,
    offsetX: 0,
    offsetY: -204,
    restRotate: 1.1,
    suit: '♦',
    suitColor: 'crimson',
    rank: 'A',
    domain: 'Database',
    tagline: 'Storage & Search',
    skills: ['MongoDB', 'MySQL', 'Vector DB', 'Redis', 'PostgreSQL', 'Prisma'],
  },
  {
    id: 'ai',
    direction: 'east',
    aimAngle: 270,
    offsetX: 230,
    offsetY: 0,
    restRotate: -1.6,
    suit: '♥',
    suitColor: 'crimson',
    rank: 'A',
    domain: 'AI',
    tagline: 'Agents & LLMs',
    skills: [
      'LangGraph',
      'LangChain',
      'Transformers',
      'Langflow',
      'LangSmith',
      'Vector DB',
    ],
  },
];
