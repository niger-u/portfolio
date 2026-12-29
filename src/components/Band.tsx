import React, { useId, useState } from 'react';
import type { Entry } from '../data/portfolio';

interface BandProps {
  entry: Entry;
  /** Set on the first entry of a group, which carries the group's heading. */
  groupTitle?: string;
}

export const Band: React.FC<BandProps> = ({ entry, groupTitle }) => {
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  return (
    <article className={`band band-${entry.id}${entry.feature ? ' is-feature' : ''}`}>
      <div className="wrap">
        {groupTitle && <h2 className="group-title">{groupTitle}</h2>}

        <div className="band-grid">
          <p className="figure">
            {entry.figure ? (
              <span className="figure-value">{entry.figure}</span>
            ) : (
              <span className="figure-value figure-covered" aria-hidden="true">
                STEALTH
              </span>
            )}
            <span className="figure-label">{entry.figureLabel}</span>
          </p>

          <div className="band-body">
            <div className="band-heading">
              <div>
                <h3>{entry.name ?? 'Consumer startup, unnamed'}</h3>
                <p className="band-role">
                  {entry.role}
                  <span>{entry.dates}</span>
                </p>
              </div>
              {entry.logo && <img src={entry.logo} alt="" width={72} height={72} loading="lazy" />}
            </div>
            <p className="band-summary">{entry.summary}</p>

            <div className="band-actions">
              <button
                type="button"
                className="text-button"
                aria-expanded={open}
                aria-controls={detailsId}
                onClick={() => setOpen((value) => !value)}
              >
                {open ? 'Hide details' : 'Show details'}
                <span className="sr-only"> for {entry.name ?? 'the stealth startup'}</span>
              </button>
              {entry.link && (
                <a
                  className="text-button"
                  href={entry.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {entry.link.label}
                </a>
              )}
            </div>

            <div id={detailsId} className={open ? 'details is-open' : 'details'} inert={!open}>
              <div className="details-inner">
                <ul>
                  {entry.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <p className="details-tools">{entry.tools.join(', ')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
