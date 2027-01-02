import { useEffect, useRef, useState } from 'react';

/** The id of the last section to have passed the middle of the screen. */
export function useCurrentSection(ids: string[]) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const onScroll = () => {
      const middle = window.innerHeight / 2;
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const passed = ids.filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= middle
      );
      // A short last section may never reach the middle on a tall screen.
      setCurrent(atEnd ? ids.at(-1) : passed.at(-1));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    // Opening details moves the sections without a scroll.
    const resize = new ResizeObserver(onScroll);
    resize.observe(document.body);
    return () => {
      window.removeEventListener('scroll', onScroll);
      resize.disconnect();
    };
  }, [ids]);

  return current;
}

/** True from the first time the element is properly on screen. */
export function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || seen) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setSeen(true),
      { rootMargin: '0px 0px -15% 0px' }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [seen]);

  return [ref, seen] as const;
}
