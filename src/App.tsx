import React from 'react';
import { Background } from './components/Background';
import { Band } from './components/Band';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Player } from './components/Player';
import { GROUPS } from './data/portfolio';

export const App: React.FC = () => (
  <div id="top">
    <Hero />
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
    <Player />
  </div>
);

export default App;
