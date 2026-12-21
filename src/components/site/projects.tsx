import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState, type PointerEvent } from 'react';
import { GithubIcon } from '@/components/brand-icons';
import { projects, type Project } from '@/data/portfolio';
import { Container, PillButton, Reveal, SectionHeader, SwipeHint } from './primitives';
import { SWIPE_ITEM, SWIPE_ROW } from './swipe';
import { EASE } from './motion';

const featured = projects.filter((p) => p.featured);
/** Work with its own case-study page, shown as screenshot cards. */
const studies = projects.filter((p) => p.slug && p.cover && !p.featured);
const rest = projects.filter((p) => !p.featured && !studies.includes(p));

/** Each featured card gets its own colour field in place of a cover photo. */
const ART = [
  { base: '#0b0a14', a: '#6d4bff', b: '#ff5f8f', c: '#1b6bff' },
  { base: '#0c120c', a: '#2fbf71', b: '#f2a541', c: '#0f6b4a' },
  { base: '#08111a', a: '#18c6e8', b: '#3a5bff', c: '#9b5cff' },
  { base: '#120b0d', a: '#ff6b6b', b: '#14b8a6', c: '#7c2d12' },
  { base: '#0a0d1c', a: '#1f45e6', b: '#f2a541', c: '#6d4bff' },
];

