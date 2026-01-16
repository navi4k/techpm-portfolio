
import React, { useState, useEffect } from 'react';
import { useTheme } from './ThemeContext.tsx';
import { getThemeStyles } from '../constants.ts';
import { Quote } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData.ts';

const Testimonials: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const { items: testimonials, loading } = usePortfolioData('testimonials');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) setVisibleCount(1);
      else if (width < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (loading || testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [loading, testimonials.length]);

  const getVisibleTestimonials = () => {
    const items = [];
    if (testimonials.length === 0) return [];
    for (let i = 0; i < Math.min(visibleCount, testimonials.length); i++) {
      const index = (currentIndex + i) % testimonials.length;
      items.push(testimonials[index]);
    }
    return items;
  };

  const visibleItems = getVisibleTestimonials();

  if (loading) {
    return (
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${styles.bg}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-64 rounded-2xl shimmer ${styles.cardBg}`}></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-20 px-4 sm:px-6 lg:px-8 ${styles.bg}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${styles.text}`}>What People Say</h2>
          <div className={`h-1 w-24 mx-auto rounded-full ${styles.accentBg}`}></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item: any, idx) => (
            <div 
              key={`${item.id}-${idx}`}
              className={`p-8 rounded-2xl relative flex flex-col justify-between h-full transition-all duration-500 ease-in-out ${styles.cardBg}`}
            >
              <Quote className={`w-8 h-8 mb-4 opacity-50 ${styles.accent}`} />
              <p className={`text-lg leading-relaxed mb-6 italic ${styles.text}`}>
                "{item.quote}"
              </p>
              
              <div className="flex items-center mt-auto">
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white mr-3 ${styles.accentBg}`}>
                    {item.author ? item.author.charAt(0) : '?'}
                 </div>
                 <div>
                    <h4 className={`font-bold text-sm ${styles.text}`}>{item.author}</h4>
                    <p className={`text-xs ${styles.textMuted}`}>{item.role}</p>
                 </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10 space-x-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? `w-8 ${styles.accentBg}`
                  : `w-2 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 opacity-50`
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
