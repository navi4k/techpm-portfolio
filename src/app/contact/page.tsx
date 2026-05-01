'use client';

import { motion } from 'framer-motion';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Button from '@/components/ui/Button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  company: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    label: 'LOCATION',
    value: 'Based in Greater Toronto Area',
    icon: (
      <svg className="w-5 h-5 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    ),
  },
  {
    label: 'WORKING STYLE',
    value: 'Remote-first · Working globally',
    icon: (
      <svg className="w-5 h-5 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
  {
    label: 'EMAIL',
    value: 'hello@effipm.com',
    icon: (
      <svg className="w-5 h-5 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    console.log('Contact form:', data);
    setSubmitted(true);
    reset();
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
            Contact
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl font-extrabold leading-tight text-dark-slate mb-6"
          >
            Let&apos;s <span className="gradient-text">Talk</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg text-muted leading-relaxed">
            Whether you have a project in mind or just want to explore — we&apos;d
            love to hear from you.
          </motion.p>
        </motion.div>
      </SectionWrapper>

      {/* ── Book a Call ───────────────────────────────── */}
      <SectionWrapper background="alt">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="bg-gradient-to-br from-navy to-navy-dark rounded-2xl p-8 md:p-12 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <span className="text-3xl mb-4 block">📅</span>
              <h2 className="text-2xl font-bold mb-2">Book a Call</h2>
              <p className="text-white/60 max-w-md mx-auto mb-6">
                Schedule a free 30-minute discovery call.
              </p>
              <div className="bg-white/5 border border-white/10 rounded-xl p-8 max-w-lg mx-auto">
                <p className="text-sm text-white/50 mb-4">
                  Calendly integration coming soon
                </p>
                <Button href="mailto:hello@effipm.com" variant="primary" size="lg">
                  Email Us to Schedule →
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </SectionWrapper>

      {/* ── Form + Contact Info ───────────────────────── */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="lg:col-span-3"
          >
            <motion.div variants={fadeUp} className="bg-surface rounded-2xl p-8 border border-border">
              <h2 className="text-xl font-bold text-dark-slate mb-1">
                Or Send a Message
              </h2>
              <p className="text-sm text-muted mb-6">
                We&apos;ll get back to you within 24 hours.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-dark-slate mb-1">Message Sent!</h3>
                  <p className="text-sm text-muted">We&apos;ll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium text-dark-slate mb-1.5 block">Name</label>
                      <input
                        {...register('name')}
                        placeholder="Your name"
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-off-white focus:outline-none focus:ring-2 focus:ring-teal/30 ${
                          errors.name ? 'border-error' : 'border-border'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-error mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-dark-slate mb-1.5 block">Email</label>
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="you@company.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-off-white focus:outline-none focus:ring-2 focus:ring-teal/30 ${
                          errors.email ? 'border-error' : 'border-border'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-error mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-dark-slate mb-1.5 block">Company (optional)</label>
                    <input
                      {...register('company')}
                      placeholder="Your company"
                      className="w-full px-4 py-3 rounded-xl border border-border text-sm bg-off-white focus:outline-none focus:ring-2 focus:ring-teal/30"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-dark-slate mb-1.5 block">Message</label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      placeholder="Tell us about your project or challenge..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-off-white focus:outline-none focus:ring-2 focus:ring-teal/30 resize-none ${
                        errors.message ? 'border-error' : 'border-border'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-error mt-1">{errors.message.message}</p>}
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-teal to-teal-light text-navy font-bold text-sm hover:shadow-lg hover:shadow-teal/20 transition-all"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="lg:col-span-2"
          >
            <motion.div variants={fadeUp} className="bg-surface rounded-2xl p-8 border border-border">
              <h3 className="text-lg font-bold text-dark-slate mb-6">Contact Info</h3>
              <ul className="space-y-6">
                {contactInfo.map((info) => (
                  <li key={info.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-0.5">
                        {info.label}
                      </p>
                      <p className="text-sm font-medium text-dark-slate">{info.value}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-3">Connect</p>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-dark-slate hover:text-teal transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </SectionWrapper>
    </>
  );
}
