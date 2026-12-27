import React, { useRef, useState } from 'react';

import { retrievalPath } from '../../constants/constants';
import { useEntrance } from '../../hooks/useEntrance';
import { nearest, seeded } from '../../lib/random.mjs';
import { Again, Figure, Head, Scene, Title } from './RetrievalPathStyles';

const { labels } = retrievalPath;

// The two drawings share their parts. Each place has a centre, and its label lies below it.
const WIDE = {
  size: [1024, 300],
  places: { source: [70, 66], queue: [280, 66], embed: [490, 66], question: [70, 206], embedQuestion: [490, 206], passages: [954, 128] },
  field: { x: 650, y: 20, width: 210, height: 216 },
  index: 'M70 66 H490 H690',
  ask: 'M70 206 H490 H650',
  out: 'M860 128 H900',
};
const TALL = {
  size: [320, 700],
  places: { source: [76, 40], queue: [76, 150], embed: [76, 260], question: [244, 40], embedQuestion: [244, 260], passages: [160, 600] },
  field: { x: 40, y: 336, width: 240, height: 180 },
  index: 'M76 40 V260 V370',
  ask: 'M244 40 V260 V336',
  out: 'M160 516 V556',
};

const BARS = [9, 22, 14, 30, 11, 26, 18, 34, 13, 24, 8, 20];

// Points in three loose groups. This is a drawing of an index, not a map of real embeddings.
const random = seeded(7);
const POINTS = Array.from({ length: 84 }, (_, i) => {
  const [cx, cy] = [[0.28, 0.3], [0.7, 0.42], [0.42, 0.76]][i % 3];
  const angle = random() * Math.PI * 2;
  const radius = Math.sqrt(random()) * 0.27;
  return { x: Math.min(Math.max(cx + Math.cos(angle) * radius, 0.05), 0.95), y: Math.min(Math.max(cy + Math.sin(angle) * radius, 0.06), 0.94) };
});
const QUERY = { x: 0.62, y: 0.4 };
const FOUND = nearest(POINTS, QUERY, 3);
const NEW = POINTS[0];

const Label = ({ at: [x, y], lines }) => (
  <text x={x} y={y} textAnchor="middle">
    {lines.map((line, i) => (
      <tspan key={line} x={x} dy={i === 0 ? 0 : 18}>
        {line}
      </tspan>
    ))}
  </text>
);

const Card = ({ x, y, width = 58, lit }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="solid" width={width} height="24" rx="5" />
    <rect className={lit ? 'lit' : 'faint'} x="8" y="7" width={width * 0.62} height="3" rx="1.5" />
    <rect className="faint" x="8" y="14" width={width * 0.4} height="3" rx="1.5" />
  </g>
);

const Vector = ({ at: [x, y], lit }) => (
  <g className="vector">
    <rect className="solid" x={x - 48} y={y - 24} width="96" height="48" rx="8" />
    {BARS.map((bar, i) => (
      <rect key={i} className={lit ? 'lit' : 'mark'} x={x - 40 + i * 7} y={y - bar / 2} width="4" height={bar} rx="2" style={{ '--i': i }} />
    ))}
  </g>
);

const Drawing = ({ size: [width, height], places, field, index, ask, out }) => {
  const round = (value) => Math.round(value * 10) / 10;
  const at = (point) => [round(field.x + point.x * field.width), round(field.y + point.y * field.height)];
  const below = ([x, y], gap = 46) => [x, y + gap];
  const [qx, qy] = at(QUERY);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <path className="edge" d={index} />
      <path className="edge" d={ask} />
      <path className="edge" d={out} />
      <circle className="token" r="6" style={{ offsetPath: `path("${index}")`, '--start': '0.1s', '--long': '1.5s' }} />
      <circle className="token lit" r="6" style={{ offsetPath: `path("${ask}")`, '--start': '1.8s', '--long': '1.4s' }} />

      <Card x={places.source[0] - 36} y={places.source[1] - 25} />
      <Card x={places.source[0] - 24} y={places.source[1] - 9} />
      <Label at={below(places.source)} lines={labels.source} />

      <rect className="solid" x={places.queue[0] - 48} y={places.queue[1] - 16} width="96" height="32" rx="8" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className="mark" x={places.queue[0] - 40 + i * 17} y={places.queue[1] - 6} width="12" height="12" rx="3" />
      ))}
      <Label at={below(places.queue)} lines={labels.queue} />

      <Vector at={places.embed} />
      <Label at={below(places.embed)} lines={labels.embed} />

      <rect className="solid" x={places.question[0] - 40} y={places.question[1] - 18} width="80" height="36" rx="18" />
      <rect className="lit" x={places.question[0] - 24} y={places.question[1] - 6} width="48" height="4" rx="2" />
      <rect className="lit" x={places.question[0] - 24} y={places.question[1] + 3} width="30" height="4" rx="2" />
      <Label at={below(places.question)} lines={labels.question} />

      <Vector at={places.embedQuestion} lit />
      <Label at={below(places.embedQuestion)} lines={labels.embedQuestion} />

      <rect className="solid" {...field} rx="12" />
      {POINTS.map((point) => {
        const [x, y] = at(point);
        const found = FOUND.includes(point);
        return <circle key={`${point.x}`} className={`${found ? 'found' : 'mark'}${point === NEW ? ' new' : ''}`} cx={x} cy={y} r={found ? 5 : 3} />;
      })}
      {FOUND.map((point) => {
        const [x, y] = at(point);
        return <line key={`${point.x}`} className="near" x1={qx} y1={qy} x2={x} y2={y} pathLength="1" />;
      })}
      <circle className="query" cx={qx} cy={qy} r="7" />
      <Label at={[field.x + field.width / 2, field.y + field.height + 24]} lines={labels.field} />

      {[0, 1, 2].map((i) => (
        <g key={i} className="passage" style={{ '--i': i }}>
          <Card x={places.passages[0] - 42} y={places.passages[1] - 44 + i * 30} width={84} lit />
        </g>
      ))}
      <Label at={below(places.passages, 68)} lines={labels.passages} />
    </svg>
  );
};

const RetrievalPath = () => {
  const figure = useRef(null);
  const phase = useEntrance(figure);
  // A new key draws the scene again from its start.
  const [run, setRun] = useState(0);

  return (
    <Figure ref={figure}>
      <Head>
        <Title>{retrievalPath.title}</Title>
        <Again type="button" onClick={() => setRun(run + 1)}>
          {retrievalPath.again}
        </Again>
      </Head>
      <Scene key={run} role="img" aria-label={retrievalPath.description} data-phase={run > 0 ? 'play' : phase}>
        <Drawing {...WIDE} />
        <Drawing {...TALL} />
      </Scene>
    </Figure>
  );
};

export default RetrievalPath;
