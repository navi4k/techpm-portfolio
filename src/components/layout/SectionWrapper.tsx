'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: 'default' | 'alt' | 'navy';
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function SectionWrapper({
  children,
  className = '',
  id,
  background = 'default',
}: SectionWrapperProps) {
  const bgClasses = {
    default: 'bg-transparent text-foreground',
    alt: 'bg-surface-alt/55 text-foreground',
    navy: 'bg-gradient-to-br from-navy-dark via-navy to-navy-dark text-white',
  };

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeInUp}
      className={`section-padding ${bgClasses[background]} ${className}`}
    >
      <div className="container-narrow mx-auto">{children}</div>
    </motion.section>
  );
}
