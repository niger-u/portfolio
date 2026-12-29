import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

type CopyState = 'idle' | 'copied' | 'failed';

const COPY_TEXT: Record<CopyState, string> = {
  idle: 'Copy email',
  copied: 'Email copied',
  failed: 'Copy blocked, select it above',
};

export const Contact: React.FC = () => {
  const [copy, setCopy] = useState<CopyState>('idle');

  useEffect(() => {
    if (copy === 'idle') return;
    const timeout = window.setTimeout(() => setCopy('idle'), 2500);
    return () => window.clearTimeout(timeout);
  }, [copy]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopy('copied');
    } catch {
      setCopy('failed');
    }
  };

  return (
    <footer id="contact" className="band band-contact">
      <div className="wrap">
        <h2 className="group-title">Contact</h2>
        <a className="email" href={`mailto:${PROFILE.email}`}>
          {PROFILE.email}
        </a>
        <div className="contact-row">
          <button type="button" className="text-button" onClick={copyEmail}>
            <span aria-live="polite">{COPY_TEXT[copy]}</span>
          </button>
          <a
            className="text-button"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a className="text-button" href={PROFILE.phoneHref}>
            {PROFILE.phone}
          </a>
          <span className="contact-place">{PROFILE.location}</span>
          <a className="text-button contact-top" href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};
