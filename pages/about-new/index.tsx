import React from 'react';
import {
  ArrowRight,
  Award,
  Download,
  Linkedin,
  Mail,
  MapPin,
  Quote,
  Sparkles,
  Waypoints,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../components/ThemeContext.tsx';
import { getThemeStyles } from '../../constants.ts';
import { Theme } from '../../types.ts';
import {
  resumeCertifications,
  resumeCompetencies,
  resumeExperience,
  resumeFilePath,
  resumeMetrics,
  resumeProfile,
} from '../../data/resumeData.ts';

const leadershipPrinciples = [
  {
    title: 'Translate complexity into momentum',
    text: 'I turn ambiguous transformation work into execution-ready structure, aligning executive expectations, technical realities, and delivery plans before drift sets in.',
  },
  {
    title: 'Lead with governance that helps delivery',
    text: 'I build governance into the operating model early so risk, auditability, and decision-making support momentum instead of slowing it down.',
  },
  {
    title: 'Bridge strategy and execution',
    text: 'I work best in programs that need boardroom credibility, cross-functional leadership, and hands-on delivery discipline at the same time.',
  },
];

const storyMoments = [
  'My journey in technology began in a classroom, teaching COBOL, RPG, Lotus 1-2-3, and computer systems in Pakistan before moving into hands-on delivery and engineering work.',
  'That start shaped the way I lead today: technology only matters when it becomes useful to real people doing real work, and complex programs move best when clarity and structure come early.',
];

const aboutSignals = [
  {
    title: 'Enterprise programs at real scale',
    text: 'Programs in the portfolio span regulated banking modernization, cloud migration across 2,000+ healthcare facilities, and multi-release enterprise transformation work.',
  },
  {
    title: 'Execution with governance built in',
    text: 'The common thread is controlled delivery under pressure: budget ownership, dependency management, auditability, risk control, and executive reporting without losing pace.',
  },
  {
    title: 'AI work grounded in delivery discipline',
    text: 'Recent work brings AI and GenAI into the same operating model: traceable decisions, production readiness, human review, and implementation playbooks that teams can actually run.',
  },
];

const AboutNewPage: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();
  const isDark = theme === Theme.DarkGradient;
  const isLight = theme === Theme.LightMinimal;

  const panelClass = isDark
    ? 'bg-white/[0.06] border border-white/10 backdrop-blur-xl'
    : isLight
      ? 'bg-white/92 border border-slate-200 shadow-[0_22px_60px_rgba(15,23,42,0.08)]'
      : 'bg-white/82 border border-teal-100 shadow-[0_22px_60px_rgba(8,47,73,0.08)] backdrop-blur-xl';

  const mutedText = isDark ? 'text-slate-300/90' : isLight ? 'text-slate-600' : 'text-slate-700/85';
  const subtleText = isDark ? 'text-slate-400/85' : isLight ? 'text-slate-500' : 'text-slate-600/80';
  const sectionSurface = isDark ? 'bg-slate-950/30' : isLight ? 'bg-slate-50/85' : 'bg-cyan-50/70';
  const lineColor = isDark ? 'border-white/10' : isLight ? 'border-slate-200' : 'border-teal-100';

  const sectionLabelClass = `text-[11px] font-black uppercase tracking-[0.32em] ${styles.accent}`;
  const boxGlowClass = isDark
    ? 'shadow-[0_20px_45px_rgba(6,182,212,0.06)]'
    : isLight
      ? 'shadow-[0_16px_40px_rgba(15,23,42,0.06)]'
      : 'shadow-[0_18px_42px_rgba(20,184,166,0.08)]';

  return (
    <div className={`min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 ${styles.bg}`}>
      <div className="max-w-7xl mx-auto space-y-8">
        <section className={`${panelClass} p-8 md:p-10 lg:p-12`}>
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
            <div>
              <div className={sectionLabelClass}>About</div>
              <h1 className={`mt-5 max-w-4xl text-3xl md:text-4xl lg:text-5xl font-semibold tracking-[-0.04em] leading-[1.05] ${styles.text}`}>
                I lead transformation work where delivery discipline, executive trust, and implementation detail all have to hold together.
              </h1>
              <div className={`mt-8 max-w-3xl space-y-5 text-base md:text-lg leading-8 ${mutedText}`}>
                <p>
                  My background spans enterprise delivery across banking, healthcare, and retail, with recent work focused on AI systems, governance, cloud modernization, and complex cross-functional execution.
                </p>
                <p>
                  This page gives the context behind the portfolio: how I work, what shaped that approach, and the operating strengths sitting underneath the case studies.
                </p>
              </div>
            </div>

            <div className={`relative overflow-hidden rounded-[1.9rem] border p-6 md:p-7 ${lineColor} ${sectionSurface} ${boxGlowClass}`}>
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-cyan-400 to-indigo-500" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className={sectionLabelClass}>Profile</div>
                  <div className={`mt-4 text-2xl font-semibold tracking-tight ${styles.text}`}>
                    {resumeProfile.name}
                  </div>
                  <div className={`mt-1 text-sm ${mutedText}`}>{resumeProfile.title}</div>
                </div>
                <div className={`rounded-2xl p-3 ${isDark ? 'bg-cyan-400/10 text-cyan-300' : 'bg-white text-orange-500'}`}>
                  <Waypoints size={20} />
                </div>
              </div>

              <div className={`mt-6 space-y-3 text-sm ${subtleText}`}>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className={styles.accent} />
                  <span>{resumeProfile.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className={styles.accent} />
                  <span>{resumeProfile.email}</span>
                </div>
                <a
                  href={resumeProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                >
                  <Linkedin size={16} className={styles.accent} />
                  <span>LinkedIn Profile</span>
                </a>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {resumeMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className={`rounded-2xl border p-4 ${lineColor} ${isDark ? 'bg-white/[0.05]' : 'bg-white/90'}`}
                  >
                    <div className={`text-2xl font-semibold ${styles.text}`}>{metric.value}</div>
                    <div className={`mt-1 text-[10px] uppercase tracking-[0.22em] ${subtleText}`}>
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={resumeFilePath}
                  download
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 ${styles.buttonPrimary}`}
                >
                  <Download size={17} />
                  <span>Download Resume</span>
                </a>
                <button
                  onClick={() => navigate('/resume')}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 ${styles.buttonSecondary}`}
                >
                  <span>View Resume</span>
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className={`${panelClass} p-8 md:p-10 lg:p-12`}>
          <div className="max-w-3xl">
            <div className={sectionLabelClass}>Leadership Snapshot</div>
            <h2 className={`mt-4 text-3xl md:text-4xl font-semibold tracking-tight ${styles.text}`}>
              The way I lead complex work.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {leadershipPrinciples.map((principle, index) => (
              <div
                key={principle.title}
                className={`group relative overflow-hidden rounded-[1.9rem] border p-6 md:p-7 transition-all hover:-translate-y-1 ${lineColor} ${sectionSurface} ${boxGlowClass}`}
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-fuchsia-400 to-cyan-400 opacity-90" />
                <div className={`mb-6 inline-flex rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] ${lineColor} ${subtleText}`}>
                  0{index + 1}
                </div>
                <h3 className={`text-xl md:text-2xl font-semibold leading-tight ${styles.text}`}>
                  {principle.title}
                </h3>
                <p className={`mt-4 text-sm leading-7 ${mutedText}`}>{principle.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${panelClass} p-8 md:p-10 lg:p-12`}>
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <div className={sectionLabelClass}>Transformation Profile</div>
              <h2 className={`mt-4 text-3xl md:text-4xl font-semibold tracking-tight ${styles.text}`}>
                The shape of the work behind the portfolio.
              </h2>
            </div>

            <div className="space-y-4">
              {aboutSignals.map((signal, index) => (
                <div
                  key={signal.title}
                  className={`relative overflow-hidden rounded-[1.7rem] border px-6 py-5 ${lineColor} ${sectionSurface} ${boxGlowClass}`}
                >
                  <div className={`mb-3 text-[10px] font-black uppercase tracking-[0.22em] ${styles.accent}`}>
                    Signal 0{index + 1}
                  </div>
                  <h3 className={`text-lg font-semibold ${styles.text}`}>{signal.title}</h3>
                  <p className={`mt-3 text-base leading-8 ${mutedText}`}>{signal.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${panelClass} p-8 md:p-10 lg:p-12`}>
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
            <div>
              <div className={sectionLabelClass}>Career Journey</div>
              <h2 className={`mt-4 text-3xl md:text-4xl font-semibold tracking-tight ${styles.text}`}>
                A timeline built around transformation work.
              </h2>
            </div>
            <div className="space-y-6">
              {resumeExperience.map((item, index) => (
                <div key={`${item.company}-${item.years}`} className="relative pl-8">
                  {index !== resumeExperience.length - 1 && (
                    <div className={`absolute left-[11px] top-10 bottom-[-30px] w-px ${isDark ? 'bg-white/10' : isLight ? 'bg-slate-200' : 'bg-teal-200'}`} />
                  )}
                  <div className={`absolute left-0 top-2 h-6 w-6 rounded-full border ${isDark ? 'border-cyan-400/40 bg-cyan-400/15' : isLight ? 'border-orange-300 bg-orange-100' : 'border-teal-300 bg-teal-100'}`} />
                  <div className={`text-xs font-bold uppercase tracking-[0.2em] ${subtleText}`}>{item.years}</div>
                  <h3 className={`mt-2 text-2xl font-semibold ${styles.text}`}>{item.role}</h3>
                  <div className={`mt-1 text-sm font-medium ${styles.accent}`}>{item.company}</div>
                  <p className={`mt-3 text-sm leading-7 ${mutedText}`}>{item.focus}</p>
                  <div className={`mt-4 rounded-[1.2rem] border px-4 py-4 text-sm leading-7 ${lineColor} ${isDark ? 'bg-white/[0.04]' : 'bg-white/85'}`}>
                    {item.bullets[0]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${panelClass} p-8 md:p-10 lg:p-12`}>
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
            <div>
              <div className={sectionLabelClass}>My Story</div>
              <h2 className={`mt-4 text-3xl md:text-4xl font-semibold tracking-tight ${styles.text}`}>
                The teacher mindset behind the delivery work.
              </h2>
            </div>

            <div className={`relative overflow-hidden rounded-[2rem] border p-7 md:p-8 ${lineColor} ${sectionSurface} ${boxGlowClass}`}>
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-orange-400 to-fuchsia-400" />
              <div className="grid gap-6">
                {storyMoments.map((moment) => (
                  <p key={moment} className={`text-base leading-8 ${mutedText}`}>
                    {moment}
                  </p>
                ))}
                <div className={`rounded-[1.6rem] border p-6 ${lineColor} ${isDark ? 'bg-black/15' : 'bg-white/85'}`}>
                  <div className="flex items-start gap-4">
                    <div className={`rounded-2xl p-3 ${isDark ? 'bg-cyan-400/10 text-cyan-300' : 'bg-orange-100 text-orange-500'}`}>
                      <Quote size={20} />
                    </div>
                    <p className={`text-lg italic leading-8 ${styles.text}`}>
                      Leadership, for me, has always been an extension of teaching.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`${panelClass} p-8 md:p-10 lg:p-12`}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className={sectionLabelClass}>Core Competencies</div>
              <h2 className={`mt-4 text-3xl md:text-4xl font-semibold tracking-tight ${styles.text}`}>
                The operating stack behind the work.
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {resumeCompetencies.map((group) => (
                <div
                  key={group.title}
                  className={`relative overflow-hidden rounded-[1.9rem] border p-6 ${lineColor} ${sectionSurface} ${boxGlowClass}`}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-400 via-cyan-400 to-orange-400 opacity-80" />
                  <h3 className={`text-lg font-semibold ${styles.text}`}>{group.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium ${isDark ? 'bg-white/8 text-slate-200 border border-white/10' : 'bg-white/90 text-slate-700 border border-slate-200'}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${panelClass} p-8 md:p-10 lg:p-12`}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className={sectionLabelClass}>Certifications</div>
              <h2 className={`mt-4 text-3xl md:text-4xl font-semibold tracking-tight ${styles.text}`}>
                Formal credentials that support enterprise delivery.
              </h2>
            </div>
            <div className="space-y-4">
              {resumeCertifications.map((group) => (
                <div
                  key={group.title}
                  className={`relative overflow-hidden rounded-[1.9rem] border p-6 ${lineColor} ${sectionSurface} ${boxGlowClass}`}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-400 opacity-80" />
                  <div className="flex items-start gap-4">
                    <div className={`mt-1 rounded-2xl p-3 ${isDark ? 'bg-cyan-500/15 text-cyan-300' : 'bg-white text-orange-600'}`}>
                      <Award size={20} />
                    </div>
                    <div>
                      <h3 className={`text-lg font-semibold ${styles.text}`}>{group.title}</h3>
                      <ul className={`mt-3 space-y-2 text-sm leading-7 ${mutedText}`}>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${panelClass} p-8 md:p-10 lg:p-12`}>
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div className="max-w-3xl">
              <div className={sectionLabelClass}>Personal Note</div>
              <h2 className={`mt-4 text-3xl md:text-4xl font-semibold tracking-tight ${styles.text}`}>
                Still building, still learning, still making complex work more useful.
              </h2>
              <p className={`mt-6 text-lg leading-8 ${mutedText}`}>
                Outside of formal roles, I spend a lot of time experimenting with AI systems, delivery tooling, and better ways to make execution more transparent, practical, and repeatable for teams under pressure.
              </p>
            </div>

            <div className={`rounded-[1.9rem] border p-6 ${lineColor} ${sectionSurface} ${boxGlowClass}`}>
              <div className="flex items-start gap-4">
                <div className={`rounded-2xl p-3 ${isDark ? 'bg-cyan-500/15 text-cyan-300' : 'bg-white text-orange-500'}`}>
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className={`text-lg font-semibold ${styles.text}`}>Keep the conversation moving.</p>
                  <p className={`mt-3 text-sm leading-7 ${mutedText}`}>
                    Connect on LinkedIn, review the visual resume, or move directly into the case studies and insights.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href={resumeProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-all hover:-translate-y-0.5 ${styles.buttonSecondary}`}
                >
                  <Linkedin size={18} />
                  <span>Connect on LinkedIn</span>
                </a>
                <button
                  onClick={() => navigate('/')}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-all hover:-translate-y-0.5 ${styles.buttonSecondary}`}
                >
                  <span>Back to Home</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutNewPage;
