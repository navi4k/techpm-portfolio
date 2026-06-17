import React, { useEffect, useState } from 'react';
import { Calendar, ShieldCheck, Loader2, AlertCircle } from 'lucide-react';
import { useTheme } from './ThemeContext.tsx';
import { getThemeStyles } from '../constants.ts';
import { Theme } from '../types.ts';
import { MDXProvider } from '@mdx-js/react';
import { evaluate } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';
import {
  Callout,
  Center,
  Image,
  KeyPoints,
  mdxComponents,
} from './mdxComponents';
import { preprocessContent } from '../lib/preprocessContent.ts';
import AssetImage from './AssetImage.tsx';

interface BlogRendererProps {
  post: any;
  content: string | null;
}

const BlogRenderer: React.FC<BlogRendererProps> = ({ post, content }) => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const components = {
    ...mdxComponents,
    Callout,
    KeyPoints,
    Image,
    Center,
  };

  const [MDXContent, setMDXContent] =
    useState<React.ComponentType<{ components?: any }> | null>(null);
  const [compileError, setCompileError] = useState<string | null>(null);

  useEffect(() => {
    if (!content) return;

    const compile = async () => {
      try {
        setCompileError(null);
        setMDXContent(null);
        const preparedContent = preprocessContent(content);

        const result = await evaluate(preparedContent, {
          ...runtime,
          providerImportSource: '@mdx-js/react',
          remarkPlugins: [remarkGfm],
          useMDXComponents: () => components,
        } as any);

        setMDXContent(() => result.default);
      } catch (err: any) {
        console.error('MDX compile error:', err);
        setCompileError(err?.message || 'Unable to render article content.');
      }
    };

    compile();
  }, [content]);

  const coverImageUrl = post?.cover_image || null;

  return (
    <div className="animate-fade-in-up pb-[20vh] selection:bg-cyan-500/40 selection:text-white">
      <div
        className={`flex flex-wrap items-center justify-between gap-6 py-10 border-b mb-12 border-white/5 ${styles.textMuted}`}
      >
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-lg shadow-xl ${styles.accentBg}`}
            >
              NK
            </div>
            <div className="flex flex-col">
              <span className={`text-sm font-bold ${styles.text}`}>
                Naveed Khaliq
              </span>
              <span className="text-[9px] font-black uppercase tracking-[0.3em] opacity-30">
                Executive Authority
              </span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Calendar size={14} className={styles.accent} />
              <span className="text-xs font-bold opacity-60">
                {post.sort_date
                  ? new Date(post.sort_date).toLocaleDateString(undefined, {
                      month: 'long',
                      year: 'numeric',
                    })
                  : '2025'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">
                Verified Insight
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10 bg-white/5 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>Vibecode Content Engine</span>
        </div>
      </div>

      {coverImageUrl && (
        <div className="mb-20 relative group">
          <div
            className={`absolute -inset-4 rounded-[2.5rem] blur-3xl opacity-20 ${styles.accentBg}`}
          />
          <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl aspect-[21/9]">
            <AssetImage
              src={coverImageUrl}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      <article
        className={`max-w-4xl mx-auto vibecode-engine ${styles.text} ${
          theme === Theme.DarkGradient ? 'dark-mode' : 'light-mode'
        }`}
      >
        <MDXProvider components={components}>
          {MDXContent ? (
            <div className="mdx-rendered-content">
              <MDXContent components={components} />
            </div>
          ) : compileError ? (
            <div className="flex flex-col items-center gap-4 py-20 text-center">
              <AlertCircle className="w-10 h-10 text-red-400" />
              <p className="text-sm font-bold uppercase tracking-widest text-red-300">
                Article Render Error
              </p>
              <p className="max-w-2xl text-sm opacity-70">{compileError}</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 py-20 opacity-40">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p className="text-xs font-bold uppercase tracking-widest">
                Rendering Content...
              </p>
            </div>
          )}
        </MDXProvider>
      </article>
    </div>
  );
};

export default BlogRenderer;
