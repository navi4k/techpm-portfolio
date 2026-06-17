import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useTheme } from '../../components/ThemeContext.tsx';
import { getThemeStyles } from '../../constants.ts';
import { usePortfolioData } from '../../hooks/usePortfolioData.ts';

const WorkPage: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();
  const { items, loading } = usePortfolioData('work');

  return (
    <div className={`min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 ${styles.bg}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-5xl font-bold mb-6 ${styles.text}`}>Case Studies</h1>
        <p className={`text-lg mb-12 ${styles.textMuted}`}>
          Enterprise programs and selected innovation builds that anchor the portfolio proof.
        </p>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className={`w-12 h-12 animate-spin mb-4 ${styles.accent}`} />
            <p className={`text-sm font-bold uppercase tracking-widest opacity-50 ${styles.text}`}>
              Loading case studies...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(item.link)}
                className={`cursor-pointer group rounded-2xl overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${styles.cardBg}`}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.imagePlaceholder}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-bold mb-2 ${styles.text}`}>{item.title}</h3>
                  <p className={`text-sm ${styles.textMuted}`}>{item.subtitle}</p>
                </div>
              </div>
            ))}

            {items.length === 0 && (
              <div
                className={`col-span-full rounded-2xl border-2 border-dashed border-opacity-20 flex items-center justify-center h-80 ${styles.textMuted} ${styles.accentBorder}`}
              >
                <span>Syncing case studies...</span>
              </div>
            )}
          </div>
        )}

        <button
          onClick={() => navigate('/')}
          className={`mt-12 px-6 py-3 rounded-full font-medium transition-colors ${styles.buttonSecondary}`}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default WorkPage;
