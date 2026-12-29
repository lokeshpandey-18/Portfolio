export interface CertificationItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: 'code' | 'terminal' | 'cloud' | 'shield';
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'frontend-dev',
    title: 'Frontend Developer Certification',
    category: 'Web Development',
    description:
      'Covers foundational and modern frontend engineering practices for building responsive, interactive user interfaces.',
    icon: 'code',
  },
  {
    id: 'python-prog',
    title: 'Python Programming Certification',
    category: 'Programming',
    description:
      'Focuses on core Python syntax, problem-solving, data structures, and writing clean, maintainable scripts and applications.',
    icon: 'terminal',
  },
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Certification',
    category: 'Cloud Computing',
    description:
      'Demonstrates understanding of foundational AWS cloud practitioner concepts, services, and deployment fundamentals.',
    icon: 'cloud',
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security Certification',
    category: 'Security',
    description:
      'Covers essential cybersecurity awareness, threat fundamentals, and secure practices for modern computing environments.',
    icon: 'shield',
  },
];
