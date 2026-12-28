import { Link } from 'react-router-dom';
import { profile, navLinks } from '../data.js';
import { Icon } from './Icon.jsx';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label={`${profile.name} home`}>
              <span className="brand-mark">{profile.initials}</span>
              <span className="brand-text">{profile.name}</span>
            </Link>
            <p>{profile.shortBio} Based in {profile.region} — open to remote &amp; hybrid roles.</p>
          </div>

          <div className="footer-col">
            <h4>Sitemap</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}><Link to={link.href}>{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Elsewhere</h4>
            <ul>
              {profile.socials.github && (
                <li><a href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              )}
              {profile.socials.linkedin && (
                <li><a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              )}
              <li><a href={`mailto:${profile.email}`}>Email</a></li>
              <li><a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Open Resume (PDF)</a></li>
              <li><a href={profile.resumeUrl} download>Download Resume</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {profile.name}. AI/ML Engineer · IIT Ropar AI Major.</span>
          <div className="footer-social">
            {profile.socials.github && (
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Icon name="github" size={16} />
              </a>
            )}
            {profile.socials.linkedin && (
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" size={16} />
              </a>
            )}
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
