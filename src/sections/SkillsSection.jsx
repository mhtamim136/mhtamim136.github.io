import { memo, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Brain, Code2, Database, Layers, Wrench } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionWrapper } from '../components/SectionWrapper';
import { Card } from '../components/Card';
import { Tag } from '../components/Tag';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { skillCounts, normalizeKey } from '../utils/skillProjectCounts';
import { smoothScrollTo } from '../utils/smoothScroll';
import { NAV_OFFSET_PX } from '../utils/navOffset';

const toolLabels = {
  devDeploy: 'Dev & Deploy',
  dataDocs: 'Data & Docs',
  hardware: 'Engineering & Simulation',
};

function SkillsSectionInner({ repos, activeFilter, onFilterChange }) {
  const { skills, highlightedSkills, tools } = portfolio;
  const highlightSet = new Set(highlightedSkills);
  const reduceMotion = useReducedMotion() ?? false;
  const finePointer = useMediaQuery('(pointer: fine)');

  const counts = useMemo(() => skillCounts(skills, repos), [skills, repos]);

  /* Merge small 2-item categories (Frontend, Backend, Desktop & Graphics)
     into one balanced group so desktop renders a crisp 2x2 grid with no
     empty vertical voids, while keeping portfolio.skills untouched for
     count/filter consistency. */
  const displayGroups = useMemo(
    () => [
      {
        key: 'languages',
        label: 'Languages',
        Icon: Code2,
        items: skills.languages ?? [],
      },
      {
        key: 'applicationStack',
        label: 'Web, Desktop & Graphics',
        Icon: Layers,
        items: [
          ...(skills.frontend ?? []),
          ...(skills.backend ?? []),
          ...(skills.desktop ?? []),
        ],
      },
      {
        key: 'database',
        label: 'Database',
        Icon: Database,
        items: skills.database ?? [],
      },
      {
        key: 'concepts',
        label: 'Concepts & AI',
        Icon: Brain,
        items: skills.concepts ?? [],
      },
    ],
    [skills]
  );

  const handleSkillClick = (skill) => {
    const key = normalizeKey(skill);
    if (activeFilter === key) {
      onFilterChange(null);
      return;
    }
    onFilterChange(key);
    const el = document.getElementById('projects');
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX;
    smoothScrollTo(top);
  };

  const renderSkillPills = (items, groupIdx = 0) => (
    <ul className="mt-3 flex flex-wrap gap-2 sm:mt-4">
      {items.map((skill, i) => {
        const count = counts.get(skill) ?? 0;
        const clickable = count >= 1;
        const active = clickable && activeFilter === normalizeKey(skill);
        return (
          <motion.li
            key={skill}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: groupIdx * 0.04 + i * 0.015, duration: 0.25 }}
          >
            <Tag
              accent={highlightSet.has(skill)}
              button={clickable}
              count={clickable ? count : null}
              active={active}
              onClick={clickable ? () => handleSkillClick(skill) : undefined}
              ariaLabel={
                clickable
                  ? `${skill}, ${count} ${count === 1 ? 'project' : 'projects'} — filter projects`
                  : undefined
              }
            >
              {skill}
            </Tag>
          </motion.li>
        );
      })}
    </ul>
  );

  return (
    <SectionWrapper
      id="skills"
      title="Skills"
      subtitle="Grouped stack with emphasis on the tools I reach for most often."
    >
      <motion.p
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mb-4 flex flex-wrap items-center gap-2 text-xs text-muted-dim"
      >
        <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden />
        Teal = most used
        <span aria-hidden>·</span>
        Click a numbered skill to filter projects
      </motion.p>

      {/* Mobile (< sm): single unified glass container with hairline dividers
          to eliminate heavy stacked box borders and cut scroll length. */}
      <div className="sm:hidden">
        <Card className="divide-y divide-glass/[0.08] p-0">
          {displayGroups.map(({ key, label, Icon, items }, idx) => (
            <div key={key} className="p-4">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent/65">
                <Icon className="h-3.5 w-3.5" aria-hidden />
                {label}
              </h3>
              {renderSkillPills(items, idx)}
            </div>
          ))}
          <div className="p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent/65">
              <Wrench className="h-3.5 w-3.5" aria-hidden />
              Tools
            </h3>
            <div className="mt-3 space-y-3">
              {Object.entries(tools).map(([key, items]) => (
                <div key={key}>
                  <p className="text-[0.6875rem] font-medium uppercase tracking-wider text-muted-dim">
                    {toolLabels[key] ?? key}
                  </p>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {items.map((tool) => (
                      <li key={tool}>
                        <Tag>{tool}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Tablet / Desktop (sm+): balanced 2x2 grid + full-width Tools strip */}
      <div className="hidden sm:block">
        <div className="grid grid-cols-2 gap-4">
          {displayGroups.map(({ key, label, Icon, items }, idx) => (
            <motion.div
              key={key}
              initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: idx * 0.05, duration: 0.35 }}
              whileHover={reduceMotion || !finePointer ? undefined : { y: -4 }}
            >
              <Card className="h-full p-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent/65">
                  <Icon className="h-4 w-4" aria-hidden />
                  {label}
                </h3>
                {renderSkillPills(items, idx)}
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.35 }}
          className="mt-4"
        >
          <Card className="p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent/65">
              <Wrench className="h-4 w-4" aria-hidden />
              Tools
            </h3>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {Object.entries(tools).map(([key, items]) => (
                <div key={key}>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-dim">
                    {toolLabels[key] ?? key}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {items.map((tool) => (
                      <li key={tool}>
                        <Tag>{tool}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

export const SkillsSection = memo(SkillsSectionInner);
