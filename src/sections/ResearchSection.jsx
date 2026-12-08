import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  ExternalLink,
  FileBadge2,
  Github,
  Globe,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionWrapper } from '../components/SectionWrapper';
import { Card } from '../components/Card';
import { AwardChip } from '../components/AwardChip';
import { Button } from '../components/Button';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { externalLinkProps } from '../utils/links';
import { copyToClipboard } from '../utils/clipboard';
import { useMediaQuery } from '../hooks/useMediaQuery';
import './HeroCtaFill.css';

/* Papers shown before "Show more" — 4 at a time (Tamim). */
const PAGE_SIZE = 4;
const SHOW_MORE_KEY = 'portfolio_research_visible_count';

function extractYear(dateStr) {
  const m = String(dateStr || '').match(/\b(20\d{2})\b/);
  return m ? m[1] : new Date().getFullYear().toString();
}

function makeCiteKey(paper) {
  const firstWord =
    String(paper.title || 'paper')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .trim()
      .split(/\s+/)[0] || 'paper';
  return `tamim${extractYear(paper.date)}${firstWord}`;
}

function buildBibtex(paper) {
  const key = makeCiteKey(paper);
  const year = extractYear(paper.date);
  const lines = [
    `@inproceedings{${key},`,
    `  title     = {${paper.title}},`,
    `  author    = {Murad Hasan Tamim},`,
    `  booktitle = {${paper.venue}},`,
    `  year      = {${year}},`,
  ];
  if (paper.status) {
    lines.push(`  note      = {${paper.status}},`);
  }
  lines.push('}');
  return lines.join('\n');
}

function CiteButton({ paper }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  const handleCopy = useCallback(async () => {
    const ok = await copyToClipboard(buildBibtex(paper));
    if (!ok) return;
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  }, [paper]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'BibTeX citation copied' : `Copy BibTeX citation for ${paper.title}`}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:rounded-xl sm:px-6 ${
        copied
          ? 'border-success/40 bg-success/10 text-success'
          : 'hero-cta-fill hero-cta-fill--ghost border-glass/10 bg-glass/[0.04] text-body hover:border-accent/25 hover:scale-[1.02] active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex"
          >
            <Check className="h-3.5 w-3.5" aria-hidden />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden />
          </motion.span>
        )}
      </AnimatePresence>
      <span>{copied ? 'BibTeX copied' : 'Cite (BibTeX)'}</span>
    </button>
  );
}

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'first-author', label: '1st Author' },
  { key: 'under-review', label: 'Under Review' },
];