/** Where a card leads: its case study, else the live site, else the code. Private work has no link. */
const linkOf = (p: Project) => (p.slug ? `/projects/${p.slug}` : (p.live ?? p.repo));
const linkProps = (p: Project) => ({
  href: linkOf(p),
  ...(linkOf(p) && !p.slug ? { target: '_blank', rel: 'noreferrer' } : {}),
});

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="projects" className="scroll-mt-9 py-16 sm:scroll-mt-1 sm:py-24 md:-scroll-mt-4 md:py-32">
      <Container>
        <SectionHeader
          title="Featured projects"
          intro="These selected projects show how I blend engineering with AI, solving real problems with clean, reliable software."
        />

        <SwipeHint className="mt-8">Swipe through {featured.length} featured projects</SwipeHint>
        <div className={`sm:mt-12 ${SWIPE_ROW}`}>
          {featured.map((project, i) => (
            <FeaturedCard key={project.no} project={project} index={i} />
          ))}
        </div>

        {studies.length ? (
          <div className="mt-14 sm:mt-16">
            <Reveal className="flex flex-wrap items-end justify-between gap-3">
              <h3 className="font-display-caps text-[clamp(2rem,4vw,2.75rem)] font-semibold text-ink">Live client work</h3>
              <p className="text-sm text-muted-ink">Open a site for the full case study</p>
            </Reveal>
            <SwipeHint className="mt-5">Swipe through {studies.length} sites</SwipeHint>
            <ul className={`grid gap-5 sm:mt-8 sm:grid-cols-2 ${SWIPE_ROW}`}>
              {studies.map((project, i) => (
                <StudyCard key={project.no} project={project} index={i} />
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-10 flex justify-center sm:mt-12">
          <PillButton onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} aria-controls="all-projects">
            {showAll ? 'Show fewer projects' : 'Browse all projects'}
          </PillButton>
        </div>

        <AnimatePresence initial={false}>
          {showAll ? (
            <motion.div
              id="all-projects"
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <ul className={`grid gap-5 pt-8 sm:grid-cols-2 sm:pt-12 ${SWIPE_ROW}`}>
                {rest.map((project) => (
                  <ProjectTile key={project.no} project={project} />
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Container>
    </section>
  );
};

/**
 * Split card: copy on a soft panel, artwork on the other side (alternating),
 * stacking as you scroll. A round arrow trails the cursor over the artwork.
 */
const FeaturedCard = ({ project, index }: { project: Project; index: number }) => {
  const art = ART[index % ART.length];
  const flip = index % 2 === 1;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const ax = useSpring(mx, { stiffness: 180, damping: 20, mass: 0.6 });
  const ay = useSpring(my, { stiffness: 180, damping: 20, mass: 0.6 });
  const track = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className={`sm:mb-8 md:mb-12 lg:sticky ${SWIPE_ITEM}`} style={{ top: `${88 + index * 18}px` }}>
      <motion.a
        {...linkProps(project)}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
        className="group grid overflow-hidden rounded-3xl max-sm:h-full max-sm:grid-rows-[auto_1fr] border border-line bg-soft shadow-xl shadow-black/10 lg:h-[min(30rem,72svh)] lg:grid-cols-2"
      >
        {/* artwork */}
        <div
          aria-hidden="true"
          onPointerMove={track}
          onPointerLeave={reset}
          className={`relative isolate h-32 overflow-hidden sm:h-56 lg:h-full ${flip ? 'lg:order-2' : ''}`}
          style={{ backgroundColor: art.base }}
        >
          <div className="absolute top-[-20%] left-[-10%] size-[75%] rounded-full opacity-70 blur-[80px]" style={{ background: art.a }} />
          <div className="absolute right-[-10%] bottom-[-25%] size-[70%] rounded-full opacity-60 blur-[90px]" style={{ background: art.b }} />
          <div className="absolute top-[35%] left-[30%] size-[45%] rounded-full opacity-50 blur-[70px]" style={{ background: art.c }} />
          <div className="absolute inset-0 bg-black/25" />
          <span className="absolute inset-0 grid place-items-center font-display-caps text-[clamp(6rem,22vw,17rem)] leading-none font-bold text-transparent select-none [-webkit-text-stroke:2px_rgb(255_255_255/0.35)]">
            {project.no}
          </span>
          <span className="absolute top-5 left-5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs text-white backdrop-blur">
            {project.tag}
          </span>
          {linkOf(project) ? (
            <motion.span
              style={{ x: ax, y: ay }}
              className="pointer-events-none absolute top-1/2 left-1/2 -mt-7 -ml-7 hidden size-14 place-items-center rounded-full bg-brand text-brand-ink opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 md:grid"
            >
              <ArrowUpRight className="size-6" />
            </motion.span>
          ) : null}
        </div>

        {/* copy */}
        <div className="flex flex-col p-6 sm:justify-center sm:p-10">
          <span className="font-display-caps text-sm text-muted-ink">
            Project {project.no} / {String(projects.length).padStart(2, '0')}
          </span>
          <h3 className="mt-3 font-display-caps text-[clamp(2.1rem,4vw,3.25rem)] font-bold text-ink">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:mt-4 sm:text-[15px]">{project.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-full border border-line bg-page px-3 py-1 text-xs text-ink-soft max-sm:nth-[n+6]:hidden">
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6 sm:mt-0 sm:pt-8">
            {linkOf(project) ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-inverse px-5 py-2.5 text-sm font-medium text-inverse-ink transition-transform group-hover:-translate-y-0.5">
                {project.slug || project.live ? null : <GithubIcon className="size-4" />}
                {project.slug ? 'View case study' : project.live ? 'Visit live site' : 'View on GitHub'}
                <ArrowUpRight className="size-4" />
              </span>
            ) : null}
            {project.note ? <span className="text-sm font-medium text-brand">{project.note}</span> : null}
          </div>
        </div>
      </motion.a>
    </div>
  );
};

const ProjectTile = ({ project }: { project: Project }) => (
  <motion.li
    className={SWIPE_ITEM}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, ease: EASE }}
  >
    <a
      {...linkProps(project)}
      className="group flex h-full flex-col rounded-2xl bg-soft p-6 transition-colors hover:bg-line/60"
    >
      <div className="flex items-center justify-between">
        <span className="font-display-caps text-sm text-muted-ink">{project.no}</span>
        <span className="rounded-full border border-brand px-3 py-0.5 text-xs text-brand">{project.tag}</span>
      </div>
      <h3 className="mt-4 flex items-start justify-between gap-3 font-display-caps text-2xl font-semibold text-ink">
        {project.title}
        {linkOf(project) ? (
          <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-muted-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
        ) : null}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{project.description}</p>
      {project.note ? <p className="mt-3 text-sm font-medium text-brand">{project.note}</p> : null}
      <p className="mt-auto pt-5 text-xs text-muted-ink">{project.stack.join(' · ')}</p>
    </a>
  </motion.li>
);

/** Screenshot card for a project with its own case-study page. */
const StudyCard = ({ project, index }: { project: Project; index: number }) => (
  <motion.li
    className={SWIPE_ITEM}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: EASE }}
  >
    <a href={`/projects/${project.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-soft">
      <div className="relative overflow-hidden border-b border-line">
        <img
          src={project.cover}
          alt={`${project.title} home page`}
          width={1440}
          height={900}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-page/90 px-3 py-1 text-xs text-ink backdrop-blur">{project.tag}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h4 className="flex items-start justify-between gap-3 font-display-caps text-[1.75rem] leading-tight font-semibold text-ink">
          {project.title}
          <ArrowRight className="mt-1 size-5 shrink-0 text-muted-ink transition-transform group-hover:translate-x-1 group-hover:text-brand" />
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.description}</p>
        <p className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-5 text-xs text-muted-ink">
          <span className="font-medium text-brand">View case study</span>
          {project.live ? <span>{new URL(project.live).host}</span> : null}
        </p>
      </div>
    </a>
  </motion.li>
);
