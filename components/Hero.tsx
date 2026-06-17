
import React from 'react';
import { ArrowRight, Download, Linkedin, Github, Twitter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from './ThemeContext.tsx';
import { getThemeStyles, ASSETS, SOCIAL_LINKS, heroContent } from '../constants.ts';
import { Theme } from '../types.ts';
import { resumeFilePath } from '../data/resumeData.ts';

const Hero: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate('/case-studies');
  };

  const getIcon = (name: string) => {
    switch(name) {
      case 'Linkedin': return <Linkedin size={20} />;
      case 'Github': return <Github size={20} />;
      case 'Twitter': return <Twitter size={20} />;
      default: return null;
    }
  };

  const getPillStyle = (index: number) => {
    if (theme === Theme.DarkGradient) {
      const shades = [
        'bg-blue-500/10 border-blue-500/30 text-blue-200',
        'bg-purple-500/10 border-purple-500/30 text-purple-200',
        'bg-cyan-500/10 border-cyan-500/30 text-cyan-200',
        'bg-teal-500/10 border-teal-500/30 text-teal-200',
        'bg-indigo-500/10 border-indigo-500/30 text-indigo-200',
      ];
      return shades[index % shades.length];
    }
    if (theme === Theme.LightMinimal) {
      const shades = [
        'bg-[#7DCFB6]/20 border-[#7DCFB6]/40 text-[#003C5A]',
        'bg-[#F79256]/10 border-[#F79256]/30 text-[#003C5A]',
        'bg-[#003C5A]/5 border-[#003C5A]/20 text-[#003C5A]',
        'bg-[#7DCFB6]/30 border-[#7DCFB6]/50 text-[#003C5A]',
        'bg-[#F79256]/20 border-[#F79256]/40 text-[#003C5A]',
      ];
      return shades[index % shades.length];
    }
    const shades = [
      'bg-white/40 border-teal-200 text-teal-900',
      'bg-white/40 border-blue-200 text-blue-900',
      'bg-white/40 border-cyan-200 text-cyan-900',
      'bg-white/40 border-sky-200 text-sky-900',
      'bg-white/40 border-indigo-200 text-indigo-900',
    ];
    return shades[index % shades.length];
  };

  const renderHeadline = (text: string) => {
    const parts = text.split(/(Vision|Execution)/g);
    return parts.map((part, i) => {
      if (part === 'Vision') {
        return <span key={i} className={`text-transparent bg-clip-text bg-gradient-to-r ${theme === 'light-minimal' ? 'from-[#003C5A] to-[#7DCFB6]' : 'from-cyan-400 to-indigo-400'}`}>{part}</span>
      }
      if (part === 'Execution') {
        return <span key={i} className={`text-transparent bg-clip-text bg-gradient-to-r ${theme === 'light-minimal' ? 'from-[#003C5A] to-[#F79256]' : 'from-indigo-400 to-purple-400'}`}>{part}</span>
      }
      return part;
    });
  };

  return (
    <section id="home" className={`relative min-h-[85vh] flex items-center pt-24 pb-12 overflow-hidden transition-all duration-700 ${styles.bg}`}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-20 -left-20 w-96 h-96 rounded-full blur-[120px] opacity-20 ${styles.accentBg}`}></div>
        <div className={`absolute top-40 right-0 w-72 h-72 rounded-full blur-[120px] opacity-20 bg-purple-500`}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 text-center lg:text-left animate-fade-in-up">
            <div className="space-y-6">
              <h1 className={`text-5xl lg:text-7xl font-bold tracking-tight leading-tight ${styles.text}`}>
                {renderHeadline(heroContent.headline)}
              </h1>
              
              <div className="space-y-4">
                 <p className={`text-xl lg:text-2xl max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium opacity-90 ${styles.text}`}>
                    {heroContent.subheadline}
                 </p>
                 <p className={`text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed opacity-70 ${styles.textMuted}`}>
                    {heroContent.valueStatement}
                 </p>

                 <div className="pt-4 flex flex-row items-center justify-between lg:justify-start lg:gap-16 w-full max-w-xl mx-auto lg:mx-0 border-t border-white/5">
                    {heroContent.metrics.map((metric, index) => (
                      <div key={index} className="flex flex-col items-center lg:items-start space-y-1">
                           <span className={`text-3xl lg:text-4xl font-bold ${styles.text}`}>{metric.value}</span>
                           <span className={`text-[10px] font-bold uppercase tracking-widest ${styles.textMuted}`}>{metric.label}</span>
                      </div>
                    ))}
                 </div>
                 
                 <div className="flex flex-col gap-3 mt-6">
                   <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                     {heroContent.pills.slice(0, 2).map((pill, i) => (
                       <span 
                         key={`r1-${i}`} 
                         className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide border backdrop-blur-md shadow-sm whitespace-nowrap transition-all hover:scale-105 ${getPillStyle(i)}`}
                       >
                         {pill}
                       </span>
                     ))}
                   </div>
                   <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                     {heroContent.pills.slice(2, 5).map((pill, i) => (
                       <span 
                         key={`r2-${i}`} 
                         className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide border backdrop-blur-md shadow-sm whitespace-nowrap transition-all hover:scale-105 ${getPillStyle(i + 2)}`}
                       >
                         {pill}
                       </span>
                     ))}
                   </div>
                 </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-6">
               <a href={resumeFilePath} download className={`flex items-center justify-center space-x-2 px-10 py-4 rounded-full font-bold text-lg transition-all hover:-translate-y-1 shadow-2xl ${styles.buttonPrimary}`}>
                 <span>Download CV</span>
                 <Download size={20} />
               </a>
               <button 
                 onClick={handleExplore}
                 className={`flex items-center justify-center space-x-2 px-10 py-4 rounded-full font-bold text-lg transition-all border ${styles.buttonSecondary}`}
               >
                 <span>Explore Portfolio</span>
                 <ArrowRight size={20} />
               </button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className={`relative w-80 h-[28rem] sm:w-[26rem] sm:h-[32rem] rounded-[3rem] border ${styles.accentBorder} shadow-[0_0_50px_rgba(0,0,0,0.3)] bg-gray-900/5 overflow-hidden transition-all duration-500`}>
              <div className={`absolute -inset-1 rounded-[3rem] blur-2xl opacity-40 ${styles.accentBg} -z-10`}></div>
              <div className="relative w-full h-full rounded-[3rem] overflow-hidden">
                <img 
                  src={ASSETS.hero.profile} 
                  alt="Naveed Khaliq Profile" 
                  className="w-full h-full object-cover object-top filter contrast-[1.05] brightness-[1.02]"
                  onError={(e) => (e.currentTarget.src = "https://picsum.photos/800/1200")}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              </div>

              <div className="absolute -right-16 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 hidden xl:flex">
                 {SOCIAL_LINKS.map((link) => (
                   <a 
                    key={link.platform} 
                    href={link.url} 
                    className={`p-3 rounded-full transition-all duration-300 hover:scale-125 border border-white/10 ${styles.cardBg} ${styles.text} hover:${styles.accent} shadow-2xl backdrop-blur-xl`}
                  >
                     {getIcon(link.iconName)}
                   </a>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
