import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';

export default function CountUp({ value, suffix = '', decimals = 0, duration = 0.9, immediate = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const active = immediate || inView;
  const motionValue = useMotionValue(immediate ? 0 : value);
  const display = useTransform(motionValue, (latest) => {
    const fixed = Number(latest).toFixed(decimals);
    return fixed + suffix;
  });

  useEffect(() => {
    if (!active) return;
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      motionValue.set(value);
      return;
    }
    motionValue.set(0);
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [active, value, duration, motionValue]);

  return <motion.span ref={ref}>{display}</motion.span>;
}
