import demoProjectVideo from '../../../public/Video Project 7.mp4';

export type ProjectPreviewKind = 'agentflow' | 'vectordocs' | 'motionlab';

export interface ProjectTechTag {
  name: string;
  group: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  year: string;
  title: string;
  tagline: string;
  /** Short card blurb shown below the video preview */
  summary: string;
  /** Personal deep-dive brief shown to the right of the hanging video */
  brief: string;
  highlights: string[];
  technologies: ProjectTechTag[];
  /** Optional real .mp4 / .webm video URL (falls back to live animated preview if omitted) */
  videoSrc?: string;
  previewKind: ProjectPreviewKind;
  accent: string;
  liveUrl: string;
  githubUrl: string;
}

export const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: 'agentflow-studio',
    number: '01',
    year: '2026',
    title: 'AgentFlow Studio',
    tagline: 'Visual Multi-Agent Orchestrator',
    summary:
      'A node-based canvas for designing, streaming, and inspecting multi-step LangGraph agent workflows in real time.',
    brief:
      'I built AgentFlow Studio to make complex LLM pipelines visible instead of a black box. Every tool call, memory hop, and branch renders live on an interactive canvas with step-by-step latency tracing via LangSmith.',
    highlights: [
      'Real-time SSE token & tool-call streaming across parallel nodes',
      'Built-in LangSmith trace inspector & replay debugger',
      'Sub-120ms semantic cache backed by a hybrid Vector DB',
    ],
    technologies: [
      { name: 'React', group: 'Frontend' },
      { name: 'TypeScript', group: 'Language' },
      { name: 'Tailwind CSS', group: 'Styling' },
      { name: 'LangGraph', group: 'AI' },
      { name: 'LangChain', group: 'AI' },
      { name: 'LangSmith', group: 'Observability' },
      { name: 'Node.js', group: 'Backend' },
      { name: 'Vector DB', group: 'Database' },
    ],
    videoSrc: demoProjectVideo,
    previewKind: 'agentflow',
    accent: '#818cf8',
    liveUrl: 'https://example.com/agentflow',
    githubUrl: 'https://github.com/shaurya-shaw',
  },
  {
    id: 'vectordocs-engine',
    number: '02',
    year: '2026',
    title: 'VectorDocs Engine',
    tagline: 'Hybrid RAG Knowledge Workspace',
    summary:
      'Semantic document ingestion and grounded Q&A workspace combining dense transformer embeddings with instant citation jumps.',
    brief:
      'Standard keyword search breaks down on messy engineering docs. VectorDocs chunks PDFs and repos into semantic embeddings, re-ranks hits with a transformer cross-encoder, and highlights exact source paragraphs.',
    highlights: [
      'Hybrid BM25 + dense vector retrieval with live relevance scores',
      'Inline source-citation hover previews with zero page reload',
      'Automated ingestion pipelines built with Python & MongoDB',
    ],
    technologies: [
      { name: 'Next.js', group: 'Framework' },
      { name: 'TypeScript', group: 'Language' },
      { name: 'Python', group: 'Backend' },
      { name: 'Transformers', group: 'AI' },
      { name: 'Langflow', group: 'AI' },
      { name: 'Vector DB', group: 'Database' },
      { name: 'MongoDB', group: 'Database' },
      { name: 'Express', group: 'API' },
    ],
    previewKind: 'vectordocs',
    accent: '#34d399',
    liveUrl: 'https://example.com/vectordocs',
    githubUrl: 'https://github.com/shaurya-shaw',
  },
  {
    id: 'gen-ui-lab',
    number: '03',
    year: '2027',
    title: 'Gen UI Component Lab',
    tagline: 'Playful Micro-Interaction Kit',
    summary:
      'A modular collection of tactile, zero-bloat portfolio components crafted with Framer Motion physics and View Transitions.',
    brief:
      'Built piece-by-piece instead of all at once — every component stays calm at rest and rewards interaction with custom physics, pixel-art characters, and smooth GPU-composited transitions.',
    highlights: [
      'View Transitions API reality-bleed, pixel-cloud & tear switches',
      'Real rubber-band SVG string physics & 3D card-dealing engines',
      'Zero external UI bloat — pure React, Tailwind v4 & Framer Motion',
    ],
    technologies: [
      { name: 'React', group: 'Frontend' },
      { name: 'TypeScript', group: 'Language' },
      { name: 'Tailwind CSS', group: 'Styling' },
      { name: 'Framer Motion', group: 'Motion' },
      { name: 'View Transitions', group: 'Web API' },
      { name: 'SVG Physics', group: 'Graphics' },
    ],
    previewKind: 'motionlab',
    accent: '#fb7185',
    liveUrl: 'https://example.com/gen-ui',
    githubUrl: 'https://github.com/shaurya-shaw/gen-ui',
  },
];
