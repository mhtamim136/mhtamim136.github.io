import { ArrowUpRight, Trophy } from 'lucide-react';
import { externalLinkProps } from '../utils/links';

/* Best Poster Award chip — shared between Research & Publications and
   Honors & Awards. Uses subtle sheen, border glow, lift, trophy tilt,
   and arrow nudge to communicate interactivity visually. */
export function AwardChip({ award }) {
  if (!award?.url) return null;
  return (
    <a
      {...externalLinkProps(award.url)}
      title="Best Poster Award — 2nd Place, Track 4 (Media and Mass Communication), ICCTASS 2025"
      className="award-chip-sheen group inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-xs font-medium text-gold shadow-sm transition-all duration-250 hover:-translate-y-0.5 hover:border-gold/75 hover:bg-gold/20 hover:shadow-[0_0_16px_rgb(var(--gold)_/_0.28)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <Trophy
        className="h-3 w-3 transition-transform duration-250 group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transform-none"
        aria-hidden
      />
      <span>{award.label}</span>
      <ArrowUpRight
        className="h-3 w-3 transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
        aria-hidden
      />
    </a>
  );
}
