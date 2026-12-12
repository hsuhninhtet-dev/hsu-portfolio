import { useEffect, useState } from 'react';

/**
 * useScrollSpy — tracks which section is currently in view.
 * Uses IntersectionObserver (no scroll listeners) for smooth,
 * cheap active-link highlighting in the navbar.
 */
export default function useScrollSpy(ids) {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!ids.length) return undefined;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActive(id);
            /* keep the URL hash in sync with the section in view.
               replaceState = no history spam, no scroll jump.
               the hero ('top') gets a clean URL instead of '#top'. */
            const clean = id === 'top';
            const url = clean
              ? window.location.pathname + window.location.search
              : `#${id}`;
            if (history.replaceState) history.replaceState(null, '', url);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join('|')]);

  return active;
}
