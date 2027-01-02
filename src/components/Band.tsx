import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import type { Entry } from '../data/portfolio';
import { useSeen } from '../hooks';
import { Rise } from './Rise';

interface BandProps {
  entry: Entry;
  /** Set on the first entry of a group, which carries the group's heading. */
  groupTitle?: string;
}

/** Layered copies each kind of figure needs. */
const LAYERS: Partial<Record<NonNullable<Entry['motion']>, number>> = { fill: 1, slices: 7 };

export const Band: React.FC<BandProps> = ({ entry, groupTitle }) => {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const [imageRef, imageSeen] = useSeen<HTMLDivElement>();

  const figureRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Opening the details stretches the figure until it stands as tall as the text beside it.
  useLayoutEffect(() => {
    const figure = figureRef.current;
    const value = figure?.querySelector<HTMLElement>('.figure-value');
    const label = figure?.querySelector<HTMLElement>('.figure-label');
    const body = bodyRef.current;
    const details = body?.querySelector<HTMLElement>('.details');
    if (!figure || !value || !label || !body || !details) return;

    const fit = () => {
      // The final height, whatever point the opening transition has reached.
      const opened =
        body.offsetHeight - details.offsetHeight + details.firstElementChild!.scrollHeight;
      const below = label.offsetTop + label.offsetHeight - value.offsetTop - value.offsetHeight;
      const grow = open ? Math.max(1, (opened - below) / value.offsetHeight) : 1;
      figure.style.setProperty('--grow', String(grow));
      figure.style.setProperty('--drop', `${(grow - 1) * value.offsetHeight}px`);
    };
    fit();
    if (!open) return;
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [open]);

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
            <p ref={figureRef} className="figure">
              <Rise
                className={`figure-value${entry.motion ? ` is-${entry.motion}` : ''}`}
                text={entry.figure}
                layers={entry.motion && LAYERS[entry.motion]}
              />
              <span className="figure-label">{entry.figureLabel}</span>
            </p>
          ) : (
            <div ref={imageRef} className={imageSeen ? 'figure-image is-ready' : 'figure-image'}>
              <img {...entry.figure} loading="lazy" />
            </div>
          )}

          <div ref={bodyRef} className="band-body">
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
