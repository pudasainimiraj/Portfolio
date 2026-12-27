import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

import { sections } from '../../constants/constants';
import { lengthAt, threadRoute } from '../../lib/thread.mjs';
import { useMotion } from '../Motion/MotionContext';

// Below 1200 px the margin has no room for the line.
const Drawing = styled.svg`
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  fill: none;
  stroke: ${(props) => props.theme.colors.right};
  stroke-width: 2;
  pointer-events: none;

  @media screen and (max-width: 1199px) {
    display: none;
  }

  circle {
    fill: ${(props) => props.theme.colors.background1};
    stroke: ${(props) => props.theme.colors.textSubtle};
    transition: fill 0.2s ease, stroke 0.2s ease;
  }

  circle[data-on] {
    fill: ${(props) => props.theme.colors.accent1};
    stroke: ${(props) => props.theme.colors.accent1};
  }
`;

// The distance between the line and the content.
const SPACE = 28;

const measure = (main) => {
  const origin = main.getBoundingClientRect();
  const box = (element) => {
    const { left, right, top, bottom } = element.getBoundingClientRect();
    return { left: left - origin.left, right: right - origin.left, top: top - origin.top, bottom: bottom - origin.top };
  };
  const headings = sections
    .map(({ id }) => document.getElementById(id))
    .filter((section) => section.querySelector('h2'))
    .map((section) => {
      const before = section.previousElementSibling;
      const { top, bottom } = box(section.querySelector('h2'));
      return { above: box(before).bottom - parseFloat(getComputedStyle(before).paddingBottom), top, middle: (top + bottom) / 2 };
    });
  const search = box(document.getElementById('ask'));
  const button = box(main.querySelector('#contact a'));
  return threadRoute({
    start: { x: (search.left + search.right) / 2, y: search.bottom },
    headings,
    left: button.left - SPACE,
    right: search.right,
    end: { x: button.left, y: (button.top + button.bottom) / 2 },
  });
};

// One line from the search box past each heading to the email button. It grows with the scroll.
const Thread = () => {
  const drawing = useRef(null);
  const [route, setRoute] = useState(null);
  const { moves } = useMotion();

  useEffect(() => {
    const main = drawing.current.parentElement;
    const observer = new ResizeObserver(() => {
      setRoute(drawing.current.getClientRects().length ? measure(main) : null);
    });
    observer.observe(main);
    // The line starts at the search box. An answer changes the box, but not the height of the page.
    observer.observe(document.getElementById('ask'));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!route) return undefined;
    const main = drawing.current.parentElement;
    const [line, ...knots] = drawing.current.children;
    const draw = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      // The end of the line is at 60 % of the screen, and at its lower edge at the end of the page.
      const part = 0.6 + (0.4 * window.scrollY) / (scrollHeight - clientHeight);
      const y = moves ? clientHeight * part - main.getBoundingClientRect().top : Infinity;
      line.style.strokeDashoffset = route.length - lengthAt(route, y);
      knots.forEach((knot, i) => knot.toggleAttribute('data-on', y >= route.knots[i].y));
    };
    draw();
    if (!moves) return undefined;

    let frame = 0;
    const onChange = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    window.addEventListener('scroll', onChange, { passive: true });
    window.addEventListener('resize', onChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onChange);
      window.removeEventListener('resize', onChange);
    };
  }, [route, moves]);

  return (
    <Drawing ref={drawing} aria-hidden="true">
      {route && (
        <>
          {/* The offset hides the line until the first draw. */}
          <path d={`M${route.points.join('L')}`} strokeDasharray={route.length} strokeDashoffset={route.length} />
          {route.knots.map(({ x, y }) => (
            <circle key={y} cx={x} cy={y} r="6" />
          ))}
        </>
      )}
    </Drawing>
  );
};

export default Thread;
