import React, { useRef } from 'react';

import { Letter, Title, Word } from './HeroStyles';

// The width of each letter in Space Grotesk at weight 700, in em. A letter keeps this width when
// its weight changes, so the name never moves. An unknown letter takes its own width.
const WIDTHS = { M: 0.882, P: 0.604, a: 0.578, d: 0.638, i: 0.266, j: 0.268, n: 0.616, r: 0.396, s: 0.524, u: 0.616 };
const HEAVY = 700;
const LIGHT = 300;
const REACH = 1.2;

// The name as the largest thing on the first screen. The letters gain their weight one after the
// other, and give way to the pointer. A screen reader gets the name as one text.
const LivingName = ({ name }) => {
  const title = useRef(null);
  const letters = () => [...title.current.querySelectorAll('[data-letter]')];

  const onPointerMove = (event) => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const size = parseFloat(getComputedStyle(title.current).fontSize);
    const weights = letters().map((letter) => {
      const box = letter.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - box.left - box.width / 2, (event.clientY - box.top - box.height / 2) / 2) / size;
      return HEAVY - (HEAVY - LIGHT) * Math.max(0, 1 - distance / REACH);
    });
    letters().forEach((letter, i) => {
      letter.style.fontWeight = Math.round(weights[i]);
    });
  };

  const onPointerLeave = () =>
    letters().forEach((letter) => {
      letter.style.fontWeight = '';
    });

  let count = 0;
  return (
    <Title ref={title} aria-label={name} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      {name.split(' ').map((word, w) => (
        <React.Fragment key={word}>
          {w > 0 && ' '}
          <Word aria-hidden="true">
            {[...word].map((letter) => {
              const i = count++;
              return (
                <Letter key={i} data-letter style={{ '--i': i, width: WIDTHS[letter] && `${(WIDTHS[letter] - 0.04).toFixed(3)}em` }}>
                  {letter}
                </Letter>
              );
            })}
          </Word>
        </React.Fragment>
      ))}
    </Title>
  );
};

export default LivingName;
