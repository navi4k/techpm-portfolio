import { AssetStructure } from './types.ts';

/**
 * ==========================================
 * 📂 ASSET DATABASE & IMAGE CONFIGURATION
 * ==========================================
 * Using wsrv.nl proxy to serve HTTP assets over HTTPS for security compliance.
 */

export const ASSETS: AssetStructure = {
  hero: {
    profile: "https://wsrv.nl/?url=http://46.202.177.237:9000/portfolioassets/hero/profile5.png",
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
