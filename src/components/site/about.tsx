import { motion } from 'framer-motion';
import { certifications, contact, languages, profile, projects, skillGroups } from '@/data/portfolio';
import { Container, CountUp, PillLink, Reveal, SectionHeader } from './primitives';
import { EASE } from './motion';

const programmingLanguages = skillGroups.find((g) => g.category === 'Programming Languages')?.items.length ?? 0;

const stats = [
  { value: projects.length, label: 'Projects Built' },
  { value: certifications.length, label: 'Certificates' },
  { value: programmingLanguages, label: 'Languages I Code In', suffix: '' },
];

/** Right half only: on desktop the pinned portrait card occupies the left half. */
export const About = () => (
  <section id="about" className="scroll-mt-9 py-16 sm:scroll-mt-1 sm:py-24 md:-scroll-mt-4 md:py-32">
    <Container>
      {/* phones and tablets: the pinned card only exists on desktop */}
      <Reveal className="mx-auto mb-8 w-[min(48vw,20rem)] sm:mb-14 lg:hidden">
        <div className="aspect-[5/7] overflow-hidden rounded-2xl bg-soft shadow-2xl shadow-black/10">
          <img
            src={profile.photos.about}
            alt={`Illustration of ${profile.name} working on a laptop`}
            loading="lazy"
            className="size-full object-cover"
            width={1000}
            height={1400}
          />
        </div>
      </Reveal>
      <div className="lg:ml-auto lg:w-1/2 lg:pl-8">
        <SectionHeader
          title="About me"
          intro="Hi, I'm Riflan, a software engineer and AI engineer based in Colombo, with over a year of freelance experience shipping web and mobile apps for clients."
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
            Right now I'm an AI Engineer at Innov8Smart (remote), building AI agents and automation for a live event
            management platform. I work with React, Next.js and React Native on the front, Node.js, TypeScript and Python
            behind it, and Docker, GitHub Actions and Linux to ship it.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 grid max-w-md grid-cols-3 gap-4 sm:mt-10 sm:gap-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display-caps text-[clamp(3rem,6vw,3.75rem)] font-semibold text-brand">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">{stat.label}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.2} className="mt-8 grid max-w-md gap-4 text-sm sm:mt-10 sm:grid-cols-2 sm:gap-6">
          <div>
            <p className="font-semibold text-ink">Email :</p>
            <a href={`mailto:${contact.email}`} className="mt-1 block break-all text-ink-soft hover:text-brand">
              {contact.email}
            </a>
          </div>
          <div>
            <p className="font-semibold text-ink">LinkedIn :</p>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="mt-1 block text-ink-soft hover:text-brand">
              linkedin.com/in/riflan
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.25} className="mt-8 max-w-md sm:mt-10">
          <div className="flex items-center gap-3 text-sm text-ink-soft">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            {profile.status}
          </div>
          <p className="mt-6 text-sm font-semibold text-ink">Languages I speak :</p>
          <ul className="mt-3 space-y-4">
            {languages.map((lang, i) => (
              <li key={lang.name}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-ink">{lang.name}</span>
                  <span className="text-muted-ink">{lang.level}</span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
                  <motion.div
                    className="h-full rounded-full bg-brand"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 + i * 0.12, ease: EASE }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.3} className="mt-12 max-sm:hidden">
          <PillLink href="/Riflan_Mohamed_CV_AI_Engineer.pdf" download="Riflan_Mohamed_CV_AI_Engineer.pdf">
            Download CV
          </PillLink>
        </Reveal>
      </div>
    </Container>
  </section>
);
