import Link from 'next/link';
import { navLinks } from '@/components/layout/siteData';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-[color:var(--background-alt)] text-foreground">
      <div className="container-narrow mx-auto px-6">
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-teal">
                <span className="text-sm font-bold text-white">eP</span>
              </div>
              <span className="text-xl font-bold text-foreground">
                effi<span className="text-teal">PM</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Delivery leadership, AI governance, and practical AI products for teams that need sharper execution.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-teal">Explore</h4>
            <ul className="space-y-2.5">
              {navLinks.filter((link) => link.href !== '/').map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-teal">Connect</h4>
            <div className="space-y-3">
              <p className="text-sm text-muted">hello@effipm.com</p>
              <p className="text-sm text-muted">Based in Greater Toronto Area | Working globally</p>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 sm:flex-row">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} effiPM. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Built for modern operators navigating AI delivery.
          </p>
        </div>
      </div>
    </footer>
  );
}
