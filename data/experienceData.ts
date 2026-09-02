export interface ExperienceItem {
  role: string;
  company: string;
  years: string;
  bullets: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    role: 'Senior Technical Program Manager',
    company: 'SAM Controls',
    years: 'Jul 2025 - Present',
    bullets: [
      'Leading delivery of a 13-module multi-tenant SaaS ERP across five tax jurisdictions.',
      'Cut delivery staffing cost 60% with a hybrid team of 5 engineers and 10 AI agents.',
      'Unified 11 facility-management domains into one operator experience across 60 QA-verified screens.',
    ],
  },
  {
    role: 'Senior AI Delivery Consultant',
    company: 'Independent Practice',
    years: 'Dec 2024 - Jun 2025',
    bullets: [
      'Designed an agentic micro-SaaS using n8n that compressed idea-to-business-plan work to under 30 minutes.',
      'Built a vision-enabled AI market analysis platform reducing manual analysis time by 70%.',
      'Delivered enterprise AI readiness assessments with prioritized roadmaps and ROI targets.',
    ],
  },
  {
    role: 'Senior Technical Project Manager',
    company: 'NCR Corporation',
    years: 'Dec 2022 - Oct 2024',
    bullets: [
      'Led an 8-phase, $25M digital banking modernization program across 12 global Scrum teams under SAFe.',
      'Managed software, hardware, vendor integration, QA, and offshore dependencies across every delivery phase.',
      'Supported operationalization of AI/ML fraud detection capabilities with production readiness coordination.',
    ],
  },
  {
    role: 'Technical Program Manager',
    company: 'PointClickCare',
    years: 'Oct 2020 - Oct 2022',
    bullets: [
      'Migrated 2,000+ long-term care facilities from AWS to Azure at 99.99% uptime and reduced infrastructure spend 30%.',
      'Managed ETL pipeline redesign processing 1M+ records per day across post-acquisition modernization.',
      'Led HIPAA audit delivery and established repeatable governance routines for audit readiness.',
    ],
  },
  {
    role: 'Director of Engineering',
    company: 'Teradata Corporation',
    years: 'Aug 2018 - Sep 2020',
    bullets: [
      'Led modernization of retail analytics platforms for Fortune 100 retailers including Walmart and Home Depot.',
      'Directed migration of CRM and analytics capabilities to Azure microservices across multi-release programs.',
      'Built and scaled a 150-person global development organization across four countries, with Centers of Excellence for automation, testing, and cloud certification.',
    ],
  },
  {
    role: 'Earlier Roles',
    company: 'Teradata and NCR Corporation',
    years: '1998 - 2018',
    bullets: [
      'Established and led an $8M+ customer funded development program delivering 25+ Fortune 100 initiatives.',
      'Achieved 100% on-time delivery and 95% client satisfaction through structured governance and executive reporting.',
      'Built resilient enterprise data pipelines supporting 10M+ transactions per day at 99.99% availability.',
      'Championed Agile transformation and test automation reducing regression testing time by 80%.',
    ],
  },
];
