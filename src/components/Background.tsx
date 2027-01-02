import React from 'react';
import { EDUCATION, TOOLKIT } from '../data/portfolio';
import { Rise } from './Rise';

export const Background: React.FC = () => (
  <section id="background" className="band band-background" aria-labelledby="background-title">
    <div className="wrap">
      <h2 id="background-title" className="group-title">
        <Rise text="Background" />
      </h2>
      <div className="background-grid">
        <div className="school">
          <h3>{EDUCATION.school}</h3>
          <p className="band-role">{EDUCATION.degree}</p>
          <ul className="awards">
            {EDUCATION.awards.map((award) => (
              <li key={award.place}>
                <strong>{award.place}</strong>
                {award.what || null}
              </li>
            ))}
          </ul>
        </div>
        <dl className="toolkit">
          {TOOLKIT.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
