import { Braces, Cable, ChartScatter, Database, TreePine, Wind, Wrench, type LucideIcon } from 'lucide-react';
import { Integrations } from '@/components/ui/integrations-4';
import { techGroups } from '@/data/portfolio';
import { cn } from '@/lib/utils';

/** Stand-ins for tools that have no public logo. */
const GLYPHS: Record<string, LucideIcon> = {
  SQL: Database,
  NativeWind: Wind,
  WebSocket: Cable,
  'REST APIs': Braces,
  Pinecone: TreePine,
  Seaborn: ChartScatter,
};

const tiles = techGroups
  .flatMap((g) => g.tools)
  .map((tool) => {
    const Glyph = GLYPHS[tool.name] ?? Wrench;
    return {
      name: tool.name,
      logo: tool.icon ? (
        <img
          src={tool.icon}
          alt=""
          loading="lazy"
          width={36}
          height={36}
          // flips dark artwork to light while keeping its hue
          className={cn('pointer-events-none size-full object-contain select-none', tool.dark && 'dark:hue-rotate-180 dark:invert')}
        />
      ) : (
        <Glyph aria-hidden="true" strokeWidth={1.6} className="size-7 text-brand" />
      ),
    };
  });

export const TechStack = () => <Integrations tiles={tiles} label="Tech stack" />;
