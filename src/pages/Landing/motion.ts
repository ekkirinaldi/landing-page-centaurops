import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

/**
 * Motion helpers for the public landing page. Deliberately dependency-free:
 * CSS does the animating, these hooks only flip attributes and feed a few
 * custom properties. Everything stands down under prefers-reduced-motion.
 */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Wires up everything scroll-driven inside `root`:
 *  - `[data-reveal]` elements get `data-in` the first time they enter view
 *  - `[data-parallax]` containers get `--p`: their distance from the viewport
 *    centre in viewport heights (0 = centred, negative = above). Children read
 *    it to translate at different depths, so the measured box itself never
 *    moves and cannot feed back into the measurement.
 *  - the root gets `--progress` (0–1 page scroll) and `data-scrolled`.
 */
export function useScrollEffects(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = prefersReducedMotion();
    const reveals = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));
    let io: IntersectionObserver | null = null;

    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach(node => node.setAttribute('data-in', ''));
    } else {
      io = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.setAttribute('data-in', '');
            io?.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
      );
      reveals.forEach(node => io!.observe(node));
    }

    const layers = reduced
      ? []
      : Array.from(el.querySelectorAll<HTMLElement>('[data-parallax]'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const y = window.scrollY;
      el.style.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');
      el.toggleAttribute('data-scrolled', y > 24);
      for (const layer of layers) {
        const rect = layer.getBoundingClientRect();
        if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) continue;
        layer.style.setProperty('--p', ((rect.top + rect.height / 2 - vh / 2) / vh).toFixed(4));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      io?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [root]);
}

/** True once the element has entered the viewport (or while it is, if `once` is false). */
export function useInView<T extends HTMLElement>(once = true, threshold = 0.25) {
  const ref = useRef<T>(null);
  // Without IntersectionObserver there is nothing to wait for: start "in view".
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window),
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [once, threshold]);

  return [ref, inView] as const;
}

/** Counts from 0 to `target` once `run` turns true. */
export function useCountUp(target: number, run: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;
    // Reduced motion: land on the final figure in the first frame.
    const total = prefersReducedMotion() ? 0 : duration;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = total > 0 ? Math.min(1, (now - start) / total) : 1;
      // easeOutCubic
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run, duration]);

  return value;
}

/**
 * Pointer tilt: sets `--tx` / `--ty` (−1…1) on the element while a mouse moves
 * over it. Touch and reduced-motion users get nothing.
 */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      node.style.setProperty('--tx', (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
      node.style.setProperty('--ty', (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
    };
    const onLeave = () => {
      node.style.setProperty('--tx', '0');
      node.style.setProperty('--ty', '0');
    };
    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', onLeave);
    return () => {
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return ref;
}
