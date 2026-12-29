import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { TRACKS } from '../data/portfolio';

interface PlaybackEvent {
  data: { isPaused: boolean; duration: number; position: number };
}

interface SpotifyController {
  loadUri(uri: string): void;
  play(): void;
  playFromStart(): void;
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

export interface PlayerHandle {
  play(): void;
}

/** Spotify's own player, switched to the track that belongs to the section on screen. */
export const Player: React.FC<{ ref?: React.Ref<PlayerHandle> }> = ({ ref }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyController | null>(null);
  const loadedRef = useRef(TRACKS[SECTIONS[0]]);
  /** Whether the visitor has music on, which carries over when the track changes. */
  const wantsMusicRef = useRef(false);
  const [section, setSection] = useState(SECTIONS[0]);
  const [pastHero, setPastHero] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(document.readyState === 'complete');
  const [ready, setReady] = useState(false);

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

  useEffect(() => {
    const onLoad = () => setPageLoaded(true);
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  // Spotify takes seconds to start up, so do it while the visitor is still on the hero.
  useEffect(() => {
    const mount = mountRef.current;
    if (!pageLoaded || !mount) return;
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
              // Zero means the track is still loading, which says nothing about what was pressed.
              if (position === 0) return;
              if (duration > 0 && position >= duration) {
                // Loop, including the short previews that logged-out visitors get.
                if (wantsMusicRef.current) controller.playFromStart();
              } else {
                wantsMusicRef.current = !isPaused;
              }
            });
            controller.addListener('ready', () => {
              if (!live) return;
              setReady(true);
              // Music was asked for before Spotify had finished loading.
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
  }, [pageLoaded]);

  // Wait for scrolling to settle, so jumping down the page doesn't load every track on the way.
  useEffect(() => {
    if (!ready) return;
    const timeout = window.setTimeout(() => {
      const controller = controllerRef.current;
      const uri = TRACKS[section];
      if (!controller || loadedRef.current === uri) return;
      loadedRef.current = uri;
      controller.loadUri(uri);
      if (wantsMusicRef.current) controller.play();
    }, 450);
    return () => window.clearTimeout(timeout);
  }, [section, ready]);

  useImperativeHandle(ref, () => ({
    play() {
      wantsMusicRef.current = true;
      if (ready) controllerRef.current?.play();
    },
  }));

  const shown = ready && pastHero;

  return (
    <aside className={shown ? 'player is-shown' : 'player'} aria-label="Music" inert={!shown}>
      <div ref={mountRef} />
    </aside>
  );
};
