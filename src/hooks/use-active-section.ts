import { useEffect, useState } from 'react';

/** The last of these sections (given as "#id", in page order) whose top has passed the upper part of the screen. */
export function useActiveSection(hrefs: readonly string[]) {
  const [active, setActive] = useState(hrefs[0]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const passed = hrefs.filter((href) => {
        const el = document.querySelector(href);
        return el !== null && el.getBoundingClientRect().top <= line;
      });
      setActive(passed[passed.length - 1] ?? hrefs[0]);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [hrefs]);

  return active;
}
