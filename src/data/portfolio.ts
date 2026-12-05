export interface JourneyStage {
  index: string;
  code: string;
  title: string;
  tag: string;
  description: string;
  artifacts: string[];
}

export type ProjectCategory = 'ONGOING' | 'PROTOTYPE' | 'EXPERIMENT';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  status: string;
  description: string;
  focusNote: string;
  technologies: string[];
  visualType: 'newtab' | 'sashtya' | 'skilldna' | 'echoes' | 'spillatea';
  githubUrl: string;
  liveUrl?: string;
}

export interface ArchiveExperiment {
  id: string;
  code: string;
  title: string;
  category: string;
  summary: string;
  status: string;
}

export interface ExplorationDomain {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
  logNote: string;
}

export interface CreativeDiscipline {
  id: string;
  index: string;
  title: string;
  aspect: string;
  description: string;
  keywords: string[];
}

export interface NextChapterGoal {
  index: string;
  title: string;
  detail: string;
}

export const IDENTITY = {
  name: 'Shome Talukdar',
  firstName: 'SHOME',
  lastName: 'TALUKDAR',
  monogram: 'SHOME TALUKDAR',
  handle: 'ShomeTalukdar',
  heroSubtitle: 'COMPUTER SCIENCE ENGINEERING STUDENT',
  heroIntro:
    'Exploring technology, designing experiences, and building things that make me curious.',
  email: 'talukdarshome@gmail.com',
  githubUrl: 'https://github.com/ShomeTalukdar',
} as const;

export const NAV_ITEMS = [
  { id: 'journey', label: 'JOURNEY' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'exploring', label: 'EXPLORING' },
  { id: 'beyond', label: 'BEYOND' },
  { id: 'next', label: 'NEXT' },
  { id: 'contact', label: 'CONTACT' },
] as const;

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    index: '01',
    code: 'PHASE // 001',
    title: 'THE FOUNDATION',
    tag: 'LOGIC & FUNDAMENTALS',
    description:
      'Started exploring programming through C and Python, developing an understanding of programming fundamentals, structured thinking, and problem-solving.',
    artifacts: ['C', 'Python', 'Problem Solving', 'Core CS Fundamentals'],
  },
  {
    index: '02',
    code: 'PHASE // 002',
    title: 'THE CREATIVE SIDE',
    tag: 'DESIGN & PERCEPTION',
    description:
      'Became increasingly interested in visual design, UI/UX, digital interfaces, typography, and creative experimentation — paying closer attention to how software actually feels.',
    artifacts: ['Visual Design', 'UI/UX', 'Typography', 'Interface Systems'],
  },
  {
    index: '03',
    code: 'PHASE // 003',
    title: 'BUILDING THINGS',
    tag: 'WEB & INTERACTIVITY',
    description:
      'Started exploring web development, frontend technologies, interactive experiences, and personal projects — turning abstract ideas into real browser environments.',
    artifacts: ['HTML / CSS', 'JavaScript', 'React', 'Personal Builds'],
  },
  {
    index: '04',
    code: 'PHASE // 004',
    title: 'EXPLORING AI',
    tag: 'INTELLIGENT SYSTEMS',
    description:
      'Began exploring AI/ML, generative AI, AI-assisted development, and practical ways to integrate intelligent systems into thoughtful digital products.',
    artifacts: ['AI / ML', 'Generative AI', 'AI-Assisted Workflows', 'Product Intelligence'],
  },
  {
    index: '05',
    code: 'PHASE // 005',
    title: 'THE NEXT CHAPTER',
    tag: 'WORLDS & DEEPER ENGINEERING',
    description:
      'Currently exploring game development, Unity, Unreal Engine, Blender, interactive environments, and deeper software engineering.',
    artifacts: ['Unity', 'Unreal Engine', 'Blender', 'Software Engineering'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'newtab',
    index: '01',
    name: 'CUSTOM INTERACTIVE NEW TAB',
    subtitle: 'Personal Browser Environment & Visual Experiment',
    category: 'EXPERIMENT',
    status: 'ONGOING EXPERIMENT',
    description:
      'A personal monochrome browser start page designed to replace the default new tab with a calm, interactive digital space built around subtle particles, minimal typography, and quiet ambient details.',
    focusNote:
      'The direct visual inspiration behind this portfolio — exploring what everyday personal software can feel like when stripped of clutter.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Canvas', 'Interface Design'],
    visualType: 'newtab',
    githubUrl: 'https://github.com/ShomeTalukdar',
  },
  {
    id: 'sashtya',
    index: '02',
    name: 'SASHTYA',
    subtitle: 'Healthcare-Focused Digital Platform',
    category: 'ONGOING',
    status: 'IN DEVELOPMENT',
    description:
      'A healthcare-focused digital platform aimed at presenting health-related information and user journeys with clarity, calmness, and dependable frontend structure.',
    focusNote:
      'Prioritizing legible hierarchy, restrained visual tone, and human-centered interface decisions.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'UI/UX Design'],
    visualType: 'sashtya',
    githubUrl: 'https://github.com/ShomeTalukdar',
  },
  {
    id: 'skilldna',
    index: '03',
    name: 'SKILLDNA / PLANLEY',
    subtitle: 'AI-Powered Skill Gap & Career Intelligence Platform',
    category: 'ONGOING',
    status: 'ACTIVE BUILD',
    description:
      'An AI-oriented skill gap and career intelligence platform exploring how learners and students can understand where they stand and plan clear, structured growth paths.',
    focusNote:
      'Exploring the intersection of intelligent analysis and clean, uncluttered product interfaces.',
    technologies: ['Python', 'React', 'JavaScript', 'Tailwind CSS', 'AI/ML Concepts'],
    visualType: 'skilldna',
    githubUrl: 'https://github.com/ShomeTalukdar',
  },
  {
    id: 'echoes',
    index: '04',
    name: 'ECHOES ACROSS THE SOLAR SYSTEM',
    subtitle: 'Interactive 3D Solar System Experience',
    category: 'PROTOTYPE',
    status: 'INTERACTIVE PROTOTYPE',
    description:
      'An interactive 3D web experience traversing the solar system — translating orbital space, scale, and quiet astronomical atmosphere into an exploratory digital piece.',
    focusNote:
      'Investigating real-time spatial interaction, visual storytelling, and browser-based 3D graphics.',
    technologies: ['JavaScript', 'HTML', 'CSS', '3D Web Graphics', 'Interactive Design'],
    visualType: 'echoes',
    githubUrl: 'https://github.com/ShomeTalukdar',
  },
  {
    id: 'spillatea',
    index: '05',
    name: 'SPILLATEA',
    subtitle: 'Anonymous College Discussion Platform',
    category: 'ONGOING',
    status: 'WORK IN PROGRESS',
    description:
      'An anonymous discussion platform conceived for college communities — focusing on candid campus conversations, straightforward posting flows, and fast mobile-friendly reading.',
    focusNote:
      'Designing lightweight social interaction patterns without noisy visual distractions.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Product Design'],
    visualType: 'spillatea',
    githubUrl: 'https://github.com/ShomeTalukdar',
  },
];

