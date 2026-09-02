import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../components/ThemeContext.tsx';
import { getThemeStyles } from '../../constants.ts';
import { Download, Linkedin, ArrowRight, Award } from 'lucide-react';
import LeadershipPillars from '../../components/LeadershipPillars.tsx';
import ExperienceHighlights from '../../components/ExperienceHighlights.tsx';
import MyStorySection from '../../components/MyStorySection.tsx';
import TechEvolution from '../../components/TechEvolution.tsx';
import { Theme } from '../../types.ts';
import { resumeFilePath, resumeProfile } from '../../data/resumeData.ts';

const AboutPage: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();

  const containerClass = `
    w-full max-w-5xl mx-auto p-6 md:p-8 rounded-3xl mb-12 md:mb-16
    ${theme === Theme.DarkGradient
      ? 'bg-white/5 backdrop-blur-sm border border-white/10'
      : 'bg-white/80 backdrop-blur-sm border border-[#7DCFB6]/20 shadow-lg'}
  `;

  const headingClass = `text-3xl md:text-4xl font-semibold tracking-tight mb-8 ${styles.text}`;
  const paragraphClass = `text-base md:text-lg leading-relaxed ${theme === Theme.DarkGradient ? 'text-slate-300' : 'text-slate-600'}`;

  const cardBaseClass = `
    relative rounded-xl border transition-all duration-300 ease-out
    shadow-[0_0_10px_rgba(0,0,0,0.1)]
    hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)]
  `;

  return (
    <div className={`min-h-screen pt-28 pb-12 px-4 sm:px-6 lg:px-8 ${styles.bg}`}>
      <section className={containerClass}>
        <h1 className={headingClass}>About Me</h1>
        <div className={`w-full space-y-6 ${paragraphClass}`}>
          <p>
            I bridge the gap between technical complexity, executive expectations, and delivery discipline.
            I work at the intersection of Agentic AI, AI governance, cloud transformation, and regulated enterprise modernization.
          </p>
          <p>
            With over 25 years of engineering and leadership experience, I help organizations turn AI, cloud, and data initiatives into auditable, execution-ready programs that create measurable business impact.
          </p>
        </div>
      </section>

      <section className={containerClass}>
        <h3 className={headingClass}>Professional Snapshot</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { top: '25+', bot: 'Years Experience' },
            { top: '$25M', bot: 'Largest Governed Program' },
            { top: 'Fortune 100', bot: 'Client Delivery' },
            { top: 'Global', bot: 'Delivery Footprint' },
            { top: 'Agentic AI', bot: 'Delivery Focus' },
            { top: 'PMP + CSM', bot: 'Certified' },
            { top: 'Multi-Cloud', bot: 'AWS · Azure · GCP' },
            { top: 'AI Governance', bot: 'Execution Playbooks' },
            { top: '2000+', bot: 'Healthcare Facilities' },
            { top: '600+', bot: 'Bank Branch Scope' },
            { top: '30%', bot: 'Infra Cost Reduction' },
            { top: '99.99%', bot: 'Uptime Maintained' },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`
                flex flex-col items-start text-left group cursor-default
                px-5 py-3
                ${cardBaseClass}
                ${theme === Theme.DarkGradient ? 'bg-white/5 border-white/5' : 'bg-white border-[#7DCFB6]/30'}
              `}
            >
              <span className={`text-xl font-semibold mb-1 group-hover:text-opacity-80 transition-colors ${theme === Theme.DarkGradient ? 'text-[#1CD4E9]' : 'text-[#F79256]'}`}>
                {item.top}
              </span>
              <span className={`text-xs font-medium uppercase tracking-wide transition-colors line-clamp-2 ${theme === Theme.DarkGradient ? 'text-gray-400 group-hover:text-gray-300' : 'text-slate-500 group-hover:text-[#003C5A]'}`}>
                {item.bot}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className={containerClass}>
        <LeadershipPillars />
      </section>

      <section className={containerClass}>
        <ExperienceHighlights />
      </section>

      <section className={containerClass}>
        <MyStorySection />
      </section>

      <section className={`${containerClass} flex flex-col items-center`}>
        <div className="w-full">
          <h3 className={`self-start ${headingClass}`}>Tech Evolution</h3>
          <p className={`text-base md:text-lg leading-relaxed max-w-2xl mb-8 ${theme === Theme.DarkGradient ? 'text-slate-300' : 'text-slate-600'}`}>
            From FoxPro to Python, from early classroom labs to Agentic AI systems, the tools have changed dramatically - but the mission stays the same: turn complexity into useful, scalable outcomes.
          </p>
        </div>

        <TechEvolution />

        <div className={`text-center mt-10 max-w-3xl px-4`}>
          <p className={`italic font-semibold text-xl md:text-2xl drop-shadow-[0_0_6px_rgba(59,130,246,0.4)] ${theme === Theme.DarkGradient ? 'text-blue-300' : 'text-[#F79256]'}`}>
            "Turn complexity into clarity, and technology into impact."
          </p>
        </div>
      </section>

      <section className={containerClass}>
        <h3 className={headingClass}>Certifications</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full">
          {[
            { title: 'PMP', subtitle: 'Project Management Institute' },
            { title: 'CSM', subtitle: 'Scrum Alliance' },
            { title: 'AWS', subtitle: 'Solutions Architect' },
            { title: 'Azure', subtitle: 'Administrator Associate' },
            { title: 'AWS', subtitle: 'Solutions Architect Associate' },
            { title: 'Google Cloud', subtitle: 'Platform Engineer' },
          ].map((cert, index) => (
            <div
              key={index}
              onClick={() => navigate('/certifications')}
              className={`flex items-center space-x-4 px-5 py-3 cursor-pointer ${cardBaseClass} ${theme === Theme.DarkGradient ? 'bg-white/5 border-white/5' : 'bg-white border-[#7DCFB6]/30'}`}
            >
              <div className={`p-3 rounded-full bg-opacity-10 ${styles.accentBg} ${styles.accent}`}>
                <Award size={24} />
              </div>
              <div>
                <h4 className={`font-bold ${styles.text}`}>{cert.title}</h4>
                <p className={`text-xs ${styles.textMuted}`}>{cert.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={containerClass}>
        <h3 className={headingClass}>A Personal Note</h3>
        <p className={paragraphClass}>
          Outside of work, I stay deeply engaged with AI experimentation, delivery tooling, and new ways to make complex work more structured and useful. I also enjoy mentoring and helping teams grow with confidence, clarity, and practical systems.
        </p>
      </section>

      <section className="max-w-5xl mx-auto text-center pb-12">
        <h2 className={headingClass}>Ready to collaborate?</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href={resumeFilePath} download className={`flex items-center justify-center space-x-2 px-8 py-4 rounded-full font-bold transition-all hover:-translate-y-1 shadow-lg ${styles.buttonPrimary}`}>
            <Download size={20} />
            <span>Download Resume</span>
          </a>

          <a href={resumeProfile.linkedin} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center space-x-2 px-8 py-4 rounded-full font-bold transition-all hover:-translate-y-1 ${styles.cardBg} border ${theme === Theme.DarkGradient ? 'border-slate-700' : 'border-gray-200'} ${styles.text}`}>
            <Linkedin size={20} />
            <span>Connect on LinkedIn</span>
          </a>

          <button
            onClick={() => navigate('/resume')}
            className={`flex items-center justify-center space-x-2 px-8 py-4 rounded-full font-bold transition-all ${styles.buttonSecondary}`}
          >
            <span>View Visual Resume</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
