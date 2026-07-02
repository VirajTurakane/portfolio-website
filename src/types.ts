export interface Project {
  id: string;
  title: string;
  period: string;
  description: string;
  tags: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  bulletPoints: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface Training {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  bulletPoints?: string[];
}

export interface Skill {
  name: string;
  level: number; // percentage out of 100
  category: 'frontend' | 'backend' | 'database' | 'tools';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
