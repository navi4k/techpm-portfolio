'use client';

import { motion } from 'framer-motion';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Button from '@/components/ui/Button';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const kitItems = [
  { emoji: '📄', title: 'AI System Card Template' },
  { emoji: '📊', title: 'Risk Classification Scorecard' },
  { emoji: '✅', title: 'Pre-Launch Checklist' },
  { emoji: '💬', title: 'User Disclosure Templates' },
  { emoji: '🚨', title: 'Incident Response Template' },
];

export default function ResourcesPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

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
            Resources
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl font-extrabold leading-tight text-dark-slate mb-6"
          >
            <span className="gradient-text">Resources</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg text-muted leading-relaxed">
            Practical tools and templates for AI-era delivery.
          </motion.p>
        </motion.div>
      </SectionWrapper>

      {/* ── Featured: AI Governance Starter Kit ────────── */}
      <SectionWrapper background="alt">
        <div className="bg-gradient-to-br from-navy to-navy-dark rounded-2xl p-8 md:p-14 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-teal/10 rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">AI Governance Starter Kit</h2>
              <p className="text-white/70 leading-relaxed mb-8">
                5 templates every AI team needs — without reading 1,000 pages of frameworks.
              </p>

              <h3 className="text-sm font-semibold text-teal-light uppercase tracking-wider mb-4">
                What&apos;s Inside
              </h3>
              <ul className="space-y-3">
                {kitItems.map((item) => (
                  <li key={item.title} className="flex items-center gap-3">
                    <span className="text-lg">{item.emoji}</span>
                    <p className="text-sm font-medium text-white">{item.title}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="w-14 h-14 rounded-full bg-teal/20 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-7 h-7 text-teal-light" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold text-white mb-1">Check your inbox!</p>
                  <p className="text-sm text-white/50">Your Starter Kit is on the way.</p>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-lg font-bold text-white mb-6">Get the Free Kit</h3>
                  <form onSubmit={handleSubscribe} className="space-y-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      className="w-full px-5 py-3.5 rounded-xl border-none bg-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-teal/50"
                    />
                    <button
                      type="submit"
                      className="w-full px-5 py-3.5 rounded-xl bg-gradient-to-r from-teal to-teal-light text-navy font-bold text-sm hover:shadow-lg hover:shadow-teal/20 transition-all"
                    >
                      Get Free Kit →
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Coming Soon ───────────────────────────────── */}
      <SectionWrapper>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center"
        >
          <div className="bg-teal/5 border border-teal/10 rounded-xl p-10 max-w-xl mx-auto">
            <p className="text-muted mb-4">
              More resources, templates, and insights coming soon.
            </p>
            <Button href="/contact" variant="outline" size="sm">
              Join Waitlist
            </Button>
          </div>
        </motion.div>
      </SectionWrapper>
    </>
  );
}
