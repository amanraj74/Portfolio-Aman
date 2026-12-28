import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export function TextReveal({ children, className = '', delay = 0, stagger = 0.03, immediate = false, as: Tag = 'span' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const active = immediate || inView;

  if (typeof children !== 'string') {
    return (
      <motion.span
        ref={ref}
        className={className}
        style={{ display: 'inline-block' }}
        initial={{ opacity: 0, y: '22%' }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: '22%' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {children}
      </motion.span>
    );
  }

  const words = children.split(' ');

  return (
    <Tag ref={ref} className={className} aria-label={children}>
      {words.map((word, wi) => (
        <span
          key={wi}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            paddingBottom: '0.16em',
            marginBottom: '-0.16em',
          }}
        >
          <motion.span
            style={{ display: 'inline-block', whiteSpace: 'pre' }}
            initial={{ y: '100%', opacity: 0 }}
            animate={active ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1], delay: delay + wi * stagger }}
          >
            {word + (wi < words.length - 1 ? ' ' : '')}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeIn({ children, delay = 0, y = 14, duration = 0.45, immediate = false, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const active = immediate || inView;

  const MotionTag = motion[Tag] || motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerReveal({ children, className = '', stagger = 0.05, delay = 0, immediate = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const active = immediate || inView;

  const items = Array.isArray(children) ? children : [children];

  return (
    <div ref={ref} className={className}>
      {items.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1], delay: delay + Math.min(i * stagger, 0.28) }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
