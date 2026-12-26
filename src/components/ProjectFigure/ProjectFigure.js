import React, { useRef } from 'react';

import { asset, projectFigures } from '../../constants/constants';
import { useEntrance } from '../../hooks/useEntrance';
import { seeded } from '../../lib/random.mjs';
import PassageField from '../PassageField/PassageField';
import { Caption, Note, Page, Phone, Scene, Stage, Stations } from './ProjectFigureStyles';

const { lobBook, moumentela, openAq, passages, tweets } = projectFigures;

// The real start page of the app. It scrolls in its frame on hover and on focus, and shows a
// part of it one time when it comes on the screen.
export const MoumentelaScreen = ({ href }) => {
  const frame = useRef(null);
  const phase = useEntrance(frame);

  return (
    <Stage $ground="paper">
      <Phone ref={frame} href={href} target="_blank" rel="noopener noreferrer" data-phase={phase}>
        <img src={asset('/images/moumentela-phone.webp')} width="546" height="5040" alt={moumentela} loading="lazy" decoding="async" />
      </Phone>
    </Stage>
  );
};

// The real index behind the evaluation of ContextTrace.
export const PassageIndex = () => (
  <Stage $ground="accent1">
    <PassageField />
    <Note>{passages}</Note>
  </Stage>
);

// The real order book page of the app. A script sent the orders.
export const LobBook = () => (
  <Stage $ground="sky" $note>
    <Page src={asset('/images/lob-m-e-book.webp')} width="1440" height="1533" alt={lobBook.description} loading="lazy" decoding="async" />
    <Note>{lobBook.caption}</Note>
  </Stage>
);

const random = seeded(11);
const STATIONS = Array.from({ length: 12 }, (_, i) => ({
  x: Math.round(8 + random() * 70),
  y: Math.round(10 + ((i * 7) % 12) * 9 + random() * 6),
}));
const CELLS = Array.from({ length: 24 }, (_, i) => ({ x: 356 + (i % 4) * 21, y: 14 + Math.floor(i / 4) * 17 }));

// The route that the project text states: measurements from many stations go through Airflow
// and the repository layer into the rows of a table.
export const OpenAqRoute = () => {
  const figure = useRef(null);
  const phase = useEntrance(figure);

  return (
    <Scene ref={figure} role="img" aria-label={openAq.description} data-phase={phase}>
      <svg viewBox="0 0 440 120" aria-hidden="true">
        {STATIONS.map(({ x, y }, i) => (
          <g key={i}>
            <path className="route" d={`M${x} ${y} C110 ${y} 110 60 150 60`} />
            <circle className="station" cx={x} cy={y} r="4" />
            <circle
              className="record"
              r="4"
              style={{ offsetPath: `path("M${x} ${y} C110 ${y} 110 60 150 60 H356")`, '--i': i }}
            />
          </g>
        ))}
        <path className="route" d="M190 60 H356" />
        <rect className="solid" x="140" y="24" width="60" height="72" rx="10" />
        {[0, 1, 2].map((i) => (
          <rect key={i} className="task" x="158" y={36 + i * 18} width="24" height="10" rx="3" />
        ))}
        <rect className="solid" x="258" y="16" width="14" height="88" rx="5" />
        <rect className="solid" x="278" y="16" width="14" height="88" rx="5" />
        {CELLS.map(({ x, y }, i) => (
          <rect key={`${x}-${y}`} className="cell" x={x} y={y} width="17" height="12" rx="3" style={{ '--i': i }} />
        ))}
      </svg>
      <Stations aria-hidden="true">
        {openAq.labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </Stations>
    </Scene>
  );
};

const MARKS = Array.from({ length: 100 }, (_, i) => ({ x: (i % 20) * 22 + 2, y: Math.floor(i / 20) * 24 + 2 }));

// The sample of 100 tweets that the project text names. The page states no result, so the
// figure shows the reading and no result.
export const TweetSample = () => {
  const figure = useRef(null);
  const phase = useEntrance(figure);

  return (
    <Scene ref={figure} role="img" aria-label={tweets.description} data-phase={phase}>
      <svg viewBox="0 0 440 120" aria-hidden="true">
        {MARKS.map(({ x, y }, i) => (
          <path key={i} className="tweet" d={`M${x + 4} ${y} h10 a4 4 0 0 1 4 4 v6 a4 4 0 0 1 -4 4 h-6 l-4 4 v-4 a4 4 0 0 1 -4 -4 v-6 a4 4 0 0 1 4 -4 z`} style={{ '--i': i }} />
        ))}
      </svg>
      <Caption aria-hidden="true">{tweets.caption}</Caption>
    </Scene>
  );
};
