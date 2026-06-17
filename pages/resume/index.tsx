import React, { useMemo, useState } from 'react';
import {
  ArrowDownToLine,
  ArrowLeft,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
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
  resumeHighlights,
  resumeMetrics,
  resumeProfile,
  resumeTools,
} from '../../data/resumeData.ts';

type ResumeLens = 'all' | 'ai' | 'program' | 'cloud' | 'governance';

const lensMeta: Record<ResumeLens, { label: string; description: string }> = {
  all: {
    label: 'All',
    description: 'Full resume view across delivery, AI, cloud, and governance.',
  },
  ai: {
    label: 'AI / GenAI',
    description: 'Agentic AI delivery, orchestration, governance, and production readiness.',
  },
  program: {
    label: 'Program Delivery',
    description: 'Large-scale program execution, cross-team coordination, and budget ownership.',
  },
  cloud: {
    label: 'Cloud / Data',
    description: 'Cloud migration, data modernization, ETL, and platform execution.',
  },
  governance: {
    label: 'Governance',
    description: 'Regulatory discipline, auditability, executive reporting, and risk control.',
  },
};

const lensMatches = (lens: ResumeLens, text: string) => {
  if (lens === 'all') return true;

  const haystack = text.toLowerCase();

  if (lens === 'ai') {
    return ['ai', 'genai', 'llm', 'rag', 'prompt', 'agentic', 'model'].some((term) =>
      haystack.includes(term)
    );
  }

  if (lens === 'program') {
    return ['program', 'delivery', 'scrum', 'safe', 'budget', 'stakeholder', 'p&l'].some((term) =>
      haystack.includes(term)
    );
  }

  if (lens === 'cloud') {
    return ['cloud', 'azure', 'aws', 'gcp', 'etl', 'data', 'databricks', 'snowflake'].some((term) =>
      haystack.includes(term)
    );
  }

  return ['governance', 'audit', 'risk', 'compliance', 'executive', 'regulatory'].some((term) =>
    haystack.includes(term)
  );
};

