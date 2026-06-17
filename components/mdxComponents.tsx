
import React from 'react';

const sizeClasses: Record<string, string> = {
  small: 'max-w-2xl',
  medium: 'max-w-4xl',
  large: 'max-w-5xl',
  full: 'max-w-none',
};

type ComponentProps = React.HTMLAttributes<HTMLElement> & {
  href?: string;
  src?: string;
  alt?: string;
};

type CalloutProps = React.HTMLAttributes<HTMLDivElement> & {
  type?: 'info' | 'success' | 'warning';
};

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  size?: 'small' | 'medium' | 'large' | 'full';
};

type KeyPointsProps = React.HTMLAttributes<HTMLDivElement>;

export const Callout = ({ className = '', type = 'info', ...props }: CalloutProps) => {
  const toneClasses = {
    info: 'border-cyan-400/40 bg-cyan-500/10',
    success: 'border-emerald-400/40 bg-emerald-500/10',
    warning: 'border-amber-400/40 bg-amber-500/10',
  };

  return (
    <div
      className={`my-8 rounded-3xl border px-6 py-5 shadow-lg ${toneClasses[type]} ${className}`.trim()}
      {...props}
    />
  );
};

export const Center = ({ className = '', ...props }: ComponentProps) => (
  <div className={`my-8 text-center ${className}`.trim()} {...props} />
);

export const KeyPoints = ({ className = '', ...props }: KeyPointsProps) => (
  <div
    className={`my-8 rounded-3xl border border-white/10 bg-white/5 px-6 py-5 shadow-xl backdrop-blur-sm ${className}`.trim()}
    {...props}
  />
);

export const Image = ({ className = '', size = 'medium', src, alt = '', ...props }: ImageProps) => (
  <div className={`my-10 ${sizeClasses[size] || sizeClasses.medium} mx-auto`}>
    <img
      className={`w-full rounded-3xl shadow-2xl ${className}`.trim()}
      src={src}
      alt={alt}
      {...props}
    />
  </div>
);

export const mdxComponents = {
  h1: ({ className = '', ...props }: ComponentProps) => (
    <h1 className={`text-4xl md:text-5xl font-bold tracking-tight mb-8 ${className}`.trim()} {...props} />
  ),
  h2: ({ className = '', ...props }: ComponentProps) => (
    <h2 className={`text-3xl md:text-4xl font-bold tracking-tight mt-14 mb-6 ${className}`.trim()} {...props} />
  ),
  h3: ({ className = '', ...props }: ComponentProps) => (
    <h3 className={`text-2xl md:text-3xl font-semibold tracking-tight mt-10 mb-4 ${className}`.trim()} {...props} />
  ),
  p: ({ className = '', ...props }: ComponentProps) => (
    <p className={`text-base md:text-lg leading-8 mb-6 opacity-90 ${className}`.trim()} {...props} />
  ),
  ul: ({ className = '', ...props }: ComponentProps) => (
    <ul className={`list-disc pl-6 mb-6 space-y-3 ${className}`.trim()} {...props} />
  ),
  ol: ({ className = '', ...props }: ComponentProps) => (
    <ol className={`list-decimal pl-6 mb-6 space-y-3 ${className}`.trim()} {...props} />
  ),
  li: ({ className = '', ...props }: ComponentProps) => (
    <li className={`text-base md:text-lg leading-8 opacity-90 ${className}`.trim()} {...props} />
  ),
  table: ({ className = '', ...props }: ComponentProps) => (
    <div className="my-10 overflow-x-auto">
      <table className={`min-w-full border-collapse overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left text-sm md:text-base ${className}`.trim()} {...props} />
    </div>
  ),
  thead: ({ className = '', ...props }: ComponentProps) => (
    <thead className={`bg-white/10 ${className}`.trim()} {...props} />
  ),
  tbody: ({ className = '', ...props }: ComponentProps) => (
    <tbody className={className} {...props} />
  ),
  tr: ({ className = '', ...props }: ComponentProps) => (
    <tr className={`border-b border-white/10 last:border-b-0 ${className}`.trim()} {...props} />
  ),
  th: ({ className = '', ...props }: ComponentProps) => (
    <th className={`px-4 py-3 align-top text-[11px] font-black uppercase tracking-[0.18em] opacity-80 md:px-5 ${className}`.trim()} {...props} />
  ),
  td: ({ className = '', ...props }: ComponentProps) => (
    <td className={`px-4 py-3 align-top text-sm leading-7 opacity-90 md:px-5 md:text-base ${className}`.trim()} {...props} />
  ),
  a: ({ className = '', href, ...props }: ComponentProps) => (
    <a
      className={`font-semibold underline decoration-2 underline-offset-4 transition-opacity hover:opacity-80 ${className}`.trim()}
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...props}
    />
  ),
  blockquote: ({ className = '', ...props }: ComponentProps) => (
    <blockquote
      className={`border-l-4 border-cyan-400/60 pl-6 py-1 my-8 italic text-lg opacity-90 ${className}`.trim()}
      {...props}
    />
  ),
  img: ({ className = '', alt = '', ...props }: ComponentProps) => (
    <img className={`w-full rounded-3xl my-10 shadow-2xl ${className}`.trim()} alt={alt} {...props} />
  ),
  hr: ({ className = '', ...props }: ComponentProps) => (
    <hr className={`my-10 border-white/10 ${className}`.trim()} {...props} />
  ),
  code: ({ className = '', ...props }: ComponentProps) => (
    <code className={`px-1.5 py-0.5 rounded-md bg-white/10 text-sm ${className}`.trim()} {...props} />
  ),
  pre: ({ className = '', ...props }: ComponentProps) => (
    <pre
      className={`overflow-x-auto rounded-2xl bg-slate-950/80 border border-white/10 p-5 my-8 text-sm leading-7 ${className}`.trim()}
      {...props}
    />
  ),
  Callout,
  Center,
  KeyPoints,
  Image,
};
