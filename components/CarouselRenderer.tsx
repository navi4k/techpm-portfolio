import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  LayoutPanelTop, 
  Monitor, 
  Linkedin, 
  ExternalLink, 
  Maximize, 
  Minimize 
} from 'lucide-react';
import { useTheme } from './ThemeContext.tsx';
import { getThemeStyles, SOCIAL_LINKS } from '../constants.ts';
import { Theme } from '../types.ts';
import AssetImage from './AssetImage.tsx';

interface CarouselRendererProps {
  post: any;
  slides: string[];
}

const CarouselRenderer: React.FC<CarouselRendererProps> = ({ post, slides }) => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const toggleFullScreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullScreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullScreenChange);
  }, []);

  const linkedinLink = SOCIAL_LINKS.find(l => l.platform === 'LinkedIn')?.url || '#';

  if (!slides || slides.length === 0) {
    return (
      <div className={`p-20 text-center rounded-3xl ${styles.cardBg}`}>
        <LayoutPanelTop size={48} className="mx-auto mb-4 opacity-20" />
        <p className={styles.textMuted}>No slides were found for this showcase.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up">
      {/* Header Info */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${styles.accentBorder} ${styles.accent}`}>
            Showcase
          </span>
          <span className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest opacity-40 ${styles.text}`}>
            <Monitor size={12} /> Slide Presentation
          </span>
        </div>
        <h1 className={`text-4xl md:text-6xl font-bold mb-6 leading-tight ${styles.text}`}>
          {post.title}
        </h1>
        <p className={`text-xl md:text-2xl font-medium leading-relaxed opacity-80 ${styles.textMuted}`}>
          {post.subtitle}
        </p>
      </div>

      {/* Main Carousel Container */}
      <div 
        ref={containerRef}
        className={`relative group rounded-3xl overflow-hidden shadow-2xl bg-black/5 aspect-[16/10] flex items-center justify-center border border-white/5 ${isFullScreen ? 'bg-slate-950 rounded-none' : ''}`}
      >
        
        {/* Current Slide */}
        <div className="w-full h-full relative flex items-center justify-center bg-black/20">
          <AssetImage
            src={slides[currentSlide]}
            alt={`Slide ${currentSlide + 1}`}
            className={`w-full h-full object-contain transition-all duration-700 ease-in-out ${isFullScreen ? 'p-4' : ''}`}
          />
        </div>

        {/* Top Right Controls (Full Screen Toggle) */}
        <div className="absolute top-6 right-6 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={toggleFullScreen}
            className="p-3 rounded-xl bg-black/30 hover:bg-black/60 text-white backdrop-blur-xl border border-white/10 transition-all transform hover:scale-105"
            title={isFullScreen ? "Exit Full Screen" : "Enter Full Screen"}
          >
            {isFullScreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>

        {/* Navigation Controls */}
        {slides.length > 1 && (
          <>
            <button 
              onClick={prevSlide}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-xl transition-all opacity-0 group-hover:opacity-100 transform hover:scale-110 z-20"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={28} />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-xl transition-all opacity-0 group-hover:opacity-100 transform hover:scale-110 z-20"
              aria-label="Next Slide"
            >
              <ChevronRight size={28} />
            </button>

            {/* Progress Bar (Bottom) */}
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/10 z-20">
              <div 
                className={`h-full transition-all duration-500 ease-out ${styles.accentBg}`}
                style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
              ></div>
            </div>

            {/* Slide Counter Overlay */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white text-xs font-bold tracking-widest z-20">
              {currentSlide + 1} <span className="opacity-40 mx-1">/</span> {slides.length}
            </div>
          </>
        )}
      </div>

      {/* Thumbnails / Pagers */}
      <div className="mt-8 mb-20 flex flex-wrap justify-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentSlide ? `w-12 ${styles.accentBg}` : 'w-4 bg-gray-500/20 hover:bg-gray-500/40'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Let's Connect Footer Section */}
      {!isFullScreen && (
        <div className={`mt-24 p-8 md:p-12 rounded-[2.5rem] border ${theme === Theme.DarkGradient ? 'bg-white/5 border-white/10' : 'bg-white border-blue-100 shadow-xl'} animate-fade-in-up`}>
          <div className="max-w-3xl">
            <h2 className={`text-3xl font-bold mb-6 ${styles.text}`}>Let’s Connect</h2>
            <p className={`text-lg md:text-xl leading-relaxed mb-8 ${styles.textMuted}`}>
              What’s your experience with AI prompting? Have you discovered techniques that work particularly well in your field?{' '}
              <a 
                href={linkedinLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 font-bold decoration-2 underline-offset-4 hover:underline ${styles.accent}`}
              >
                Connect with me on LinkedIn <ExternalLink size={16} />
              </a>
            </p>
            
            <div className={`h-px w-24 mb-8 ${theme === Theme.DarkGradient ? 'bg-white/10' : 'bg-blue-100'}`}></div>
            
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-white text-xl shadow-lg ${styles.accentBg}`}>
                NK
              </div>
              <p className={`text-sm md:text-base leading-relaxed font-medium ${styles.text}`}>
                <span className="font-black text-xs uppercase tracking-widest block mb-1 opacity-40">The Author</span>
                Naveed Khaliq is an AI enthusiast, lifelong learner, and Senior Technical Project Manager with 25+ years of experience helping organizations leverage emerging technologies.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarouselRenderer;
