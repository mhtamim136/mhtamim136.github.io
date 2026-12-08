import { memo, useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionWrapper } from '../components/SectionWrapper';
import { Card } from '../components/Card';
import { Tag } from '../components/Tag';

/**
 * Smoothly counts a numeric metric up when scrolled into view.
 * Renders the final value immediately under prefers-reduced-motion.
 */
function AnimatedStat({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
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
  const { about, institution, education, certifications, currentlyLearning, research, honors } =
    portfolio;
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
      subtitle="Background, academic focus, and what I am exploring."
    >
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Main narrative + live key metrics */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <Card className="flex h-full flex-col justify-between p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-subtle sm:text-base">{about}</p>

            <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-glass/[0.06] pt-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-glass/[0.08] bg-glass/[0.03] px-3 py-2.5"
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

        {/* Academic & Certification Bento Card */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <Card className="flex h-full flex-col justify-between gap-5 p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent/65">
                <GraduationCap className="h-4 w-4" aria-hidden />
                Education
              </div>
              <h3 className="mt-2 font-display text-base font-semibold text-heading sm:text-lg">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm text-muted">{institution}</p>
              <p className="mt-2 text-xs text-muted-dim">
                {education.expected} · {education.credits}
              </p>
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
          viewport={{ once: true, margin: '-40px' }}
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
