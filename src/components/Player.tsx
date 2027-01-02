import React, { useEffect, useRef, useState } from 'react';
import { SONG } from '../data/portfolio';

/**
 * A pill that loops one song from this site.
 * Browsers allow no sound before a click, so the first one anywhere on the page starts it.
 */
export const Player: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [pageLoaded, setPageLoaded] = useState(document.readyState === 'complete');
  const [pastHero, setPastHero] = useState(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  // The song downloads ahead of the first click, but only once the page itself is in.
  useEffect(() => {
    const onLoad = () => setPageLoaded(true);
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const play = () => {
    audioRef.current?.play().then(
      () => setStarted(true),
      () => {} // Refused by the browser: the next click tries again.
    );
  };

  useEffect(() => {
    if (started) return;
    const onClick = (event: MouseEvent) => {
      // A link that opens another tab would leave music playing behind it.
      if ((event.target as Element).closest('a[target="_blank"], .pill-button')) return;
      play();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [started]);

  if (missing) return null;

  const shown = pastHero || started;
  const className = [
    'player',
    shown && 'is-shown',
    !pastHero && 'is-on-hero',
    playing && 'is-playing',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <aside className={className} aria-label="Music" inert={!shown}>
      <audio
        ref={audioRef}
        src={SONG.src}
        preload={pageLoaded ? 'auto' : 'none'}
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setMissing(true)}
      />
      <img className="pill-cover" src={SONG.cover} alt="" width={56} height={56} />
      {SONG.title && <span className="pill-title">{SONG.title}</span>}
      <button
        type="button"
        className="pill-button"
        onClick={playing ? () => audioRef.current?.pause() : play}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 4.5v15l12-7.5z" />}
        </svg>
      </button>
    </aside>
  );
};
