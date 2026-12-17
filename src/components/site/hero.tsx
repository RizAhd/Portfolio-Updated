import { motion } from 'framer-motion';
import { ArrowDownRight, Bot, BrainCircuit, CodeXml, Download, MessagesSquare, Smartphone, Workflow, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { OrbitCardsHero, type OrbitPanel } from '@/components/ui/orbit-cards-hero';
import { certifications, profile, projects, techGroups } from '@/data/portfolio';
import { Logo } from './logo';
import { EASE } from './motion';

const SIZE = 'text-[clamp(3.5rem,min(15vw,12svh),6.5rem)]';

/**
 * Each headline line rises out of its own mask. The mask is a full 1em tall so round
 * letters keep their overshoot (a shorter one shaved the bottoms of S, O and G);
 * lines after the first tuck up into the empty space above the caps instead.
 */
const Line = ({ children, delay, first = false }: { children: ReactNode; delay: number; first?: boolean }) => (
  <span
    className={`block overflow-hidden font-display-caps font-bold ${SIZE} ${first ? '' : '-mt-[0.07em] lg:mt-0'}`}
    style={{ lineHeight: 1 }}
  >
    <motion.span
      className="block"
      initial={{ y: '105%' }}
      animate={{ y: '0%' }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  </span>
);

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const toolIcon = (name: string) => techGroups.flatMap((g) => g.tools).find((t) => t.name === name)?.icon;

const card = (Icon: LucideIcon, title: string, note: string) => (
  <>
    <span className="mark">
      <Icon />
    </span>
    <b>{title}</b>
    <small>{note}</small>
  </>
);
const logo = (name: string) => <img src={toolIcon(name)} alt="" />;

const text = { arc: 31, height: 78 };
const tile = { arc: 22, height: 78, kind: 'logo' as const };
const mark = { arc: 20, height: 78, kind: 'brand' as const, content: <Logo className="centre" /> };

const ring: Omit<OrbitPanel, 'angle' | 'y'>[] = [
  { ...text, content: card(BrainCircuit, 'AI & ML', 'RAG, NLP, prediction') },
  { ...tile, content: logo('Python') },
  { ...text, content: card(CodeXml, 'Full-stack', 'React, Node.js, Java') },
  { ...tile, content: logo('React') },
  { ...text, content: card(Workflow, 'Automation', 'n8n, Zapier, Make') },
  mark,
  { ...text, content: card(Smartphone, 'Mobile', 'React Native, Kotlin') },
  { ...tile, content: logo('TypeScript') },
  { ...text, content: card(Bot, 'Chatbots', 'Grounded in your data') },
  { ...tile, content: logo('n8n') },
  { ...text, content: card(MessagesSquare, 'Real-time', 'WebSockets, voice') },
  mark,
];

/** Space the cards evenly round the ring, with a slight up-and-down stagger. */
const gap = (360 - ring.reduce((sum, p) => sum + p.arc, 0)) / ring.length;
const panels: OrbitPanel[] = ring.map((panel, i) => ({
  ...panel,
  angle: ring.slice(0, i).reduce((sum, p) => sum + p.arc + gap, 0) + (panel.arc - ring[0].arc) / 2,
  y: i % 2 ? 9 : -9,
}));

export const Hero = () => (
  <OrbitCardsHero
    id="home"
    figure={{ src: profile.photos.hero, alt: `Illustrated portrait of ${profile.name}` }}
    panels={panels}
    leftCard={
      <>
        <span className="relative flex size-3">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-3 rounded-full bg-emerald-500" />
        </span>
        <h2>{profile.status}</h2>
        <p>Open to new projects and roles.</p>
      </>
    }
    rightCard={
      <>
        <span className="flex -space-x-2" aria-hidden="true">
          {['Python', 'React', 'TypeScript'].map((name) => (
            <span key={name} className="grid size-8 place-items-center rounded-full border border-line bg-white p-1.5">
              <img src={toolIcon(name)} alt="" className="size-full object-contain" />
            </span>
          ))}
        </span>
        <h2>{projects.length} projects built</h2>
        <p>Web, mobile, desktop and AI.</p>
      </>
    }
    badge={{ text: 'SOFTWARE • AI • MOBILE • AUTOMATION •', hub: <Logo className="size-full" /> }}
    leftNote={
      <>
        {certifications.length} certificates
        <br />
        in AI and cloud.
      </>
    }
    rightNote={
      <>
        Based in Colombo,
        <br />
        Sri Lanka.
      </>
    }
  >
    <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pt-[5.5rem] pb-4 text-center sm:pt-24 sm:pb-6">
      <motion.p {...fade(0.1)} className="font-display-caps text-xl font-semibold text-ink sm:text-2xl">
        {profile.name}
      </motion.p>

      <h1 className="mt-2 text-ink sm:mt-3 lg:flex lg:gap-[0.22em] lg:text-[min(12svh,6.5rem)]" aria-label={`${profile.name}, Software and AI Engineer`}>
        {/* two lines on phones and tablets, one on desktop */}
        <Line delay={0.2} first>
          Software <span className="text-transparent [-webkit-text-stroke:2px_var(--ink)]">+</span>{' '}
          <span className="text-brand">AI</span>
        </Line>
        <Line delay={0.32}>Engineer</Line>
      </h1>

      <motion.p {...fade(0.6)} className="mt-3 max-w-md text-[15px] leading-normal text-balance max-[379px]:text-sm text-ink-soft sm:mt-4 sm:text-lg lg:max-w-none">
        I build scalable, data-driven applications and intelligent AI products, from idea to production.
      </motion.p>

      <motion.div {...fade(0.75)} className="mt-5 flex flex-wrap justify-center gap-2 max-[379px]:mt-4 sm:mt-6 sm:gap-3">
        <a
          href="#projects"
          className="inline-flex h-11 items-center gap-2 rounded-full whitespace-nowrap max-[379px]:gap-1.5 max-[379px]:px-3 max-[379px]:text-[13px] sm:h-12 bg-inverse px-5 text-sm font-medium sm:px-6 text-inverse-ink transition-transform hover:-translate-y-0.5"
        >
          View my work
          <ArrowDownRight className="size-4" />
        </a>
        <a
          href="/Riflan_Mohamed_CV_AI_Engineer.pdf"
          download="Riflan_Mohamed_CV_AI_Engineer.pdf"
          className="inline-flex h-11 items-center gap-2 rounded-full whitespace-nowrap max-[379px]:gap-1.5 max-[379px]:px-3 max-[379px]:text-[13px] sm:h-12 border border-ink/20 bg-page px-5 text-sm font-medium sm:px-6 text-ink transition-colors hover:border-brand hover:text-brand"
        >
          <Download className="size-4" />
          Download CV
        </a>
      </motion.div>
    </div>
  </OrbitCardsHero>
);
