import { useState } from 'react';
import {
  profile,
  experience,
  education,
  skillGroups,
  achievements,
} from '../data.js';
import { TextReveal, FadeIn, StaggerReveal } from '../components/TextReveal.jsx';
import { MagneticLink } from '../components/MagneticButton.jsx';
import { Icon } from '../components/Icon.jsx';
import ExperienceTimeline from '../components/ExperienceTimeline.jsx';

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
            <p>Interactive web version synchronized with my latest CV — open the PDF online in a new tab or download it for ATS.</p>
          </FadeIn>
          <FadeIn immediate delay={0.2}>
            <div className="btn-group" style={{ justifyContent: 'flex-start', marginTop: 'var(--space-8)' }}>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Icon name="external-link" size={16} />
                Open PDF online
              </a>
              <a href={profile.resumeUrl} download className="btn btn-secondary">
                <Icon name="download" size={16} />
                Download PDF
              </a>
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
                  <h2><span className="num">01</span>Experience</h2>
                </div>
              </FadeIn>
              <ExperienceTimeline items={experience} variant="full" />

              <FadeIn>
                <div className="resume-section resume-section-spaced" id="education">
                  <h2><span className="num">02</span>Education</h2>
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
                  <h2><span className="num">03</span>Technical Skills</h2>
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
                  <h2><span className="num">04</span>Awards &amp; Achievements</h2>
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
                  <p>Updated December 2026 — open online or download directly.</p>
                  <div className="download-card-actions">
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Icon name="external-link" size={15} />
                      Open PDF online
                    </a>
                    <a href={profile.resumeUrl} download className="btn btn-secondary">
                      <Icon name="download" size={15} />
                      Download PDF
                    </a>
                  </div>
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
                    <a href="#experience" onClick={(e) => { e.preventDefault(); document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); }}>01 Experience ({experience.length})</a>
                    <a href="#education" onClick={(e) => { e.preventDefault(); document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' }); }}>02 Education</a>
                    <a href="#skills" onClick={(e) => { e.preventDefault(); document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }); }}>03 Technical Skills</a>
                    <a href="#achievements" onClick={(e) => { e.preventDefault(); document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' }); }}>04 Achievements</a>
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
