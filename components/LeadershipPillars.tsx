import React from 'react';
import { useTheme } from './ThemeContext.tsx';
import { Theme } from '../types.ts';

const PILLARS = [
  "Strategic Planning",
  "Risk Management",
  "Stakeholder Alignment",
  "Operational Excellence",
  "Team Mentorship",
  "Change Leadership",
  "Executive Communication",
  "Delivery Governance"
];

const LeadershipPillars: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === Theme.LightMinimal;

  // Uses full width of the parent container
  const containerClass = "w-full flex flex-col space-y-6";
  
  // Standardized Heading Style
  const titleClass = `text-3xl md:text-4xl font-semibold tracking-tight ${isLight ? 'text-[#003C5A]' : 'text-slate-100'}`;
  
  const pillClass = (isLight: boolean) => `
    px-5 py-3 rounded-xl border text-sm font-semibold tracking-wide
    transition-all duration-300 cursor-default select-none
    shadow-[0_0_10px_rgba(0,0,0,0.1)]
    hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)]
    ${isLight 
      ? 'border-[#7DCFB6] text-[#003C5A] bg-white hover:bg-[#7DCFB6]/20' 
      : 'border-[#1CD4E9] text-[#1CD4E9] bg-white/5 border-white/10 hover:bg-[#1CD4E9]/10 hover:text-cyan-200'
    }
  `;

  return (
    <div className={containerClass}>
      <h3 className={titleClass}>Leadership Pillars</h3>
      <div className="flex flex-wrap gap-4">
        {PILLARS.map((pillar, index) => (
          <span key={index} className={pillClass(isLight)}>
            {pillar}
          </span>
        ))}
      </div>
    </div>
  );
};

export default LeadershipPillars;