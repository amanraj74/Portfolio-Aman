import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { profile, navLinks } from '../data.js';
import ThemeToggle from './ThemeToggle.jsx';
import { Icon } from './Icon.jsx';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="container nav-container">
          <Link to="/" className="brand" aria-label={`${profile.name} home`} onClick={() => setOpen(false)}>
            <span className="brand-mark">{profile.initials}</span>
            <span className="brand-text">{profile.name}</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="nav-link-label">{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <a href={profile.resumeUrl} download className="nav-cv-btn" aria-label="Download resume PDF">
              <Icon name="download" size={14} />
              <span>CV</span>
            </a>
            <ThemeToggle />
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span><i /></span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            key="mobile"
            className="mobile-menu"
            data-open="true"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 + i * 0.05, ease: [0.4, 0, 0.2, 1] }}
              >
                <NavLink
                  to={link.href}
                  end={link.href === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
            <motion.a
              href={profile.resumeUrl}
              download
              className="btn btn-primary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.32 }}
              onClick={() => setOpen(false)}
            >
              <Icon name="download" size={16} />
              Download Resume (PDF)
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
