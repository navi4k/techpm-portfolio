import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Folder, FileText, Terminal, Award } from 'lucide-react';
import { useTheme } from './ThemeContext.tsx';
import { getThemeStyles } from '../constants.ts';
import { usePortfolioData } from '../hooks/usePortfolioData.ts';
import AssetImage from './AssetImage.tsx';

const CardsSection: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const { items: projects, loading } = usePortfolioData('featured');
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) setVisibleCards(1);
      else if (width < 1024) setVisibleCards(2);
      else setVisibleCards(3);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, projects.length - visibleCards);

  useEffect(() => {
    if (isPaused || loading || projects.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex, loading, projects.length]);

  useEffect(() => {
    if (scrollRef.current && !loading && projects.length > 0) {
      const container = scrollRef.current;
      const cardElements = container.children;
      if (cardElements[currentIndex]) {
        const card = cardElements[currentIndex] as HTMLElement;
        container.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
      }
    }
  }, [currentIndex, loading, projects.length]);

  const getIcon = (category: string) => {
    switch (category) {
      case 'Work': return <Folder className="w-6 h-6" />;
      case 'Personal': return <Terminal className="w-6 h-6" />;
      case 'Blog': return <FileText className="w-6 h-6" />;
      case 'Prompt': return <Terminal className="w-6 h-6" />;
      case 'Certification': return <Award className="w-6 h-6" />;
      default: return <Folder className="w-6 h-6" />;
    }
  };

  if (loading) {
    return (
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${styles.bg}`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-80 rounded-2xl shimmer ${styles.cardBg}`}></div>
          ))}
        </div>
      </section>
    );
  }

  const indicators = Array.from({ length: maxIndex + 1 });

  return (
    <section id="work" className={`py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-500 ${styles.bg}`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center animate-fade-in-up">
          <h2 className={`text-3xl md:text-5xl font-bold mb-4 ${styles.text}`}>Key Areas</h2>
          <div className={`h-1.5 w-24 mx-auto rounded-full ${styles.accentBg}`}></div>
        </div>

        <div className="relative" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
          <div ref={scrollRef} className="flex overflow-x-auto gap-6 snap-x snap-mandatory pb-8 -mx-4 px-4 sm:px-0 scrollbar-hide relative">
            {projects.map((card) => (
              <Link
                key={card.id}
                to={card.link}
                className={`flex-shrink-0 w-[85%] sm:w-[45%] lg:w-[calc(33.333%-1.33rem)] snap-center 
                  group relative rounded-3xl overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${styles.cardBg}`}
              >
                <div className="h-56 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10"></div>
                  <AssetImage src={card.imagePlaceholder} alt={card.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className={`absolute top-4 left-4 p-3 rounded-xl backdrop-blur-xl bg-white/20 text-white z-20 border border-white/20`}>{getIcon(card.category)}</div>
                </div>
                <div className="p-8">
                   <div className="flex justify-between items-start mb-4">
                      <span className={`text-[10px] font-black uppercase tracking-[0.2em] opacity-80 ${styles.accent}`}>{card.category}</span>
                      <ArrowUpRight className={`w-5 h-5 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 -translate-y-1 ${styles.accent}`} />
                   </div>
                  <h3 className={`text-2xl font-bold mb-3 ${styles.text} group-hover:${styles.accent} transition-colors leading-tight`}>{card.title}</h3>
                  <p className={`text-sm leading-relaxed ${styles.textMuted}`}>{card.subtitle}</p>
                </div>
                <div className={`absolute bottom-0 left-0 w-full h-1.5 ${styles.accentBg} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500`}></div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center items-center mt-6 space-x-3">
             {indicators.map((_, idx) => (
               <button 
                key={idx} 
                onClick={() => { setCurrentIndex(idx); setIsPaused(true); }} 
                className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? `w-12 ${styles.accentBg}` : `w-2 bg-slate-300 dark:bg-slate-700 hover:opacity-100 opacity-40`}`} 
               />
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardsSection;
