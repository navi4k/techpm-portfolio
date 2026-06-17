import React, { useState } from 'react';
import { ArrowRight, BookOpenText, BrainCircuit, BriefcaseBusiness, Copy, Globe2, LayoutPanelTop, Mail, Send, Sparkles, Waypoints, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../components/ThemeContext.tsx';
import { ASSETS, getThemeStyles } from '../constants.ts';
import { Theme } from '../types.ts';
import { siteImages } from '../data/siteImages.ts';
import { resumeProfile } from '../data/resumeData.ts';

const heroMetrics = [
  { value: '25+', label: 'Years Leading Delivery' },
  { value: '$25M', label: 'Largest Governed Program' },
  { value: '2,000+', label: 'Facilities In Cloud Migration' },
  { value: '99.99%', label: 'Uptime In Cloud Transformation Work' },
];

const credibilityStrip = [
  {
    label: 'NCR',
    className: 'border-[#5f249f]/40 bg-gradient-to-r from-[#5f249f]/18 via-[#7b39c0]/14 to-[#5f249f]/18 text-[#6f32b2]',
  },
  {
    label: 'PointClickCare',
    className: 'border-emerald-400/35 bg-gradient-to-r from-cyan-400/16 via-teal-400/18 to-lime-400/16 text-teal-700',
  },
  {
    label: 'Teradata',
    className: 'border-orange-400/40 bg-gradient-to-r from-indigo-500/15 via-orange-400/18 to-orange-500/18 text-orange-600',
  },
  {
    label: 'Banking',
    className: 'border-fuchsia-400/35 bg-gradient-to-r from-fuchsia-500/16 via-violet-500/16 to-purple-500/16 text-fuchsia-700',
  },
  {
    label: 'Healthcare',
    className: 'border-cyan-400/35 bg-gradient-to-r from-cyan-400/16 via-sky-400/16 to-teal-400/16 text-cyan-700',
  },
  {
    label: 'Retail',
    className: 'border-amber-400/35 bg-gradient-to-r from-amber-400/16 via-orange-400/16 to-pink-400/16 text-orange-700',
  },
  {
    label: 'AI / GenAI',
    className: 'border-indigo-400/35 bg-gradient-to-r from-cyan-400/16 via-indigo-500/18 to-fuchsia-500/16 text-indigo-700',
  },
];

const executiveProof = [
  'Orchestrated a $25M digital banking transformation across 12 global Scrum teams',
  'Directed AWS-to-Azure migration for 2,000+ healthcare facilities with 99.99% uptime',
  'Delivered a Memory-Augmented RAG Platform in 3 months vs. a 9-month traditional delivery model',
];

const operatingThemes = [
  {
    title: 'Enterprise Transformation',
    body: 'Modernization work that needs governance, alignment, and disciplined execution across multiple teams and stakeholders.',
    icon: Globe2,
  },
  {
    title: 'Cloud Modernization',
    body: 'Migration and platform change where architecture, delivery risk, uptime, and cost all matter at the same time.',
    icon: BrainCircuit,
  },
  {
    title: 'AI-Enabled Delivery',
    body: 'Practical AI workflows, operating models, and execution patterns that move beyond experimentation into real use.',
    icon: BriefcaseBusiness,
  },
];

const featuredCaseStudies = [
  {
    title: 'Enterprise Banking Modernization',
    track: 'Work Track',
    summary: 'Large-scale banking transformation spanning teller modernization, AI/ML fraud detection support, hardware and vendor integration, and SAFe delivery governance across 12 global Scrum teams.',
    result: '$25M program across 12 global Scrum teams',
    image: siteImages.bank,
    imageClassName: 'object-top',
    path: '/case-studies',
  },
  {
    title: 'Healthcare Cloud Transformation',
    track: 'Work Track',
    summary: 'Platform and cloud transformation focused on reliability, modernization, and operational discipline in healthcare systems. AWS-to-Azure migration with full HIPAA compliance maintained throughout.',
    result: '99.99% uptime with 30% infrastructure spend reduction',
    image: siteImages.healthcare,
    imageClassName: 'object-center',
    path: '/case-studies',
  },
  {
    title: 'Building a 5-Agent Engineering Org Inside Claude Code',
    track: 'Work Track',
    summary: 'How one PM replaced a six-person engineering team with a structured multi-agent delivery system and shipped a production enterprise SaaS platform.',
    result: '5-agent delivery system for production enterprise SaaS execution',
    image: siteImages.agents,
    path: '/case-studies',
  },
];

const insightFormats = [
  {
    title: 'Articles',
    format: 'Article',
    description: 'Clear long-form thinking on AI, leadership, delivery systems, and enterprise modernization.',
    icon: BookOpenText,
    path: '/insights',
  },
  {
    title: 'Visual Briefs',
    format: 'Visual',
    description: 'Infographics and concise executive snapshots designed to communicate ideas quickly and clearly.',
    icon: LayoutPanelTop,
    path: '/insights',
  },
  {
    title: 'AI Playbooks',
    format: 'Toolkit',
    description: 'Prompt-driven frameworks and reusable operating patterns for TPM, governance, and execution work.',
    icon: Sparkles,
    path: '/insights',
  },
];

const contactActions = [
  { label: 'Open Case Studies', path: '/case-studies' },
  { label: 'View Resume', path: '/resume' },
  { label: 'Open Insights', path: '/insights' },
];

const NewHome: React.FC = () => {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);
  const navigate = useNavigate();
  const isDark = theme === Theme.DarkGradient;
  const isLight = theme === Theme.LightMinimal;
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [senderEmail, setSenderEmail] = useState('');
  const [emailSubject, setEmailSubject] = useState('Portfolio Inquiry');
  const [emailMessage, setEmailMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const panelClass = isDark
    ? 'bg-white/5 border border-white/10 backdrop-blur-xl'
    : isLight
      ? 'bg-white/90 border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.08)]'
      : 'bg-white/80 border border-teal-100 shadow-[0_20px_60px_rgba(14,116,144,0.08)] backdrop-blur-xl';

  const mutedText = isDark ? 'text-slate-300/80' : isLight ? 'text-slate-600' : 'text-slate-700/80';
  const subtleBorder = isDark ? 'border-white/10' : isLight ? 'border-slate-200' : 'border-teal-100';
  const secondarySurface = isDark ? 'bg-slate-950/60' : isLight ? 'bg-slate-50' : 'bg-cyan-50/60';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeProfile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch (_error) {
      window.prompt('Copy email address:', resumeProfile.email);
    }
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(emailSubject.trim() || 'Portfolio Inquiry');
    const composedBody = [
      senderEmail.trim() ? `From: ${senderEmail.trim()}` : 'From: [not provided]',
      '',
      emailMessage.trim(),
    ].join('\n');
    const body = encodeURIComponent(composedBody);
    window.location.href = `mailto:${resumeProfile.email}?subject=${subject}&body=${body}`;
    setIsContactModalOpen(false);
  };

  return (
    <div className={`min-h-screen overflow-hidden ${styles.bg} ${styles.text}`}>
      <section className="relative isolate px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className={`absolute -top-32 left-[-10%] h-96 w-96 rounded-full blur-[120px] opacity-25 ${styles.accentBg}`}></div>
          <div className="absolute right-[-8%] top-24 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/15 blur-[140px]"></div>
          <div className="absolute bottom-0 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]"></div>
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-8 xl:grid-cols-[1.25fr_0.75fr]">
            <div className={`relative overflow-hidden rounded-[2rem] p-8 md:p-12 ${panelClass}`}>
              <div className="mb-8 flex flex-wrap items-center gap-3">
                <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-black uppercase tracking-[0.28em] ${subtleBorder}`}>
                  <Waypoints size={14} className={styles.accent} />
                  Senior Technical Project Manager
                </span>
              </div>

              <div className="max-w-4xl">
                <h1 className="max-w-4xl text-4xl font-black leading-[1] md:text-6xl">
                  Leading complex transformation across AI, cloud, and enterprise delivery.
                </h1>
                <p className={`mt-6 max-w-3xl text-lg leading-8 ${mutedText}`}>
                  Senior Technical Project Manager with 25+ years spanning banking, healthcare, and retail.
                  Specialized in Agentic AI delivery, AI Governance, and Spec-Based Development, converting complex requirements into auditable, production-ready systems.
                </p>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <button
                  onClick={() => navigate('/case-studies')}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-black uppercase tracking-[0.18em] transition-all hover:-translate-y-1 ${styles.buttonPrimary}`}
                >
                  Open Case Studies
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => navigate('/resume')}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-black uppercase tracking-[0.18em] transition-all ${styles.buttonSecondary}`}
                >
                  View Resume
                </button>
                <button
                  onClick={() => navigate('/blog/visual-resume')}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-[0_16px_40px_rgba(99,102,241,0.32)] transition-all hover:-translate-y-1 hover:shadow-[0_22px_54px_rgba(99,102,241,0.4)] ${
                    isDark
                      ? 'border-cyan-300/30 bg-gradient-to-r from-cyan-500/70 via-indigo-500/80 to-fuchsia-500/70'
                      : 'border-cyan-300/60 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500'
                  }`}
                >
                  <LayoutPanelTop size={18} />
                  Visual Resume
                </button>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                {credibilityStrip.map((item) => (
                  <span
                    key={item.label}
                    className={`rounded-full border px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] shadow-[0_8px_24px_rgba(15,23,42,0.06)] ${item.className}`}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            <div className={`rounded-[2rem] p-5 ${panelClass}`}>
              <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] xl:grid-cols-1">
                <div className="relative overflow-hidden rounded-[1.5rem]">
                  <img
                    src={ASSETS.hero.profile}
                    alt="Naveed Khaliq"
                    className="h-[23rem] w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent"></div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[10px] font-black uppercase tracking-[0.32em] text-white/75">
                      Executive Profile
                    </p>
                    <p className="mt-2 text-xl font-black text-white">{resumeProfile.name}</p>
                  </div>
                </div>

                <div>
                  <p className={`mb-3 text-[10px] font-black uppercase tracking-[0.3em] ${styles.accent}`}>
                    Executive Snapshot
                  </p>
                  <h3 className="text-3xl font-black leading-tight">
                    Clear lane. Real proof. Fast path into the work.
                  </h3>
                  <div className="mt-6 space-y-3">
                    {executiveProof.map((proof) => (
                      <div key={proof} className={`flex items-start gap-3 rounded-2xl border px-4 py-4 ${secondarySurface} ${subtleBorder}`}>
                        <span className={`mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full ${styles.accentBg}`}></span>
                        <p className={`text-sm font-medium leading-6 ${mutedText}`}>{proof}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
          {heroMetrics.map((metric) => (
            <div key={metric.label} className={`rounded-2xl border p-5 ${panelClass}`}>
              <div className="text-3xl font-black md:text-4xl">{metric.value}</div>
              <div className={`mt-2 text-[11px] font-bold uppercase tracking-[0.22em] ${mutedText}`}>
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className={`mb-3 text-[10px] font-black uppercase tracking-[0.34em] ${styles.accent}`}>
                What I Lead
              </p>
              <h2 className="text-3xl font-black md:text-5xl">Three lanes. Clear signal. No repeated messaging.</h2>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {operatingThemes.map((themeCard) => {
              const Icon = themeCard.icon;
              return (
                <div key={themeCard.title} className={`rounded-[2rem] p-8 transition-all hover:-translate-y-1 ${panelClass}`}>
                  <div className={`mb-6 inline-flex rounded-2xl p-4 ${secondarySurface}`}>
                    <Icon size={28} className={styles.accent} />
                  </div>
                  <h3 className="mb-4 text-2xl font-black">{themeCard.title}</h3>
                  <p className={`text-base leading-8 ${mutedText}`}>{themeCard.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className={`mb-3 text-[10px] font-black uppercase tracking-[0.34em] ${styles.accent}`}>
                Featured Case Studies
              </p>
              <h2 className="text-3xl font-black md:text-5xl">Proof built from enterprise transformation and real delivery outcomes.</h2>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {featuredCaseStudies.map((study) => (
              <div key={study.title} className={`overflow-hidden rounded-[2rem] ${panelClass}`}>
                <img src={study.image} alt={study.title} className={`h-56 w-full object-cover ${study.imageClassName || 'object-center'}`} />
                <div className="p-7">
                  <p className={`mb-3 text-[10px] font-black uppercase tracking-[0.28em] ${styles.accent}`}>
                    {study.track}
                  </p>
                  <h3 className="text-2xl font-black leading-tight">{study.title}</h3>
                  <p className={`mt-4 text-sm leading-7 ${mutedText}`}>{study.summary}</p>
                  <div className={`mt-5 rounded-2xl border px-4 py-4 text-sm font-semibold ${secondarySurface} ${subtleBorder}`}>
                    {study.result}
                  </div>
                  <button
                    onClick={() => navigate(study.path)}
                    className={`mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-black uppercase tracking-[0.18em] ${styles.buttonSecondary}`}
                  >
                    Open Track
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className={`mb-3 text-[10px] font-black uppercase tracking-[0.34em] ${styles.accent}`}>
                Insights Preview
              </p>
              <h2 className="text-3xl font-black md:text-5xl">One insights umbrella. Multiple formats.</h2>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {insightFormats.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  onClick={() => navigate(item.path)}
                  className={`group rounded-[2rem] p-8 text-left transition-all hover:-translate-y-1 hover:shadow-2xl ${panelClass}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className={`mb-6 inline-flex rounded-2xl p-4 ${secondarySurface}`}>
                      <Icon size={28} className={styles.accent} />
                    </div>
                    <span className={`text-xl font-black opacity-20 transition-all group-hover:translate-x-1 group-hover:opacity-100 ${styles.accent}`}>
                      -&gt;
                    </span>
                  </div>
                  <p className={`mb-3 text-[10px] font-black uppercase tracking-[0.28em] ${styles.accent}`}>
                    {item.format}
                  </p>
                  <h3 className="text-2xl font-black">{item.title}</h3>
                  <p className={`mt-4 text-base leading-8 ${mutedText}`}>{item.description}</p>
                  <div className={`mt-6 text-[10px] font-black uppercase tracking-[0.18em] ${styles.accent}`}>
                    Open Insights
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 pt-16 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className={`relative overflow-hidden rounded-[2.5rem] p-8 md:p-12 ${panelClass}`}>
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]"></div>
            <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
              <div>
                <p className={`mb-3 text-[10px] font-black uppercase tracking-[0.34em] ${styles.accent}`}>
                  Contact CTA
                </p>
                <h2 className="text-3xl font-black md:text-5xl">End with momentum, not repetition.</h2>
                <p className={`mt-5 max-w-2xl text-base leading-8 ${mutedText}`}>
                  Explore the work, scan the insights, or start a direct conversation.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {contactActions.map((action) => (
                    <button
                      key={action.label}
                    onClick={() => navigate(action.path)}
                      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-black uppercase tracking-[0.18em] ${styles.buttonSecondary}`}
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`rounded-[2rem] border p-6 ${secondarySurface} ${subtleBorder}`}>
                <div className={`mb-4 inline-flex rounded-2xl p-4 ${isDark ? 'bg-cyan-500/10' : 'bg-white'}`}>
                  <Mail size={24} className={styles.accent} />
                </div>
                <p className="text-2xl font-black">Choose the fastest next step.</p>
                <p className={`mt-4 text-sm leading-7 ${mutedText}`}>
                  Review the visual resume, jump into the work, or start a direct conversation without digging through the site.
                </p>
                <div className="mt-6 space-y-3">
                  <a
                    href={resumeProfile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between rounded-2xl border px-4 py-4 text-sm font-semibold transition-all hover:-translate-y-0.5 ${panelClass}`}
                  >
                    <span>Open LinkedIn</span>
                    <span className={styles.accent}>{"->"}</span>
                  </a>
                  <button
                    onClick={() => navigate('/blog/visual-resume')}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition-all hover:-translate-y-0.5 ${panelClass}`}
                  >
                    <span>View Visual Resume</span>
                    <span className={styles.accent}>{"->"}</span>
                  </button>
                  <button
                    onClick={handleCopyEmail}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition-all hover:-translate-y-0.5 ${panelClass}`}
                  >
                    <span>{copiedEmail ? 'Email copied' : 'Copy Email Address'}</span>
                    <Copy size={16} className={styles.accent} />
                  </button>
                  <button
                    onClick={() => setIsContactModalOpen(true)}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition-all hover:-translate-y-0.5 ${panelClass}`}
                  >
                    <span>Send Message</span>
                    <Send size={16} className={styles.accent} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {isContactModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/65 px-4 backdrop-blur-sm">
          <div className={`w-full max-w-2xl rounded-[2rem] border p-6 md:p-8 ${panelClass}`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className={`text-[10px] font-black uppercase tracking-[0.28em] ${styles.accent}`}>
                  Send Message
                </p>
                <h3 className="mt-3 text-2xl font-black md:text-3xl">Start a conversation from the portfolio.</h3>
              </div>
              <button
                onClick={() => setIsContactModalOpen(false)}
                className={`inline-flex rounded-full border p-3 transition-all ${styles.buttonSecondary}`}
                aria-label="Close message dialog"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-6 grid gap-4">
              <label className="grid gap-2 text-sm font-semibold">
                <span className={mutedText}>To</span>
                <input
                  value={resumeProfile.email}
                  readOnly
                  className={`rounded-2xl border px-4 py-3 text-sm outline-none ${panelClass}`}
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold">
                <span className={mutedText}>Your Email</span>
                <input
                  value={senderEmail}
                  onChange={(event) => setSenderEmail(event.target.value)}
                  type="email"
                  className={`rounded-2xl border px-4 py-3 text-sm outline-none ${panelClass}`}
                  placeholder="you@example.com"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold">
                <span className={mutedText}>Subject</span>
                <input
                  value={emailSubject}
                  onChange={(event) => setEmailSubject(event.target.value)}
                  className={`rounded-2xl border px-4 py-3 text-sm outline-none ${panelClass}`}
                  placeholder="Portfolio Inquiry"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold">
                <span className={mutedText}>Message</span>
                <textarea
                  value={emailMessage}
                  onChange={(event) => setEmailMessage(event.target.value)}
                  rows={7}
                  className={`rounded-2xl border px-4 py-3 text-sm outline-none ${panelClass}`}
                  placeholder="Hi Naveed, I would like to connect about..."
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={handleCopyEmail}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-black uppercase tracking-[0.18em] ${styles.buttonSecondary}`}
              >
                <Copy size={16} />
                Copy Email
              </button>
              <button
                onClick={handleSendEmail}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-black uppercase tracking-[0.18em] ${styles.buttonPrimary}`}
              >
                <Send size={16} />
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewHome;

