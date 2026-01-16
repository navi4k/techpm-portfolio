
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from './ThemeContext.tsx';
import { getThemeStyles } from '../constants.ts';
import { Theme } from '../types.ts';
import { usePortfolioData } from '../hooks/usePortfolioData.ts';

const Timeline: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();
  const { items: timeline, loading } = usePortfolioData('timeline');

  const handlePillClick = () => {
    navigate('/about#experience');
    setTimeout(() => {
      const element = document.getElementById('experience');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const getLineGradient = (orientation: 'horizontal' | 'vertical') => {
    const dir = orientation === 'horizontal' ? 'bg-gradient-to-r' : 'bg-gradient-to-b';
    if (theme === Theme.LightMinimal) return `${dir} from-[#003C5A] via-[#7DCFB6] to-[#F79256] opacity-80`;
    if (theme === Theme.AquaTeal) return `${dir} from-teal-300 to-blue-400`;
    return `${dir} from-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]`;
  };

  const renderPoints = (points: any) => {
    if (!points) return null;
    const pointsArray = Array.isArray(points) ? points : Object.values(points);
    return pointsArray.map((point: any, idx) => (
      <li key={idx} className={`text-[11px] lg:text-[11px] text-xs font-medium leading-tight ${theme === Theme.DarkGradient ? 'text-[#8a94a8]' : 'text-[#003C5A]/80'}`}>
        • {point}
      </li>
    ));
  };

  if (loading) {
    return (
      <section className={`py-20 px-4 ${styles.bg}`}>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="h-10 w-64 mx-auto shimmer rounded-lg"></div>
          <div className="h-32 w-full shimmer rounded-3xl opacity-20"></div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-20 px-4 sm:px-6 lg:px-8 border-t border-b ${theme === Theme.DarkGradient ? 'border-slate-800' : 'border-gray-100'} ${styles.bg}`}>
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-3xl md:text-4xl font-bold mb-16 text-center ${styles.text}`}>Professional Journey</h2>
        <div className="relative">
          <div className="hidden lg:flex justify-between items-start w-full relative">
            <div className={`absolute top-[6.5rem] left-0 w-full h-[3px] z-0 rounded-full ${getLineGradient('horizontal')}`}></div>
            {timeline.map((item: any) => (
              <div key={item.id} className="relative z-10 flex flex-col items-center w-full px-2 group cursor-pointer" onClick={handlePillClick}>
                <div className="h-24 flex flex-col justify-end items-center mb-6 text-center transition-transform duration-300 group-hover:-translate-y-1">
                  <span className={`text-sm font-bold tracking-wide mb-1 ${theme === Theme.DarkGradient ? 'text-slate-300' : 'text-[#003C5A]'}`}>{item.company}</span>
                  <span className={`text-xs font-bold uppercase tracking-wider ${theme === Theme.DarkGradient ? 'text-slate-500' : 'text-[#F79256]'}`}>{item.role}</span>
                </div>
                <div className={`relative px-6 py-2 rounded-full text-xs font-bold tracking-wide whitespace-nowrap transition-all duration-300 transform group-hover:scale-110 
                  ${theme === Theme.DarkGradient ? 'bg-[#0f1120] text-cyan-300 border border-cyan-500/50 shadow-[0_0_8px_rgba(168,85,247,0.4)] group-hover:shadow-[0_0_15px_rgba(34,211,238,0.6)]' : 'bg-white text-[#003C5A] border-2 border-[#7DCFB6] shadow-md group-hover:border-[#F79256] group-hover:text-[#F79256] group-hover:shadow-[0_0_15px_rgba(247,146,86,0.3)]'}`}>
                  {item.years}
                </div>
                <ul className="mt-6 space-y-2 text-center w-full max-w-[180px]">
                  {renderPoints(item.points)}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:hidden relative pl-4">
             <div className={`absolute top-0 left-[1.65rem] h-full w-[3px] rounded-full z-0 ${getLineGradient('vertical')}`}></div>
             <div className="space-y-10">
               {timeline.map((item: any) => (
                 <div key={item.id} className="relative z-10 pl-12 group" onClick={handlePillClick}>
                    <div className={`absolute left-[1.3rem] top-3 w-4 h-4 rounded-full transform -translate-x-1/2 ring-4 transition-colors duration-300 ${theme === Theme.DarkGradient ? 'bg-cyan-500 ring-slate-900' : 'bg-[#7DCFB6] ring-white group-hover:bg-[#F79256]'}`}></div>
                    <div className="flex flex-col items-start">
                       <span className={`inline-block px-4 py-1.5 mb-2 rounded-full text-[10px] font-bold tracking-wide transition-colors duration-300 ${theme === Theme.DarkGradient ? 'bg-[#0f1120] text-cyan-300 border border-cyan-500/50' : 'bg-white text-[#003C5A] border-2 border-[#7DCFB6] group-hover:border-[#F79256] group-hover:text-[#F79256]'}`}>{item.years}</span>
                       <h3 className={`text-base font-bold transition-colors ${theme === Theme.DarkGradient ? 'text-white' : 'text-[#003C5A]'}`}>{item.role}</h3>
                       <span className={`text-sm font-semibold mb-2 transition-colors ${theme === Theme.DarkGradient ? 'text-slate-400' : 'text-[#F79256]'}`}>{item.company}</span>
                       <ul className={`space-y-1.5 ml-1 border-l-2 pl-4 ${theme === Theme.DarkGradient ? 'border-slate-800' : 'border-[#7DCFB6]/30'}`}>
                        {renderPoints(item.points)}
                      </ul>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
