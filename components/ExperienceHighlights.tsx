import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTheme } from './ThemeContext.tsx';
import { getThemeStyles } from '../constants.ts';
import { Theme } from '../types.ts';
import { experienceData } from '../data/experienceData.ts';

const ExperienceHighlights: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  const isDark = theme === Theme.DarkGradient;
  const isLight = theme === Theme.LightMinimal;

  const cardBaseClass = `
    group relative rounded-xl border transition-all duration-300 ease-out overflow-hidden cursor-pointer
    ${isDark 
      ? 'bg-white/5 border-white/10 hover:border-cyan-500/30 hover:shadow-[0_0_15px_rgba(34,211,238,0.25)]' 
      : isLight 
        ? 'bg-white border-[#7DCFB6]/30 hover:border-[#F79256] hover:shadow-[0_0_15px_rgba(247,146,86,0.25)]' 
        : 'bg-white/40 border-teal-200 hover:border-blue-400 hover:shadow-lg'
    }
  `;

  return (
    <div className="w-full flex flex-col space-y-6">
      <h3 className={`text-3xl md:text-4xl font-semibold tracking-tight ${styles.text}`}>
        Experience Highlights
      </h3>
      
      <div className="space-y-4">
        {experienceData.map((item, i) => {
          const isOpen = openIndex === i;
          
          return (
            <div
              key={i}
              className={`${cardBaseClass} ${isOpen ? 'ring-1 ring-opacity-50 ' + (isLight ? 'ring-[#F79256]' : 'ring-cyan-500') : ''}`}
              onClick={() => toggle(i)}
            >
              <div className="p-5 flex justify-between items-center">
                <div className="flex flex-col space-y-1">
                  <h4 className={`text-lg md:text-xl font-bold ${styles.text} group-hover:opacity-100 transition-opacity`}>
                    {item.role}
                  </h4>
                  <div className={`text-sm md:text-base font-medium ${isDark ? 'text-slate-400' : isLight ? 'text-[#003C5A]/70' : 'text-slate-500'}`}>
                    {item.company} <span className="opacity-50 mx-1">|</span> {item.years}
                  </div>
                </div>
                
                <div className={`
                   p-2 rounded-full transition-all duration-300 transform
                   ${isOpen ? 'rotate-180 bg-opacity-20' : 'rotate-0 bg-opacity-0'}
                   ${isLight ? 'bg-[#F79256] text-[#F79256]' : 'bg-cyan-500 text-cyan-400'}
                `}>
                  <ChevronDown size={20} />
                </div>
              </div>

              <div 
                className={`
                  transition-all duration-500 ease-in-out overflow-hidden
                  ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                `}
              >
                <div className={`px-5 pb-5 pt-0`}>
                   <div className={`h-px w-full mb-4 ${isLight ? 'bg-[#003C5A]/10' : 'bg-white/10'}`}></div>
                   <ul className="space-y-3 pl-2">
                     {item.bullets.map((bullet, idx) => (
                       <li key={idx} className={`flex items-start text-sm md:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                         <span className={`mr-3 mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${isLight ? 'bg-[#F79256]' : 'bg-cyan-400'}`}></span>
                         {bullet}
                       </li>
                     ))}
                   </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExperienceHighlights;