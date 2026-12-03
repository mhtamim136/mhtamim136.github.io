import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { SectionWrapper } from '../components/SectionWrapper';
import { Card } from '../components/Card';
import { AwardChip } from '../components/AwardChip';
import { useMediaQuery } from '../hooks/useMediaQuery';

/**
 * Honors & Awards — the CV's "HONORS AND AWARDS" section, plus the
 * Best Poster Award the CV lists on the Predicting paper line. Dean's
 * List Honors first (the CV section's order), then the Best Poster
 * Award. Same numbered-list shape as Research & Publications — the
 * pills row stays even where no chip is set, so the title spacing
 * matches Research exactly. An award chip appears only where one is
 * set (the Best Poster Award — the shared AwardChip, same link as
 * the Research chip).
 */
function HonorsSectionInner() {
  const { honors } = portfolio;
  const reduceMotion = useReducedMotion() ?? false;
  /* Fine pointer only — same gate as Research/Projects: a touch
     tap must not leave the row lifted. */
  const finePointer = useMediaQuery('(pointer: fine)');

  return (
    <SectionWrapper id="honors" title="Honors & Awards" subtitle="Academic honors and awards.">
      <ol className="space-y-6">
        {honors.map((honor, idx) => (
          <motion.li
            key={honor.title}
            initial={reduceMotion ? false : { opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: idx * 0.08, duration: 0.35 }}
            whileHover={reduceMotion || !finePointer ? undefined : { y: -4 }}
          >
            <Card className="p-5 sm:p-6">
              <div className="flex gap-4 sm:gap-5">
                {/* Honor number — same bibliography numbering as
                    Research & Publications. */}
                <span
                  aria-hidden
                  className="font-display text-xl font-semibold text-accent/50 sm:text-2xl"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {honor.award?.url && <AwardChip award={honor.award} />}
                  </div>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-heading sm:text-lg">
                    {honor.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">
                    {honor.issuer} · {honor.date}
                  </p>
                </div>
              </div>
            </Card>
          </motion.li>
        ))}
      </ol>
    </SectionWrapper>
  );
}

/* W26: memo() — props-free (module-level `portfolio`), so a
   re-render of App never re-renders this section. Same pattern
   as ResearchSection. */
export const HonorsSection = memo(HonorsSectionInner);
