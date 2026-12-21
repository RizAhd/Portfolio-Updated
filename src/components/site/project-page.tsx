import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { GithubIcon, WhatsappIcon } from '@/components/brand-icons';
import { caseStudies, caseStudyBySlug, shot, type CaseStudy } from '@/data/case-studies';
import { contact, profile, techGroups } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { Container, Reveal, SwipeHint } from './primitives';
import { SWIPE_ITEM, SWIPE_ROW } from './swipe';
import { EASE } from './motion';

type Shot = CaseStudy['screenshots'][number];

/** Sets the tab title and meta description while the page is open. */
const useDocumentMeta = (title: string, description: string) => {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const before = { title: document.title, description: meta?.content ?? '' };
    document.title = title;
    meta?.setAttribute('content', description);
    return () => {
      document.title = before.title;
      meta?.setAttribute('content', before.description);
    };
  }, [title, description]);
};

/** Logo for a stack item such as "Next.js 16", matched on the longest tool name it starts with. */
const tools = techGroups.flatMap((g) => g.tools).sort((a, b) => b.name.length - a.name.length);
const toolFor = (item: string) => {
  const name = item.toLowerCase();
  return tools.find((t) => t.icon && (name === t.name.toLowerCase() || name.startsWith(`${t.name.toLowerCase()} `)));
};

const host = (url?: string) => (url ? new URL(url).host + new URL(url).pathname.replace(/\/$/, '') : '');

export default function ProjectPage({ slug }: { slug: string }) {
  const study = caseStudyBySlug(slug);
  if (!study) return <NotFound />;
  return <CaseStudyView key={study.slug} study={study} />;
}

