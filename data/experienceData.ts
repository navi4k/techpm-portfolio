export interface ExperienceItem {
  role: string;
  company: string;
  years: string;
  bullets: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    role: "Senior Technical Project Manager",
    company: "Strategic Consultant",
    years: "2024 – 2025",
    bullets: [
      "Delivered concept-to-MVP for an AI-enabled IoT automation platform.",
      "Built cloud-native micro-SaaS AI apps including VibePRD and NLP-driven workflows.",
      "Created AI Ops governance including prompt engineering and model evaluation workflows."
    ]
  },
  {
    role: "Senior Technical Project Manager",
    company: "NCR",
    years: "2022 – 2024",
    bullets: [
      "Led $25M banking modernization across 600+ branches.",
      "Achieved 99.9% reliability with production governance and incident lifecycle leadership.",
      "Operationalized AI/ML fraud models with a 40% accuracy increase."
    ]
  },
  {
    role: "Director / Technical Program Manager",
    company: "PointClickCare",
    years: "2020 – 2022",
    bullets: [
      "Directed Azure migration with 99.99% uptime and 30% cost reduction.",
      "Modernized 1M+ daily healthcare data pipelines using DataOps automation.",
      "Led AI/ML analytics operations for 2,000+ facilities."
    ]
  },
  {
    role: "Director of Engineering",
    company: "Teradata",
    years: "2018 – 2020",
    bullets: [
      "Modernized CRM and Retail Analytics platforms into cloud-native SaaS.",
      "Improved scalability by 3× and reduced incidents through automation and monitoring.",
      "Led global engineering and production support teams."
    ]
  },
  {
    role: "Earlier Roles",
    company: "NCR & Teradata",
    years: "2001 – 2018",
    bullets: [
      "Delivered 25+ custom enterprise projects generating $8M+ revenue.",
      "Led Agile transformation improving predictability by 70%.",
      "Built high-volume pipelines (10M+ tx/day) with 99.99% availability.",
      "Established CI/CD automation and cloud certification initiatives (Azure, AWS, GCP)."
    ]
  }
];