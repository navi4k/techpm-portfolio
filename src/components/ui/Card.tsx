'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'service' | 'resource' | 'work';
  className?: string;
  href?: string;
}

export default function Card({
  children,
  variant = 'service',
  className = '',
}: CardProps) {
  const variantClasses = {
    service:
      'border border-border bg-surface shadow-card hover:border-teal/30 hover:shadow-lift',
    resource:
      'border border-border bg-surface shadow-card hover:border-navy/30 hover:shadow-card',
    work:
      'overflow-hidden border border-border bg-surface shadow-card hover:border-teal/30 hover:shadow-lift',
  };

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`rounded-[1.75rem] p-8 transition-all duration-300 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function CardIcon({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy/12 to-teal/12 ${className}`}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 text-lg font-bold text-foreground">{children}</h3>;
}

export function CardDescription({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-muted">{children}</p>;
}
