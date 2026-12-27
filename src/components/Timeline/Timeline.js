import React, { useRef } from 'react';

import { education, experience, studyMonths } from '../../constants/constants';
import { useEntrance } from '../../hooks/useEntrance';
import { month, span, years } from '../../lib/timeline.mjs';
import { slug } from '../../lib/usage.mjs';
import { Bar, Frame, Label, Lane, LaneName, Row, Track, Year, Years } from './TimelineStyles';

// "BSc (Hons) Computer Science (First Class)" without its class, for the bar and for the link.
export const degreeName = (degree) => degree.replace(/ \([^)]*\)$/, '');

const FROM = month('July 2017');
// next.config.js sets the month of the build, so the server and the browser draw the same axis.
const TO = month(process.env.BUILD_MONTH) + 1;

const place = (at) => ((at - FROM) / (TO - FROM)) * 100;
const lanes = [
  {
    name: 'Work',
    entries: [...experience].reverse().map((r) => ({ name: r.company, period: r.period, title: r.title, more: r.period, ...span(r.period, FROM, TO) })),
  },
  {
    name: 'Study',
    entries: [...education].reverse().map((e) => {
      const name = degreeName(e.degree);
      return { name, period: e.period, title: e.school, grade: e.grade, more: e.grade, ...span(studyMonths[name], FROM, TO) };
    }),
  },
].map((lane) => ({ ...lane, entries: lane.entries.map((entry) => ({ ...entry, id: slug(entry.name), lane: lane.name })) }));
const all = lanes.flatMap(({ entries }) => entries);

const LaneRow = ({ name, entries, selected, onPoint, onPick }) => (
  <Lane>
    <LaneName>{name}</LaneName>
    <Track aria-label={name}>
      {entries.map((entry) => (
        <li key={entry.id}>
          <Bar
            type="button"
            aria-label={[entry.name, entry.period, entry.title, entry.grade].filter(Boolean).join(', ')}
            aria-expanded={entry.id === selected}
            aria-controls={entry.id}
            data-open={entry.open || undefined}
            data-on={entry.id === selected || undefined}
            onPointerEnter={(event) => event.pointerType !== 'touch' && onPoint(entry.id)}
            onPointerLeave={() => onPoint('')}
            onFocus={() => onPoint(entry.id)}
            onBlur={() => onPoint('')}
            onClick={() => onPick(entry.id)}
            style={{ '--start': `${entry.start}%`, '--long': `${entry.long}%`, '--from': entry.start / 100, '--for': entry.long / 100 }}
          >
            <span>{entry.name}</span>
          </Bar>
        </li>
      ))}
    </Track>
  </Lane>
);

// Work and study on one axis, drawn to scale. A label stands between the two lanes, next to the
// entry that the visitor points at or that is open: the role, or the university and the grade.
// Each bar opens the details of its entry.
const Timeline = ({ selected, pointed, onPoint, onPick }) => {
  const frame = useRef(null);
  const phase = useEntrance(frame);
  const entry = all.find(({ id }) => id === (pointed || selected));
  const middle = entry.start + entry.long / 2;
  const [work, study] = lanes;

  return (
    <Frame ref={frame} data-phase={phase}>
      <LaneRow {...work} selected={selected} onPoint={onPoint} onPick={onPick} />
      {/* The name of each button has the same words. */}
      <Row aria-hidden="true">
        <Label data-lane={entry.lane} style={{ '--at': middle }}>
          <div key={entry.id}>
            <strong>{entry.title}</strong>
            {entry.more}
          </div>
        </Label>
      </Row>
      <LaneRow {...study} selected={selected} onPoint={onPoint} onPick={onPick} />
      <Years aria-hidden="true">
        {years(FROM, TO).map((year) => (
          <Year key={year} style={{ '--start': `${place(year * 12)}%` }}>
            {year}
          </Year>
        ))}
      </Years>
    </Frame>
  );
};

export default Timeline;
