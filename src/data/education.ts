export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  boardOrUniversity: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  current?: boolean;
  description: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications',
    institution: 'MIET Kumaon, Kumaun University',
    boardOrUniversity: 'Undergraduate Degree',
    period: '2024 – 2027',
    scoreLabel: 'Current Aggregate',
    scoreValue: '61.55%',
    current: true,
    description:
      'Focused on software development, data structures, object-oriented programming, database management systems, and modern web technologies.',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (12th)',
    institution: 'Atal Utkrisht Govt. Intercollege',
    boardOrUniversity: 'CBSE Board',
    period: 'Completed',
    scoreLabel: 'Aggregate Score',
    scoreValue: '69.4%',
    description:
      'Built strong analytical and problem-solving foundations prior to pursuing undergraduate studies in computer applications.',
  },
  {
    id: 'highschool',
    degree: 'High School (10th)',
    institution: 'N.K.B Public High School',
    boardOrUniversity: 'UK Board',
    period: 'Completed',
    scoreLabel: 'Aggregate Score',
    scoreValue: '79.0%',
    description:
      'Completed secondary education with consistent academic performance and an early curiosity for computers and technology.',
  },
];
