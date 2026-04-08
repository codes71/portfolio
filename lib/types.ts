export interface HeroHighlight {
  label: string;
  value: string;
}

export interface SystemReadout {
  label: string;
  value: string;
}

export interface ActivityItem {
  label: string;
  status: string;
  timestamp: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
  technologies: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  description: string;
  status: string;
  skills: string[];
}
