import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Database,
  AlertCircle,
  FileText,
  LayoutPanelTop,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { useTheme } from '../../components/ThemeContext.tsx';
import { getThemeStyles } from '../../constants.ts';
import { usePortfolioData } from '../../hooks/usePortfolioData.ts';
import { siteImages } from '../../data/siteImages.ts';
import AssetImage from '../../components/AssetImage.tsx';

const BlogPage: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();
  const { items: posts, loading, isFromDb, error } = usePortfolioData('blog');

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className={`min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 transition-colors duration-500 ${styles.bg}`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 animate-fade-in-up">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <h1 className={`text-5xl md:text-6xl font-bold ${styles.text}`}>Insights</h1>
            {!loading && (
              <div
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-dashed transition-all ${
                  isFromDb
                    ? 'text-emerald-400 border-emerald-500/50 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                    : 'text-amber-400 border-amber-500/50 bg-amber-500/5'
                }`}
              >
                {isFromDb ? (
                  <>
                    <Database size={12} /> Connected: Hasura Cloud
                  </>
                ) : (
                  <>
                    <AlertCircle size={12} /> Offline Fallback
                  </>
                )}
              </div>
            )}
          </div>
          <p className={`text-lg max-w-2xl leading-relaxed ${styles.textMuted}`}>
            Articles, visual briefs, and practical AI playbooks retrieved directly from the content platform.
          </p>
        </div>

        {error && (
          <div className="mb-8 p-6 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <AlertCircle className="flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold">Database Sync Error</p>
                <p className="text-sm opacity-80">{error}</p>
              </div>
            </div>
            <button
              onClick={handleRetry}
              className="flex items-center gap-2 px-6 py-2 rounded-full bg-red-500 text-white font-bold text-sm hover:bg-red-600 transition-colors"
            >
              <RefreshCw size={16} /> Retry Connection
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className={`w-12 h-12 animate-spin mb-4 ${styles.accent}`} />
            <p className={`text-sm font-bold uppercase tracking-widest opacity-50 ${styles.text}`}>
              Accessing api.effipm.cloud...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.length > 0 ? (
              posts.map((post: any) => (
                <div
                  key={post.id}
                  onClick={() => navigate(post.link)}
                  className={`cursor-pointer group flex flex-col h-full rounded-3xl overflow-hidden transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl ${styles.cardBg}`}
                >
                  <div className="h-60 overflow-hidden relative">
                    <AssetImage
                      src={post.imagePlaceholder}
                      fallbackSrc={siteImages.blog}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-5 left-5 z-20">
                      <span className="px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md bg-white/10 text-white border border-white/20 flex items-center gap-2">
                        {post.presentation_type === 'article' ? <FileText size={12} /> : <LayoutPanelTop size={12} />}
                        {post.presentation_type === 'article' ? 'Article' : 'Showcase'}
                      </span>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className={`text-2xl font-bold mb-4 leading-tight group-hover:${styles.accent} transition-colors ${styles.text}`}>
                      {post.title}
                    </h3>
                    <p className={`text-sm mb-6 line-clamp-2 ${styles.textMuted}`}>{post.subtitle}</p>
                    <div className={`mt-auto pt-6 flex items-center justify-between border-t ${theme === 'dark-gradient' ? 'border-white/5' : 'border-black/5'}`}>
                      <span className={`text-[10px] uppercase tracking-widest font-bold opacity-50 ${styles.text}`}>
                        {post.sort_date ? new Date(post.sort_date).toLocaleDateString() : 'Recent'}
                      </span>
                      <span className={`text-xs font-bold flex items-center gap-2 group-hover:translate-x-1 transition-transform ${styles.accent}`}>
                        Read Content <span className="text-lg">→</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className={`col-span-full p-20 text-center rounded-3xl border-2 border-dashed ${styles.accentBorder} opacity-30`}>
                <p className={`text-xl font-bold ${styles.text}`}>No published insights found.</p>
              </div>
            )}
          </div>
        )}

        <div className="mt-20 flex justify-center">
          <button
            onClick={() => navigate('/')}
            className={`px-12 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-xl ${styles.buttonSecondary}`}
          >
            Return Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
