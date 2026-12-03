import { memo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionWrapper } from '../components/SectionWrapper';
import { Card } from '../components/Card';
import { AwardChip } from '../components/AwardChip';
import { Button } from '../components/Button';
import { externalLinkProps } from '../utils/links';
import { useMediaQuery } from '../hooks/useMediaQuery';
import './HeroCtaFill.css';

/**
 * Research & Publications — conference papers: the
 * published / presented papers first (Evaluating, Predicting,
 * Navigating), then the 3 under-review submissions (QPAIN,
 * GraNeXt, OCT-C8) below — Tamim's order, so an employer sees
 * the verified work first. Title + authorship + venue + date
 * per paper, copied exactly from the final CV; nothing is
 * paraphrased and no abstract or impact line is invented. A
 * status pill appears only where one is set (the 3 under-review
 * papers' "Under review", the ICCA paper's "Publication
 * forthcoming" — the CV marks it forthcoming, so there is no
 * link to show yet); Navigating & Predicting carry no status
 * pill by Tamim's call, since their ResearchGate links are his
 * own uploads rather than official publisher links. An award
 * chip appears only where one is set (Predicting's Best Poster
 * Award, 2nd Place — it links to the official ICCTASS
 * conference page, not to the paper page). The chip itself is
 * components/AwardChip, shared with Honors & Awards so the two
 * places can never drift apart. One link button
 * renders per entry in the paper's `links` array, in order:
 * Navigating carries BOTH the AIUB official student-research
 * page (first) and ResearchGate, Predicting AIUB + ResearchGate.
 * Only 4 papers show at first (Tamim: all 6 at once feels heavy)
 * — "Show N more" reveals the next 4, "Show less" collapses back
 * to 4. The button names the next batch's size, so with 6 papers
 * it reads "Show 2 more".
 */

/* Papers shown before "Show more" — 4 at a time (Tamim). */
const PAGE_SIZE = 4;

function ResearchSectionInner() {
  const { research } = portfolio;
  const reduceMotion = useReducedMotion() ?? false;
  /* Fine pointer only — same gate as Services/Projects: a touch
     tap must not leave the row lifted. */
  const finePointer = useMediaQuery('(pointer: fine)');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const expanded = visibleCount >= research.length;
  const nextBatch = Math.min(PAGE_SIZE, research.length - visibleCount);

  return (
    <SectionWrapper
      id="research"
      title="Research & Publications"
      subtitle="Conference papers and publications."
    >
      <ol id="research-list" className="space-y-6">
        {research.slice(0, visibleCount).map((paper, idx) => (
          <motion.li
            key={paper.title}
            initial={reduceMotion ? false : { opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: idx * 0.08, duration: 0.35 }}
            whileHover={reduceMotion || !finePointer ? undefined : { y: -4 }}
          >
            <Card className="p-5 sm:p-6">
              <div className="flex gap-4 sm:gap-5">
                {/* Publication number — the list reads like a
                    bibliography, not another timeline. */}
                <span
                  aria-hidden
                  className="font-display text-xl font-semibold text-accent/50 sm:text-2xl"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      {paper.role}
                    </span>
                    {paper.award?.url && <AwardChip award={paper.award} />}
                    {paper.status && (
                      <span className="rounded-full border border-glass/10 bg-glass/[0.04] px-2.5 py-0.5 text-xs font-medium text-muted">
                        {paper.status}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-heading sm:text-lg">
                    {paper.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">
                    {paper.venue} · {paper.date}
                  </p>
                  {(paper.links ?? []).length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {(paper.links ?? []).map((paperLink) => (
                        <Button
                          key={paperLink.label}
                          {...externalLinkProps(paperLink.url)}
                          variant="secondary"
                          className="hero-cta-fill hero-cta-fill--ghost"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                          {paperLink.label}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.li>
        ))}
      </ol>
      {research.length > PAGE_SIZE && (
        <div className="mt-8 flex justify-center">
          {/* Native button, not the shared Button: that component is
              an anchor by design (every call site is a link), and
              this toggle is an action, not a link. Text-style on
              purpose — the papers are the content, the toggle is
              the way past them. */}
          <button
            type="button"
            onClick={() => setVisibleCount(expanded ? PAGE_SIZE : visibleCount + PAGE_SIZE)}
            aria-expanded={expanded}
            aria-controls="research-list"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/10 hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {expanded ? (
              <>
                Show less
                <ChevronUp className="h-4 w-4" aria-hidden />
              </>
            ) : (
              <>
                Show {nextBatch} more
                <ChevronDown className="h-4 w-4" aria-hidden />
              </>
            )}
          </button>
        </div>
      )}
    </SectionWrapper>
  );
}

/* W26: memo() — props-free (module-level `portfolio`), so a
   re-render of App never re-renders this section. Same pattern
   as ProjectsSection. */
export const ResearchSection = memo(ResearchSectionInner);
