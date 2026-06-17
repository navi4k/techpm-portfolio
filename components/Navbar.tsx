
import React, { useState } from 'react';
import { Menu, X, Download, Moon, Sun, Droplet } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from './ThemeContext.tsx';
import { Theme } from '../types.ts';
import { NAV_LINKS, getThemeStyles } from '../constants.ts';
import { resumeFilePath } from '../data/resumeData.ts';

const Navbar: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const styles = getThemeStyles(theme);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const ThemeIcon = () => {
    switch (theme) {
      case Theme.DarkGradient: return <Moon size={18} />;
      case Theme.LightMinimal: return <Sun size={18} />;
      case Theme.AquaTeal: return <Droplet size={18} />;
      default: return <Moon size={18} />;
    }
  };

  const cycleTheme = () => {
    if (theme === Theme.DarkGradient) setTheme(Theme.LightMinimal);
    else if (theme === Theme.LightMinimal) setTheme(Theme.AquaTeal);
    else setTheme(Theme.DarkGradient);
  };

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('/#')) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
            const id = href.substring(2);
            const element = document.getElementById(id);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        const id = href.substring(2);
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
  };

  const getBadgeColors = () => {
    switch (theme) {
      case Theme.LightMinimal:
        return { pmp: 'text-[#003C5A]', csm: 'text-[#003C5A]' };
      case Theme.AquaTeal:
        return { pmp: 'text-teal-600', csm: 'text-teal-600' };
      default:
        return { pmp: 'text-purple-400', csm: 'text-purple-400' };
    }
  };

  const badgeColors = getBadgeColors();

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${styles.navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <div className="flex-shrink-0 flex items-baseline group cursor-pointer gap-2" onClick={() => navigate('/')}>
            <span className={`text-2xl font-bold tracking-tight ${styles.accent}`}>
              Naveed Khaliq
            </span>
            <div className="flex items-baseline space-x-1 text-[0.65rem] font-bold tracking-wider uppercase opacity-90">
               <span className={badgeColors.pmp}>PMP</span>
               <span className={styles.textMuted}>,</span>
               <span className={badgeColors.csm}>CSM</span>
            </div>
          </div>

          <div className="hidden lg:flex space-x-8 items-center">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`text-sm font-medium transition-colors hover:${styles.accent} ${styles.textMuted}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={cycleTheme}
              className={`p-2 rounded-full transition-colors ${styles.text} hover:bg-black/5 dark:hover:bg-white/10`}
              aria-label="Switch Theme"
            >
              <ThemeIcon />
            </button>
            <a
              href={resumeFilePath}
              download
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all transform hover:scale-105 ${styles.buttonPrimary}`}
            >
              <Download size={16} />
              <span>Download CV</span>
            </a>
          </div>

          <div className="flex items-center lg:hidden space-x-4">
             <button
              onClick={cycleTheme}
              className={`p-2 rounded-full transition-colors ${styles.text}`}
            >
              <ThemeIcon />
            </button>
            <button
              onClick={toggleMenu}
              className={`p-2 rounded-md ${styles.text} hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className={`lg:hidden absolute w-full ${styles.navBg} border-b border-gray-200 dark:border-gray-800 animate-fade-in-up`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${styles.text} hover:bg-black/5 dark:hover:bg-white/10`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 pb-2">
               <a
                href={resumeFilePath}
                download
                className={`flex w-full justify-center items-center space-x-2 px-5 py-3 rounded-lg font-bold ${styles.buttonPrimary}`}
              >
                <Download size={18} />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
