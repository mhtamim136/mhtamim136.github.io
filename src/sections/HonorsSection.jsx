import { memo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, FileBadge2, Trophy } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionWrapper } from '../components/SectionWrapper';
import { Card } from '../components/Card';
import { AwardChip } from '../components/AwardChip';
import { Button } from '../components/Button';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { externalLinkProps } from '../utils/links';
import { useMediaQuery } from '../hooks/useMediaQuery';
import './HeroCtaFill.css';

/**
 * Honors & Awards — 2-column spotlight grid displaying academic
 * recognition, conference awards, and optional certificate previews.
 */
function HonorsSectionInner() {
  const { honors } = portfolio;
  const reduceMotion = useReducedMotion() ?? false;
  const finePointer = useMediaQuery('(pointer: fine)');
  const [certPreview, setCertPreview] = useState(null);

  return (
    <SectionWrapper id="honors" title="Honors & Awards" subtitle="Academic honors and awards.">
      <ol className="grid gap-4 sm:grid-cols-2">
        {honors.map((honor, idx) => (
          <motion.li
            key={honor.title}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '80px 0px' }}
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
                  {honor.certificate && (
                    <div className="mt-4">
                      {honor.certificate.toLowerCase().endsWith('.pdf') ? (
                        <Button
                          {...externalLinkProps(honor.certificate)}
                          variant="secondary"
                          className="hero-cta-fill hero-cta-fill--ghost"
                        >
                          <FileBadge2 className="h-3.5 w-3.5" aria-hidden />
                          View Certificate
                        </Button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setCertPreview({
                              src: honor.certificate,
                              alt: `${honor.title} certificate`,
                            })
                          }
                          className="hero-cta-fill hero-cta-fill--ghost inline-flex items-center justify-center gap-2 rounded-lg border border-glass/10 bg-glass/[0.04] px-4 py-2.5 text-xs font-medium text-body transition-all duration-250 hover:scale-[1.02] hover:border-accent/25 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:rounded-xl sm:text-sm"
                        >
                          <FileBadge2 className="h-3.5 w-3.5" aria-hidden />
                          View Certificate
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.li>
        ))}
      </ol>
      <AnimatePresence>
        {certPreview && (
          <PhotoLightbox
            shape="rect"
            src={certPreview.src}
            alt={certPreview.alt}
            onClose={() => setCertPreview(null)}
          />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}

/* W26: memo() — props-free (module-level `portfolio`), so a
   re-render of App never re-renders this section. Same pattern
   as ResearchSection. */
export const HonorsSection = memo(HonorsSectionInner);
