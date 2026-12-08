import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll } from 'framer-motion';
import { NavIcon } from './icons/NavIcons';
import { useScrollTop } from '../hooks/useScrollTop';
import { smoothScrollTo } from '../utils/smoothScroll';

export function ScrollToTop() {
  const visible = useScrollTop(480);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();
  const [footerInView, setFooterInView] = useState(false);

  /* Hide while the footer is on screen so it never overlaps the
     bottom bar or copyright text. */
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const scrollUp = () => {
    smoothScrollTo(0);
  };

  return (
    <AnimatePresence>
      {visible && !footerInView && (
        <motion.button
          type="button"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            reduceMotion
              ? { opacity: 0, transition: { duration: 0 } }
              : { opacity: 0, scale: 0.9, y: 8 }
          }
          transition={{ duration: 0.25 }}
          onClick={scrollUp}
          className="fixed bottom-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-accent/20 bg-surface-elevated/90 text-accent shadow-glass backdrop-blur-md transition-colors hover:border-accent/45 hover:shadow-glass-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:bottom-8 sm:right-8 sm:h-12 sm:w-12"
          aria-label="Back to top"
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 48 48"
            aria-hidden
          >
            <circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="opacity-15"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <NavIcon name="arrow-up" className="relative h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
