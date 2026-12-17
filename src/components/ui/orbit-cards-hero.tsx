import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import './orbit-cards-hero.css';

export interface OrbitPanel {
  /** position on the ring and width, both in degrees; 0 faces the viewer */
  angle: number;
  arc: number;
  /** offset from the ring's centre line and height, in stage px */
  y: number;
  height: number;
  kind?: 'glass' | 'logo' | 'brand';
  content?: ReactNode;
}

interface OrbitCardsHeroProps {
  id?: string;
  /** head-and-shoulders cut-out with a transparent background, 1120x1194 */
  figure: { src: string; alt: string };
  panels: OrbitPanel[];
  /** headline, text and buttons */
  children: ReactNode;
  leftCard: ReactNode;
  rightCard: ReactNode;
  badge: { text: string; hub: ReactNode };
  leftNote: ReactNode;
  rightNote: ReactNode;
  /** seconds for one full turn of the ring */
  ringSeconds?: number;
}

const RADIUS = 339;
const RAD = Math.PI / 180;

/** A bent panel: thin flat strips standing on a cylinder, each showing its own slice of the content. */
const Panel = ({ angle, arc, y, height, kind = 'glass', content }: OrbitPanel) => {
  const count = Math.ceil(arc / 3.4);
  const step = arc / count;
  const width = RADIUS * arc * RAD;
  const slice = width / count;
  const chord = 2 * RADIUS * Math.sin((step * RAD) / 2) + 1.2;
  const depth = RADIUS * Math.cos((step * RAD) / 2);
  return (
    <div className="oh-panel" data-angle={angle}>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="oh-strip"
          style={{
            width: chord,
            height,
            left: -chord / 2,
            top: y - height / 2,
            transform: `rotateY(${angle - arc / 2 + step * (i + 0.5)}deg) translateZ(${depth}px)`,
          }}
        >
          <div className={`oh-face ${kind}`} style={{ width, height, left: -(i * slice) - (chord - slice) / 2 }}>
            {content}
          </div>
        </div>
      ))}
    </div>
  );
};

/** Centred headline over a figure with a ring of curved cards turning around its head. */
export const OrbitCardsHero = ({
  id,
  figure,
  panels,
  children,
  leftCard,
  rightCard,
  badge,
  leftNote,
  rightNote,
  ringSeconds = 46,
}: OrbitCardsHeroProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  // Scale the scene to the height left under the copy, so the whole face and ring fit on the first screen.
  useLayoutEffect(() => {
    const root = rootRef.current;
    const copy = copyRef.current;
    if (!root || !copy) return;
    const fit = () => {
      const w = root.clientWidth;
      // min-height is 100svh: unlike innerHeight it stays put when a phone's address bar slides away
      const screen = parseFloat(getComputedStyle(root).minHeight) || window.innerHeight;
      const room = (screen - copy.offsetHeight) / 541;
      const s = w >= 1024 ? Math.min(w / 1440, 1.2, Math.max(0.5, room)) : Math.min(w / 560, 1, Math.max(0.36, room));
      root.style.setProperty('--oh-s', s.toFixed(4));
    };
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    ro.observe(copy);
    window.addEventListener('resize', fit);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  // Turn the ring while it is on screen; panels facing away go blank so their text is never mirrored.
  useEffect(() => {
    const root = rootRef.current;
    const spin = spinRef.current;
    if (!root || !spin) return;
    const items = Array.from(spin.children, (el) => ({ el, angle: Number((el as HTMLElement).dataset.angle) }));
    const place = (turn: number) => {
      spin.style.transform = `rotateY(${turn.toFixed(2)}deg)`;
      for (const { el, angle } of items) el.classList.toggle('back', Math.cos((angle + turn) * RAD) < 0.02);
    };
    let turn = 0;
    place(turn);
    // Reduced motion: keep it turning, just slower (same approach as the tech-stack orbit).
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const speed = 360 / (reduced ? ringSeconds * 1.5 : ringSeconds);

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      turn = (turn + (Math.min(now - last, 100) / 1000) * speed) % 360;
      last = now;
      place(turn);
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      if (!entries[entries.length - 1].isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ringSeconds, panels]);

  return (
    <section ref={rootRef} id={id} className="oh relative flex min-h-[100svh] flex-col overflow-hidden">
      <div ref={copyRef} className="relative z-10 my-auto">
        {children}
      </div>
      <div className="oh-scene">
        <div className="oh-stage">
          <svg className="oh-lines" viewBox="0 0 1440 981" aria-hidden="true">
            <path className="base" d="M166 560C168 640 240 690 384 700" />
            <path className="base" d="M1284 672C1278 730 1200 760 1080 764" />
            <path className="pulse" d="M166 560C168 640 240 690 384 700" />
            <path className="pulse late" d="M1284 672C1278 730 1200 760 1080 764" />
          </svg>
          <div className="oh-view">
            <div className="oh-world">
              <img className="oh-figure" src={figure.src} alt={figure.alt} width={1120} height={1194} fetchPriority="high" />
              <div className="oh-ring" aria-hidden="true">
                <div className="oh-tilt">
                  <div ref={spinRef} className="oh-spin">
                    {panels.map((panel) => (
                      <Panel key={`${panel.angle}/${panel.y}`} {...panel} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="oh-side l">{leftCard}</div>
          <div className="oh-side r">{rightCard}</div>
          <div className="oh-badge" aria-hidden="true">
            <svg className="text" viewBox="0 0 90 90">
              <defs>
                <path id="oh-circle" d="M9 45a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
              </defs>
              <text>
                <textPath href="#oh-circle" textLength="222">
                  {badge.text}
                </textPath>
              </text>
            </svg>
            <span className="hub">{badge.hub}</span>
          </div>
          <p className="oh-note l">{leftNote}</p>
          <p className="oh-note r">{rightNote}</p>
        </div>
      </div>
    </section>
  );
};
