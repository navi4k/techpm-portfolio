import { NavLink, ProjectCard, SocialLink, Theme, TimelineItem, Testimonial } from './types.ts';
import { ASSETS } from './assets.ts';
import { siteImages } from './data/siteImages.ts';

export * from './assets.ts';

export const heroContent = {
  headline: 'Leading AI, Cloud, and Enterprise Delivery.',
  subheadline:
    'Senior Technical Program Manager delivering high-stakes AI and enterprise systems across banking, healthcare, and retail.',
  valueStatement:
    'Specialized in Agentic AI delivery, AI governance, cloud transformation, and execution-ready delivery leadership.',
  pills: [
    'Agentic AI Delivery',
    'AI Governance',
    'Cloud Modernization',
    'Regulated Delivery',
    'Executive Program Leadership',
  ],
  metrics: [
    { value: '25+', label: 'Years Experience' },
    { value: '$25M', label: 'Largest Governed Program' },
    { value: '99.99%', label: 'Uptime Maintained' },
  ],
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Insights', href: '/insights' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/#contact' },
];

export const CARDS_DATA: ProjectCard[] = [
  {
    id: '1',
    title: 'Digital Banking Transformation',
    subtitle: 'Led an 8-phase, $25M teller modernization program across 12 global Scrum teams.',
    category: 'Work',
    imagePlaceholder: siteImages.work,
    link: '/case-studies',
  },
  {
    id: '2',
    title: 'Agentic AI Delivery Systems',
    subtitle: 'Selected personal builds focused on RAG, agent workflows, and governed AI execution.',
    category: 'Personal',
    imagePlaceholder: siteImages.personal,
    link: '/case-studies',
  },
  {
    id: '3',
    title: 'AI Governance and Delivery',
    subtitle: 'Insights on regulated AI, execution discipline, and transformation leadership.',
    category: 'Blog',
    imagePlaceholder: siteImages.blog,
    link: '/insights',
  },
  {
    id: '4',
    title: 'AI Playbooks',
    subtitle: 'Structured prompt and operating frameworks for TPM and delivery work.',
    category: 'Prompt',
    imagePlaceholder: siteImages.prompts,
    link: '/prompts',
  },
  {
    id: '5',
    title: 'PMP, CSM, and Cloud Certifications',
    subtitle: 'Professional and cloud certifications aligned to enterprise delivery.',
    category: 'Certification',
    imagePlaceholder: siteImages.certifications,
    link: '/certifications',
  },
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 'tm1',
    year: '2025 - Present',
    role: 'Senior Technical Program Manager',
    company: 'SAM Controls',
    description: 'Leading 13-module multi-tenant SaaS ERP delivery and a governed hybrid engineering and AI-agent operating model.',
  },
  {
    id: 'tm2',
    year: '2024 - 2025',
    role: 'Senior AI Delivery Consultant',
    company: 'Independent Practice',
    description: 'Delivered agentic automation, AI readiness assessments, and AI solution delivery with P&L ownership.',
  },
  {
    id: 'tm3',
    year: '2022 - 2024',
    role: 'Senior Technical Project Manager',
    company: 'NCR Corporation',
    description: 'Led an 8-phase, $25M digital banking modernization program under SAFe with global teams and regulated delivery.',
  },
  {
    id: 'tm4',
    year: '2020 - 2022',
    role: 'Technical Program Manager',
    company: 'PointClickCare',
    description: 'Directed AWS-to-Azure migration across 2,000+ healthcare facilities while maintaining 99.99% uptime.',
  },
  {
    id: 'tm5',
    year: '2018 - 2020',
    role: 'Director of Engineering',
    company: 'Teradata Corporation',
    description: 'Modernized enterprise CRM and retail analytics platforms for Fortune 100 clients and scaled global engineering teams.',
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    quote: 'Naveed brings an exceptional balance of technical depth and strategic vision. He transformed our delivery process.',
    author: 'Sarah Jenkins',
    role: 'VP of Engineering @ Fintech Co',
  },
  {
    id: '2',
    quote: 'One of the few leaders who can speak fluent engineer and fluent executive. A rare talent in program management.',
    author: 'David Chen',
    role: 'CTO @ HealthTech Startup',
  },
  {
    id: '3',
    quote: 'His ability to manage complex risks while keeping the team motivated is unmatched. Delivered our project 2 weeks early.',
    author: 'Elena Rodriguez',
    role: 'Product Director @ Retail Giant',
  },
  {
    id: '4',
    quote: 'Absolute clarity in communication. Naveed turned our chaotic roadmap into a well-oiled machine.',
    author: 'Michael Chang',
    role: 'Senior Product Manager @ SaaS Inc',
  },
  {
    id: '5',
    quote: 'The prompt engineering library he built saved our support team hundreds of hours. Innovative thinker.',
    author: 'Jessica Alverez',
    role: 'Head of Operations @ AI Corp',
  },
  {
    id: '6',
    quote: 'A true mentor and leader. He not only manages projects but elevates everyone around him.',
    author: 'Robert Smith',
    role: 'Lead Developer @ Tech Solutions',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'LinkedIn', url: 'https://linkedin.com/in/naveed-khaliq', iconName: 'Linkedin' },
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