export const ARCHIVE_EXPERIMENTS: ArchiveExperiment[] = [
  {
    id: 'binary-eye-engine',
    code: 'EXP-01',
    title: 'Binary Observation Engine',
    category: 'Procedural Canvas',
    summary:
      'Real-time canvas architecture generating independent almond eyes strictly from 0s and 1s with synchronized awakening, organic blinking, and gaze tracking.',
    status: 'LIVE IN SYSTEM',
  },
  {
    id: 'interface-studies',
    code: 'EXP-02',
    title: 'Monochrome Interface & Typography Studies',
    category: 'UI/UX Prototypes',
    summary:
      'Ongoing Figma and code explorations testing dark-mode contrast, restrained white luminescence, grid rhythm, and micro-interaction timing.',
    status: 'CONTINUOUS',
  },
  {
    id: 'spatial-sandbox',
    code: 'EXP-03',
    title: '3D, Game & Real-Time Graphics Sandbox',
    category: 'Game Dev Exploration',
    summary:
      'Early scenes, shaders, and spatial sketches across Blender, Unity, and Unreal Engine as part of expanding into interactive 3D worlds.',
    status: 'EARLY EXPLORATION',
  },
];

export const EXPLORATION_DOMAINS: ExplorationDomain[] = [
  {
    id: 'programming',
    index: '01',
    title: 'PROGRAMMING',
    subtitle: 'Core Languages & Problem Solving',
    items: ['C', 'Python', 'JavaScript', 'TypeScript'],
    logNote:
      'Strengthening language fluency, clean abstractions, and foundational computer science thinking across systems and application code.',
  },
  {
    id: 'web',
    index: '02',
    title: 'WEB',
    subtitle: 'Interfaces & Interactive Frontend',
    items: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
    logNote:
      'Crafting responsive component architectures, editorial layouts, and fluid canvas-backed browser experiences.',
  },
  {
    id: 'creative',
    index: '03',
    title: 'CREATIVE',
    subtitle: 'Visual Craft & Product Design',
    items: ['Figma', 'Photoshop', 'Canva', 'UI/UX'],
    logNote:
      'Developing sharper taste in typography, visual composition, prototyping, and end-to-end digital product presentation.',
  },
  {
    id: 'gamedev',
    index: '04',
    title: 'GAME DEVELOPMENT',
    subtitle: 'Real-Time Worlds & 3D Tooling',
    items: ['Unity', 'Unreal Engine', 'Blender'],
    logNote:
      'Exploring real-time rendering, 3D modeling pipelines, spatial environments, and interactive game systems.',
  },
  {
    id: 'intelligence',
    index: '05',
    title: 'INTELLIGENCE',
    subtitle: 'Applied AI & Emerging Workflows',
    items: ['AI / ML', 'Generative AI', 'AI-Assisted Development'],
    logNote:
      'Studying machine learning concepts, experimenting with generative tools, and learning how intelligent systems enhance real software.',
  },
];