function ResearchSectionInner() {
  const { research } = portfolio;
  const reduceMotion = useReducedMotion() ?? false;
  const finePointer = useMediaQuery('(pointer: fine)');
  const [filter, setFilter] = useState('all');
  const [certPreview, setCertPreview] = useState(null);

  const [visibleCount, setVisibleCount] = useState(() => {
    try {
      const raw = sessionStorage.getItem(SHOW_MORE_KEY);
      const n = raw === null ? NaN : Number(raw);
      if (Number.isFinite(n) && n > 0) {
        return Math.min(Math.floor(n), research.length);
      }
    } catch {
      /* Storage unavailable (private mode, full) — the default. */
    }
    return PAGE_SIZE;
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(SHOW_MORE_KEY, String(visibleCount));
    } catch {
      /* Storage unavailable */
    }
  }, [visibleCount]);

  const filterCounts = useMemo(
    () => ({
      all: research.length,
      'first-author': research.filter((p) => p.role.toLowerCase().includes('1st')).length,
      'under-review': research.filter((p) => p.status === 'Under review').length,
    }),
    [research]
  );

  const filteredPapers = useMemo(() => {
    if (filter === 'first-author') {
      return research.filter((p) => p.role.toLowerCase().includes('1st'));
    }
    if (filter === 'under-review') {
      return research.filter((p) => p.status === 'Under review');
    }
    return research;
  }, [research, filter]);

  const isAll = filter === 'all';
  const shownPapers = isAll ? filteredPapers.slice(0, visibleCount) : filteredPapers;
  const expanded = visibleCount >= research.length;
  const nextBatch = Math.min(PAGE_SIZE, research.length - visibleCount);

  return (
    <SectionWrapper
      id="research"
      title="Research & Publications"
      subtitle="Conference papers, submissions, and reproducible research artifacts."
      headerRight={
        <div
          role="group"
          aria-label="Filter research papers"
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-glass/10 bg-glass/[0.03] p-1"
        >
          {FILTERS.map(({ key, label }) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={active}
                className={`relative rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm ${
                  active ? 'text-accent' : 'text-muted hover:text-heading'
                }`}
              >
                {active &&
                  (reduceMotion ? (
                    <span
                      aria-hidden
                      className="tone-accent absolute inset-0 rounded-lg border border-accent/40 bg-accent/15 shadow-accent-glow"
                    />
                  ) : (
                    <motion.span
                      layoutId="research-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden
                      className="tone-accent absolute inset-0 rounded-lg border border-accent/40 bg-accent/15 shadow-accent-glow"
                    />
                  ))}
                <span className="relative z-10">
                  {label} <span className="opacity-70">({filterCounts[key]})</span>
                </span>
              </button>
            );
          })}
        </div>
      }
    >
      <p className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-dim">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-1 rounded-full bg-accent/80" aria-hidden />
          Presented / Forthcoming
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-1 rounded-full bg-research/75" aria-hidden />
          Under review
        </span>
      </p>
      <ol id="research-list" className="space-y-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {shownPapers.map((paper, idx) => {
            const isUnderReview = paper.status === 'Under review';
            const statusStyle = isUnderReview
              ? 'border-research/30 bg-research/10 text-research'
              : 'border-accent/30 bg-accent/10 text-accent';

            return (
              <motion.li
                key={paper.title}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0, transition: { duration: 0 } }
                    : { opacity: 0, y: -6, transition: { duration: 0.2 } }
                }
                transition={{ delay: Math.min(idx, 3) * 0.05, duration: 0.3 }}
                whileHover={reduceMotion || !finePointer ? undefined : { y: -4 }}
              >
                <Card className="overflow-hidden p-5 pl-6 sm:p-6 sm:pl-7">
                  {/* Left status stripe: keeps glass surface uniform while encoding
                      verified/accepted vs under-review state at a glance. */}
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-[3px] ${
                      isUnderReview ? 'bg-research/75' : 'bg-accent/80'
                    }`}
                  />
                  <div className="flex gap-4 sm:gap-5">
                    <span
                      aria-hidden
                      className={`font-display text-xl font-semibold tabular-nums sm:text-2xl ${
                        isUnderReview ? 'text-research/55' : 'text-accent/55'
                      }`}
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
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyle}`}
                          >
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
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {(paper.links ?? []).map((paperLink) => (
                          <Button
                            key={paperLink.label}
                            {...externalLinkProps(paperLink.url)}
                            variant="secondary"
                            className="hero-cta-fill hero-cta-fill--ghost"
                          >
                            <ExternalLink
                              className="h-3.5 w-3.5 transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                              aria-hidden
                            />
                            {paperLink.label}
                          </Button>
                        ))}
                        {paper.repoUrl && (
                          <Button
                            {...externalLinkProps(paper.repoUrl)}
                            variant="secondary"
                            className="hero-cta-fill hero-cta-fill--ghost"
                          >
                            {paper.repoLabel === 'GitHub' ? (
                              <Github
                                className="h-3.5 w-3.5 transition-transform duration-250 group-hover:scale-110 motion-reduce:transform-none"
                                aria-hidden
                              />
                            ) : (
                              <Code2
                                className="h-3.5 w-3.5 transition-transform duration-250 group-hover:scale-110 motion-reduce:transform-none"
                                aria-hidden
                              />
                            )}
                            {paper.repoLabel || 'Code'}
                          </Button>
                        )}
                        {paper.demoUrl && (
                          <Button
                            {...externalLinkProps(paper.demoUrl)}
                            variant="secondary"
                            className="hero-cta-fill hero-cta-fill--ghost"
                          >
                            <Globe
                              className="h-3.5 w-3.5 transition-transform duration-250 group-hover:scale-110 motion-reduce:transform-none"
                              aria-hidden
                            />
                            Live demo
                          </Button>
                        )}
                        {paper.certificate &&
                          (paper.certificate.toLowerCase().endsWith('.pdf') ? (
                            <Button
                              {...externalLinkProps(paper.certificate)}
                              variant="secondary"
                              className="hero-cta-fill hero-cta-fill--ghost"
                            >
                              <FileBadge2 className="h-3.5 w-3.5" aria-hidden />
                              Certificate
                            </Button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setCertPreview({
                                  src: paper.certificate,
                                  alt: `${paper.title} certificate`,
                                })
                              }
                              className="hero-cta-fill hero-cta-fill--ghost inline-flex items-center justify-center gap-2 rounded-lg border border-glass/10 bg-glass/[0.04] px-4 py-3 text-sm font-medium text-body transition-all duration-250 hover:scale-[1.02] hover:border-accent/25 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:rounded-xl sm:px-6"
                            >
                              <FileBadge2 className="h-3.5 w-3.5" aria-hidden />
                              Certificate
                            </button>
                          ))}
                        <CiteButton paper={paper} />
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>
      {isAll && research.length > PAGE_SIZE && (
        <div className="mt-8 flex justify-center">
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
   as ProjectsSection. */
export const ResearchSection = memo(ResearchSectionInner);
