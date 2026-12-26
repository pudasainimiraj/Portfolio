import { useEffect, useRef } from 'react';

import { useMotion } from '../components/Motion/MotionContext';

// Runs a scene on a canvas. `create` gives { resize(width, height), draw(context, ms, now) }.
// The scene moves only when the canvas is on the screen and motion is allowed; a browser also
// stops it in a hidden tab. Without motion it draws one still frame, with `ms` 0.
export const useCanvas = (create) => {
  const canvas = useRef(null);
  const scene = useRef(null);
  const still = useRef(() => {});
  const { moves } = useMotion();

  useEffect(() => {
    const element = canvas.current;
    const context = element.getContext('2d');
    scene.current = create();
    still.current = () => {
      if (element.width > 0) scene.current.draw(context, 0, performance.now());
    };
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      scene.current.resize(width, height);
      still.current();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [create]);

  useEffect(() => {
    if (!moves) {
      still.current();
      return undefined;
    }
    const context = canvas.current.getContext('2d');
    let frame = 0;
    let last = 0;
    const tick = (now) => {
      // After a pause the scene goes on from its last state and does not jump.
      scene.current.draw(context, last ? Math.min(now - last, 50) : 16, now);
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [create, moves]);

  return { canvas, scene, still };
};
