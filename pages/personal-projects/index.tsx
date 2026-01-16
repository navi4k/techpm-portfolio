import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../components/ThemeContext.tsx';
import { getThemeStyles } from '../../constants.ts';
import { siteImages } from '../../data/siteImages.ts';

const PersonalProjectsPage: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();

  return (
    <div className={`min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 ${styles.bg}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-5xl font-bold mb-6 ${styles.text}`}>Personal Projects</h1>
        <p className={`text-lg mb-12 ${styles.textMuted}`}>Experiments, tools, and open source contributions.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder Item */}
          <div 
             onClick={() => navigate('/details/pp-1')}
             className={`cursor-pointer group rounded-2xl overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${styles.cardBg}`}
          >
            <div className="h-48 overflow-hidden">
              <img src={siteImages.personal} alt="Personal Project" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h3 className={`text-xl font-bold mb-2 ${styles.text}`}>AI Productivity Suite</h3>
              <p className={`text-sm ${styles.textMuted}`}>Next.js toolset for Technical Program Managers.</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate('/')}
          className={`mt-12 px-6 py-3 rounded-full font-medium transition-colors ${styles.buttonSecondary}`}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default PersonalProjectsPage;