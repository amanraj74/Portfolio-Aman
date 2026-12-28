import { useState } from 'react';
import {
  profile,
  experience,
  additionalExperience,
  education,
  skillGroups,
  achievements,
} from '../data.js';
import { TextReveal, FadeIn, StaggerReveal } from '../components/TextReveal.jsx';
import { MagneticLink } from '../components/MagneticButton.jsx';
import { Icon } from '../components/Icon.jsx';

export default function Resume() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <FadeIn immediate>
            <span className="eyebrow">Resume</span>
          </FadeIn>
          <h1>
            <TextReveal immediate delay={0.04} stagger={0.03}>AI/ML engineer with research depth.</TextReveal>
          </h1>
          <FadeIn immediate delay={0.14}>
            <p>Interactive web version synchronized with my latest CV — LLM agents, RAG systems, multilingual speech AI, and production FastAPI backends.</p>
          </FadeIn>
          <FadeIn immediate delay={0.2}>
            <div className="btn-group" style={{ justifyContent: 'flex-start', marginTop: 'var(--space-8)' }}>
              <a href={profile.resumeUrl} download className="btn btn-primary">
                <Icon name="download" size={16} />
                Download PDF
              </a>
              <button type="button" onClick={() => window.print()} className="btn btn-secondary">
                Print page
              </button>
              <MagneticLink to="/contact" className="btn btn-ghost">
                Get in touch
              </MagneticLink>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="resume-grid">
            <div>
              <FadeIn>
                <div className="resume-section" id="experience">
                  <h2><span className="num">01</span>Core Experience</h2>
                </div>
              </FadeIn>
              <StaggerReveal stagger={0.06}>
                {experience.map((e, i) => (
                  <article className={`resume-card ${e.featured ? 'resume-card--featured' : ''}`} key={i}>
                    {e.featured && <span className="resume-card-flag">Featured</span>}
                    <div className="resume-card-head">
                      <div>
                        <h3>{e.role}</h3>
                        <div className="role">{e.org}{e.location ? ` · ${e.location}` : ''}</div>
                        {e.projectTitle && (
                          <div className="resume-card-title">{e.projectTitle}</div>
                        )}
                      </div>
                      <div className="date">{e.period}</div>
                    </div>
                    {e.highlights && e.highlights.length > 0 && (
                      <ul className="resume-highlights">
                        {e.highlights.map((h) => <li key={h}>{h}</li>)}
                      </ul>
                    )}
                    {e.bullets && e.bullets.length > 0 ? (
                      <ul className="resume-bullets">
                        {e.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                      </ul>
                    ) : (
                      <p>{e.desc}</p>
                    )}
                  </article>
                ))}
              </StaggerReveal>

              <FadeIn>
                <div className="resume-section resume-section-spaced" id="additional">
                  <h2><span className="num">02</span>Additional Experience &amp; Programs</h2>
                </div>
              </FadeIn>
              <div className="compact-exp-grid">
                {additionalExperience.map((e, i) => (
                  <article className="compact-exp-card" key={i}>
                    <div className="compact-exp-head">
                      <span className="compact-exp-period">{e.period}</span>
                    </div>
                    <h3>{e.role}</h3>
                    <div className="role">{e.org}</div>
                    <p>{e.desc}</p>
                    {e.highlights && (
                      <ul className="resume-highlights" style={{ marginBottom: 0, marginTop: 'var(--space-4)' }}>
                        {e.highlights.map((h) => <li key={h}>{h}</li>)}
                      </ul>
                    )}
                  </article>
                ))}
              </div>

              <FadeIn>
                <div className="resume-section resume-section-spaced" id="education">
                  <h2><span className="num">03</span>Education</h2>
                </div>
              </FadeIn>
              <StaggerReveal stagger={0.06}>
                {education.map((e, i) => (
                  <article className="resume-card" key={i}>
                    <div className="resume-card-head">
                      <div>
                        <h3>{e.role}</h3>
                        <div className="role">{e.org}</div>
                      </div>
                      <div className="date">{e.period}</div>
                    </div>
                    <p>{e.desc}</p>
                  </article>
                ))}
              </StaggerReveal>

              <FadeIn>
                <div className="resume-section resume-section-spaced" id="skills">
                  <h2><span className="num">04</span>Technical Skills</h2>
                </div>
              </FadeIn>
              <div className="skill-matrix">
                {skillGroups.map((group) => (
                  <article className="skill-matrix-card" key={group.category}>
                    <h3>{group.category}</h3>
                    <ul className="skill-matrix-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <FadeIn>
                <div className="resume-section resume-section-spaced" id="achievements">
                  <h2><span className="num">05</span>Awards &amp; Achievements</h2>
                </div>
              </FadeIn>
              <div className="achievements-grid">
                {achievements.map((a) => (
                  <article className="achievement" key={a.title}>
                    <div className="achievement-icon" aria-hidden="true">{a.icon}</div>
                    <div>
                      <h4>{a.title}</h4>
                      <p>{a.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <FadeIn delay={0.18}>
              <aside className="resume-aside">
                <div className="download-card">
                  <h3>ATS-Ready PDF</h3>
                  <p>Updated December 2026 — formatted for recruiters and engineering teams.</p>
                  <a href={profile.resumeUrl} download className="btn btn-primary">
                    <Icon name="download" size={16} />
                    Download resume
                  </a>
                </div>

                <div className="aside-card">
                  <h3>At a Glance</h3>
                  <div className="quick-info">
                    <div className="quick-info-row">
                      <span className="quick-info-label">Status</span>
                      <span className="quick-info-value" style={{ color: 'var(--success)' }}>Open to work</span>
                    </div>
                    <div className="quick-info-row">
                      <span className="quick-info-label">Focus</span>
                      <span className="quick-info-value">LLM Agents · RAG · ML</span>
                    </div>
                    <div className="quick-info-row">
                      <span className="quick-info-label">Degree</span>
                      <span className="quick-info-value">BSc (CA), 2023–2027</span>
                    </div>
                    <div className="quick-info-row">
                      <span className="quick-info-label">AI Major</span>
                      <span className="quick-info-value">IIT Ropar, 2025–2026</span>
                    </div>
                    <div className="quick-info-row">
                      <span className="quick-info-label">Location</span>
                      <span className="quick-info-value">{profile.location}</span>
                    </div>
                    <div className="quick-info-row">
                      <span className="quick-info-label">Languages</span>
                      <span className="quick-info-value">English · Hindi</span>
                    </div>
                  </div>
                  <button type="button" className="copy-email-btn" onClick={copyEmail}>
                    <Icon name={copied ? 'check' : 'copy'} size={14} />
                    <span>{copied ? 'Email copied!' : profile.email}</span>
                  </button>
                </div>

                <div className="aside-card resume-jump-card">
                  <h3>Sections</h3>
                  <nav className="resume-jump-links" aria-label="Resume sections">
                    <a href="#experience" onClick={(e) => { e.preventDefault(); document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); }}>01 Core Experience</a>
                    <a href="#additional" onClick={(e) => { e.preventDefault(); document.getElementById('additional')?.scrollIntoView({ behavior: 'smooth' }); }}>02 Additional Roles</a>
                    <a href="#education" onClick={(e) => { e.preventDefault(); document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' }); }}>03 Education</a>
                    <a href="#skills" onClick={(e) => { e.preventDefault(); document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }); }}>04 Technical Skills</a>
                    <a href="#achievements" onClick={(e) => { e.preventDefault(); document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' }); }}>05 Achievements</a>
                  </nav>
                </div>
              </aside>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