const CaseStudyView = ({ study }: { study: CaseStudy }) => {
  useDocumentMeta(`${study.title} | Case study | ${profile.name}`, study.summary);
  const [open, setOpen] = useState<number | null>(null);

  const desktop = study.screenshots.filter((s) => s.kind === 'desktop');
  const mobile = study.screenshots.filter((s) => s.kind === 'mobile');
  const [cover, ...screens] = desktop;
  const gallery = [...desktop, ...mobile];
  const show = (s: Shot) => setOpen(gallery.indexOf(s));

  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <main className="relative z-10 overflow-x-clip">
      {/* ── intro ─────────────────────────────── */}
      <header className="pt-28 sm:pt-36">
        <Container>
          <motion.a
            href="/#projects"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-brand"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            All projects
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
          >
            <p className="mt-8 flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded-full border border-brand px-3 py-0.5 text-brand">{study.category}</span>
              <span className="text-muted-ink">Case study · {study.year}</span>
            </p>
            <h1 className="mt-4 font-display-caps text-[clamp(3rem,9vw,7rem)] leading-[0.95] font-bold text-ink">
              {study.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{study.summary}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              {study.url ? (
                <a
                  href={study.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-inverse px-6 text-sm font-medium text-inverse-ink transition-transform hover:-translate-y-0.5"
                >
                  Visit live site
                  <ArrowUpRight className="size-4" />
                </a>
              ) : null}
              {study.repo ? (
                <a
                  href={study.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/20 px-6 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  <GithubIcon className="size-4" />
                  View code
                </a>
              ) : null}
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 sm:mt-12 lg:grid-cols-4"
          >
            {[
              ['Client', study.client],
              ['My role', study.role],
              ['Year', study.year],
              ['Live at', host(study.url) || 'Private'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs tracking-wide text-muted-ink uppercase">{label}</dt>
                <dd className="mt-1 text-[15px] font-medium text-ink">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </Container>
      </header>

      {/* ── cover ─────────────────────────────── */}
      {cover ? (
        <Container className="mt-10 max-w-[1280px] sm:mt-14">
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: EASE }}
          >
            <button type="button" onClick={() => show(cover)} className="block w-full cursor-zoom-in text-left">
              <BrowserFrame src={shot(study, cover.file)} alt={cover.caption} url={host(study.url)} eager />
            </button>
            {mobile[0] ? (
              <button
                type="button"
                onClick={() => show(mobile[0])}
                className="absolute -right-2 -bottom-10 hidden w-[19%] cursor-zoom-in lg:block xl:-right-8"
                aria-label={`Open ${mobile[0].caption}`}
              >
                <PhoneFrame src={shot(study, mobile[0].file)} alt={mobile[0].caption} />
              </button>
            ) : null}
          </motion.div>
        </Container>
      ) : null}

      {/* ── numbers ───────────────────────────── */}
      {study.metrics.length ? (
        <Container className="mt-16 sm:mt-24">
          <Reveal>
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
              {study.metrics.map((m) => (
                <li key={m.label} className="bg-page p-5 max-sm:last:odd:col-span-2 sm:p-7">
                  <p className="font-display-caps text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-bold text-brand">{m.value}</p>
                  <p className="mt-2 text-sm text-ink-soft">{m.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      ) : null}

      {/* ── overview ──────────────────────────── */}
      <Section label="Overview" title="The project">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-4 text-[15px] leading-relaxed text-ink-soft sm:text-base">
            {study.overview.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          {study.services.length ? (
            <div className="rounded-3xl bg-soft p-6 sm:p-8">
              <h3 className="font-display-caps text-2xl font-semibold text-ink">What {study.client} offers</h3>
              <ul className="mt-5 space-y-3">
                {study.services.map((s) => (
                  <li key={s} className="flex gap-3 text-[15px] text-ink-soft">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Section>

      {/* ── my work ───────────────────────────── */}
      <Section label="My work" title="What I did">
        <ol className="grid gap-x-12 sm:grid-cols-2">
          {study.whatIDid.map((item, i) => (
            <li key={item} className="flex gap-4 border-t border-line py-4 text-[15px] leading-relaxed text-ink">
              <span className="font-display-caps text-lg leading-6 text-brand">{String(i + 1).padStart(2, '0')}</span>
              {item}
            </li>
          ))}
        </ol>
      </Section>

      {/* ── features ──────────────────────────── */}
      <Section label="Features" title="What it does">
        <SwipeHint>Swipe through {study.features.length} features</SwipeHint>
        <ul className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3', SWIPE_ROW)}>
          {study.features.map((f) => (
            <li key={f.title} className={cn('rounded-2xl border border-line p-6', SWIPE_ITEM)}>
              <h3 className="font-display-caps text-xl font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── stack ─────────────────────────────── */}
      <Section label="Tech stack" title="Built with">
        <div className="divide-y divide-line border-y border-line">
          {study.stack.map((g) => (
            <div key={g.group} className="grid gap-3 py-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <h3 className="text-sm font-medium text-muted-ink">{g.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => {
                  const tool = toolFor(item);
                  return (
                    <li key={item} className="inline-flex items-center gap-2 rounded-full border border-line bg-page px-3.5 py-1.5 text-sm text-ink">
                      {tool?.icon ? (
                        <img src={tool.icon} alt="" loading="lazy" className={cn('size-4 object-contain', tool.dark && 'dark:invert')} />
                      ) : null}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ── architecture ──────────────────────── */}
      <Container className="mt-20 sm:mt-28">
        <Reveal>
          <div className="rounded-3xl bg-panel p-6 text-panel-ink sm:p-10 lg:p-14">
            <p className="text-sm font-medium text-[#8fa6ff]">Architecture</p>
            <h2 className="mt-2 font-display-caps text-[clamp(2.25rem,5vw,3.5rem)] font-semibold">How it is built</h2>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-panel-ink/75 sm:text-base">{study.architecture.summary}</p>

            <ol
              className="mt-10 grid gap-3 lg:gap-0"
              style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${study.architecture.flow.length > 5 ? 9.5 : 11}rem), 1fr))` }}
              aria-label="How a page gets from the code to the visitor"
            >
              {study.architecture.flow.map((f, i) => (
                <li key={f.step} className="relative flex gap-4 lg:flex-col lg:gap-0 lg:pr-6">
                  {/* connector */}
                  {i < study.architecture.flow.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-10 bottom-[-0.75rem] left-5 w-px bg-white/15 lg:top-5 lg:right-0 lg:bottom-auto lg:left-10 lg:h-px lg:w-auto"
                    />
                  ) : null}
                  <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-brand font-display-caps text-lg text-white">
                    {i + 1}
                  </span>
                  <div className="pb-4 lg:pt-5 lg:pb-0">
                    <h3 className="font-display-caps text-xl font-semibold">{f.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-panel-ink/70">{f.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            {study.architecture.structure.length ? (
              <div className="mt-12">
                <h3 className="font-display-caps text-2xl font-semibold">Site map</h3>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10" data-lenis-prevent>
                  <table className="w-full min-w-[34rem] text-left text-sm">
                    <thead className="bg-white/5 text-panel-ink/60">
                      <tr>
                        <th className="px-4 py-3 font-medium">Page</th>
                        <th className="px-4 py-3 font-medium">What it is</th>
                        <th className="px-4 py-3 text-right font-medium">Pages</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {study.architecture.structure.map((r) => (
                        <tr key={r.path}>
                          <td className="px-4 py-3 font-mono text-[13px] whitespace-nowrap text-[#8fa6ff]">{r.path}</td>
                          <td className="px-4 py-3 text-panel-ink/80">{r.purpose}</td>
                          <td className="px-4 py-3 text-right text-panel-ink/80 tabular-nums">{r.count ?? '–'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}
          </div>
        </Reveal>
      </Container>

      {/* ── screens ───────────────────────────── */}
      {screens.length || mobile.length ? (
        <Section label="Screens" title="A closer look">
          {screens.length ? (
            <>
              <SwipeHint>Swipe through {screens.length} screens</SwipeHint>
              <ul className={cn('grid gap-6 sm:grid-cols-2 sm:gap-8', SWIPE_ROW)}>
                {screens.map((s) => (
                  <li key={s.file} className={SWIPE_ITEM}>
                    <Reveal y={20}>
                      <button type="button" onClick={() => show(s)} className="group block w-full cursor-zoom-in text-left">
                        <BrowserFrame src={shot(study, s.file)} alt={s.caption} url={host(study.url)} />
                        <span className="mt-3 block text-sm text-ink-soft group-hover:text-ink">{s.caption}</span>
                      </button>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          {mobile.length ? (
            <div className="mt-14 rounded-3xl bg-soft px-5 py-10 sm:px-10">
              <h3 className="text-center font-display-caps text-2xl font-semibold text-ink">On a phone</h3>
              <ul className="mt-8 flex justify-center gap-4 sm:gap-10">
                {mobile.map((s) => (
                  <li key={s.file} className="w-[31%] max-w-[15rem]">
                    <button type="button" onClick={() => show(s)} className="group block w-full cursor-zoom-in">
                      <PhoneFrame src={shot(study, s.file)} alt={s.caption} />
                      <span className="mt-3 block text-center text-xs text-ink-soft group-hover:text-ink sm:text-sm">{s.caption}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Section>
      ) : null}

      {/* ── next / contact ────────────────────── */}
      <Container className="mt-20 mb-20 grid gap-5 sm:mt-28 sm:mb-28 lg:grid-cols-[1.3fr_1fr]">
        {next && next !== study ? (
          <a
            href={`/projects/${next.slug}`}
            className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl bg-panel p-7 text-panel-ink sm:p-10"
          >
            {next.screenshots[0] ? (
              <img
                src={shot(next, next.screenshots[0].file)}
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-10 size-full object-cover object-top opacity-40 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-55"
              />
            ) : null}
            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
            <span className="text-sm text-white/70">Next case study</span>
            <span className="mt-1 flex items-center justify-between gap-4 font-display-caps text-[clamp(2rem,4vw,3rem)] font-bold text-white">
              {next.title}
              <ArrowRight className="size-8 shrink-0 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        ) : null}
        <div className="flex flex-col justify-between gap-8 rounded-3xl bg-brand p-7 text-brand-ink sm:p-10">
          <div>
            <h2 className="font-display-caps text-[clamp(2rem,4vw,3rem)] leading-none font-bold">Need something like this?</h2>
            <p className="mt-3 text-[15px] opacity-85">Tell me about your business and what you need built.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/#contact" className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-ink px-5 text-sm font-medium text-brand">
              Start a project
              <ArrowRight className="size-4" />
            </a>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-current/40 px-5 text-sm font-medium"
            >
              <WhatsappIcon className="size-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </Container>

      <Lightbox
        shots={gallery}
        index={open}
        study={study}
        onChange={setOpen}
      />
    </main>
  );
};

const Section = ({ label, title, children }: { label: string; title: string; children: ReactNode }) => (
  <section className="mt-20 sm:mt-28">
    <Container>
      <Reveal>
        <p className="text-sm font-medium text-brand">{label}</p>
        <h2 className="mt-2 mb-8 font-display-caps text-[clamp(2.25rem,5vw,3.5rem)] font-semibold text-ink sm:mb-10">{title}</h2>
      </Reveal>
      {children}
    </Container>
  </section>
);

const BrowserFrame = ({ src, alt, url, eager = false }: { src: string; alt: string; url: string; eager?: boolean }) => (
  <figure className="overflow-hidden rounded-xl border border-line bg-soft shadow-2xl shadow-black/10 sm:rounded-2xl">
    <div className="flex items-center gap-3 border-b border-line px-3 py-2 sm:px-4 sm:py-2.5">
      <span className="flex gap-1.5" aria-hidden="true">
        <i className="size-2.5 rounded-full bg-[#ff5f57]" />
        <i className="size-2.5 rounded-full bg-[#febc2e]" />
        <i className="size-2.5 rounded-full bg-[#28c840]" />
      </span>
      <span className="mx-auto truncate rounded-full bg-page px-4 py-0.5 text-[11px] text-muted-ink sm:text-xs">{url}</span>
      <span className="w-[42px]" aria-hidden="true" />
    </div>
    <img
      src={src}
      alt={alt}
      width={1440}
      height={900}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      className="block aspect-[16/10] w-full bg-page object-cover object-top"
    />
  </figure>
);

const PhoneFrame = ({ src, alt }: { src: string; alt: string }) => (
  <figure className="rounded-[1.6rem] bg-[#151413] p-[5px] shadow-2xl shadow-black/25 sm:rounded-[2.2rem] sm:p-2">
    <img
      src={src}
      alt={alt}
      width={780}
      height={1688}
      loading="lazy"
      className="block aspect-[390/844] w-full rounded-[1.3rem] bg-page object-cover object-top sm:rounded-[1.7rem]"
    />
  </figure>
);

const Lightbox = ({
  shots,
  index,
  study,
  onChange,
}: {
  shots: Shot[];
  index: number | null;
  study: CaseStudy;
  onChange: (i: number | null) => void;
}) => {
  const step = useCallback(
    (d: number) => index !== null && onChange((index + d + shots.length) % shots.length),
    [index, onChange, shots.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, onChange, step]);

  const current = index === null ? null : shots[index];

  return (
    <AnimatePresence>
      {current ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChange(null)}
          data-lenis-prevent
        >
          <motion.img
            key={current.file}
            src={shot(study, current.file)}
            alt={current.caption}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'max-h-[82svh] rounded-xl object-contain shadow-2xl',
              current.kind === 'mobile' ? 'w-auto' : 'w-full max-w-6xl',
            )}
          />
          <p className="mt-4 text-center text-sm text-white/85">
            {current.caption} <span className="text-white/50">· {index! + 1} / {shots.length}</span>
          </p>
          {shots.length > 1 ? (
            <>
              <LightboxButton side="left" label="Previous screen" onClick={() => step(-1)}>
                <ChevronLeft className="size-6" />
              </LightboxButton>
              <LightboxButton side="right" label="Next screen" onClick={() => step(1)}>
                <ChevronRight className="size-6" />
              </LightboxButton>
            </>
          ) : null}
          <button
            type="button"
            onClick={() => onChange(null)}
            autoFocus
            aria-label="Close"
            className="absolute top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-[#303030] shadow-lg"
          >
            <X className="size-5" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

const LightboxButton = ({
  side,
  label,
  onClick,
  children,
}: {
  side: 'left' | 'right';
  label: string;
  onClick: () => void;
  children: ReactNode;
}) => (
  <button
    type="button"
    aria-label={label}
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    className={cn(
      'absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30',
      side === 'left' ? 'left-3 sm:left-6' : 'right-3 sm:right-6',
    )}
  >
    {children}
  </button>
);

const NotFound = () => {
  useDocumentMeta(`Project not found | ${profile.name}`, 'This project page does not exist.');
  return (
    <main className="relative z-10 grid min-h-svh place-items-center px-5 text-center">
      <div>
        <p className="font-display-caps text-8xl font-bold text-brand">404</p>
        <h1 className="mt-4 font-display-caps text-4xl font-semibold text-ink">This project page does not exist</h1>
        <a href="/#projects" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-inverse px-6 text-sm font-medium text-inverse-ink">
          <ArrowLeft className="size-4" />
          See all projects
        </a>
      </div>
    </main>
  );
};
