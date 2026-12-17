import { motion } from 'framer-motion';
import { MoveRight } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface IntegrationTile {
  name: string;
  logo: ReactNode;
}

const COLUMNS = 12;
/** Phones get a board this many tiles high that swipes sideways, with most empty tiles dropped. */
const PHONE_ROWS = 4;

const tile = 'relative flex aspect-square flex-col items-center justify-center rounded-md border border-line';
const empty = `${tile} bg-soft/40`;

/**
 * Scatters empty tiles between the logos so the board always ends on a full row:
 * a multiple of 12 works for the 12 and 6 column layouts, and phones keep just enough to fill the last column of 4.
 */
const layout = (tiles: IntegrationTile[]) => {
  const total = Math.ceil((tiles.length * 1.3) / COLUMNS) * COLUMNS;
  const gaps = total - tiles.length;
  const phoneGaps = (PHONE_ROWS - (tiles.length % PHONE_ROWS)) % PHONE_ROWS;
  const step = total / gaps;
  // evenly spread, then nudged by -1, 0 or 1 so they don't line up
  const slots = new Map(Array.from({ length: gaps }, (_, i) => [Math.floor((i + 0.5) * step) + ((i * 7) % 3) - 1, i]));
  let next = 0;
  return Array.from({ length: total }, (_, cell) => {
    const gap = slots.get(cell);
    return gap === undefined ? { tool: tiles[next++] } : { onPhone: gap % Math.ceil(gaps / (phoneGaps || 1)) === 0 && phoneGaps > 0 };
  });
};

const EdgeRow = ({ side }: { side: 'top' | 'bottom' }) => (
  <div
    aria-hidden="true"
    className={cn(
      'hidden grid-cols-6 sm:grid lg:grid-cols-12',
      side === 'top' ? 'mask-[linear-gradient(to_top,black,transparent_85%)]' : 'mask-[linear-gradient(to_bottom,black,transparent_85%)]'
    )}
  >
    {Array.from({ length: COLUMNS }, (_, i) => (
      <div key={i} className={cn(empty, i >= 6 && 'hidden lg:flex')} />
    ))}
  </div>
);

/** A board of named logo tiles with empty tiles scattered between them, fading out above and below. */
export const Integrations = ({ tiles, label }: { tiles: IntegrationTile[]; label: string }) => (
  <div>
    <EdgeRow side="top" />
    <p className="mb-3 flex items-center gap-2 text-sm text-muted-ink sm:hidden">
      Swipe to see all {tiles.length}
      <MoveRight aria-hidden="true" className="size-4 text-brand" />
    </p>
    <motion.ul
      aria-label={label}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-40px' }}
      className={cn(
        // phones: 4 rows, filled column by column, bleeding to the screen edges
        '-mx-5 grid auto-cols-[5.25rem] grid-flow-col grid-rows-4 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none]',
        'max-sm:mask-[linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%-3rem),transparent)]',
        'sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-6 sm:grid-rows-none sm:overflow-visible sm:px-0 lg:grid-cols-12'
      )}
    >
      {layout(tiles).map((cell, i) =>
        cell.tool ? (
          <motion.li
            key={cell.tool.name}
            variants={{ hidden: { opacity: 0, scale: 0.8 }, shown: { opacity: 1, scale: 1 } }}
            transition={{ duration: 0.5, delay: ((i * 5) % 12) * 0.04 }}
            className={cn(
              tile,
              'integration-tile bg-white/80 shadow-xs transition-colors duration-300 hover:z-10 hover:border-brand dark:bg-soft'
            )}
            style={{ '--glow-delay': `${-((i * 37) % 60) * 0.2}s` } as CSSProperties}
          >
            <span className="grid size-8 place-items-center lg:size-9">{cell.tool.logo}</span>
            <span className="mt-2 px-1 text-center text-[11px] leading-tight font-medium text-ink">{cell.tool.name}</span>
          </motion.li>
        ) : (
          <li key={`empty-${i}`} aria-hidden="true" className={cn(empty, !cell.onPhone && 'hidden sm:flex')} />
        )
      )}
      {/* room for the last column to clear the faded edge */}
      <li aria-hidden="true" className="row-span-4 w-8 sm:hidden" />
    </motion.ul>
    <EdgeRow side="bottom" />
  </div>
);
