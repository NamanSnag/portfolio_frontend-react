import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Cpu,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { CustomCursor } from './components/CustomCursor';
import { Scene3D } from './components/Scene3D';
import { SpeakAboutMe } from './components/SpeakAboutMe';
import { TiltCard } from './components/TiltCard';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  METRICS,
  PROFILE,
  SKILL_CATEGORIES,
} from './data/resume';
import './App.css';

const CURRENT_YEAR = new Date().getFullYear();

export function App() {
  const [isMotionPaused, setIsMotionPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeSkillTab, setActiveSkillTab] = useState<string>('all');

  // Fallback for browsers without CSS scroll-driven animations (animation-timeline: scroll())
  useEffect(() => {
    if (CSS.supports('animation-timeline', 'scroll()')) return;

    const progressEl = document.getElementById('scroll-progress');
    if (!progressEl) return;

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? window.scrollY / scrollable : 0;
      progressEl.style.transform = `scaleX(${Math.min(Math.max(pct, 0), 1)})`;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visibleSkillCategories =
    activeSkillTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeSkillTab);

  return (
    <div className="portfolio-root">
      <CustomCursor />

      {/* Scroll Progress Indicator */}
      <div id="scroll-progress" className="scroll-progress" aria-hidden="true" />

      {/* Interactive 3D WebGL Background */}
      <Scene3D isPaused={isMotionPaused} />

      {/* Skip Link for Keyboard Accessibility */}
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Header & Navigation */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-dot" aria-hidden="true" />
            <span>{PROFILE.shortName}</span>
          </a>

          <nav aria-label="Primary" className="primary-nav">
            <ul>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#achievements">Achievements</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="motion-toggle"
            onClick={() => setIsMotionPaused((prev) => !prev)}
          >
            {isMotionPaused ? (
              <>
                <Play size={14} aria-hidden="true" />
                <span>Play 3D</span>
              </>
            ) : (
              <>
                <Pause size={14} aria-hidden="true" />
                <span>Pause 3D</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section id="top" className="hero-section container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="status-pill">
                <Sparkles size={14} aria-hidden="true" />
                <span>Open to Backend, AI &amp; Full Stack Roles</span>
              </div>

              <h1 id="hero-heading" tabIndex={-1}>
                {PROFILE.name}
              </h1>

              <p className="hero-role">{PROFILE.role}</p>
              <p className="hero-summary">{PROFILE.summary}</p>

              <div className="hero-actions">
                <a href="#contact" className="btn-primary">
                  <span>Get in Touch</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={`${import.meta.env.BASE_URL}Naman_Suresh_Nag_Resume.pdf`}
                  download="Naman_Suresh_Nag_Resume.pdf"
                  className="btn-secondary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <a href="#experience" className="btn-secondary">
                  <Terminal size={16} aria-hidden="true" />
                  <span>Experience</span>
                </a>
                <SpeakAboutMe />
              </div>

              <div className="metrics-grid">
                {METRICS.map((metric) => (
                  <TiltCard key={metric.label} className="metric-card" disabled={isMotionPaused}>
                    <div className="metric-value">{metric.value}</div>
                    <div className="metric-label">{metric.label}</div>
                  </TiltCard>
                ))}
              </div>
            </div>

            {/* <div className="hero-portrait-wrap">
              <TiltCard className="portrait-stage" disabled={isMotionPaused}>
                <div className="portrait-aura" aria-hidden="true" />
                <div className="portrait-ring" aria-hidden="true" />
                <img
                  src={`${import.meta.env.BASE_URL}naman-cutout.png`}
                  alt="Naman Suresh Nag, Full Stack and Backend AI Software Engineer"
                  width={559}
                  height={760}
                  fetchPriority="high"
                  decoding="async"
                  className="portrait-cutout"
                />
                <div className="portrait-badge">
                  <span className="portrait-badge-dot" aria-hidden="true" />
                  <span>3+ Yrs · Python, AI &amp; React Native</span>
                </div>
              </TiltCard>
            </div> */}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section container">
          <div className="section-header">
            <span className="section-eyebrow">Career Timeline</span>
            <h2>Professional Experience</h2>
            <p className="section-subtitle">
              Architecting distributed microservices, LLM extraction pipelines, and mobile products.
            </p>
          </div>

          <div className="experience-list">
            {EXPERIENCES.map((exp) => (
              <TiltCard key={exp.id} className="experience-card" disabled={isMotionPaused}>
                <div className="exp-top">
                  <div>
                    <h3>{exp.company}</h3>
                    <p className="exp-role">{exp.role}</p>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-period">{exp.period}</span>
                    <span className="exp-location">
                      <MapPin size={13} aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="exp-summary">{exp.summary}</p>

                <ul className="exp-highlights">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="tag-row">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Technical Skills Section */}
        <section id="skills" className="section container">
          <div className="section-header">
            <span className="section-eyebrow">Core Stack</span>
            <h2>Technical Skills</h2>
            <p className="section-subtitle">
              Full-stack versatility paired with deep backend, event-driven, and AI engineering.
            </p>
          </div>

          <div className="skill-filters" role="group" aria-label="Filter skills by category">
            <button
              type="button"
              className={`filter-btn ${activeSkillTab === 'all' ? 'active' : ''}`}
              aria-pressed={activeSkillTab === 'all'}
              onClick={() => setActiveSkillTab('all')}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-btn ${activeSkillTab === cat.id ? 'active' : ''}`}
                aria-pressed={activeSkillTab === cat.id}
                onClick={() => setActiveSkillTab(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="skills-grid">
            {visibleSkillCategories.map((category) => (
              <TiltCard key={category.id} className="skill-card" disabled={isMotionPaused}>
                <div className="skill-card-head">
                  <Cpu size={18} className="skill-icon" aria-hidden="true" />
                  <div>
                    <h3>{category.title}</h3>
                    <p className="skill-subtitle">{category.subtitle}</p>
                  </div>
                </div>
                <div className="skill-pills">
                  {category.items.map((item) => (
                    <span key={item} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Education & Achievements Section */}
        <section id="achievements" className="section container">
          <div className="section-header">
            <span className="section-eyebrow">Credentials</span>
            <h2>Education &amp; Achievements</h2>
          </div>

          <div className="credentials-grid">
            <TiltCard className="credential-card" disabled={isMotionPaused}>
              <div className="cred-badge">
                <GraduationCap size={20} aria-hidden="true" />
                <span>Education</span>
              </div>
              <h3>{EDUCATION.degree}</h3>
              <p className="cred-org">{EDUCATION.institution}</p>
              <div className="cred-footer">
                <span>{EDUCATION.period}</span>
                <span className="cgpa-pill">CGPA: {EDUCATION.cgpa}</span>
              </div>
              <p className="cred-location">{EDUCATION.location}</p>
            </TiltCard>

            <TiltCard className="credential-card" disabled={isMotionPaused}>
              <div className="cred-badge">
                <Award size={20} aria-hidden="true" />
                <span>Honors &amp; Awards</span>
              </div>
              <ul className="achievements-list">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.title} className="achievement-item">
                    <div className="ach-header">
                      <strong>{ach.title}</strong>
                      <span className="ach-year">{ach.year}</span>
                    </div>
                    <p>{ach.context}</p>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section container">
          <TiltCard className="contact-card" disabled={isMotionPaused}>
            <span className="section-eyebrow">Let&apos;s Connect</span>
            <h2>Ready to build something resilient.</h2>
            <p className="contact-desc">
              Available for senior backend, AI engineering, and full-stack opportunities.
            </p>

            <div className="contact-links">
              <a href={`mailto:${PROFILE.email}`} className="contact-item">
                <Mail size={18} aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-item">
                <Phone size={18} aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={`${import.meta.env.BASE_URL}Naman_Suresh_Nag_Resume.pdf`}
                download="Naman_Suresh_Nag_Resume.pdf"
                className="contact-item"
              >
                <Download size={18} aria-hidden="true" />
                <span>Resume (PDF)</span>
              </a>
            </div>
          </TiltCard>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {CURRENT_YEAR} {PROFILE.name}. Built with React &amp; Three.js.</p>
          <p className="footer-loc">{PROFILE.location}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
