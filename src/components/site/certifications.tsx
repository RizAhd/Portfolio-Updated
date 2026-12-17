import { AnimatePresence, motion } from 'framer-motion';
import { BadgeCheck, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { certifications, type CertificationItem } from '@/data/portfolio';
import { Container, CountUp, PillButton, SectionHeader, SwipeHint } from './primitives';
import { SWIPE_ITEM, SWIPE_ROW } from './swipe';
import { EASE } from './motion';

const thisYear = certifications.filter((c) => c.date.includes('2026')).length;
const issuers = new Set(certifications.map((c) => c.issuer)).size;

/** Shown before "See all": the first four certificates around the two stat cards. */
const FEATURED = 4;

export const Certifications = () => {
  const [open, setOpen] = useState<CertificationItem | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [a, b, c, d] = certifications;
  const more = certifications.slice(FEATURED);

  const cells: ReactNode[] = [
    <CertCard key={a.title} cert={a} onOpen={setOpen} />,
    <CertCard key={b.title} cert={b} onOpen={setOpen} />,
    <StatCard key="total" tone="inverse" caption={`From ${issuers} organisations across AI, data, cloud and automation`} value={certifications.length} label="Certificates" />,
    <StatCard key="year" tone="brand" caption="Still learning: the latest is from November 2026" value={thisYear} label="Earned this year" />,
    <CertCard key={c.title} cert={c} onOpen={setOpen} />,
    <CertCard key={d.title} cert={d} onOpen={setOpen} />,
  ];

  return (
    <section id="certifications" className="scroll-mt-9 py-16 sm:scroll-mt-1 sm:py-24 md:-scroll-mt-4 md:py-32">
      <Container>
        <SectionHeader
          title="Certified & always learning"
          intro="Courses and certifications that keep my skills current, from machine learning and cloud to AI engineering and automation."
        />
        <SwipeHint className="mt-8">Swipe for more</SwipeHint>
        <ul className={`grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 ${SWIPE_ROW}`}>
          {cells.map((cell, i) => (
            <motion.li
              key={i}
              className={SWIPE_ITEM}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: EASE }}
            >
              {cell}
            </motion.li>
          ))}
        </ul>

        <AnimatePresence initial={false}>
          {showAll ? (
            <motion.ul
              id="more-certifications"
              className={`grid gap-4 overflow-hidden pt-4 sm:grid-cols-2 lg:grid-cols-3 ${SWIPE_ROW}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {more.map((cert) => (
                <li key={cert.title} className={SWIPE_ITEM}>
                  <CertCard cert={cert} onOpen={setOpen} />
                </li>
              ))}
            </motion.ul>
          ) : null}
        </AnimatePresence>

        <div className="mt-6 flex justify-center sm:mt-10">
          <PillButton onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} aria-controls="more-certifications">
            {showAll ? 'Show fewer' : `See all ${certifications.length} certificates`}
          </PillButton>
        </div>
      </Container>

      <Lightbox cert={open} onClose={() => setOpen(null)} />
    </section>
  );
};

const CertText = ({ cert }: { cert: CertificationItem }) => (
  <div className="mt-5">
    <p className="text-[15px] font-semibold leading-snug text-ink">{cert.title}</p>
    <p className="mt-1 text-sm text-muted-ink">
      {cert.issuer} · {cert.date}
    </p>
  </div>
);

const cardShell = 'flex h-full min-h-60 w-full flex-col justify-between rounded-2xl bg-soft p-6 text-left';

/** With a scan the card opens it full size; without one it names the issuer and the credential ID. */
const CertCard = ({ cert, onOpen }: { cert: CertificationItem; onOpen: (c: CertificationItem) => void }) =>
  cert.image ? (
    <button
      type="button"
      onClick={() => onOpen(cert)}
      className={`group cursor-pointer transition-colors hover:bg-line/60 ${cardShell}`}
    >
      <div className="aspect-[3/2] w-full overflow-hidden rounded-xl bg-page">
        <img
          src={cert.image}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <CertText cert={cert} />
    </button>
  ) : (
    <div className={cardShell}>
      <div className="flex aspect-[3/2] w-full flex-col justify-between rounded-xl border border-line bg-page p-5">
        <BadgeCheck aria-hidden="true" strokeWidth={1.5} className="size-9 text-brand" />
        <div>
          <p className="font-display-caps text-[1.7rem] leading-[1.05] font-semibold text-ink">{cert.issuer}</p>
          {cert.credentialId ? (
            <p className="mt-2 text-xs break-all text-muted-ink">Credential ID {cert.credentialId}</p>
          ) : null}
        </div>
      </div>
      <CertText cert={cert} />
    </div>
  );

interface StatCardProps {
  tone: 'inverse' | 'brand';
  caption: string;
  value: number;
  label: string;
}

const StatCard = ({ tone, caption, value, label }: StatCardProps) => (
  <div
    className={`flex h-full min-h-60 flex-col justify-between rounded-2xl p-6 ${
      tone === 'brand' ? 'bg-brand text-brand-ink' : 'bg-panel text-panel-ink'
    }`}
  >
    <p className="max-w-[16rem] text-[15px] leading-snug">{caption}</p>
    <div>
      <p className="font-display-caps text-7xl font-bold">
        <CountUp value={value} />
      </p>
      <p className="mt-1 text-sm">{label}</p>
    </div>
  </div>
);

const Lightbox = ({ cert, onClose }: { cert: CertificationItem | null; onClose: () => void }) => {
  useEffect(() => {
    if (!cert) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={cert.title}
          className="fixed inset-0 z-[60] grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.figure
            className="relative w-full max-w-3xl"
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 20 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={cert.image} alt={`${cert.title} certificate`} className="w-full rounded-2xl bg-white shadow-2xl" />
            <figcaption className="mt-4 text-center text-sm text-white/85">
              {cert.title}, {cert.issuer}, {cert.date}
            </figcaption>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close"
              className="absolute -top-3 -right-3 grid size-10 cursor-pointer place-items-center rounded-full bg-white text-[#303030] shadow-lg"
            >
              <X className="size-5" />
            </button>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