export const CREATIVE_DISCIPLINES: CreativeDiscipline[] = [
  {
    id: 'visual-design',
    index: '01',
    title: 'Visual Design',
    aspect: 'COMPOSITION & CONTRAST',
    description:
      'Working with proportion, monochrome balance, negative space, and subtle illumination so interfaces carry atmosphere before a single word is read.',
    keywords: ['Hierarchy', 'Negative Space', 'Visual Restraint'],
  },
  {
    id: 'ui-ux',
    index: '02',
    title: 'UI / UX',
    aspect: 'CLARITY & FLOW',
    description:
      'Structuring information and interaction sequences so complex digital tools feel calm, legible, and immediately intuitive.',
    keywords: ['Information Architecture', 'Interaction Flow', 'Usability'],
  },
  {
    id: 'creative-problem-solving',
    index: '03',
    title: 'Creative Problem-Solving',
    aspect: 'UNCONVENTIONAL ANGLES',
    description:
      'Approaching engineering and design challenges from first principles — finding solutions that are both technically sound and visually memorable.',
    keywords: ['Systems Thinking', 'Experimentation', 'Originality'],
  },
  {
    id: 'digital-experiences',
    index: '04',
    title: 'Digital Experiences',
    aspect: 'LIVING INTERFACES',
    description:
      'Building software that reacts subtly to presence, timing, and curiosity — turning static pages into coherent digital environments.',
    keywords: ['Atmosphere', 'Micro-Feedback', 'Presence'],
  },
  {
    id: 'computer-graphics',
    index: '05',
    title: 'Computer Graphics',
    aspect: 'PROCEDURAL FORM',
    description:
      'Exploring canvas mathematics, real-time geometry, lighting, and procedural motion to render expressive visuals directly in code.',
    keywords: ['Canvas 2D', 'Spatial Math', 'Real-Time Motion'],
  },
  {
    id: 'game-development',
    index: '06',
    title: 'Game Development',
    aspect: 'INTERACTIVE WORLDS',
    description:
      'Stepping into Unity, Unreal Engine, and Blender to learn how environments, mechanics, and player feedback combine into interactive worlds.',
    keywords: ['Unity', 'Unreal Engine', 'Blender'],
  },
  {
    id: 'visual-storytelling',
    index: '07',
    title: 'Visual Storytelling',
    aspect: 'PACING & NARRATIVE',
    description:
      'Using sequence, motion cadence, typography, and environmental cues to guide visitors through an idea without over-explaining it.',
    keywords: ['Choreography', 'Sequence', 'Mood'],
  },
  {
    id: 'presentation',
    index: '08',
    title: 'Presentation & Communication',
    aspect: 'ARTICULATING IDEAS',
    description:
      'Translating technical concepts into clear narratives, structured decks, and polished demos that resonate with both engineers and non-technical audiences.',
    keywords: ['Clarity', 'Visual Decks', 'Product Framing'],
  },
];

export const NEXT_CHAPTER_GOALS: NextChapterGoal[] = [
  {
    index: '01',
    title: 'Become a Stronger Software Developer',
    detail:
      'Deepen fundamentals in software architecture, data structures, clean code, and building reliable end-to-end applications.',
  },
  {
    index: '02',
    title: 'Explore AI / ML More Deeply',
    detail:
      'Move beyond surface-level tooling toward a stronger grasp of machine learning principles and practical intelligent systems.',
  },
  {
    index: '03',
    title: 'Build Interactive Digital Products',
    detail:
      'Ship thoughtful web applications and tools where usability, performance, and visual polish work together seamlessly.',
  },
  {
    index: '04',
    title: 'Step Into Game Development & Graphics',
    detail:
      'Continue learning Unity, Unreal Engine, Blender, and real-time computer graphics to build expressive interactive environments.',
  },
  {
    index: '05',
    title: 'Combine Design Thinking With Engineering',
    detail:
      'Bridge the gap between how something is architected under the hood and how clearly, smoothly, and memorably people experience it.',
  },
  {
    index: '06',
    title: 'Create Meaningful Projects',
    detail:
      'Focus on work driven by genuine curiosity — building projects that solve real problems, test new ideas, and leave a distinct signature.',
  },
];