const ResumePage: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();
  const isDark = theme === Theme.DarkGradient;
  const isLight = theme === Theme.LightMinimal;
  const [activeLens, setActiveLens] = useState<ResumeLens>('all');
  const [expandedRole, setExpandedRole] = useState<string>(resumeExperience[0]?.role ?? '');

  const shellClass = isDark
    ? 'bg-white/[0.06] border border-white/10 backdrop-blur-xl'
    : isLight
      ? 'bg-white/94 border border-slate-200 shadow-[0_22px_60px_rgba(15,23,42,0.08)]'
      : 'bg-white/84 border border-teal-100 shadow-[0_22px_60px_rgba(8,47,73,0.08)] backdrop-blur-xl';

  const railClass = isDark
    ? 'bg-slate-950/35 border border-white/10'
    : isLight
      ? 'bg-slate-50/90 border border-slate-200'
      : 'bg-cyan-50/75 border border-teal-100';

  const pillClass = isDark
    ? 'bg-white/[0.05] border border-white/10 text-slate-200'
    : 'bg-white/90 border border-slate-200 text-slate-700';

  const mutedText = isDark ? 'text-slate-300/88' : isLight ? 'text-slate-600' : 'text-slate-700/82';
  const subtleText = isDark ? 'text-slate-400/82' : isLight ? 'text-slate-500' : 'text-slate-600/78';
  const sectionLabelClass = `text-[10px] font-black uppercase tracking-[0.28em] ${styles.accent}`;

  const filteredHighlights = useMemo(
    () => resumeHighlights.filter((item) => lensMatches(activeLens, item)),
    [activeLens]
  );

  const filteredExperiences = useMemo(
    () =>
      resumeExperience.filter((item) =>
        lensMatches(activeLens, `${item.role} ${item.company} ${item.focus} ${item.bullets.join(' ')}`)
      ),
    [activeLens]
  );

  const filteredCompetencies = useMemo(
    () =>
      resumeCompetencies.filter((group) =>
        lensMatches(activeLens, `${group.title} ${group.items.join(' ')}`)
      ),
    [activeLens]
  );

  const filteredTools = useMemo(
    () =>
      resumeTools.filter((group) => lensMatches(activeLens, `${group.title} ${group.items.join(' ')}`)),
    [activeLens]
  );

  return (
    <div className={`min-h-screen ${styles.bg} ${styles.text}`}>
      <section className="px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <button
            onClick={() => navigate(-1)}
            className={`mb-8 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-black uppercase tracking-[0.18em] ${styles.buttonSecondary}`}
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <div className="grid gap-8 xl:grid-cols-[320px_minmax(0,1fr)]">
            <aside className="xl:sticky xl:top-28 xl:self-start">
              <div className={`space-y-5 rounded-[2rem] p-6 ${railClass}`}>
                <div>
                  <p className={sectionLabelClass}>Resume Dossier</p>
                  <h1 className="mt-4 text-4xl font-black leading-[0.95] tracking-[-0.04em]">
                    {resumeProfile.name}
                  </h1>
                  <p className={`mt-3 text-sm font-black uppercase tracking-[0.18em] ${mutedText}`}>
                    {resumeProfile.title}
                  </p>
                  <p className={`mt-5 text-sm leading-7 ${mutedText}`}>{resumeProfile.summary}</p>
                </div>

                <div className="space-y-3">
                  <a
                    href={resumeFilePath}
                    download
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-black uppercase tracking-[0.18em] ${styles.buttonPrimary}`}
                  >
                    <ArrowDownToLine size={16} />
                    Download Resume
                  </a>
                  <a
                    href={resumeProfile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-black uppercase tracking-[0.18em] ${styles.buttonSecondary}`}
                  >
                    <ExternalLink size={16} />
                    LinkedIn
                  </a>
                </div>

                <div className={`rounded-[1.6rem] p-5 ${shellClass}`}>
                  <div className="space-y-4">
                    <div>
                      <p className={sectionLabelClass}>Contact</p>
                      <div className={`mt-3 space-y-3 text-sm ${mutedText}`}>
                        <div className="flex items-start gap-3">
                          <Mail size={15} className={`${styles.accent} mt-0.5`} />
                          <span>{resumeProfile.email}</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <Phone size={15} className={`${styles.accent} mt-0.5`} />
                          <span>{resumeProfile.phone}</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <MapPin size={15} className={`${styles.accent} mt-0.5`} />
                          <span>{resumeProfile.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {resumeMetrics.map((metric) => (
                        <div key={metric.label} className={`rounded-2xl p-4 ${pillClass}`}>
                          <div className="text-2xl font-black leading-none">{metric.value}</div>
                          <div className={`mt-2 text-[10px] font-black uppercase tracking-[0.18em] ${subtleText}`}>
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="space-y-8">
              <section className={`rounded-[2rem] p-8 md:p-10 ${shellClass}`}>
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-3xl">
                    <p className={sectionLabelClass}>Executive Summary</p>
                    <h2 className="mt-4 text-3xl font-black leading-[0.98] tracking-[-0.04em] md:text-5xl">
                      Structured for recruiters, delivery leaders, and executive reviewers.
                    </h2>
                  </div>
                  <p className={`max-w-xl text-sm leading-7 ${mutedText}`}>
                    This page is the detailed professional view: exact positioning, role history, delivery signals, and technology coverage in one place.
                  </p>
                </div>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className={`rounded-[1.6rem] p-6 ${railClass}`}>
                    <p className={sectionLabelClass}>Positioning</p>
                    <p className={`mt-4 text-base leading-8 ${mutedText}`}>
                      Senior Technical Project Manager with 25+ years delivering high-stakes AI and enterprise systems across banking, healthcare, and retail. Specialized in Agentic AI delivery and AI Governance, converting regulatory frameworks into auditable, execution-ready implementation playbooks.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {['Agentic AI Delivery', 'AI Governance', 'Cloud Modernization', 'Program Leadership', 'Banking', 'Healthcare'].map((item) => (
                        <span key={item} className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] ${pillClass}`}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`rounded-[1.6rem] p-6 ${railClass}`}>
                    <p className={sectionLabelClass}>Top Signals</p>
                    <div className="mt-4 space-y-3">
                      {filteredHighlights.slice(0, 3).map((item) => (
                        <div key={item} className={`rounded-2xl p-4 ${pillClass}`}>
                          <p className={`text-sm leading-7 ${mutedText}`}>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <section className={`rounded-[2rem] p-8 md:p-10 ${shellClass}`}>
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className={sectionLabelClass}>Resume Lenses</p>
                    <h2 className="mt-4 text-3xl font-black leading-[0.98] tracking-[-0.04em] md:text-5xl">
                      Filter the resume by capability.
                    </h2>
                  </div>
                  <p className={`max-w-xl text-sm leading-7 ${mutedText}`}>
                    {lensMeta[activeLens].description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {(Object.keys(lensMeta) as ResumeLens[]).map((lens) => (
                    <button
                      key={lens}
                      onClick={() => setActiveLens(lens)}
                      className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] transition-all ${
                        activeLens === lens ? styles.buttonPrimary : styles.buttonSecondary
                      }`}
                    >
                      {lensMeta[lens].label}
                    </button>
                  ))}
                </div>

                <div className="mt-8 grid gap-5 lg:grid-cols-3">
                  {filteredCompetencies.map((group) => (
                    <div key={group.title} className={`rounded-[1.6rem] p-6 ${railClass}`}>
                      <p className={sectionLabelClass}>{group.title}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span key={item} className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] ${pillClass}`}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className={`rounded-[2rem] p-8 md:p-10 ${shellClass}`}>
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className={sectionLabelClass}>Professional Experience</p>
                    <h2 className="mt-4 text-3xl font-black leading-[0.98] tracking-[-0.04em] md:text-5xl">
                      Recent roles and what was delivered.
                    </h2>
                  </div>
                  <p className={`max-w-xl text-sm leading-7 ${mutedText}`}>
                    Select a role to expand the detailed contribution view.
                  </p>
                </div>

                <div className="mt-8 space-y-4">
                  {filteredExperiences.map((item) => {
                    const isExpanded = expandedRole === item.role;
                    return (
                      <div key={`${item.company}-${item.role}`} className={`rounded-[1.6rem] p-6 ${railClass}`}>
                        <button
                          onClick={() => setExpandedRole(isExpanded ? '' : item.role)}
                          className="w-full text-left"
                        >
                          <div className="grid gap-4 lg:grid-cols-[160px_minmax(0,1fr)_auto] lg:items-start">
                            <div className={`text-[10px] font-black uppercase tracking-[0.22em] ${styles.accent}`}>
                              {item.years}
                            </div>
                            <div>
                              <h3 className="text-2xl font-black leading-tight">{item.role}</h3>
                              <p className={`mt-2 text-sm font-semibold ${mutedText}`}>{item.company}</p>
                              <p className={`mt-4 text-sm leading-7 ${mutedText}`}>{item.focus}</p>
                            </div>
                            <div className={`text-[10px] font-black uppercase tracking-[0.18em] ${subtleText}`}>
                              {isExpanded ? 'Open' : 'Closed'}
                            </div>
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="mt-5 grid gap-3 md:grid-cols-2">
                            {item.bullets.map((bullet) => (
                              <div key={bullet} className={`rounded-2xl p-4 ${pillClass}`}>
                                <p className={`text-sm leading-7 ${mutedText}`}>{bullet}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className={`rounded-[2rem] p-8 md:p-10 ${shellClass}`}>
                <div className="grid gap-8 xl:grid-cols-2">
                  <div>
                    <p className={sectionLabelClass}>Certifications</p>
                    <div className="mt-5 space-y-4">
                      {resumeCertifications.map((group) => (
                        <div key={group.title} className={`rounded-[1.6rem] p-6 ${railClass}`}>
                          <h3 className="text-xl font-black">{group.title}</h3>
                          <div className="mt-4 space-y-2">
                            {group.items.map((item) => (
                              <div key={item} className={`rounded-2xl p-4 ${pillClass}`}>
                                <p className={`text-sm leading-7 ${mutedText}`}>{item}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className={sectionLabelClass}>Tools and Technologies</p>
                    <div className="mt-5 space-y-4">
                      {filteredTools.map((group) => (
                        <div key={group.title} className={`rounded-[1.6rem] p-6 ${railClass}`}>
                          <h3 className="text-xl font-black">{group.title}</h3>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                              <span key={item} className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] ${pillClass}`}>
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResumePage;
