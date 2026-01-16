import React from 'react';
import { useTheme } from './ThemeContext.tsx';
import { getThemeStyles, SOCIAL_LINKS } from '../constants.ts';
import { Theme } from '../types.ts';
import { Linkedin, Github, Twitter, Moon, Sun, Droplet } from 'lucide-react';

const Footer: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const styles = getThemeStyles(theme);

  const getIcon = (name: string) => {
    switch(name) {
      case 'Linkedin': return <Linkedin size={18} />;
      case 'Github': return <Github size={18} />;
      case 'Twitter': return <Twitter size={18} />;
      default: return null;
    }
  };

  return (
    <footer className={`py-12 px-4 border-t ${theme === Theme.DarkGradient ? 'border-slate-800 bg-slate-950' : 'border-gray-200 bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Copyright */}
        <div className="text-center md:text-left">
          <p className={`text-sm ${styles.textMuted}`}>
            &copy; {new Date().getFullYear()} Naveed Khaliq. Built with React & Tailwind.
          </p>
        </div>

        {/* Socials */}
        <div className="flex space-x-6">
          {SOCIAL_LINKS.map((link) => (
             <a 
               key={link.platform} 
               href={link.url} 
               className={`${styles.textMuted} hover:${styles.accent} transition-colors`}
               aria-label={link.platform}
             >
                {getIcon(link.iconName)}
             </a>
          ))}
        </div>

        {/* Theme Toggles (Small) */}
        <div className="flex items-center space-x-2 bg-black/5 dark:bg-white/5 rounded-full p-1">
           <button 
             onClick={() => setTheme(Theme.DarkGradient)} 
             className={`p-2 rounded-full transition-colors ${theme === Theme.DarkGradient ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
             aria-label="Dark Mode"
           >
             <Moon size={14} />
           </button>
           <button 
             onClick={() => setTheme(Theme.LightMinimal)} 
             className={`p-2 rounded-full transition-colors ${theme === Theme.LightMinimal ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
             aria-label="Light Mode"
           >
             <Sun size={14} />
           </button>
           <button 
             onClick={() => setTheme(Theme.AquaTeal)} 
             className={`p-2 rounded-full transition-colors ${theme === Theme.AquaTeal ? 'bg-white text-teal-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
             aria-label="Aqua Mode"
           >
             <Droplet size={14} />
           </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;