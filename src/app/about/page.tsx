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
  visible: { transition: { staggerChildren: 0.12 } },
};

const values = [
  {
    title: 'Practical Over Perfect',
    description: 'We focus on what works, not what looks good on paper. Real templates, real processes, real outcomes.',
  },
  {
    title: 'Governance Without Bureaucracy',
    description: 'AI governance shouldn\'t require a 200-page document. We make it simple, actionable, and sized for growing companies.',
  },
  {
    title: 'Delivery First',
    description: 'Everything we do is oriented toward shipping. Strategy is only valuable when it leads to outcomes.',
  },
  {
    title: 'Partnership, Not Projects',
    description: 'We work as embedded partners — not distant consultants who hand off decks and disappear.',
  },
];

export default function AboutPage() {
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
            About
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl font-extrabold leading-tight text-dark-slate mb-6"
          >
            About <span className="gradient-text">effiPM</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg text-muted leading-relaxed">
            We help growing companies harness AI — without losing the delivery
            discipline that makes projects succeed.
          </motion.p>
        </motion.div>
      </SectionWrapper>

      {/* ── Our Approach ──────────────────────────────── */}
      <SectionWrapper background="alt">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold text-teal uppercase tracking-wider mb-3">
            What We Believe
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl font-bold text-dark-slate mb-6">
            Our Approach
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted leading-relaxed mb-4">
            The AI landscape moves fast. Companies are integrating LLMs, building
            agents, and shipping AI products at unprecedented speed.
          </motion.p>
          <motion.p variants={fadeUp} className="text-muted leading-relaxed">
            But speed without discipline creates risk. We believe the best AI
            implementations combine technical capability with clear governance —
            building fast AND building right.
          </motion.p>
        </motion.div>
      </SectionWrapper>

      {/* ── Values ────────────────────────────────────── */}
      <SectionWrapper>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-3xl font-bold text-dark-slate mb-10 text-center">
            Our Values
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="bg-surface rounded-xl p-7 border border-border hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-bold text-dark-slate mb-2">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* ── Mission ───────────────────────────────────── */}
      <SectionWrapper background="navy">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-sm font-semibold text-teal-light uppercase tracking-wider mb-4">
              Our Mission
            </p>
            <p className="text-xl sm:text-2xl font-semibold text-white leading-relaxed">
              To bring enterprise-grade delivery discipline to companies moving
              fast with AI — without the bureaucracy.
            </p>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ── CTA ───────────────────────────────────────── */}
      <SectionWrapper>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-dark-slate mb-4">Let&apos;s Work Together</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/services" variant="outline" size="lg">View Services</Button>
            <Button href="/contact" size="lg">Book a Call</Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
