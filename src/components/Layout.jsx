import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Nav from './Nav.jsx';
import Footer from './Footer.jsx';
import SmoothScroll from './SmoothScroll.jsx';
import Cursor from './Cursor.jsx';
import BackToTop from './BackToTop.jsx';

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Cursor />
      <SmoothScroll />
      <Nav />
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <BackToTop />
    </>
  );
}
