export interface ArchitectureNode {
  stage: string;
  title: string;
  detail: string;
  tech?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  category: string;
  repoUrl: string;
  demoUrl?: string;
  overview: string;
  problemStatement: string;
  solution: string;
  implementedFeatures: string[];
  experimentalFeatures: string[];
  techStack: string[];
  architecture: {
    summary: string;
    nodes: ArchitectureNode[];
  };
  limitations: string[];
  futureImprovements: string[];
  status: 'completed' | 'in-progress' | 'proof-of-concept';
  statusLabel: string;
  role: string;
  previewType: 'forecasting' | 'fir' | 'analytics' | 'health' | 'nfc';
}

export interface ExpertiseCategory {
  title: string;
  description: string;
  icon: string;
  skills: string[];
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail';
}
