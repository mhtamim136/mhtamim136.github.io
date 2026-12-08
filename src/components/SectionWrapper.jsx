import { Container } from './Container';
import { motion, useReducedMotion } from 'framer-motion';

/* Tier 3 — the shared section-header reveal. The rise is capped at
   8px: below the smallest 10px gap on the page (Contact socials),
   so even if two adjacent reveals desync completely under a fast
   fling, their text can never overlap. Under reduced motion the
   header renders at its final state (initial={false}). */
const fadeUp = {
  hidden: { opacity: 0, y: 8, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export function SectionWrapper({
  id,
  className = '',
  children,
  title,
  subtitle,
  headerRight = null,
}) {
  const reduceMotion = useReducedMotion() ?? false;
  return (
    <section id={id} className={`relative py-16 sm:py-20 lg:py-24 ${className}`}>
      <Container>
        {(title || subtitle || headerRight) && (
          <motion.header
            variants={fadeUp}
            initial={reduceMotion ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 sm:mb-12"
          >
            {title && (
              <div className="flex items-center gap-3">
                {/* Accent dash decoration — draws left-to-right on reveal */}
                <motion.span
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-[3px] w-8 origin-left rounded-full bg-accent sm:w-10"
                  aria-hidden
                />
                <h2 className="font-display text-2xl font-semibold tracking-tight text-heading sm:text-3xl">
                  {title}
                </h2>
              </div>
            )}
            {(subtitle || headerRight) && (
              <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {subtitle && (
                  <p className="max-w-2xl pl-11 text-sm text-muted sm:pl-[3.25rem] sm:text-base">
                    {subtitle}
                  </p>
                )}
                {headerRight && (
                  <div className="flex shrink-0 justify-end lg:ml-auto">{headerRight}</div>
                )}
              </div>
            )}
          </motion.header>
        )}
        {children}
      </Container>
    </section>
  );
}
