import React, { useRef } from 'react';
import { Background } from './components/Background';
import { Band } from './components/Band';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Player, type PlayerHandle } from './components/Player';
import { GROUPS } from './data/portfolio';

export const App: React.FC = () => {
  const playerRef = useRef<PlayerHandle>(null);

  return (
    <div id="top">
      <Nav />
      <div
        className="hero-stage"
        // Tabbing back up must not land on a control hidden behind the band covering the hero.
        // Listens for the key, not focus, which also fires on returning to the browser tab.
        onKeyUp={(event) => {
          const pinned =
            getComputedStyle(event.currentTarget.firstElementChild!).position === 'sticky';
          if (event.key === 'Tab' && !event.ctrlKey && pinned && window.scrollY > 0) {
            window.scrollTo({ top: 0 });
          }
        }}
      >
        <Hero onEnter={() => playerRef.current?.play()} />
      </div>
      <main>
        {GROUPS.map((group) => (
          <section key={group.id} id={group.id} aria-label={group.title}>
            {group.entries.map((entry, i) => (
              <Band key={entry.id} entry={entry} groupTitle={i === 0 ? group.title : undefined} />
            ))}
          </section>
        ))}
        <Background />
      </main>
      <Contact />
      <Player ref={playerRef} />
    </div>
  );
};

export default App;
