import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile, projects, projectCategories } from '../data.js';
import { TextReveal, FadeIn } from '../components/TextReveal.jsx';
import { MagneticLink } from '../components/MagneticButton.jsx';
import { Icon } from '../components/Icon.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <FadeIn immediate>
            <span className="eyebrow">Selected Work</span>
          </FadeIn>
          <h1>
            <TextReveal immediate delay={0.04} stagger={0.03}>Things I've built.</TextReveal>
          </h1>
          <FadeIn immediate delay={0.14}>
            <p>Production-minded AI/ML systems, LLM agents, competition winners, and research pipelines — every project links directly to its GitHub repository.</p>
          </FadeIn>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn immediate delay={0.18}>
            <div className="projects-toolbar">
              <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
                {projectCategories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`filter-pill ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="project-filter-indicator"
                          className="filter-pill-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="filter-pill-label">{cat}</span>
                    </button>
                  );
                })}
              </div>

              <div className="projects-toolbar-right">
                <span className="count">
                  <strong>{filtered.length}</strong> of {projects.length} projects
                </span>
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                  <Icon name="github" size={14} />
                  GitHub
                </a>
              </div>
            </div>
          </FadeIn>

          <div className="projects-list">
            {filtered.map((p, i) => (
              <motion.div
                key={`${activeCategory}-${p.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(i * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </div>

          <FadeIn delay={0.1}>
            <div className="contact-cta" style={{ marginTop: 'var(--space-24)' }}>
              <span className="eyebrow" style={{ justifyContent: 'center' }}>Got a project?</span>
              <h2>Let's build something<br />worth shipping.</h2>
              <p>If any of this resonates with what your team is building, I'd love to talk.</p>
              <div className="contact-links">
                <MagneticLink to="/contact" className="btn btn-primary">
                  Start a conversation
                  <Icon name="arrow-right" size={16} />
                </MagneticLink>
                <a href={`mailto:${profile.email}`} className="btn btn-secondary">
                  {profile.email}
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
