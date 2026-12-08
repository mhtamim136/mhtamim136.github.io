import { ArrowUpRight, Trophy } from 'lucide-react';
import { externalLinkProps } from '../utils/links';

/* Best Poster Award chip — one award, two places: the Predicting paper
   in Research & Publications and the Best Poster entry in Honors &
   Awards. Shared so the label, link, title and styling can never drift
   apart. The link is the official ICCTASS conference page, not the
   paper page. */
export function AwardChip({ award }) {
  if (!award?.url) return null;
  return (
    <a
      {...externalLinkProps(award.url)}
      title="Best Poster Award — 2nd Place, Track 4 (Media and Mass Communication), ICCTASS 2025"
      className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-xs font-medium text-gold transition-colors hover:border-gold/50 hover:bg-gold/15"
    >
      <Trophy className="h-3 w-3" aria-hidden />
      {award.label}
      <ArrowUpRight className="h-3 w-3" aria-hidden />
    </a>
  );
}
