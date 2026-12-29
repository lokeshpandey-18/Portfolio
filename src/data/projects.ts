export type ProjectCategory =
  | 'All Projects'
  | 'Web Development'
  | 'Developer Tools'
  | 'Android Applications'
  | 'Offline Applications'
  | 'Creative Projects';

export type ProjectStatus =
  | 'live'
  | 'repo'
  | 'offline'
  | 'private'
  | 'unavailable';

export type ProjectPreviewType =
  | 'fido'
  | 'codelens'
  | 'rrb'
  | 'luckymusic'
  | 'canvastext'
  | 'quizverses'
  | 'wedding'
  | 'student';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  additionalCategories?: Exclude<ProjectCategory, 'All Projects'>[];
  status: ProjectStatus;
  statusLabel: string;
  description: string;
  longDescription: string;
  features: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  apkUrl?: string;
  apkInstructions?: string[];
  previewType: ProjectPreviewType;
  privacyNote?: string;
  featured?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Web Development',
  'Developer Tools',
  'Android Applications',
  'Offline Applications',
  'Creative Projects',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fido-collections',
    index: '01',
    title: 'Fido Collections',
    subtitle: 'E-Commerce Storefront & Full-Stack Fashion Platform',
    category: 'Web Development',
    status: 'live',
    statusLabel: 'Live Project',
    featured: true,
    description:
      'A responsive e-commerce application specializing in clothing and ethnic fashion, with product browsing, wishlist, checkout, order tracking, and PWA support.',
    longDescription:
      'Fido Collections is a full-stack ethnic fashion e-commerce platform built with a multi-page frontend (shop, product view, style match, wishlist, checkout, orders, tracking, and admin panel) backed by a Node.js and Express.js API, cloud media optimization via Cloudinary, and database integration.',
    features: [
      'Responsive clothing & ethnic fashion storefront with product browsing',
      'Dedicated pages for shop, product view, wishlist, checkout, and order tracking',
      'Node.js & Express.js backend API with Helmet security middleware',
      'MongoDB, Mongoose & Supabase data layer with Cloudinary image management',
      'Razorpay payment integration and PWA support (service worker & offline page)',
      'Admin panel for catalog and order management',
    ],
    techStack: [
      'HTML5',
      'Tailwind CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Supabase',
      'Cloudinary',
      'Razorpay',
      'Vercel',
    ],
    githubUrl: 'https://github.com/lokeshpandey-18/Fido-Collections',
    liveUrl: 'https://fidocollection.vercel.app/',
    previewType: 'fido',
  },
  {
    id: 'code-inspection',
    index: '02',
    title: 'Code Inspection / CodeLens Teacher',
    subtitle: 'Interactive Code Learning & Line-by-Line Inspector',
    category: 'Developer Tools',
    status: 'repo',
    statusLabel: 'Repository Only',
    featured: true,
    description:
      'An interactive coding tool designed to open local folders and code files, inspect code line-by-line in Hinglish and English, trace execution, and practice with dynamic quizzes.',
    longDescription:
      'Code Inspector Teacher is a lightweight local Node.js web platform aimed at making code comprehension approachable. It lets learners browse project folders and source files, examine logic line-by-line with bilingual (Hinglish & English) explanations, trace execution flow, and reinforce understanding with dynamic quizzes.',
    features: [
      'Open and browse local folders and source code files',
      'Line-by-line code inspection and structured explanations',
      'Bilingual Hinglish and English learning mode',
      'Execution tracing to follow program flow',
      'Dynamic quiz generation to test comprehension',
      'Lightweight Node.js server with clean browser UI',
    ],
    techStack: ['Node.js', 'JavaScript', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/lokeshpandey-18/Code_Inspection',
    previewType: 'codelens',
  },
  {
    id: 'rrb-ntpc-prep',
    index: '03',
    title: 'RRB NTPC CBT-1 Preparation App',
    subtitle: 'Offline Exam Preparation Application (Web & Android APK)',
    category: 'Offline Applications',
    additionalCategories: ['Android Applications'],
    status: 'offline',
    statusLabel: 'Offline Application',
    featured: true,
    description:
      'An offline-ready application designed for RRB NTPC CBT-1 exam preparation, built with React, TypeScript, Tailwind CSS, and packaged for Android using Capacitor.',
    longDescription:
      'Built to help aspirants prepare for the RRB NTPC CBT-1 exam without relying on constant internet connectivity. The application combines a responsive React + TypeScript + Vite interface with Capacitor Android packaging, and includes a prebuilt APK directly inside the repository.',
    features: [
      'Dedicated offline exam preparation experience',
      'Built with React, TypeScript, Vite, and Tailwind CSS',
      'Packaged as an Android app using Capacitor',
      'Prebuilt RRB-NTPC-UG-Prep.apk included in the repository',
    ],
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Capacitor', 'Android'],
    githubUrl: 'https://github.com/lokeshpandey-18/rrb_cbt1-',
    apkUrl: 'https://github.com/lokeshpandey-18/rrb_cbt1-/raw/main/RRB-NTPC-UG-Prep.apk',
    apkInstructions: [
      'Download RRB-NTPC-UG-Prep.apk from the verified GitHub repository.',
      'Open Files / File Manager on your Android device and tap the APK file.',
      'Allow "Install from unknown sources" for your browser or file manager when prompted.',
      'Complete installation and launch the app offline anytime.',
    ],
    previewType: 'rrb',
  },
  {
    id: 'lucky-music',
    index: '04',
    title: 'Lucky Music',
    subtitle: 'Offline Scheduled Bluetooth Auto Music Player for Android',
    category: 'Android Applications',
    additionalCategories: ['Offline Applications'],
    status: 'offline',
    statusLabel: 'Offline Android App',
    featured: true,
    description:
      'A lightweight, offline Android application built with Kotlin, Jetpack Compose, and Media3 ExoPlayer that automatically plays Bhajan and Pahadi songs over Bluetooth speakers on custom schedules.',
    longDescription:
      'Lucky Music (YO-J12 Auto Music Player) is a native Android app engineered for effortless, automated daily listening. Once paired with a target Bluetooth speaker, it switches between Bhajan and Pahadi playlists according to customizable daily schedules (including overnight ranges), persists folder access across reboots, and works across both internal storage and SD cards.',
    features: [
      'Automatic playback when the paired Bluetooth speaker connects',
      'Scheduled switching between Bhajan and Pahadi playlists (including overnight)',
      'Day-wise Sunday–Saturday Bhajan playlist management',
      'Internal storage and SD card folder selection with persistent permissions',
      'Recently-played avoidance to keep playback fresh for ~3–4 days',
      'Admin dashboard with schedule editor and optional PIN protection',
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Media3 ExoPlayer', 'Android'],
    githubUrl: 'https://github.com/lokeshpandey-18/song',
    // Add a verified APK URL (e.g. from GitHub Releases or /Lucky-Music.apk in public/) to show the Download APK button:
    // apkUrl: 'https://github.com/lokeshpandey-18/song/releases/latest/download/app-debug.apk',
    apkInstructions: [
      'An APK file is not currently uploaded to the GitHub repository or Releases tab yet.',
      'To build locally: clone the repository, open it in Android Studio, and build app-debug.apk (or upload it to GitHub Releases to enable direct download here).',
      'On Android: tap the built APK in Files, allow "Install from unknown sources" if prompted, and grant Bluetooth + Notifications permissions on first launch.',
    ],
    previewType: 'luckymusic',
  },
  {
    id: 'canvastext-studio',
    index: '05',
    title: 'CanvasText Studio',
    subtitle: 'Local Browser-Based Image & PDF Text Editor',
    category: 'Developer Tools',
    additionalCategories: ['Web Development'],
    status: 'repo',
    statusLabel: 'Repository Only',
    featured: true,
    description:
      'A local browser-based image and PDF text editor that detects existing text, removes it while preserving surrounding backgrounds via OpenCV inpainting, and replaces it with matched typography.',
    longDescription:
      'CanvasText Studio pairs a browser canvas editor with a local Python Flask backend. It uses Windows.Media.Ocr for images/scanned PDFs and PyMuPDF for vector PDFs, analyzes font metrics for accurate typography replacement, preserves textures with stroke-level OpenCV inpainting, and exports multi-page PDFs or images.',
    features: [
      'Automatic text detection using Windows.Media.Ocr and PyMuPDF',
      'Font family, pixel size, weight, color, spacing, and angle matching',
      'Background-preserving removal with OpenCV inpainting & grain matching',
      'Manual Box Clear, Brush, and Clone Stamp editing tools',
      'On-demand Google Fonts downloader and local TTF cache',
      'Multi-page PDF editing and export to PNG, JPG, WebP, or PDF',
    ],
    techStack: ['JavaScript', 'HTML5 Canvas', 'CSS3', 'Python', 'Flask', 'OpenCV', 'PyMuPDF'],
    githubUrl: 'https://github.com/lokeshpandey-18/CanvasText-Studio',
    previewType: 'canvastext',
  },
  {
    id: 'quizverses',
    index: '06',
    title: 'QuizVerses',
    subtitle: 'Vibe-Coded Quiz & Web Application',
    category: 'Web Development',
    status: 'unavailable',
    statusLabel: 'Temporarily Unavailable',
    description:
      'A vibe-coded web-based quiz application currently marked as temporarily unavailable while deployment details are being restored.',
    longDescription:
      'QuizVerses is a vibe-coded (AI-assisted) quiz web application listed here as a reference to its existing deployment. The live link is preserved, and full verified details will be published once the deployment is restored.',
    features: [
      'Built through vibe coding (AI-assisted rapid development)',
      'Deployment link preserved for future restoration',
    ],
    techStack: ['Web Application', 'Vibe Coded'],
    liveUrl: 'https://quizverses.netlify.app/',
    previewType: 'quizverses',
  },
  {
    id: 'wedding-invitation',
    index: '07',
    title: 'Wedding Invitation Website',
    subtitle: 'Private Creative Web Development Project',
    category: 'Creative Projects',
    status: 'private',
    statusLabel: 'Private Project',
    description:
      'A bespoke, privately developed digital wedding invitation focused on elegant editorial design, responsive layout, and smooth storytelling.',
    longDescription:
      'Created as a private creative web development project to deliver an inviting, mobile-friendly digital invitation experience. In respect of family privacy, source code, personal details, photographs, and invitation links are intentionally kept private.',
    features: [
      'Custom responsive digital invitation layout',
      'Editorial typography and refined visual presentation',
      'Built specifically for mobile and desktop guest viewing',
    ],
    techStack: ['Web Development', 'Responsive Design'],
    privacyNote:
      'Private project: source code, personal names, contact details, and photographs are intentionally excluded to protect privacy.',
    previewType: 'wedding',
  },
  {
    id: 'student-record-system',
    index: '08',
    title: 'Student Record Management System',
    subtitle: 'Console Application with Persistent File Storage',
    category: 'Offline Applications',
    additionalCategories: ['Developer Tools'],
    status: 'offline',
    statusLabel: 'Offline Console App',
    description:
      'A standalone C programming console application designed to manage student academic records reliably through persistent file storage.',
    longDescription:
      'Built in C with a structured menu-driven terminal interface, the Student Record Management System demonstrates core CRUD operations, persistent binary/text file handling, record search, and basic error handling without external database dependencies.',
    features: [
      'Add new student academic records with structured fields',
      'View all stored records in a formatted console listing',
      'Search, update, and delete individual student records',
      'Persistent file handling for reliable local storage',
      'Input and file-access error handling',
      'Clean menu-driven terminal interface',
    ],
    techStack: ['C', 'File Handling', 'CLI'],
    previewType: 'student',
  },
];
