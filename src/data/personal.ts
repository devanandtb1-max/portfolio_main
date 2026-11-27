import type { SocialLink } from './types';

export const personalInfo = {
  name: 'Devanand T.B',
  wordmark: 'Devanand.',
  title: 'Computer Science and Engineering Graduate',
  specialization: 'Artificial Intelligence and Machine Learning',
  eyebrow: 'ARTIFICIAL INTELLIGENCE / MACHINE LEARNING / SOFTWARE DEVELOPMENT',
  heroHeading: 'Building intelligence into everyday solutions.',
  heroIntro:
    "I'm Devanand T.B, a Computer Science and Engineering graduate specializing in Artificial Intelligence and Machine Learning, with an interest in applied AI, intelligent automation and software development.",
  email: 'devanandtb1@gmail.com',
  githubUrl: 'https://github.com/devanandtb1-max',
  linkedinUrl: 'https://www.linkedin.com/in/devanand-tb-589030274',
  // Provide a path (e.g. '/profile-photo.webp') once the approved portrait asset is placed in public/.
  profilePhotoUrl: '/profile-photo.webp' as string | null,
  // Provide a path (e.g. '/Devanand_TB_Resume.pdf') only when an approved resume file is added to public/.
  resumeUrl: null as string | null,
  education: {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    specialization: 'Artificial Intelligence and Machine Learning',
    institution: 'Sree Chitra Thirunal College of Engineering',
    shortInstitution: 'SCTCE, Thiruvananthapuram',
    period: '2022 – 2026',
  },
  about: {
    paragraphs: [
      'I am a Computer Science and Engineering graduate specializing in Artificial Intelligence and Machine Learning from Sree Chitra Thirunal College of Engineering. My work centers on applied artificial intelligence, predictive modelling, natural language processing, software engineering, and intelligent automation.',
      'Across recent engineering projects, I have worked on time-series retail demand forecasting with LightGBM and Amazon Chronos-2, legal document OCR and NLP pipelines for First Information Reports, PostgreSQL and Power BI analytics workflows, and full-stack TypeScript prototypes.',
    ],
    focusAreas: [
      'Applied Artificial Intelligence',
      'Machine Learning',
      'Predictive Modelling',
      'Natural Language Processing',
      'Software Engineering',
      'Intelligent Automation',
    ],
  },
};

export const socialLinks: SocialLink[] = [
  {
    label: 'Email',
    handle: personalInfo.email,
    url: `mailto:${personalInfo.email}`,
    icon: 'mail',
  },
  {
    label: 'GitHub',
    handle: 'github.com/devanandtb1-max',
    url: personalInfo.githubUrl,
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/devanand-tb-589030274',
    url: personalInfo.linkedinUrl,
    icon: 'linkedin',
  },
];
