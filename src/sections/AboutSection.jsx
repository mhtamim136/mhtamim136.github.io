import { memo, useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, BookOpen, ExternalLink, GraduationCap, Sparkles } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionWrapper } from '../components/SectionWrapper';
import { Card } from '../components/Card';
import { Tag } from '../components/Tag';
import { externalLinkProps } from '../utils/links';

/**
 * Smoothly counts a numeric metric up when scrolled into view.
 * Renders the final value immediately under prefers-reduced-motion.
 */
function AnimatedStat({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '80px 0px' });
  const reduceMotion = useReducedMotion() ?? false;
  const [display, setDisplay] = useState(() => (reduceMotion ? to.toFixed(decimals) : '0'));

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(to.toFixed(decimals));
      return undefined;
    }
    if (!inView) return undefined;
    const controls = animate(0, to, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, to, decimals, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

function AboutSectionInner() {
  const { about, education, certifications, currentlyLearning, research, honors } = portfolio;
  const reduceMotion = useReducedMotion() ?? false;
  const firstAuthorCount = research.filter((p) => p.role.toLowerCase().includes('1st')).length;

  const stats = [
    { label: 'CGPA (AIUB)', value: 3.85, decimals: 2, suffix: '' },
    { label: 'Research Papers', value: research.length, decimals: 0, suffix: '' },
    { label: '1st Author', value: firstAuthorCount, decimals: 0, suffix: '' },
    { label: 'Honors', value: honors.length, decimals: 0, suffix: '' },
  ];

  return (
    <SectionWrapper
      id="about"
      title="About me"
      subtitle="Background, education, and what I am exploring."
    >
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Main narrative + live key metrics */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '80px 0px' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <Card className="flex h-full flex-col justify-between p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-subtle sm:text-base">{about}</p>

            <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-glass/[0.06] pt-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-glass/[0.08] bg-glass/[0.03] px-3.5 py-3"
                >
                  <dt className="text-[0.6875rem] font-medium uppercase tracking-wider text-muted-dim">
                    {s.label}
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold text-accent sm:text-2xl">
                    <AnimatedStat to={s.value} decimals={s.decimals} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </motion.div>

        {/* Education Timeline (BSc, HSC, SSC) & Certification Bento Card */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '80px 0px' }}
          transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <Card className="flex h-full flex-col justify-between gap-5 p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent/65">
                <GraduationCap className="h-4 w-4" aria-hidden />
                Education
              </div>

              <ol className="relative mt-4 space-y-4 border-l border-glass/15 pl-4">
                {education.map((edu, idx) => (
                  <li key={edu.degree} className="relative">
                    <span
                      aria-hidden
                      className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 bg-surface ${
                        idx === 0 ? 'border-accent shadow-accent-glow' : 'border-glass/40'
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                      <h3 className="font-display text-sm font-semibold text-heading sm:text-[0.9375rem]">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-[0.6875rem] font-medium text-accent/65">
                        {edu.duration}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted sm:text-sm">
                      {edu.url ? (
                        <a
                          {...externalLinkProps(edu.url)}
                          className="group inline-flex items-center gap-1 underline decoration-accent/35 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
                        >
                          <span>{edu.institution}</span>
                          <ExternalLink
                            className="h-3 w-3 shrink-0 opacity-80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transform-none"
                            aria-hidden
                          />
                        </a>
                      ) : (
                        edu.institution
                      )}
                    </p>
                    {edu.detail && <p className="mt-0.5 text-xs text-muted-dim">{edu.detail}</p>}
                  </li>
                ))}
              </ol>
            </div>

            {Array.isArray(certifications) && certifications.length > 0 && (
              <div className="border-t border-glass/[0.06] pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-dim">
                  <Award className="h-3.5 w-3.5 text-gold" aria-hidden />
                  Certification
                </div>
                <ul className="mt-2 space-y-1 text-sm text-body">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2">
                      <BookOpen className="mt-1 h-3.5 w-3.5 shrink-0 text-accent/70" aria-hidden />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Currently Learning strip */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '80px 0px' }}
          transition={{ duration: 0.35, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-12"
        >
          <Card className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent/65">
              <Sparkles className="h-4 w-4" aria-hidden />
              Currently Exploring
            </div>
            <ul className="flex flex-wrap gap-2">
              {currentlyLearning.map((topic) => (
                <li key={topic}>
                  <Tag>{topic}</Tag>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

/* W26: memo() — props-free (module-level `portfolio`), so a
   re-render of App never re-renders this section. Same pattern
   as ProjectsSection. */
export const AboutSection = memo(AboutSectionInner);
