
export interface NavLink {
  name: string;
  href: string;
}

export interface SocialLink {
  name: 'GitHub' | 'LinkedIn';
  url: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  stack: string[];
}

export interface Project {
  title: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface Skills {
  frontend: string[];
  backend: string[];
  tools: string[];
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Contact {
  email: string;
  phone: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  navLinks: NavLink[];
  socials: SocialLink[];
  about: string;
  experiences: Experience[];
  projects: Project[];
  skills: Skills;
  coursework: string[];
  certifications: Certification[];
  contact: Contact;
}
