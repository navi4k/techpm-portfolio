import SectionWrapper from '@/components/layout/SectionWrapper';
import Button from '@/components/ui/Button';
import Card, { CardDescription, CardTitle } from '@/components/ui/Card';

const products = [
  {
    title: 'AI Governance Starter Kit',
    summary:
      'A ready-to-use set of templates for policy, intake, system inventory, and release review conversations.',
  },
  {
    title: 'Delivery Reset Workshop',
    summary:
      'A fast diagnostic and facilitation package for teams stuck between ambition, unclear ownership, and delivery drag.',
  },
  {
    title: 'PM Operating System',
    summary:
      'A practical delivery framework for leaders running cross-functional programs with product, engineering, and compliance pressure.',
  },
];

export default function ProductsPage() {
  return (
    <>
      <SectionWrapper>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Products</p>
            <h1 className="mb-5 text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
              Tools, frameworks, and accelerators built for modern delivery teams.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              This page gives effiPM a place to package repeatable value, not just services. Think practical kits, structured workshops, and reusable operating assets.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-border bg-surface p-8 shadow-card">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Current direction</p>
            <p className="text-base leading-relaxed text-muted">
              Start with a small, high-trust set of offerings that can be sold, shared, or used as entry points into larger engagements.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper background="alt">
        <div className="mb-10 max-w-2xl">
          <h2 className="mb-4 text-3xl font-bold text-foreground">Featured offerings</h2>
          <p className="text-lg leading-relaxed text-muted">
            The strongest next step is to make these more concrete with deliverables, audience, pricing model, and expected outcomes.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <Card key={product.title} variant="resource" className="h-full">
              <CardTitle>{product.title}</CardTitle>
              <CardDescription>{product.summary}</CardDescription>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="surface-panel mx-auto max-w-4xl rounded-[2rem] p-10 text-center md:p-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-teal">Next build-out</p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Turn products into a real conversion path.</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted">
            Once we decide which offers matter most, we can add product detail pages, downloads, waitlists, or light checkout flows.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/contact" size="lg">
              Discuss an offer
            </Button>
            <Button href="/resources" size="lg" variant="secondary">
              View resources
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
