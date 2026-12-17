import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { profile } from '@/data/portfolio';
import { Logo } from './logo';
import { EASE } from './motion';
import { Container } from './primitives';

const face = 'absolute inset-0 overflow-hidden rounded-2xl bg-soft shadow-2xl shadow-black/15 [backface-visibility:hidden]';

/** The front of the card, seen beside "What I can do for you". */
const NameCard = () => (
  <div className="relative flex size-full flex-col justify-between overflow-hidden bg-brand p-7 text-brand-ink">
    <Logo aria-hidden="true" className="absolute -right-10 -bottom-8 h-[78%] opacity-15" />
    <div className="relative flex items-center justify-between text-xs font-medium">
      <span className="flex items-center gap-2">
        <span className="size-2 rounded-full bg-brand-ink" />
        {profile.status}
      </span>
      <span>{profile.year}</span>
    </div>
    <div className="relative">
      <Logo aria-hidden="true" className="h-20 w-auto" />
      <p className="mt-6 font-display-caps text-3xl font-semibold">{profile.name}</p>
      <p className="mt-1 text-sm opacity-85">Software Engineer & AI Engineer</p>
    </div>
    <ul className="relative flex flex-wrap gap-1.5 text-[11px]">
      {['Python', 'React', 'AI / ML', 'Automation'].map((t) => (
        <li key={t} className="rounded-full border border-current/30 px-2.5 py-1">
          {t}
        </li>
      ))}
    </ul>
  </div>
);

/**
 * Desktop only: a card stays pinned in the left-hand column while "What I can do for you"
 * and "About me" scroll past on the right, turning over from the name card to a picture between the two.
 */
export const PortraitStage = ({ children }: { children: ReactNode }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  /** scroll positions where the turn starts and ends */
  const [turn, setTurn] = useState([1000, 1500]);
  const { scrollY } = useScroll();
  const rotateY = useTransform(scrollY, turn, [0, 180], { clamp: true });
  const rotateZ = useTransform(scrollY, turn, [3, -3], { clamp: true });

  useEffect(() => {
    const about = stageRef.current?.querySelector('#about');
    if (!about) return;
    const ro = new ResizeObserver(() => {
      const top = about.getBoundingClientRect().top + window.scrollY;
      const vh = window.innerHeight;
      setTurn([top - vh * 0.85, top - vh * 0.25]);
    });
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={stageRef} className="relative">
      {children}
      <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
        <Container className="h-full py-32">
          <div className="flex h-full w-1/2 justify-center pr-8 [--card:clamp(18rem,27vw,23rem)]">
            <motion.div
              className="sticky top-[max(6rem,calc(50vh-var(--card)*0.7))] h-fit w-[var(--card)]"
              style={{ rotateZ, perspective: 1400 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <motion.div className="relative aspect-[5/7]" style={{ rotateY, transformStyle: 'preserve-3d' }}>
                <div className={face}>
                  <NameCard />
                </div>
                <div className={`${face} [transform:rotateY(180deg)]`}>
                  <img
                    src={profile.photos.about}
                    alt={`Illustration of ${profile.name} working on a laptop`}
                    className="size-full object-cover"
                    width={1000}
                    height={1400}
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </div>
    </div>
  );
};
