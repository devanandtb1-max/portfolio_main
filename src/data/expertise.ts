import type { ExpertiseCategory } from './types';

export const expertise: ExpertiseCategory[] = [
  {
    title: 'Programming',
    description:
      'Core languages used across ML pipelines, backend services, data notebooks, and web interfaces.',
    icon: 'terminal',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML / CSS'],
  },
  {
    title: 'Artificial Intelligence',
    description:
      'Applied NLP, legal document understanding, OCR integration, and foundation-model experiments.',
    icon: 'sparkles',
    skills: [
      'Legal-BERT',
      'Amazon Chronos-2',
      'PyTorch',
      'OCR (OCR.space / EasyOCR / Tesseract)',
      'Whisper Voice-to-Text',
    ],
  },
  {
    title: 'Machine Learning',
    description:
      'Time-series forecasting, feature engineering, neural regression, and chronological model validation.',
    icon: 'brain',
    skills: [
      'LightGBM',
      'TensorFlow / Keras',
      'scikit-learn',
      'Time-Series Forecasting',
      'Feature Engineering',
      'Walk-Forward Validation',
    ],
  },
  {
    title: 'Backend Development',
    description:
      'Building lightweight Python inference APIs, serverless endpoints, and interactive ML prototypes.',
    icon: 'server',
    skills: [
      'FastAPI',
      'Streamlit',
      'Modal (Serverless)',
      'Pydantic',
      'REST / HTTP APIs',
      'pypdf',
    ],
  },
  {
    title: 'Databases',
    description:
      'Schema design, relational storage, and application data persistence for analytics and web apps.',
    icon: 'database',
    skills: ['PostgreSQL', 'Supabase', 'SQLAlchemy', 'psycopg2', 'Data Modelling'],
  },
  {
    title: 'Data Analytics',
    description:
      'Transforming raw transactional datasets into clean tabular features and interactive BI dashboards.',
    icon: 'bar-chart-3',
    skills: [
      'Polars',
      'Pandas',
      'NumPy',
      'Power BI',
      'DAX',
      'Power Query',
      'Jupyter Notebook',
    ],
  },
  {
    title: 'Automation',
    description:
      'Designing deterministic ETL workflows, scheduled data ingestion, and automated forecasting pipelines.',
    icon: 'settings',
    skills: [
      'n8n Workflows',
      'Automated Data Ingestion',
      'ETL Pipelines',
      'Parquet / PyArrow',
      'Git',
    ],
  },
  {
    title: 'Web Development',
    description:
      'Responsive, accessible client-side web applications with modern React, TypeScript, and browser APIs.',
    icon: 'globe',
    skills: [
      'React',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Web NFC API',
      'Framer Motion',
    ],
  },
];
