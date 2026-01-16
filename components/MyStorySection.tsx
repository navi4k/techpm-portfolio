import React, { useState } from 'react';
import { useTheme } from './ThemeContext.tsx';
import { getThemeStyles } from '../constants.ts';
import { Theme } from '../types.ts';
import { ChevronDown, ChevronUp } from 'lucide-react';

const MyStorySection: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Standardized Classes
  const headingClass = `text-3xl md:text-4xl font-semibold tracking-tight mb-8 ${theme === Theme.DarkGradient ? 'text-slate-100' : 'text-[#003C5A]'}`;
  const paragraphClass = `text-base md:text-lg leading-relaxed ${theme === Theme.DarkGradient ? 'text-slate-300' : 'text-slate-600'}`;
  
  // Update light theme quote to use Warm Accent (#F79256)
  const quoteClass = `text-lg md:text-xl italic leading-relaxed pl-4 border-l-4 my-6 ${theme === Theme.DarkGradient ? 'text-blue-300 border-blue-500/60' : 'text-[#F79256] border-[#F79256]/60'}`;

  // Glow effect based on theme
  const glowClass = theme === Theme.DarkGradient 
    ? 'hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' 
    : 'hover:drop-shadow-[0_0_8px_rgba(247,146,86,0.4)]';

  return (
    <div className="w-full">
        <div className="space-y-6 animate-fade-in-up">
            <h2 className={headingClass}>My Story</h2>
            
            {/* Text Content Wrapper */}
            <div className="w-full space-y-6">
                {/* Always Visible Content (Intro) */}
                <p className={paragraphClass}>
                    My journey in technology did not begin in a boardroom. It began in a classroom.
                </p>

                <p className={paragraphClass}>
                    In the early 1990s, fresh out of my Computer Science degree in Pakistan, I became a college instructor teaching COBOL, RPG, Lotus 1-2-3, and Computer Systems. Technology was still new to most people, and schools had no structured way to teach it. I saw an opportunity to build something meaningful.
                </p>

                {/* Quote 1 */}
                <div className={quoteClass}>
                    “I didn’t just teach technology. I helped create the space where it could be learned.”
                </div>

                {/* Collapsible Content */}
                <div className={`space-y-6 overflow-hidden transition-all duration-700 ease-in-out ${isExpanded ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    
                    <p className={paragraphClass}>
                        I partnered with three schools to help them set up their first computer labs, designing the curriculum, installing the hardware, and spending one day each week teaching hands-on. Those early years taught me something that has guided my entire career: technology creates impact only when it empowers people.
                    </p>
                    
                    <p className={paragraphClass}>
                        In 1995, I built my first commercial software system, an inventory management solution in FoxPro that served multiple businesses for years. It taught me that real-world problems are the best teachers.
                    </p>

                    <p className={paragraphClass}>
                         When I moved to Canada in 1998, I carried two Microsoft certifications—Windows NT and Visual Basic—and a deep drive to build meaningful systems. My first job at SDG came directly from that Visual Basic certification; they needed someone to modernize their legacy dBase applications. I was ready.
                    </p>

                     {/* Quote 2 */}
                    <div className={quoteClass}>
                        “Every opportunity I’ve had started with solving a problem no one else wanted to touch.”
                    </div>

                    <p className={paragraphClass}>
                        Over the next 25 years, I grew from developer to engineer, to Scrum Master, to Program Manager, and eventually into technical leadership roles driving large-scale transformation across banking, healthcare, and technology.
                    </p>

                    <p className={paragraphClass}>
                        I delivered programs over $50M, led teams of more than 85 professionals, and guided cloud migrations, AI-driven modernization, and complex platform integrations for Fortune 100 organizations.
                    </p>

                    <p className={paragraphClass}>
                        But through all of it, one thing stayed constant: I approached leadership with a teacher’s mindset. Whether coaching delivery teams or helping executives navigate high-stakes decisions, my goal has always been the same—bring clarity to the “why,” alignment to the “what,” and confidence to the “how.”
                    </p>

                    {/* Quote 3 */}
                    <div className={quoteClass}>
                        “Leadership, for me, has always been an extension of teaching.”
                    </div>

                    <p className={paragraphClass}>
                        Today, some of the students I taught in Pakistan are working all over the world—including here in Canada. And in many ways, I’m still doing what I started: mentoring young technologists, supporting project managers, and bringing calm structure to complex initiatives.
                    </p>
                </div>

                {/* Toggle Button */}
                <button 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className={`flex items-center space-x-2 font-bold transition-all duration-300 group outline-none ${styles.accent} ${glowClass}`}
                >
                    <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
                    {isExpanded ? (
                         <ChevronUp size={18} className="transform group-hover:-translate-y-1 transition-transform" />
                    ) : (
                         <ChevronDown size={18} className="transform group-hover:translate-y-1 transition-transform" />
                    )}
                </button>

            </div>
        </div>
    </div>
  );
};

export default MyStorySection;