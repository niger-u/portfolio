import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { useSeen } from '../hooks';
import { Rise } from './Rise';

type CopyState = 'idle' | 'copied' | 'failed';

const COPY_TEXT: Record<CopyState, string> = {
  idle: 'Copy email',
  copied: 'Email copied',
  failed: 'Copy blocked, but it’s selected above',
};

export const Contact: React.FC = () => {
  const [copy, setCopy] = useState<CopyState>('idle');
  const [emailRef, emailSeen] = useSeen<HTMLAnchorElement>();
  const addressRef = useRef<HTMLSpanElement>(null);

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
      const text = addressRef.current?.firstChild;
      if (text) window.getSelection()?.setBaseAndExtent(text, 0, text, PROFILE.email.length);
      setCopy('failed');
    }
  };

  return (
    <footer id="contact" className="band band-contact">
      <div className="wrap">
        <h2 className="group-title">
          <Rise text="Contact" />
        </h2>
        <a
          ref={emailRef}
          className={`email${emailSeen ? ' is-ready' : ''}${copy === 'copied' ? ' is-copied' : ''}`}
          href={`mailto:${PROFILE.email}`}
        >
          <span ref={addressRef} className="rise-letter">
            {PROFILE.email}
            <span className="email-picked" aria-hidden="true">
              {PROFILE.email}
            </span>
          </span>
        </a>
        <div className="contact-row">
          <button type="button" className="text-button" onClick={copyEmail}>
            <span className="copy-label" aria-live="polite">{COPY_TEXT[copy]}</span>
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
