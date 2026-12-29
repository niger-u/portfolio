import React, { useEffect, useRef, useState } from 'react';
import { GROUPS, PROFILE } from '../data/portfolio';

const DISPLAY_FONT = '1em "League Gothic Variable"';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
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

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    videoRef.current?.play().catch(() => {});
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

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
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <nav className="wrap nav" aria-label="Sections">
        {GROUPS.map((group) => (
          <a key={group.id} href={`#${group.id}`}>
            {group.title}
          </a>
        ))}
        <a href="#contact">Contact</a>
      </nav>

      <div className="wrap hero-intro">
        <p>
          I build consumer products and run the operations behind them. Right now that’s a startup I
          can’t name yet, alongside chemical engineering at Jadavpur University.
        </p>
        <div className="hero-actions">
          <a className="button" href="#work">
            See the work
          </a>
          <button type="button" className="text-button" onClick={toggleVideo}>
            {playing ? 'Pause video' : 'Play video'}
          </button>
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
                    className="hero-letter"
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
