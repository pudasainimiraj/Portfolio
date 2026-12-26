import React, { useRef } from 'react';

import { education, experience, studyMonths } from '../../constants/constants';
import { useEntrance } from '../../hooks/useEntrance';
import { month, span, years } from '../../lib/timeline.mjs';
import { slug } from '../../lib/usage.mjs';
import { Bar, Frame, Lane, LaneName, Track, Year, Years } from './TimelineStyles';

// "BSc (Hons) Computer Science (First Class)" without its class, for the bar and for the link.
export const degreeName = (degree) => degree.replace(/ \([^)]*\)$/, '');

const FROM = month('July 2017');
// next.config.js sets the month of the build, so the server and the browser draw the same axis.
const TO = month(process.env.BUILD_MONTH) + 1;

const place = (at) => ((at - FROM) / (TO - FROM)) * 100;
const lanes = [
  {
    name: 'Work',
    entries: [...experience].reverse().map((r) => ({ name: r.company, period: r.period, ...span(r.period, FROM, TO) })),
  },
  {
    name: 'Study',
    entries: [...education].reverse().map((e) => {
      const name = degreeName(e.degree);
      return { name, period: e.period, ...span(studyMonths[name], FROM, TO) };
    }),
  },
];

// Work and study on one axis, drawn to scale. Each bar is a link to its entry below.
const Timeline = ({ onPoint }) => {
  const frame = useRef(null);
  const phase = useEntrance(frame);

  return (
    <Frame ref={frame} data-phase={phase}>
      {lanes.map(({ name, entries }) => (
        <Lane key={name}>
          <LaneName>{name}</LaneName>
          <Track aria-label={name}>
            {entries.map((entry) => (
              <li key={entry.name}>
                <Bar
                  href={`#${slug(entry.name)}`}
                  aria-label={`${entry.name}, ${entry.period}`}
                  data-open={entry.open || undefined}
                  onPointerEnter={() => onPoint(entry.name)}
                  onPointerLeave={() => onPoint('')}
                  onFocus={() => onPoint(entry.name)}
                  onBlur={() => onPoint('')}
                  style={{ '--start': `${entry.start}%`, '--long': `${entry.long}%`, '--from': entry.start / 100, '--for': entry.long / 100 }}
                >
                  <span>{entry.name}</span>
                </Bar>
              </li>
            ))}
          </Track>
        </Lane>
      ))}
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
