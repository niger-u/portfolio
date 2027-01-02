import React, { useEffect, useState } from 'react';
import { GROUPS } from '../data/portfolio';
import { useCurrentSection } from '../hooks';

const LINKS = [
  ...GROUPS.map(({ id, title }) => ({ id, title })),
  { id: 'contact', title: 'Contact' },
];
// Background has no link, but is tracked so that Leadership isn't marked while it is on screen.
const TRACKED = [...GROUPS.map(({ id }) => id), 'background', 'contact'];

/** Stays on screen after the hero. The section being read stands at full height. */
export const Nav: React.FC = () => {
  const [solid, setSolid] = useState(false);
  const current = useCurrentSection(TRACKED);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={solid ? 'site-nav is-solid' : 'site-nav'}>
      <nav className="wrap nav" aria-label="Sections">
        {LINKS.map(({ id, title }) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined}>
            <span>{title}</span>
          </a>
        ))}
      </nav>
    </div>
  );
};
