import { useEffect, useRef } from 'react';

import { useMotion } from '../components/Motion/MotionContext';

// Runs a scene on a canvas. `create` gives { resize(width, height), draw(context, ms, now) }.
// The scene moves only when the canvas is on the screen and motion is allowed; a browser also
// stops it in a hidden tab. Without motion it draws one still frame: `ms` is 0, and the scene
// shows the end of each movement. A scene at rest gives `false` and sleeps until `redraw`.
export const useCanvas = (create) => {
  const canvas = useRef(null);
  const scene = useRef(null);
  // Draws the scene again after a change of its size or of its input.
  const redraw = useRef(() => {});
  const wake = useRef(() => {});
  const { moves } = useMotion();
  const moving = useRef(moves);
  moving.current = moves;

  useEffect(() => {
    const element = canvas.current;
    const context = element.getContext('2d');
    scene.current = create();
    redraw.current = () => {
      // A moving scene keeps its place. The next frames show the movement.
      scene.current.draw(context, moving.current ? 0.001 : 0, performance.now());
      wake.current();
    };
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      scene.current.resize(width, height);
      redraw.current();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [create]);

  useEffect(() => {
    if (!moves) {
      redraw.current();
      return undefined;
    }
    const context = canvas.current.getContext('2d');
    let visible = false;
    let frame = 0;
    let last = 0;
    const tick = (now) => {
      // After a pause the scene goes on from its last state and does not jump.
      const rests = scene.current.draw(context, last ? Math.min(now - last, 50) : 16, now) === false;
      last = now;
      frame = rests ? 0 : requestAnimationFrame(tick);
    };
    wake.current = () => {
      if (!visible || frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        wake.current();
        return;
      }
      cancelAnimationFrame(frame);
      frame = 0;
    });
    observer.observe(canvas.current);
    return () => {
      wake.current = () => {};
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [create, moves]);

  return { canvas, scene, redraw };
};
