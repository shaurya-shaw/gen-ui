import type React from 'react';

export interface PyramidSkill {
  id: string;
  name: string;
  category: string;
  note: string;
  /** Tile background color */
  bg: string;
  /** Subtle glow color on hover */
  glow: string;
  icon: React.ReactNode;
}

/**
 * All 15 rounded-square tech stack badges matching the user's stack,
 * ordered for a clean 4-row (10) or 5-row (15) pyramid arrangement.
 */
export const PYRAMID_SKILLS: PyramidSkill[] = [
  // Row 1 (Apex — 1)
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    note: 'Component-driven UI & interactive state',
    bg: '#1c212b',
    glow: 'rgba(97, 218, 251, 0.45)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <circle cx="18" cy="18" r="2.6" fill="#61DAFB" />
        <ellipse cx="18" cy="18" rx="12" ry="4.7" stroke="#61DAFB" strokeWidth="1.6" />
        <ellipse
          cx="18"
          cy="18"
          rx="12"
          ry="4.7"
          stroke="#61DAFB"
          strokeWidth="1.6"
          transform="rotate(60 18 18)"
        />
        <ellipse
          cx="18"
          cy="18"
          rx="12"
          ry="4.7"
          stroke="#61DAFB"
          strokeWidth="1.6"
          transform="rotate(120 18 18)"
        />
      </svg>
    ),
  },

  // Row 2 (2)
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Framework',
    note: 'Full-stack React, SSR & App Router',
    bg: '#1c212b',
    glow: 'rgba(255, 255, 255, 0.35)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <circle cx="18" cy="18" r="12" fill="#ffffff" />
        <path
          d="M14 23.5V12.5L24.5 26.2"
          stroke="#111114"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 12.5V19"
          stroke="#111114"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Language',
    note: 'Type-safe frontend & backend systems',
    bg: '#007ACC',
    glow: 'rgba(0, 122, 204, 0.5)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <text
          x="19"
          y="29"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="16"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="-0.5"
        >
          TS
        </text>
      </svg>
    ),
  },

  // Row 3 (3)
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Language',
    note: 'Core web runtime & interactive logic',
    bg: '#F0DB4F',
    glow: 'rgba(240, 219, 79, 0.5)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <text
          x="20"
          y="29"
          textAnchor="middle"
          fill="#1f1f1f"
          fontSize="16"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="-0.5"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Styling',
    note: 'Utility-first design systems & micro-UI',
    bg: '#1c212b',
    glow: 'rgba(56, 189, 248, 0.45)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <path
          d="M18 11.5c-3.4 0-5.5 1.7-6.3 5 1.3-1.7 2.8-2.3 4.4-1.9 1 .2 1.6 1 2.4 1.8 1.2 1.2 2.7 2.6 5.8 2.6 3.4 0 5.5-1.7 6.3-5-1.3 1.7-2.8 2.3-4.4 1.9-1-.2-1.6-1-2.4-1.8-1.2-1.2-2.7-2.6-5.8-2.6Zm-6.3 7.5c-3.4 0-5.5 1.7-6.3 5 1.3-1.7 2.8-2.3 4.4-1.9 1 .2 1.6 1 2.4 1.8 1.2 1.2 2.7 2.6 5.8 2.6 3.4 0 5.5-1.7 6.3-5-1.3 1.7-2.8 2.3-4.4 1.9-1-.2-1.6-1-2.4-1.8-1.2-1.2-2.7-2.6-5.8-2.6Z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Runtime',
    note: 'Event-driven APIs & server tooling',
    bg: '#1c212b',
    glow: 'rgba(131, 205, 41, 0.45)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <polygon
          points="18,5 29,11.5 29,24.5 18,31 7,24.5 7,11.5"
          stroke="#68A063"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <text
          x="18"
          y="22"
          textAnchor="middle"
          fill="#83CD29"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },

  // Row 4 (4)
  {
    id: 'express',
    name: 'Express',
    category: 'Backend',
    note: 'Lightweight REST APIs & middleware',
    bg: '#1c212b',
    glow: 'rgba(228, 228, 231, 0.35)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7">
        <text
          x="18"
          y="23"
          textAnchor="middle"
          fill="#f4f4f5"
          fontSize="17"
          fontWeight="300"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="-0.8"
        >
          ex
        </text>
      </svg>
    ),
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    note: 'Flexible document storage & schemas',
    bg: '#001E2B',
    glow: 'rgba(0, 237, 100, 0.45)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <path
          d="M18 6C14 11.5 12 16.5 12 20.5c0 4 2.5 7.2 5.4 8.4l.6 2.1.6-2.1c2.9-1.2 5.4-4.4 5.4-8.4C24 16.5 22 11.5 18 6Z"
          fill="#10AA50"
        />
        <path d="M18 7.5V29" stroke="#B8E9C8" strokeWidth="1.2" opacity="0.7" />
      </svg>
    ),
  },
  {
    id: 'redux',
    name: 'Redux',
    category: 'State',
    note: 'Predictable global state management',
    bg: '#764ABC',
    glow: 'rgba(139, 92, 246, 0.5)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <circle cx="13" cy="23.5" r="2.2" fill="#ffffff" />
        <circle cx="24" cy="22" r="2.2" fill="#ffffff" />
        <circle cx="18" cy="12" r="2.2" fill="#ffffff" />
        <path
          d="M13 23.5c-4-2-4.5-7.5-1-10.5 3-2.5 8-2 10.5 1.5"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M24 22c-2.5 3.8-8 4.2-11.5 1.5"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M18 12c4 .5 7.2 4.5 6 10"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Language',
    note: 'Scripting, automation & backend logic',
    bg: '#1c212b',
    glow: 'rgba(255, 212, 59, 0.45)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <path
          d="M18 7c-5 0-4.7 2.2-4.7 2.2v2.3h4.8v.8H11.4S8 11.9 8 17s2.9 4.9 2.9 4.9h1.7v-2.4s-.1-2.9 2.9-2.9h4.9s2.8 0 2.8-2.7V9.7S23.6 7 18 7Zm-2.6 1.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
          fill="#3776AB"
        />
        <path
          d="M18 29c5 0 4.7-2.2 4.7-2.2v-2.3h-4.8v-.8h6.7S28 24.1 28 19s-2.9-4.9-2.9-4.9h-1.7v2.4s.1 2.9-2.9 2.9h-4.9s-2.8 0-2.8 2.7v4.2S12.4 29 18 29Zm2.6-1.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },

  // Row 5 (Base — 5)
  {
    id: 'cpp',
    name: 'C++',
    category: 'Language',
    note: 'Algorithms, DSA & systems fundamentals',
    bg: '#00599C',
    glow: 'rgba(59, 130, 246, 0.5)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <text
          x="14"
          y="25"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="19"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
        >
          C
        </text>
        <text
          x="26.5"
          y="20.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="9"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
        >
          ++
        </text>
      </svg>
    ),
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    note: 'Relational schemas & SQL queries',
    bg: '#1c212b',
    glow: 'rgba(56, 189, 248, 0.4)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <path
          d="M11 11c5 1 9 4.5 11.5 9.5 1.3 2.5 2.3 4.8 4.5 5.8-2.2.3-4.2-.4-5.7-2-2.2-2.4-3.8-5.7-6.8-7.4-1.2-.7-2.4-.9-3.5-1.1 1.6-1.1 2.2-2.5 0-4.8Z"
          stroke="#e4e4e7"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="15" cy="14" r="1" fill="#38BDF8" />
      </svg>
    ),
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'API Tool',
    note: 'API testing, collections & workflows',
    bg: '#FF6C37',
    glow: 'rgba(255, 108, 55, 0.5)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <path
          d="M24 10.5c-3.2 0-7.2 3-10.2 6.8l-3.3 4.4 3.8 3.8 4.4-3.3c3.8-3 6.8-7 6.8-10.2a1.5 1.5 0 0 0-1.5-1.5Z"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="21.5" cy="14.5" r="1.8" fill="#ffffff" />
        <path d="M10.5 25.5L8.5 27.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'Deploy',
    note: 'Edge deployments & preview workflows',
    bg: '#1c212b',
    glow: 'rgba(255, 255, 255, 0.4)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <polygon points="18,8 29,27 7,27" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: 'bash',
    name: 'CLI / Shell',
    category: 'DevOps',
    note: 'Automation, git & terminal workflows',
    bg: '#1c212b',
    glow: 'rgba(74, 222, 128, 0.4)',
    icon: (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <polygon
          points="18,6 28,11.8 28,24.2 18,30 8,24.2 8,11.8"
          stroke="#e4e4e7"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <text
          x="19"
          y="23"
          textAnchor="middle"
          fill="#4ADE80"
          fontSize="10"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          $_
        </text>
      </svg>
    ),
  },
];

/**
 * Slices a flat list of skills into pyramid rows: [1], [2], [3], [4], [5]...
 */
export function buildPyramidRows(
  skills: PyramidSkill[],
  rowCount: 4 | 5
): PyramidSkill[][] {
  const rows: PyramidSkill[][] = [];
  let cursor = 0;
  for (let r = 1; r <= rowCount; r++) {
    rows.push(skills.slice(cursor, cursor + r));
    cursor += r;
  }
  return rows;
}
