import SectionWrapper from '@/components/layout/SectionWrapper';
import Button from '@/components/ui/Button';
import Card, { CardDescription, CardTitle } from '@/components/ui/Card';

const posts = [
  {
    category: 'Governance',
    title: 'AI governance for companies that do not have time for bureaucracy',
    summary:
      'A practical framework for balancing speed, risk, and accountability without importing a giant enterprise playbook.',
  },
  {
    category: 'Delivery',
    title: 'Why AI delivery fails when ownership is unclear',
    summary:
      'How to create cleaner handoffs between product, engineering, legal, and leadership when AI work gets messy.',
  },
  {
    category: 'Products',
    title: 'What to ship before you build a full AI platform',
    summary:
      'A case for targeted assistants, internal copilots, and workflow upgrades before overcommitting to a platform story.',
  },
];

export default function BlogPage() {
  return (
    <>
      <SectionWrapper>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Blog</p>
            <h1 className="mb-5 text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
              Writing for operators, delivery leads, and teams building with AI.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              The blog should build authority, show the effiPM point of view, and create a bridge between services, products, and resources.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-border bg-surface p-8 shadow-card">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Editorial angle</p>
            <p className="text-base leading-relaxed text-muted">
              Focus on practical thinking: governance without theater, delivery without chaos, and AI adoption with clear ownership.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper background="alt">
        <div className="mb-10 max-w-2xl">
          <h2 className="mb-4 text-3xl font-bold text-foreground">Featured posts</h2>
          <p className="text-lg leading-relaxed text-muted">
            These can become the first real articles or serve as structured placeholders while content is developed.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.title} variant="work" className="h-full">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-teal">{post.category}</p>
              <CardTitle>{post.title}</CardTitle>
              <CardDescription>{post.summary}</CardDescription>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper background="navy">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal-light">Content strategy</p>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">Use the blog to prove depth, not just stay active.</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[color:var(--hero-muted)]">
            A smaller number of strong articles will do more work than a generic stream of posts. We should optimize for clarity, authority, and useful frameworks.
          </p>
          <Button href="/contact" size="lg">
            Plan content topics
          </Button>
        </div>
      </SectionWrapper>
    </>
  );
}
