'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '@/components/layout/ThemeToggle';
import { navLinks } from '@/components/layout/siteData';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass shadow-soft' : 'bg-transparent'
      }`}
    >
      <nav className="container-narrow mx-auto flex items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-teal shadow-card transition-transform group-hover:scale-105">
            <span className="text-sm font-bold text-white">eP</span>
          </div>
          <div>
            <span className="block text-xl font-bold text-foreground">
              effi<span className="text-teal">PM</span>
            </span>
            <span className="hidden text-[11px] uppercase tracking-[0.28em] text-muted lg:block">
              Delivery + Governance
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-border bg-surface px-2 py-2 shadow-soft md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className={`animated-underline rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                pathname === link.href
                  ? 'text-foreground'
                  : 'text-muted hover:bg-navy/5 hover:text-foreground'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-gradient-to-r from-navy to-teal px-5 py-2.5 text-sm font-semibold text-white shadow-card hover:-translate-y-0.5 hover:shadow-lift"
          >
            Get Started
          </Link>
        </div>

        <button
          className="relative flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={isMobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-6 origin-center bg-foreground"
          />
          <motion.span
            animate={isMobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block h-0.5 w-6 bg-foreground"
          />
          <motion.span
            animate={isMobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-6 origin-center bg-foreground"
          />
        </button>
      </nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass overflow-hidden border-t border-border md:hidden"
          >
            <div className="container-narrow mx-auto flex flex-col gap-2 px-6 py-4">
              <ThemeToggle />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-navy/10 text-foreground'
                      : 'text-muted hover:bg-navy/5 hover:text-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsMobileOpen(false)}
                className="mt-2 rounded-full bg-gradient-to-r from-navy to-teal px-5 py-3 text-center text-sm font-semibold text-white shadow-card"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
