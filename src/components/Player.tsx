import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { TRACKS } from '../data/portfolio';

interface PlaybackEvent {
  data: { isPaused: boolean; duration: number; position: number };
}

interface SpotifyController {
  loadUri(uri: string): void;
  play(): void;
  playFromStart(): void;
  pause(): void;
  resume(): void;
  destroy(): void;
  addListener(event: 'playback_update', callback: (event: PlaybackEvent) => void): void;
  addListener(event: 'ready', callback: () => void): void;
}

interface SpotifyApi {
  createController(
    element: HTMLElement,
    options: { uri: string; width: string; height: number },
    callback: (controller: SpotifyController) => void
  ): void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyApi) => void;
  }
}

let api: Promise<SpotifyApi> | undefined;

const loadApi = () =>
  (api ??= new Promise((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement('script');
    script.src = 'https://open.spotify.com/embed/iframe-api/v1';
    script.async = true;
    script.onerror = reject;
    document.body.append(script);
  }));

const SECTIONS = Object.keys(TRACKS);

const FIRST_CONTACT = ['pointermove', 'pointerdown', 'keydown', 'scroll'] as const;

export interface PlayerHandle {
  play(): void;
}

/**
 * A pill that drives Spotify's embedded player and follows the section on screen.
 * Spotify's own player stays visible beside it for as long as music is playing.
 */
export const Player: React.FC<{ ref?: React.Ref<PlayerHandle> }> = ({ ref }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyController | null>(null);
  const loadedRef = useRef(TRACKS[SECTIONS[0]].uri);
  /** Whether the visitor has music on, which carries over when the track changes. */
  const wantsMusicRef = useRef(false);
  const startedRef = useRef(false);
  const [section, setSection] = useState(SECTIONS[0]);
  const [pastHero, setPastHero] = useState(false);
  const [contacted, setContacted] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [asked, setAsked] = useState(false);
  /** Set when the browser refused to start the music for us, so Spotify's own button is needed. */
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.6);
      // The current section is the last one to have passed the middle of the screen.
      const middle = window.innerHeight / 2;
      const passed = SECTIONS.filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= middle
      );
      setSection(passed.at(-1) ?? SECTIONS[0]);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Nothing is requested from Spotify until the visitor does something on the page.
  useEffect(() => {
    if (contacted) return;
    const onContact = () => setContacted(true);
    for (const type of FIRST_CONTACT) window.addEventListener(type, onContact, { passive: true });
    return () => {
      for (const type of FIRST_CONTACT) window.removeEventListener(type, onContact);
    };
  }, [contacted]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!contacted || !mount) return;
    let live = true;
    const slot = document.createElement('div');
    mount.append(slot);

    loadApi().then(
      (spotify) => {
        if (!live) return;
        spotify.createController(
          slot,
          { uri: loadedRef.current, width: '100%', height: 80 },
          (controller) => {
            if (!live) return controller.destroy();
            controllerRef.current = controller;
            controller.addListener('playback_update', ({ data }) => {
              const { duration, isPaused, position } = data;
              if (duration > 0 && position >= duration) {
                // Loop, including the short previews that logged-out visitors get.
                if (wantsMusicRef.current) controller.playFromStart();
              } else if (!isPaused) {
                // Spotify reports "playing" at zero while it is still loading, or being refused.
                if (position === 0) return;
                // Paused from the pill before the sound had started.
                if (!wantsMusicRef.current) return controller.pause();
                startedRef.current = true;
                setPlaying(true);
                setBlocked(false);
              } else if (position > 0) {
                wantsMusicRef.current = false;
                setAsked(false);
                setPlaying(false);
              }
            });
            controller.addListener('ready', () => {
              if (!live) return;
              setReady(true);
              // Play was pressed before Spotify had finished loading.
              if (wantsMusicRef.current) controller.play();
            });
          }
        );
      },
      () => {} // Spotify blocked or offline: the page simply has no player.
    );

    return () => {
      live = false;
      controllerRef.current?.destroy();
      controllerRef.current = null;
      mount.replaceChildren();
    };
  }, [contacted]);

  // Wait for scrolling to settle, so jumping down the page doesn't load every track on the way.
  useEffect(() => {
    if (!ready) return;
    const timeout = window.setTimeout(() => {
      const controller = controllerRef.current;
      const { uri } = TRACKS[section];
      if (!controller || loadedRef.current === uri) return;
      loadedRef.current = uri;
      startedRef.current = false;
      controller.loadUri(uri);
      if (wantsMusicRef.current) controller.play();
    }, 450);
    return () => window.clearTimeout(timeout);
  }, [section, ready]);

  useEffect(() => {
    if (!ready || !asked || playing || blocked) return;
    const timeout = window.setTimeout(() => setBlocked(true), 5000);
    return () => window.clearTimeout(timeout);
  }, [ready, asked, playing, blocked]);

  const play = () => {
    wantsMusicRef.current = true;
    setAsked(true);
    setBlocked(false);
    if (!ready) return;
    if (startedRef.current) controllerRef.current?.resume();
    else controllerRef.current?.play();
  };

  const pause = () => {
    wantsMusicRef.current = false;
    setAsked(false);
    setBlocked(false);
    setPlaying(false);
    controllerRef.current?.pause();
  };

  useImperativeHandle(ref, () => ({ play }));

  const track = TRACKS[section];
  const shown = ready && pastHero;
  const embedShown = playing || blocked;
  // Counts as on from the press, so it can be called off while the track is still loading.
  const on = playing || (asked && !blocked);

  return (
    <aside
      className={`player${shown ? ' is-shown' : ''}${playing ? ' is-playing' : ''}${
        embedShown ? ' has-embed' : ''
      }`}
      aria-label="Music"
      inert={!shown}
    >
      <div className="pill">
        <img className="pill-cover" src={track.cover} alt="" width={56} height={56} />
        <span className="pill-title">{track.title}</span>
        <button
          type="button"
          className="pill-button"
          onClick={on ? pause : play}
          aria-label={on ? 'Pause music' : 'Play music'}
        >
          <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
            {on ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 4.5v15l12-7.5z" />}
          </svg>
        </button>
      </div>
      <div ref={mountRef} className="player-embed" inert={!embedShown} />
    </aside>
  );
};
