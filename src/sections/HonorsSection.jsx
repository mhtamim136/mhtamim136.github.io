import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Trophy } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionWrapper } from '../components/SectionWrapper';
import { Card } from '../components/Card';
import { AwardChip } from '../components/AwardChip';
import { useMediaQuery } from '../hooks/useMediaQuery';

/**
 * Honors & Awards — 2-column spotlight grid displaying academic
 * recognition and conference awards with consistent visual rhythm.
 */
function HonorsSectionInner() {
  const { honors } = portfolio;
  const reduceMotion = useReducedMotion() ?? false;
  /* Fine pointer only — same gate as Research/Projects: a touch
     tap must not leave the card lifted. */
  const finePointer = useMediaQuery('(pointer: fine)');

  return (
    <SectionWrapper id="honors" title="Honors & Awards" subtitle="Academic honors and awards.">
      <ol className="grid gap-4 sm:grid-cols-2">
        {honors.map((honor, idx) => (
          <motion.li
            key={honor.title}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: idx * 0.08, duration: 0.35 }}
            whileHover={reduceMotion || !finePointer ? undefined : { y: -4 }}
          >
            <Card className="group flex h-full flex-col justify-between p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-colors duration-300 group-hover:border-gold/50 group-hover:bg-gold/15"
                  aria-hidden
                >
                  {honor.award ? (
                    <Trophy className="h-5 w-5" strokeWidth={1.6} />
                  ) : (
                    <Award className="h-5 w-5" strokeWidth={1.6} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium text-muted-dim">
                      {honor.date}
                    </span>
                    {honor.award?.url && <AwardChip award={honor.award} />}
                  </div>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-heading sm:text-lg">
                    {honor.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{honor.issuer}</p>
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
