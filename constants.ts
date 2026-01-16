import { NavLink, ProjectCard, SocialLink, Theme, TimelineItem, Testimonial } from './types.ts';
import { ASSETS } from './assets.ts';
import { siteImages } from './data/siteImages.ts';

export * from './assets.ts'; 

export const heroContent = {
  headline: "Building the bridge between Vision & Execution.",
  subheadline:
    "Senior Technical Program & Project Leader delivering large-scale transformation across AI, Cloud, and Enterprise Modernization.",
  valueStatement:
    "Leading strategy and execution for complex global initiatives across Healthcare, Banking, and Retail.",
  pills: [
    "AI & Cloud Transformation",
    "Global Program Leadership",
    "Digital Modernization",
    "Fortune 500 Delivery",
    "Strategic Excellence"
  ],
  metrics: [
    { value: "25+", label: "Years Experience" },
    { value: "$50M+", label: "Programs Delivered" },
    { value: "25+", label: "Enterprise Initiatives" }
  ]
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' }, 
  { label: 'Work', href: '/work' },
  { label: 'Personal Projects', href: '/personal-projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Prompts', href: '/prompts' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Contact', href: '/#contact' },
];

export const CARDS_DATA: ProjectCard[] = [
  {
    id: '1',
    title: 'Enterprise Cloud Migration',
    subtitle: 'Leading a 500+ server migration to AWS.',
    category: 'Work',
    imagePlaceholder: siteImages.work,
    link: '/work',
  },
  {
    id: '2',
    title: 'AI Productivity Suite',
    subtitle: 'Open source toolset for PMs using Gemini.',
    category: 'Personal',
    imagePlaceholder: siteImages.personal,
    link: '/personal-projects',
  },
  {
    id: '3',
    title: 'The Future of Agile',
    subtitle: 'Thoughts on methodology in the AI era.',
    category: 'Blog',
    imagePlaceholder: siteImages.blog,
    link: '/blog',
  },
  {
    id: '4',
    title: 'Prompt Engineering Library',
    subtitle: 'Curated system instructions for complex tasks.',
    category: 'Prompt',
    imagePlaceholder: siteImages.prompts,
    link: '/prompts',
  },
  {
    id: '5',
    title: 'PMP & Scrum Master',
    subtitle: 'Certified Professional Achievements.',
    category: 'Certification',
    imagePlaceholder: siteImages.certifications,
    link: '/certifications',
  },
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 'tm1',
    year: '2024 – Present',
    role: 'Senior Technical Project Manager',
    company: 'Consultant – AI & SaaS Programs',
    description: 'Delivering concept-to-MVP for AI platforms and micro-SaaS automation.',
  },
  {
    id: 'tm2',
    year: '2022 – 2024',
    role: 'Senior Technical Project Manager',
    company: 'NCR Corporation',
    description: 'Led $25M banking modernization and AI/ML fraud prevention initiatives.',
  },
  {
    id: 'tm3',
    year: '2020 – 2022',
    role: 'Director / Technical Program Manager',
    company: 'PointClickCare',
    description: 'Directed Azure migration and healthcare data platform modernization.',
  },
  {
    id: 'tm4',
    year: '2018 – 2020',
    role: 'Director of Engineering',
    company: 'Teradata',
    description: 'Transformed CRM and Retail Analytics into cloud-native SaaS platforms.',
  },
  {
    id: 'tm5',
    year: '2001 – 2018',
    role: 'Leadership & Engineering Roles',
    company: 'NCR & Teradata',
    description: 'Established CI/CD foundations and led 25+ enterprise delivery projects.',
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    quote: "Naveed brings an exceptional balance of technical depth and strategic vision. He transformed our delivery process.",
    author: "Sarah Jenkins",
    role: "VP of Engineering @ Fintech Co"
  },
  {
    id: '2',
    quote: "One of the few leaders who can speak fluent engineer and fluent executive. A rare talent in program management.",
    author: "David Chen",
    role: "CTO @ HealthTech Startup"
  },
  {
    id: '3',
    quote: "His ability to manage complex risks while keeping the team motivated is unmatched. Delivered our project 2 weeks early.",
    author: "Elena Rodriguez",
    role: "Product Director @ Retail Giant"
  },
  {
    id: '4',
    quote: "Absolute clarity in communication. Naveed turned our chaotic roadmap into a well-oiled machine.",
    author: "Michael Chang",
    role: "Senior Product Manager @ SaaS Inc"
  },
  {
    id: '5',
    quote: "The prompt engineering library he built saved our support team hundreds of hours. Innovative thinker.",
    author: "Jessica Alverez",
    role: "Head of Operations @ AI Corp"
  },
  {
    id: '6',
    quote: "A true mentor and leader. He not only manages projects but elevates everyone around him.",
    author: "Robert Smith",
    role: "Lead Developer @ Tech Solutions"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'LinkedIn', url: '#', iconName: 'Linkedin' },
  { platform: 'GitHub', url: '#', iconName: 'Github' },
];

export const getThemeStyles = (theme: Theme) => {
  switch (theme) {
    case Theme.DarkGradient:
      return {
        bg: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900',
        text: 'text-slate-100',
        textMuted: 'text-slate-400',
        accent: 'text-cyan-400',
        accentBg: 'bg-cyan-500',
        accentBorder: 'border-cyan-500',
        cardBg: 'bg-slate-800/50 backdrop-blur-md border border-slate-700',
        navBg: 'bg-slate-900/80 backdrop-blur-md border-b border-slate-800',
        buttonPrimary: 'bg-cyan-500 hover:bg-cyan-400 text-slate-900',
        buttonSecondary: 'bg-transparent border border-slate-400 hover:border-cyan-400 hover:text-cyan-400 text-slate-300',
        timelineLine: 'bg-slate-700',
        timelineNode: 'bg-cyan-500',
      };
    case Theme.LightMinimal:
      return {
        bg: 'bg-slate-50',
        text: 'text-slate-900',
        textMuted: 'text-slate-500', 
        accent: 'text-orange-600',
        accentBg: 'bg-orange-600',
        accentBorder: 'border-orange-200',
        cardBg: 'bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all',
        navBg: 'bg-white/90 backdrop-blur-md border-b border-slate-200',
        buttonPrimary: 'bg-orange-600 hover:bg-orange-700 text-white shadow-lg',
        buttonSecondary: 'bg-white border border-slate-300 hover:border-orange-600 hover:text-orange-600 text-slate-700',
        timelineLine: 'bg-slate-300',
        timelineNode: 'bg-orange-600',
      };
    case Theme.AquaTeal:
      return {
        bg: 'bg-gradient-to-br from-teal-50 via-cyan-50 to-indigo-50',
        text: 'text-indigo-950',
        textMuted: 'text-indigo-700/70',
        accent: 'text-teal-600',
        accentBg: 'bg-teal-600',
        accentBorder: 'border-teal-100',
        cardBg: 'bg-white/80 border border-teal-100 shadow-xl shadow-indigo-900/5 backdrop-blur-sm',
        navBg: 'bg-white/80 backdrop-blur-md border-b border-indigo-100',
        buttonPrimary: 'bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-600/20',
        buttonSecondary: 'bg-white border border-teal-200 hover:border-teal-600 text-teal-700',
        timelineLine: 'bg-teal-200',
        timelineNode: 'bg-teal-600',
      };
    default:
      return {};
  }
};