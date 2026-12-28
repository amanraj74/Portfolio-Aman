import { Icon } from './Icon.jsx';

export default function ProjectCard({ project }) {
  const isExternal = project.href.startsWith('http');

  return (
    <article className="project-card">
      <a
        className={`project-visual project-visual-${project.gradient} project-visual-photo`}
        href={project.liveUrl || project.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        aria-label={`Open ${project.title}`}
      >
        {project.image && (
          <img
            src={project.image}
            alt={`${project.title} — ${project.subtitle || project.tag}`}
            className="project-cover-img"
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
          />
        )}
        <span className="project-visual-scrim" aria-hidden="true" />
        {project.imageTag && (
          <span className="project-visual-pill">{project.imageTag}</span>
        )}
        <span className="project-arrow" aria-hidden="true">
          <Icon name="arrow-up-right" size={16} />
        </span>
      </a>

      <div className="project-body">
        <div className="project-meta">
          <span className="project-year">{project.year}</span>
          <span className="project-tag">{project.tag}</span>
        </div>
        {project.badge && (
          <div className="project-badge">
            <Icon name="award" size={13} />
            <span>{project.badge}</span>
          </div>
        )}
        <div>
          <h3>
            <a
              href={project.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="project-title-link"
            >
              {project.title}
            </a>
          </h3>
          {project.subtitle && <div className="project-subtitle">{project.subtitle}</div>}
        </div>
        <p>{project.description}</p>
        {project.metrics && project.metrics.length > 0 && (
          <ul className="project-metrics" aria-label="Key results">
            {project.metrics.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}
        <div className="project-footer">
          <div className="project-tech">
            {project.tech.map((t) => <span key={t}>{t}</span>)}
          </div>
          <div className="project-links">
            {project.paperUrl && (
              <a
                href={project.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-source project-source-paper"
              >
                <Icon name="file" size={12} />
                Paper
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-source project-source-live"
              >
                <Icon name="external-link" size={12} />
                Live
              </a>
            )}
            <a
              href={project.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="project-source"
            >
              <Icon name="github" size={13} />
              Source
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
