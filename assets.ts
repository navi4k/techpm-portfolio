import { AssetStructure } from './types.ts';

/**
 * ==========================================
 * 📂 ASSET DATABASE & IMAGE CONFIGURATION
 * ==========================================
 * Public assets are served from the HTTPS asset domain.
 */

export const ASSETS: AssetStructure = {
  hero: {
    profile: 'https://assets.effipmai.com/portfolioassets/hero/profile5.png',
    backgroundShapes: ["shape1.png", "shape2.png"], 
  },
  projects: {
    project1: "https://picsum.photos/600/400?random=1",
    project2: "https://picsum.photos/600/400?random=2",
  },
  personalProjects: {
    pp1: "https://picsum.photos/600/400?random=3",
  },
  blog: {
    post1: "https://picsum.photos/600/400?random=4",
  },
  prompts: {
    lib1: "https://picsum.photos/600/400?random=5",
  },
  certifications: {
    cert1: "https://picsum.photos/600/400?random=6",
  },
  testimonials: {
  },
  timeline: {
  },
};
