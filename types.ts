export enum Theme {
  DarkGradient = 'dark-gradient',
  LightMinimal = 'light-minimal',
  AquaTeal = 'aqua-teal',
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ProjectCard {
  id: string;
  title: string;
  subtitle: string;
  category: 'Work' | 'Personal' | 'Blog' | 'Prompt' | 'Certification';
  imagePlaceholder: string;
  link: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  role: string;
  company: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string; // We will map this to Lucide icons
}

// Interface to simulate the folder structure requirement
export interface AssetStructure {
  hero: {
    profile: string;
    backgroundShapes: string[];
  };
  projects: Record<string, string>;
  personalProjects: Record<string, string>;
  blog: Record<string, string>;
  prompts: Record<string, string>;
  certifications: Record<string, string>;
  testimonials: Record<string, string>;
  timeline: Record<string, string>;
}