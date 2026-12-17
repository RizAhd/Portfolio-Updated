import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { education, experience, techGroups } from '@/data/portfolio';
import { Container, SectionHeader } from './primitives';
import { EASE } from './motion';
import { TechStack } from './tech-stack';

const milestones = [
  ...experience.map((e) => ({ title: e.role, place: e.company, period: e.period, details: e.points })),
  ...education.map((e) => ({
    title: e.qualification,
    place: e.institution,
    period: e.period,
    details: e.note ? [e.note] : [],
  })),
];

const toolCount = techGroups.reduce((n, g) => n + g.tools.length, 0);

const rise = (i: number) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.6, delay: i * 0.06, ease: EASE },
});

/** One row of the timeline. Phones keep the details folded away until the row is tapped. */
const Milestone = ({ title, place, period, details, index }: (typeof milestones)[number] & { index: number }) => {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <motion.li
      {...rise(index)}
      className="relative flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:py-5"
    >
      <div>
        <h3 className="font-display-caps text-[clamp(1.5rem,3vw,2rem)] text-ink max-sm:pr-10">{title}</h3>
        {details.length ? (
          <ul
            id={id}
            className={`mt-3 max-w-xl space-y-2 text-[15px] leading-relaxed text-ink-soft ${open ? '' : 'max-sm:hidden'}`}
          >
            {details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        ) : null}
      </div>
      <span className="order-first shrink-0 max-sm:pr-10 sm:order-none sm:pt-1.5 sm:text-right">
        <span className="block text-sm font-semibold text-brand">{place}</span>
        <span className="block text-xs text-muted-ink">{period}</span>
      </span>
      {details.length ? (
        // stretches over the closed row, so the whole row is the tap target
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${title}: ${open ? 'hide' : 'show'} details`}
          className="absolute inset-x-0 top-0 flex h-24 cursor-pointer items-center justify-end sm:hidden"
        >
          <ChevronDown aria-hidden="true" className={`size-5 text-brand transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      ) : null}
    </motion.li>
  );
};

/** Experience and education, with the whole tech stack on a tile board underneath. */
export const Journey = () => (
  <section id="journey" className="scroll-mt-9 py-16 sm:scroll-mt-1 sm:py-24 md:-scroll-mt-4 md:py-32">
    <Container>
      <SectionHeader
        title="Discover my journey"
        intro="From my first diploma to client projects and AI engineering, my path blends formal study with hands-on work."
      />
      <ol className="mt-6 sm:mt-10">
        {milestones.map((m, i) => (
          <Milestone key={m.title} {...m} index={i} />
        ))}
      </ol>

      <div id="stack" className="mt-16 scroll-mt-24 sm:mt-24 md:mt-32">
        <SectionHeader
          title="My tech stack"
          intro={`${toolCount} languages, frameworks and tools I build with, from AI and data to mobile, backend and automation.`}
        />
        <div className="mt-8 sm:mt-4">
          <TechStack />
        </div>
      </div>
    </Container>
  </section>
);
