import React, { useEffect, useRef, useState } from 'react';

import { live, threshold } from '../../constants/constants';
import evaluation from '../../data/evaluation.json';
import { useEntrance } from '../../hooks/useEntrance';
import { counts, lanes, result } from '../../lib/threshold.mjs';
import { Hidden } from '../../styles/GlobalComponents';
import {
  Axis,
  Counter,
  Counters,
  Figure,
  Heading,
  Intro,
  Key,
  Legend,
  Mark,
  Plot,
  Preset,
  Presets,
  Readout,
  Refused,
  Row,
  RowLabel,
  Slider,
  Source,
  Table,
  Tick,
  Tools,
} from './ThresholdStyles';

const MIN = 0.69;
const MAX = 0.92;
const MARK = 16;
const percent = (score) => ((score - MIN) / (MAX - MIN)) * 100;

const sorted = [...evaluation.questions].sort((a, b) => a.score - b.score);
const rows = [
  { label: threshold.answerable, questions: sorted.filter((q) => q.answerable) },
  { label: threshold.unanswerable, questions: sorted.filter((q) => !q.answerable) },
];

const describe = (q) => {
  if (!q.answerable) return 'no discussion answers it';
  return q.rank ? `labelled answer at rank ${q.rank}` : 'labelled answer not in the first five';
};

const sentence = (line) => {
  const { right, refused, lost } = counts(evaluation.questions, line);
  return `${line.toFixed(4)}: ${right} of 20 right, ${refused} of 5 refused, ${lost} of 20 lost`;
};

const Threshold = () => {
  const figure = useRef(null);
  const plot = useRef(null);
  const frame = useRef(0);
  const phase = useEntrance(figure);
  const [width, setWidth] = useState(900);
  const [line, setLine] = useState(threshold.today);
  const [shown, setShown] = useState(null);
  const [said, setSaid] = useState('');

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(plot.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const drag = (event) => {
    cancelAnimationFrame(frame.current);
    // The slider says its own value. An empty text lets the same preset speak again.
    setSaid('');
    setLine(Number(event.target.value));
  };

  // A preset moves the line slowly, so that the visitor sees which marks it passes. A screen
  // reader hears the result one time, when the line stands still.
  const sweep = (target) => {
    cancelAnimationFrame(frame.current);
    const arrive = () => {
      setLine(target);
      setSaid(sentence(target));
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      arrive();
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / 700, 1);
      if (t === 1) {
        arrive();
        return;
      }
      setLine(line + (target - line) * (1 - (1 - t) ** 3));
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  // One tab stop for each row; the arrow keys go from mark to mark.
  const move = (event) => {
    const step = { ArrowRight: 'nextElementSibling', ArrowLeft: 'previousElementSibling' }[event.key];
    const next = step && event.target[step];
    if (next) {
      event.preventDefault();
      next.focus();
    }
  };

  const { right, refused, lost } = counts(evaluation.questions, line);

  return (
    <Figure ref={figure} data-phase={phase} style={{ '--line': `${percent(line)}%` }}>
      <Heading>{threshold.title}</Heading>
      <Intro>{threshold.intro}</Intro>

      <Legend>
        <li>
          <Key data-result="right" /> Labelled answer in the top 3
        </li>
        <li>
          <Key data-result="miss" /> Another passage in the top 3
        </li>
        <li>
          <Key data-result="none" /> No discussion answers it
        </li>
      </Legend>

      <Plot ref={plot}>
        <Refused />
        {rows.map(({ label, questions }) => {
          const lane = lanes(questions.map((q) => (percent(q.score) / 100) * width), MARK + 2);
          return (
            <React.Fragment key={label}>
              <RowLabel>{label}</RowLabel>
              <Row role="group" aria-label={label} onKeyDown={move} style={{ height: (Math.max(...lane) + 1) * (MARK + 2) }}>
                {questions.map((q, i) => (
                  <Mark
                    key={q.id}
                    type="button"
                    tabIndex={i === 0 ? 0 : -1}
                    aria-label={`${q.question} Score ${q.score.toFixed(3)}, ${describe(q)}`}
                    data-result={result(q)}
                    data-off={q.score < line || undefined}
                    data-shown={(shown && shown.id === q.id) || undefined}
                    onPointerEnter={() => setShown(q)}
                    onFocus={() => setShown(q)}
                    onClick={() => setShown(q)}
                    style={{ left: `${percent(q.score)}%`, bottom: lane[i] * (MARK + 2), '--i': i }}
                  />
                ))}
              </Row>
            </React.Fragment>
          );
        })}
        <Slider
          type="range"
          min={MIN}
          max={MAX}
          step="0.0001"
          value={line}
          onChange={drag}
          aria-label={threshold.slider}
          aria-valuetext={sentence(line)}
        />
        <Axis aria-hidden="true">
          {[0.7, 0.75, 0.8, 0.85, 0.9].map((tick) => (
            <Tick key={tick} style={{ left: `${percent(tick)}%` }}>
              {tick.toFixed(2)}
            </Tick>
          ))}
        </Axis>
      </Plot>

      <Readout aria-hidden="true">
        {shown ? (
          <>
            <strong>{shown.score.toFixed(3)}</strong> {shown.question} <span>({describe(shown)})</span>
          </>
        ) : (
          threshold.hint
        )}
      </Readout>

      <Hidden role="status">{said}</Hidden>
      <Tools>
        <Presets role="group" aria-label={threshold.slider}>
          {threshold.presets.map(({ at, text }) => (
            <Preset key={at} type="button" aria-pressed={line === at} onClick={() => sweep(at)}>
              {text}
            </Preset>
          ))}
        </Presets>
        <Table>
          <summary>{threshold.table}</summary>
          <div>
            <table>
              <thead>
                <tr>
                  <th scope="col">Question</th>
                  <th scope="col">Repository</th>
                  <th scope="col">Score</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {[...sorted].reverse().map((q) => (
                  <tr key={q.id}>
                    <td>{q.question}</td>
                    <td>{q.repo}</td>
                    <td>{q.score.toFixed(3)}</td>
                    <td>{describe(q)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Table>
      </Tools>

      <Counters>
        <Counter>
          <strong>{right}</strong> of 20 get the labelled answer in the top 3
        </Counter>
        <Counter>
          <strong>{refused}</strong> of 5 without an answer are refused
        </Counter>
        <Counter>
          <strong>{lost}</strong> of 20 with an answer are refused by mistake
        </Counter>
      </Counters>

      <Source>
        {threshold.source}{' '}
        <a href={live.evaluation} target="_blank" rel="noopener noreferrer">
          How it was measured
        </a>
      </Source>
    </Figure>
  );
};

export default Threshold;
