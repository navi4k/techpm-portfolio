'use client';

import { motion } from 'framer-motion';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Button from '@/components/ui/Button';
import Card, { CardDescription, CardIcon, CardTitle } from '@/components/ui/Card';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const pillars = [
  {
    label: 'Deliver',
    title: 'Fractional Delivery Leadership',
    description:
      'Senior delivery leadership for cross-functional teams that need momentum, clarity, and calm execution.',
  },
  {
    label: 'Govern',
    title: 'AI Governance Advisory',
    description:
      'Right-sized governance models, review loops, and documentation that keep teams moving without losing control.',
  },
  {
    label: 'Build',
    title: 'AI Product Development',
    description:
      'Practical product design and implementation for copilots, assistants, RAG workflows, and internal AI systems.',
  },
];

const proofPoints = [
  { value: '0->1', label: 'From idea to operating model' },
  { value: 'Exec', label: 'Senior leadership without full-time overhead' },
  { value: 'AI', label: 'Governance and product delivery in one partner' },
];

const featuredProducts = [
  {
    title: 'Governance Starter Kit',
    description:
      'Templates, scorecards, and review artifacts for teams standing up their first AI governance loop.',
  },
  {
    title: 'PM Operating System',
    description:
      'A practical toolkit for running delivery, stakeholder communication, and risk management in AI-heavy programs.',
  },
];

const featuredInsights = [
  {
    title: 'What practical AI governance actually looks like',
    description:
      'A point of view on how smaller teams can build guardrails without enterprise theater.',
  },
  {
    title: 'Why AI delivery breaks when ownership is fuzzy',
    description:
      'A framework for clarifying decision rights across product, data, legal, and delivery leaders.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="page-grid relative -mt-[88px] overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-[#153454] pt-[96px] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-[8%] top-[12%] h-56 w-56 rounded-full bg-teal/10 blur-3xl" />
          <div className="absolute bottom-[8%] right-[8%] h-72 w-72 rounded-full bg-white/6 blur-3xl" />
          <div className="absolute right-[14%] top-[10%] h-52 w-52 rotate-45 border border-white/10" />
          <div className="absolute bottom-[18%] left-[8%] h-28 w-28 rotate-45 border border-teal/18" />
        </div>

        <div className="container-narrow relative z-10 mx-auto px-6 pb-24 pt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.span
              variants={fadeUp}
              className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-teal-light"
            >
              <span className="h-2 w-2 rounded-full bg-teal-light" />
              AI governance, delivery leadership, and product execution
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mb-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Delivery excellence
              <span className="block text-teal-light">for teams building with AI.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-[color:var(--hero-muted)] sm:text-xl"
            >
              effiPM helps growing companies put structure around AI adoption, ship better products, and lead complex delivery without adding heavyweight process.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
              <Button href="/contact" size="lg">
                Book a consultation
              </Button>
              <Button href="/products" size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white">
                Explore products
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mt-16 grid gap-4 md:grid-cols-3"
          >
            {proofPoints.map((point) => (
              <motion.div
                key={point.label}
                variants={fadeUp}
                className="glass rounded-[1.75rem] border border-white/10 p-6 text-left"
              >
                <p className="mb-2 text-2xl font-extrabold text-white">{point.value}</p>
                <p className="text-sm leading-relaxed text-[color:var(--hero-muted)]">{point.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <SectionWrapper className="relative">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal">What we do</p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">A focused partner across strategy, governance, and execution</h2>
          <p className="text-lg leading-relaxed text-muted">
            Most teams need more than advice and less than a giant consulting engagement. We sit in the middle: practical, senior, and close to the work.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid gap-6 md:grid-cols-3"
        >
          {pillars.map((pillar) => (
            <motion.div key={pillar.title} variants={fadeUp}>
              <Card variant="service" className="h-full">
                <span className="mb-4 inline-flex rounded-full bg-teal/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
                  {pillar.label}
                </span>
                <CardIcon>
                  <div className="h-3 w-3 rounded-full bg-teal" />
                </CardIcon>
                <CardTitle>{pillar.title}</CardTitle>
                <CardDescription>{pillar.description}</CardDescription>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </SectionWrapper>

      <SectionWrapper background="alt">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="surface-panel rounded-[2rem] p-8 md:p-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Why effiPM</p>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Not just AI strategy. Not just delivery management.</h2>
            <p className="mb-4 text-lg leading-relaxed text-muted">
              The site needed more than pretty gradients. The real differentiator is the operating model: combining governance thinking with delivery discipline so teams can actually ship and sustain AI products.
            </p>
            <p className="text-lg leading-relaxed text-muted">
              That means product decisions get documented, risks get surfaced early, and implementation does not drift into chaos once the first prototype works.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-card">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Operating principle</p>
              <p className="text-base font-semibold text-foreground">Build fast, but leave a governable trail behind you.</p>
            </div>
            <div className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-card">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Best fit</p>
              <p className="text-base font-semibold text-foreground">Leaders who need a strong right hand across delivery, PM systems, and AI adoption.</p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Products</p>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Reusable assets that make execution easier</h2>
          </div>
          <Button href="/products" variant="secondary">
            View all products
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredProducts.map((product) => (
            <Card key={product.title} variant="resource">
              <CardTitle>{product.title}</CardTitle>
              <CardDescription>{product.description}</CardDescription>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper background="navy">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal-light">Insights</p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Thoughtful content for operators navigating AI change</h2>
          </div>
          <Button href="/blog" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white">
            Read the blog
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredInsights.map((post) => (
            <div key={post.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-teal-light">Featured insight</p>
              <h3 className="mb-3 text-2xl font-bold text-white">{post.title}</h3>
              <p className="leading-relaxed text-[color:var(--hero-muted)]">{post.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="surface-panel mx-auto max-w-4xl rounded-[2rem] p-10 text-center md:p-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Start here</p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Need sharper structure around AI delivery?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted">
            We can start with an advisory sprint, a delivery reset, or a focused product conversation. The first step is figuring out where the friction really is.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/contact" size="lg">
              Book a call
            </Button>
            <Button href="/services" size="lg" variant="secondary">
              Review services
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
