'use client';

import { motion } from 'framer-motion';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Button from '@/components/ui/Button';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const services = [
  {
    icon: '🚀',
    label: 'DELIVER',
    title: 'Fractional Delivery Leadership',
    tagline: 'Senior program leadership — without full-time cost',
    description:
      'Experienced delivery leadership for your complex programs. Part-time or project-based, remote-first, and ready to hit the ground running.',
    items: [
      'Program planning & governance',
      'Cross-functional coordination',
      'Risk management & communication',
      'Agile / SAFe facilitation',
    ],
    cta: 'Book Discovery Call',
    ctaHref: '/contact',
  },
  {
    icon: '🛡️',
    label: 'GOVERN',
    title: 'AI Governance Advisory',
    tagline: 'Practical governance — without Big 4 overhead',
    description:
      'Get AI governance right the first time. Frameworks, documentation, and processes sized for growing companies — not 200-page enterprise playbooks.',
    items: [
      'AI system inventory & risk assessment',
      'Governance framework design',
      'Documentation templates & checklists',
      'Team training & enablement',
    ],
    cta: 'Learn More',
    ctaHref: '/contact',
  },
  {
    icon: '🔧',
    label: 'BUILD',
    title: 'AI Product Development',
    tagline: 'Build AI products — with governance baked in',
    description:
      'From idea to shipped product. We help you build AI-powered solutions that are both fast AND production-ready.',
    items: [
      'AI agents & automations',
      'RAG-powered applications',
      'Internal tools & assistants',
      'LLM integrations',
    ],
    cta: 'Discuss Your Project',
    ctaHref: '/contact',
  },
  {
    icon: '📚',
    label: 'LEARN',
    title: 'Training & Workshops',
    tagline: 'Upskill your team',
    description:
      'Practical workshops on AI governance and modern delivery — not abstract theory.',
    items: [
      'AI Governance Fundamentals',
      'PM in the AI Era',
      'Custom team training',
    ],
    cta: 'Request Info',
    ctaHref: '/contact',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────── */}
      <SectionWrapper>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold text-teal uppercase tracking-wider mb-3">
            Services
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl font-extrabold leading-tight text-dark-slate mb-6"
          >
            How We <span className="gradient-text">Help</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg text-muted leading-relaxed">
            From delivery leadership to AI governance to building products — we
            work as an embedded partner.
          </motion.p>
        </motion.div>
      </SectionWrapper>

      {/* ── Service Cards ─────────────────────────────── */}
      {services.map((svc, i) => (
        <SectionWrapper key={svc.label} background={i % 2 === 0 ? 'alt' : 'default'}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
              {/* Left overview */}
              <div className="lg:col-span-2">
                <motion.span
                  variants={fadeUp}
                  className="inline-block px-3 py-1 rounded-md bg-navy/5 text-navy text-[11px] font-bold uppercase tracking-widest mb-3"
                >
                  {svc.label}
                </motion.span>
                <motion.div variants={fadeUp} className="text-4xl mb-3">{svc.icon}</motion.div>
                <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold text-dark-slate mb-2">
                  {svc.title}
                </motion.h2>
                <motion.p variants={fadeUp} className="text-sm font-semibold text-teal mb-4">
                  {svc.tagline}
                </motion.p>
                <motion.p variants={fadeUp} className="text-muted leading-relaxed mb-6">
                  {svc.description}
                </motion.p>
                <motion.div variants={fadeUp}>
                  <Button href={svc.ctaHref} size="sm">{svc.cta}</Button>
                </motion.div>
              </div>

              {/* Right: what's included */}
              <div className="lg:col-span-3">
                <motion.div variants={fadeUp} className="bg-surface rounded-xl p-6 border border-border">
                  <h3 className="text-sm font-semibold text-dark-slate uppercase tracking-wider mb-4">
                    What&apos;s Included
                  </h3>
                  <ul className="space-y-3">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-muted">
                        <svg className="w-4 h-4 text-teal mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </SectionWrapper>
      ))}

      {/* ── CTA ───────────────────────────────────────── */}
      <SectionWrapper background="navy">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-2">Not Sure Where to Start?</h2>
          <p className="text-white/60 mb-8">
            Book a free discovery call. We&apos;ll figure it out together.
          </p>
          <Button href="/contact" size="lg">Book a Call</Button>
        </div>
      </SectionWrapper>
    </>
  );
}
