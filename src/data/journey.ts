export interface JourneyStep {
  id: string;
  phase: string;
  title: string;
  summary: string;
  tags: string[];
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 'fundamentals',
    phase: '01',
    title: 'Learning Programming Fundamentals',
    summary:
      'Started with core programming logic, control flow, file handling, and problem-solving using C, C++, and Python.',
    tags: ['C', 'C++', 'Python', 'Logic'],
  },
  {
    id: 'web-tech',
    phase: '02',
    title: 'Exploring Web Technologies',
    summary:
      'Moved into semantic HTML5, modern CSS3, Tailwind CSS, and JavaScript to turn static layouts into interactive interfaces.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind'],
  },
  {
    id: 'responsive-apps',
    phase: '03',
    title: 'Developing Responsive Applications',
    summary:
      'Built mobile-first, accessible web interfaces with React.js and thoughtful user flows designed for real screens.',
    tags: ['React.js', 'Responsive UI', 'UX'],
  },
  {
    id: 'software-projects',
    phase: '04',
    title: 'Building Software Projects',
    summary:
      'Created practical tools including an e-commerce storefront, a code inspection tool, an offline exam prep app, and a browser-based text editor.',
    tags: ['Full-Stack', 'Dev Tools', 'PWA'],
  },
  {
    id: 'android-dev',
    phase: '05',
    title: 'Exploring Android Development',
    summary:
      'Expanded into native Android with Kotlin, Jetpack Compose, and Media3 ExoPlayer to build an offline Bluetooth music app.',
    tags: ['Kotlin', 'Jetpack Compose', 'Media3'],
  },
  {
    id: 'db-deploy',
    phase: '06',
    title: 'Databases & Deployment',
    summary:
      'Worked with MySQL, MongoDB, Node.js, Express.js, Cloudinary, Vercel, and Render to connect backends and ship applications.',
    tags: ['Node.js', 'MongoDB', 'MySQL', 'Vercel'],
  },
  {
    id: 'continuous',
    phase: '07',
    title: 'Continuously Improving Engineering Craft',
    summary:
      'Deepening knowledge in Data Structures & Algorithms, OOP, DBMS, and clean software architecture through consistent building.',
    tags: ['DSA', 'OOP', 'DBMS', 'Growth'],
  },
];
