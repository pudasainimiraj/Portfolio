import React, { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from 'react-icons/fi';

import { useEntrance } from '../../hooks/useEntrance';
import { START, createReducer, segment } from '../../lib/route.mjs';
import { useMotion } from '../Motion/MotionContext';
import { Control, Controls, Dot, Head, Lines, Marker, Now, Pass, Passes, Stage, Step, Steps, Title, Wrap } from './BlueprintStyles';

const DWELL = 3600;

// The steps of a system as a diagram. A request goes from stop to stop on the real route, and
// the visitor can play, pause and step. The ordered list carries the content without script.
const Blueprint = ({ steps, passes }) => {
  const wrap = useRef(null);
  const stage = useRef(null);
  const dot = useRef(null);
  const travel = useRef('');
  const phase = useEntrance(wrap);
  const { paused } = useMotion();
  const reducer = useMemo(() => createReducer(passes), [passes]);
  const [state, dispatch] = useReducer(reducer, START);
  const [onScreen, setOnScreen] = useState(false);
  const [{ points, width, height }, setLayout] = useState({ points: [], width: 0, height: 0 });

  const { stops } = passes[state.pass];
  const stop = stops[state.stop];
  const live = phase === 'play' || state.manual || state.playing;
  travel.current = state.forward ? segment(points, stops[state.stop - 1].step, stop.step, width) : '';

  // The lines follow the markers after each change of size.
  useEffect(() => {
    const element = stage.current;
    const measure = () => {
      const box = element.getBoundingClientRect();
      const markers = [...element.querySelectorAll('button')].map((marker) => {
        const r = marker.getBoundingClientRect();
        return { x: Math.round(r.left - box.left + r.width / 2), y: Math.round(r.top - box.top + r.height / 2) };
      });
      setLayout({ points: markers, width: Math.round(box.width), height: Math.round(box.height) });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    const view = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    view.observe(element);
    return () => {
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  useEffect(() => {
    if (phase === 'play') dispatch({ type: 'start' });
  }, [phase]);

  useEffect(() => {
    if (paused) dispatch({ type: 'pause' });
  }, [paused]);

  useEffect(() => {
    if (!state.playing || !onScreen) return undefined;
    const timer = setTimeout(() => dispatch({ type: 'tick' }), DWELL);
    return () => clearTimeout(timer);
  }, [state, onScreen]);

  useEffect(() => {
    if (!travel.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    dot.current.style.offsetPath = `path("${travel.current}")`;
    dot.current.animate([{ offsetDistance: '0%', opacity: 1 }, { offsetDistance: '100%', opacity: 1 }], {
      duration: 700,
      easing: 'cubic-bezier(0.5, 0, 0.2, 1)',
    });
  }, [state.pass, state.stop]);

  // Every connection that a pass uses, one time each.
  const links = useMemo(() => {
    const seen = new Map();
    passes.forEach((pass) =>
      pass.stops.slice(1).forEach((s, i) => seen.set(`${pass.stops[i].step}-${s.step}`, [pass.stops[i].step, s.step]))
    );
    return [...seen];
  }, [passes]);
  const done = stops.slice(1, state.stop + 1).map((s, i) => `${stops[i].step}-${s.step}`);

  const onKeyDown = (event) => {
    const type = { ArrowRight: 'next', ArrowLeft: 'previous' }[event.key];
    if (type) {
      event.preventDefault();
      dispatch({ type });
    }
  };

  return (
    <Wrap ref={wrap}>
      <Head>
        <Title>How it works</Title>
        <Controls role="group" aria-label="Walkthrough" onKeyDown={onKeyDown}>
          <Passes>
            {passes.map((pass, i) => (
              <Pass key={pass.name} type="button" aria-pressed={state.pass === i} onClick={() => dispatch({ type: 'pass', pass: i })}>
                {pass.name}
              </Pass>
            ))}
          </Passes>
          <Control type="button" aria-label="Previous stop" onClick={() => dispatch({ type: 'previous' })}>
            <FiChevronLeft size={20} />
          </Control>
          <Control
            type="button"
            aria-label={state.playing ? 'Pause' : 'Play'}
            onClick={() => dispatch({ type: state.playing ? 'pause' : 'play' })}
          >
            {state.playing ? <FiPause size={18} /> : <FiPlay size={18} />}
          </Control>
          <Control type="button" aria-label="Next stop" onClick={() => dispatch({ type: 'next' })}>
            <FiChevronRight size={20} />
          </Control>
        </Controls>
      </Head>
      <Now aria-live={state.manual ? 'polite' : 'off'}>{stop.text}</Now>

      <Stage ref={stage}>
        <Lines aria-hidden="true">
          <svg width={width} height={height}>
            {links.map(([id, [from, to]]) => {
              const d = segment(points, from, to, width);
              return (
                <g key={id} fill="none" strokeWidth="2">
                  <path d={d} />
                  <path d={d} pathLength="1" data-done={(live && done.includes(id)) || undefined} />
                </g>
              );
            })}
          </svg>
          <Dot ref={dot} />
        </Lines>
        <Steps data-live={live || undefined} data-forward={state.forward || undefined}>
          {steps.map((step, i) => {
            const current = stop.step === i;
            return (
              <Step key={step.name} data-on={current || undefined}>
                <Marker
                  type="button"
                  aria-label={`Go to ${step.name}`}
                  aria-current={live && current ? 'step' : undefined}
                  data-outcome={(current && stop.outcome) || undefined}
                  onClick={() => dispatch({ type: 'step', step: i })}
                />
                <strong>{step.name}</strong>
                <p>{step.text}</p>
              </Step>
            );
          })}
        </Steps>
      </Stage>
    </Wrap>
  );
};

export default Blueprint;
