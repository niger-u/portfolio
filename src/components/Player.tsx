import React, { useEffect, useRef, useState } from 'react';
import { TRACKS } from '../data/portfolio';

interface PlaybackEvent {
  data: { isPaused: boolean; duration: number; position: number };
}

interface SpotifyController {
  loadUri(uri: string): void;
  play(): void;
  playFromStart(): void;
  pause(): void;
  destroy(): void;
  addListener(event: 'playback_update', callback: (event: PlaybackEvent) => void): void;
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

/** Spotify's own player, switched to the track that belongs to the section on screen. */
export const Player: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyController | null>(null);
  const loadedRef = useRef(TRACKS[SECTIONS[0]]);
  /** Whether the visitor has music on, which carries over when the track changes. */
  const wantsMusicRef = useRef(false);
  const [section, setSection] = useState(SECTIONS[0]);
  const [pastHero, setPastHero] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 0) setScrolled(true);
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

  // Nothing is requested from Spotify until the visitor starts scrolling.
  useEffect(() => {
    const mount = mountRef.current;
    if (!scrolled || !mount) return;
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
              } else if (!isPaused) wantsMusicRef.current = true;
              else if (position > 0) wantsMusicRef.current = false;
            });
            setReady(true);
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
  }, [scrolled]);

  // Wait for scrolling to settle, so jumping down the page doesn't load every track on the way.
  useEffect(() => {
    if (!ready) return;
    const timeout = window.setTimeout(() => {
      const controller = controllerRef.current;
      const uri = TRACKS[section];
      if (!controller || loadedRef.current === uri) return;
      const keepPlaying = wantsMusicRef.current;
      loadedRef.current = uri;
      controller.loadUri(uri);
      if (keepPlaying) controller.play();
    }, 450);
    return () => window.clearTimeout(timeout);
  }, [section, ready]);

  const toggle = () => {
    if (open) controllerRef.current?.pause();
    setOpen(!open);
  };

  const shown = ready && pastHero;

  return (
    <aside
      className={`player${shown ? ' is-shown' : ''}${open ? '' : ' is-closed'}`}
      aria-label="Music"
      inert={!shown}
    >
      <div ref={mountRef} className="player-embed" inert={!open} />
      <button type="button" className="player-toggle" onClick={toggle}>
        {open ? 'Hide' : 'Music'}
        <span className="sr-only"> player</span>
      </button>
    </aside>
  );
};
