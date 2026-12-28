import { motion } from 'framer-motion';
import { Icon } from './Icon.jsx';

export default function ExperienceTimeline({ items, variant = 'full' }) {
  return (
    <div className="exp-timeline" role="list" aria-label="Career timeline, latest to previous">
      <div className="exp-timeline-spine" aria-hidden="true" />
      {items.map((item, i) => {
        const order = String(i + 1).padStart(2, '0');
        const isLatest = Boolean(item.isLatest);
        const isFeatured = Boolean(item.featured);
        const nodeClass = isLatest
          ? 'exp-node exp-node--latest'
          : isFeatured
            ? 'exp-node exp-node--featured'
            : 'exp-node';

        return (
          <motion.article
            key={`${item.org}-${item.period}`}
            role="listitem"
            className={`exp-timeline-item ${isLatest ? 'is-latest' : ''} ${isFeatured ? 'is-featured' : ''}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="exp-rail">
              <div className="exp-rail-end">{item.endDate || item.period}</div>
              {item.startDate && (
                <div className="exp-rail-start">from {item.startDate}</div>
              )}
              {item.duration && (
                <span className="exp-rail-duration">{item.duration}</span>
              )}
            </div>

            <div className="exp-node-col" aria-hidden="true">
              <span className={nodeClass}>
                <span className="exp-node-core" />
              </span>
            </div>

            <div className="exp-card">
              <div className="exp-card-top">
                <span className="exp-step-badge">
                  <span className="exp-step-num">{order}</span>
                  {isLatest ? 'Latest' : isFeatured ? 'Featured' : 'Experience'}
                </span>
                <span className="exp-date-chip">
                  <Icon name="calendar" size={12} />
                  <span>{item.period}</span>
                </span>
              </div>

              <div className="exp-card-head">
                <h3>{item.role}</h3>
                <div className="exp-org-line">
                  <span className="exp-org">{item.org}</span>
                  {item.location && (
                    <span className="exp-location">
                      <Icon name="pin" size={12} />
                      {item.location}
                    </span>
                  )}
                </div>
                {item.projectTitle && (
                  <div className="exp-project-title">{item.projectTitle}</div>
                )}
              </div>

              {item.highlights && item.highlights.length > 0 && (
                <ul className="exp-highlights">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}

              {variant === 'full' && item.bullets && item.bullets.length > 0 ? (
                <ul className="exp-bullets">
                  {item.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
              ) : (
                <p className="exp-desc">{item.desc}</p>
              )}

              {(item.paperUrl || item.repoUrl) && (
                <div className="exp-actions">
                  {item.paperUrl && (
                    <a
                      href={item.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-action-btn exp-action-btn--primary"
                    >
                      <Icon name="file" size={14} />
                      <span>{item.paperLabel || 'Open Paper (PDF)'}</span>
                      <Icon name="external-link" size={13} />
                    </a>
                  )}
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-action-btn"
                    >
                      <Icon name="github" size={14} />
                      <span>GitHub Repo</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
