export interface SkillItem {
  name: string;
  tag: string;
  short: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'violet' | 'ink';
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for software, web, and scripting',
    accent: 'blue',
    skills: [
      { name: 'JavaScript', tag: 'ES6+', short: 'JS' },
      { name: 'Python', tag: 'Scripting & Tools', short: 'Py' },
      { name: 'Java', tag: 'OOP & Core', short: 'JV' },
      { name: 'C++', tag: 'OOP & DSA', short: 'C++' },
      { name: 'SQL', tag: 'Relational Queries', short: 'SQL' },
      { name: 'C', tag: 'Fundamentals', short: 'C' },
      { name: 'TypeScript', tag: 'Verified via Projects', short: 'TS' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive, modern user interfaces',
    accent: 'violet',
    skills: [
      { name: 'HTML5', tag: 'Semantic Markup', short: 'H5' },
      { name: 'CSS3', tag: 'Layout & Motion', short: 'C3' },
      { name: 'React.js', tag: 'UI Architecture', short: 'Rx' },
      { name: 'Tailwind CSS', tag: 'Utility Styling', short: 'TW' },
      { name: 'Bootstrap', tag: 'UI Framework', short: 'BS' },
      { name: 'Responsive Web Design', tag: 'Mobile-First', short: 'RWD' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Server-side APIs and runtime foundations',
    accent: 'ink',
    skills: [
      { name: 'Node.js', tag: 'Server Runtime', short: 'NJ' },
      { name: 'Express.js', tag: 'REST APIs', short: 'EX' },
      { name: 'Flask', tag: 'Verified via CanvasText', short: 'FL' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured and document data storage',
    accent: 'blue',
    skills: [
      { name: 'MySQL', tag: 'Relational DB', short: 'MY' },
      { name: 'MongoDB', tag: 'NoSQL Document DB', short: 'MG' },
      { name: 'Supabase', tag: 'Verified via Fido', short: 'SB' },
    ],
  },
  {
    id: 'android',
    title: 'Android Development',
    subtitle: 'Offline-first and hybrid mobile applications',
    accent: 'violet',
    skills: [
      { name: 'Kotlin', tag: 'Android Native', short: 'KT' },
      { name: 'Jetpack Compose', tag: 'Declarative UI', short: 'JC' },
      { name: 'Media3 ExoPlayer', tag: 'Audio Playback', short: 'M3' },
      { name: 'Capacitor', tag: 'Verified via RRB App', short: 'CP' },
    ],
  },
  {
    id: 'cloud-tools',
    title: 'Cloud, Deployment & Tools',
    subtitle: 'Version control, media, and hosting',
    accent: 'ink',
    skills: [
      { name: 'AWS Cloud Concepts', tag: 'Cloud Practitioner', short: 'AWS' },
      { name: 'Cloudinary', tag: 'Media Pipeline', short: 'CL' },
      { name: 'Vercel', tag: 'Frontend & Edge', short: 'VC' },
      { name: 'Render', tag: 'Backend Hosting', short: 'RN' },
      { name: 'Git', tag: 'Version Control', short: 'GIT' },
      { name: 'GitHub', tag: 'Collaboration', short: 'GH' },
      { name: 'VS Code', tag: 'Editor', short: 'VS' },
      { name: 'npm', tag: 'Package Manager', short: 'NPM' },
    ],
  },
  {
    id: 'cs-core',
    title: 'Computer Science Foundations',
    subtitle: 'Core academic and engineering concepts',
    accent: 'blue',
    skills: [
      { name: 'Data Structures & Algorithms', tag: 'Problem Solving', short: 'DSA' },
      { name: 'Object-Oriented Programming', tag: 'Design Paradigm', short: 'OOP' },
      { name: 'Database Management Systems', tag: 'DBMS Concepts', short: 'DB' },
    ],
  },
];

export const CONSTELLATION_NODES = [
  'React.js',
  'JavaScript',
  'TypeScript',
  'Node.js',
  'Python',
  'Kotlin',
  'C++',
  'MongoDB',
  'MySQL',
  'Tailwind',
  'Express.js',
  'Git',
];
