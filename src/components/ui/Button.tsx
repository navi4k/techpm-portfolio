'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  onClick,
  className = '',
  disabled = false,
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-full font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-teal/50 focus:ring-offset-2 focus:ring-offset-transparent disabled:cursor-not-allowed disabled:opacity-50';

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-navy to-teal text-white shadow-card hover:-translate-y-0.5 hover:shadow-lift',
    secondary:
      'border border-border bg-surface text-foreground shadow-soft hover:-translate-y-0.5 hover:border-teal/40 hover:text-teal',
    outline:
      'border border-border-strong bg-transparent text-foreground hover:border-teal/40 hover:bg-teal/5 hover:text-teal',
  };

  const sizeClasses = {
    sm: 'gap-1.5 px-4 py-2 text-sm',
    md: 'gap-2 px-6 py-3 text-sm',
    lg: 'gap-2 px-8 py-4 text-base',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
  };

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}
