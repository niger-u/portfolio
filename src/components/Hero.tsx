import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

const DISPLAY_FONT = '1em "League Gothic Variable"';

interface HeroProps {
  /** Called when the visitor enters through the main button, which starts the music. */
  onEnter: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onEnter }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  // Hold the name until its typeface is in, so the letters never rise in a fallback font.
  useEffect(() => {
    let live = true;
    const show = () => live && setReady(true);
    const timeout = window.setTimeout(show, 1500);
    document.fonts.load(DISPLAY_FONT, 'HARSH').then(show, show);
    return () => {
      live = false;
      window.clearTimeout(timeout);
    };
  }, []);

  // Runs only until the work covers the hero, so it doesn't slow down the rest of the page.
  useEffect(() => {
    const video = videoRef.current;
    const main = document.querySelector('main');
    if (!video || !main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const atTop = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => atTop.set(entry.target, entry.isIntersecting));
        if (atTop.get(video) && !atTop.get(main)) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: '0px 0px -90% 0px' }
    );
    observer.observe(video);
    observer.observe(main);
    return () => observer.disconnect();
  }, []);

  let letter = 0;

  return (
    <header className="hero">
      <video
        ref={videoRef}
        className="hero-video"
        src="./playboi-carti.mp4"
        poster="./hero-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />

      <div className="wrap hero-intro">
        <p>
          I get people to show up. First 40,000+ students, now developers for Atlas, an{' '}
          <span className="whitespace-nowrap">open-source</span> dev tool.
        </p>
        <div className="hero-actions">
          <a className="button" href="#work" onClick={onEnter}>
            See the work
          </a>
          <span>with music on</span>
        </div>
      </div>

      <div className="wrap hero-name-wrap">
        <h1 className={ready ? 'hero-name is-ready' : 'hero-name'}>
          <span className="sr-only">{PROFILE.name}</span>
          {PROFILE.name
            .toUpperCase()
            .split(' ')
            .map((word) => (
              <span key={word} className="hero-word" aria-hidden="true">
                {[...word].map((char, i) => (
                  <span
                    key={i}
                    className="rise-letter"
                    style={{ '--i': letter++ } as React.CSSProperties}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
        </h1>
      </div>
    </header>
  );
};
