import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  profile,
  trustItems,
  stats,
  capabilities,
  projects,
  experience,
  achievements,
} from '../data.js';
import { TextReveal, FadeIn, StaggerReveal } from '../components/TextReveal.jsx';
import { MagneticLink } from '../components/MagneticButton.jsx';
import CountUp from '../components/CountUp.jsx';
import { Icon } from '../components/Icon.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const featuredProjects = projects.filter((p) => p.featured);
  const topAchievements = achievements.slice(0, 6);

  return (
    <>
      <section className="hero" ref={heroRef}>
        <div className="hero-bg" aria-hidden="true" />
        <motion.div className="container" style={{ y: heroY, opacity: heroOpacity }}>
          <div className="hero-content">
            <FadeIn immediate delay={0}>
              <div className="hero-availability">
                <span className="hero-availability-dot" />
                <span>{profile.status}</span>
              </div>
            </FadeIn>

            <h1 className="hero-title">
              <span className="hero-title-line">
                <TextReveal immediate delay={0.04} stagger={0.03}>Building AI systems</TextReveal>
              </span>
              <span className="hero-title-line">
                <TextReveal immediate delay={0.14} stagger={0.03}>
                  <span className="gradient-text">that actually ship.</span>
                </TextReveal>
              </span>
            </h1>

            <FadeIn immediate delay={0.2} y={14}>
              <div className="hero-role-pill">{profile.role}</div>
              <p className="hero-subtitle">
                <strong>Aman Jaiswal</strong> — AI Major at IIT Ropar and final-year CS/CA undergrad. Experience across <strong>Jilo Health</strong>, <strong>VLED Lab &amp; Annam.ai (IIT Ropar)</strong>, and <strong>Infosys Springboard</strong>. National hackathon winner at IIT (BHU) &amp; IISc Bangalore.
              </p>
            </FadeIn>

            <FadeIn immediate delay={0.26} y={14}>
              <div className="hero-actions">
                <MagneticLink to="/projects" className="btn-primary">
                  View selected work
                  <Icon name="arrow-right" size={16} />
                </MagneticLink>
                <MagneticLink href={profile.resumeUrl} download className="btn-secondary">
                  <Icon name="download" size={16} />
                  Download resume
                </MagneticLink>
                <MagneticLink to="/contact" className="btn-ghost">
                  Get in touch
                </MagneticLink>
              </div>
              <div className="hero-social-row">
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                  <Icon name="github" size={16} />
                  <span>github.com/amanraj74</span>
                </a>
                <span className="hero-social-sep" aria-hidden="true">·</span>
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                  <Icon name="linkedin" size={16} />
                  <span>LinkedIn</span>
                </a>
                <span className="hero-social-sep" aria-hidden="true">·</span>
                <a href={`mailto:${profile.email}`} aria-label="Send email">
                  <Icon name="mail" size={16} />
                  <span>{profile.email}</span>
                </a>
              </div>
            </FadeIn>

            <ul className="hero-marquee">
              {stats.map((s, i) => (
                <motion.li
                  key={s.label}
                  className="hero-stat"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.3 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="hero-stat-num">
                    <CountUp immediate value={s.num} suffix={s.suffix} decimals={s.decimals || 0} />
                  </span>
                  <span className="hero-stat-label">{s.label}</span>
                  {s.detail && <span className="hero-stat-detail">{s.detail}</span>}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      <section className="trust-strip" aria-label="Experience and recognition highlights">
        <div className="container">
          <p className="trust-strip-label">Worked with &amp; recognized at</p>
          <ul className="trust-strip-list">
            {trustItems.map((item) => (
              <li key={item} className="trust-item">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="about-grid">
            <FadeIn>
              <div className="about-photo">
                <picture>
                  <source srcSet="./images/profile.webp 1x, ./images/profile@2x.webp 2x" type="image/webp" />
                  <img src="./images/profile.jpg" alt={profile.name} width="1000" height="1000" loading="lazy" decoding="async" />
                </picture>
                <div className="about-photo-badge">
                  <span className="about-photo-badge-dot" />
                  <span>IIT Ropar · AI Major</span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <div className="about-copy">
                <span className="eyebrow">About</span>
                <h2 className="section-title">An engineer who treats models like products.</h2>
                <p>{profile.bio}</p>
                <p>From tool-augmented OSINT agents and explainable fraud-ring detection to Whisper/Wav2Vec2 speech workflows across 22 Indian languages, I focus on calibrated evaluation, clean FastAPI architecture, and interfaces users trust.</p>

                <div className="about-meta">
                  <span className="about-meta-item"><Icon name="pin" size={14} /> {profile.location}</span>
                  <span className="about-meta-item"><Icon name="layers" size={14} /> Ranchi Univ · IIT Ropar</span>
                  <span className="about-meta-item"><Icon name="mail" size={14} /> {profile.email}</span>
                </div>

                <div className="btn-group" style={{ marginTop: 'var(--space-8)' }}>
                  <MagneticLink to="/about" className="btn btn-primary">
                    More about me
                    <Icon name="arrow-right" size={16} />
                  </MagneticLink>
                  <MagneticLink to="/resume" className="btn btn-secondary">
                    Full resume
                  </MagneticLink>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <span className="eyebrow">Selected Work</span>
              <h2 className="section-title">Flagship AI/ML systems built end-to-end.</h2>
              <p className="lead">Four systems from my latest resume — pairing rigorous evaluation, explainability, and production-ready FastAPI backends.</p>
            </div>
          </FadeIn>

          <StaggerReveal stagger={0.07} delay={0.06} className="projects-list">
            {featuredProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </StaggerReveal>

          <FadeIn delay={0.2}>
            <div className="text-center" style={{ marginTop: 'var(--space-12)' }}>
              <MagneticLink to="/projects" className="btn btn-secondary">
                Explore all {projects.length} projects
                <Icon name="arrow-right" size={16} />
              </MagneticLink>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <span className="eyebrow">Capabilities</span>
              <h2 className="section-title">Core technical stack.</h2>
              <p className="lead">Research through production — from model training and evaluation to FastAPI, Docker, and CI/CD.</p>
            </div>
          </FadeIn>

          <StaggerReveal stagger={0.05} className="skills-grid">
            {capabilities.map((c) => (
              <article className="skill-card" key={c.title}>
                <div className="skill-icon">
                  <Icon name={c.icon} size={20} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <div className="skill-tags">
                  {c.tags.map((t) => <span key={t} className="skill-tag">{t}</span>)}
                </div>
              </article>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <span className="eyebrow">Experience</span>
              <h2 className="section-title">Where I've shipped.</h2>
              <p className="lead">Internships across AI evaluation, educational platforms, multilingual speech research, and enterprise software.</p>
            </div>
          </FadeIn>

          <StaggerReveal stagger={0.05} className="experience-list">
            {experience.map((e, i) => (
              <article className="experience-item" key={i}>
                <div className="experience-period">
                  <span>{e.period}</span>
                  {e.location && <small className="experience-location">{e.location}</small>}
                </div>
                <div className="experience-body">
                  <h3>{e.role}</h3>
                  <div className="experience-org">
                    {e.org}
                    {e.projectTitle ? <span className="experience-project"> · {e.projectTitle}</span> : null}
                  </div>
                  <p className="experience-desc">{e.desc}</p>
                  {e.highlights && (
                    <div className="experience-tags">
                      {e.highlights.map((h) => <span key={h}>{h}</span>)}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </StaggerReveal>

          <FadeIn delay={0.18}>
            <div className="text-center" style={{ marginTop: 'var(--space-10)' }}>
              <MagneticLink to="/resume" className="btn btn-secondary">
                View full resume &amp; skill matrix
                <Icon name="arrow-right" size={16} />
              </MagneticLink>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <span className="eyebrow">Recognition</span>
              <h2 className="section-title">Awards &amp; milestones.</h2>
              <p className="lead">National hackathons, engineering buildathons, and research fellowships.</p>
            </div>
          </FadeIn>

          <StaggerReveal stagger={0.05} className="achievements-grid">
            {topAchievements.map((a) => (
              <article className="achievement" key={a.title}>
                <div className="achievement-icon" aria-hidden="true">{a.icon}</div>
                <div>
                  <h4>{a.title}</h4>
                  <p>{a.desc}</p>
                </div>
              </article>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="contact-cta">
              <span className="eyebrow" style={{ justifyContent: 'center' }}>Let's talk</span>
              <h2>Got an AI problem<br />worth shipping?</h2>
              <p>Open to AI/ML Engineer, Applied AI, GenAI/RAG internships, full-time 2027 roles, and research collaborations.</p>
              <div className="contact-links">
                <MagneticLink to="/contact" className="btn btn-primary">
                  Start a conversation
                  <Icon name="arrow-right" size={16} />
                </MagneticLink>
                <MagneticLink href={`mailto:${profile.email}`} className="btn btn-secondary">
                  <Icon name="mail" size={16} />
                  {profile.email}
                </MagneticLink>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
