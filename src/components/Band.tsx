import React, { useId, useState } from 'react';
import type { Entry } from '../data/portfolio';
import { useSeen } from '../hooks';
import { Rise } from './Rise';

interface BandProps {
  entry: Entry;
  /** Set on the first entry of a group, which carries the group's heading. */
  groupTitle?: string;
}

export const Band: React.FC<BandProps> = ({ entry, groupTitle }) => {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const [imageRef, imageSeen] = useSeen<HTMLDivElement>();

  return (
    <article className={`band band-${entry.id}${entry.feature ? ' is-feature' : ''}`}>
      <div className="wrap">
        {groupTitle && (
          <h2 className="group-title">
            <Rise text={groupTitle} />
          </h2>
        )}

        <div className="band-grid">
          {typeof entry.figure === 'string' ? (
            <p className="figure">
              <Rise className="figure-value" text={entry.figure} />
              <span className="figure-label">{entry.figureLabel}</span>
            </p>
          ) : (
            <div ref={imageRef} className={imageSeen ? 'figure-image is-ready' : 'figure-image'}>
              <img {...entry.figure} />
            </div>
          )}

          <div className="band-body">
            <div className="band-heading">
              <div>
                <h3>{entry.name}</h3>
                <p className="band-role">
                  {entry.role}
                  {entry.dates && <span>{entry.dates}</span>}
                </p>
              </div>
              {entry.logo && <img src={entry.logo} alt="" width={72} height={72} loading="lazy" />}
            </div>
            <p className="band-summary">{entry.summary}</p>

            <div className="band-actions">
              {entry.details && (
                <button
                  type="button"
                  className="text-button"
                  aria-expanded={open}
                  aria-controls={detailsId}
                  onClick={() => setOpen((value) => !value)}
                >
                  {open ? 'Hide details' : 'Show details'}
                  <span className="sr-only"> for {entry.name}</span>
                </button>
              )}
              {entry.links?.map((link) => (
                <a
                  key={link.href}
                  className="text-button"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {entry.details && (
              <div id={detailsId} className={open ? 'details is-open' : 'details'} inert={!open}>
                <div className="details-inner">
                  <ul>
                    {entry.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  {entry.tools && <p className="details-tools">{entry.tools.join(', ')}</p>}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
