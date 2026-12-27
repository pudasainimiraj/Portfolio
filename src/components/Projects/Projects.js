import React, { useRef, useState } from 'react';
import { FiPlus } from 'react-icons/fi';

import { ButtonLinkSecondary, CardTitle, Clip, Container, Inside, Kicker, Section, SectionHeader, SectionText, SectionTitle, TextLink } from '../../styles/GlobalComponents';
import { projects } from '../../constants/constants';
import { marks } from '../../constants/marks';
import { useArrival } from '../../hooks/useArrival';
import { numbered } from '../../lib/marks.mjs';
import { slug } from '../../lib/usage.mjs';
import Blueprint from '../Blueprint/Blueprint';
import Choice from '../Choice/Choice';
import MarkedText from '../MarkedText/MarkedText';
import { ContextTraceDemo, LobBook, MoumentelaScreen, OpenAqRoute, TweetSample } from '../ProjectFigure/ProjectFigure';
import RetrievalPath from '../RetrievalPath/RetrievalPath';
import SkillNames from '../Skill/SkillNames';
import Threshold from '../Threshold/Threshold';
import { Bar, Description, Folder, Line, Metric, Overview, Paper, Picture, Place, Proofs, Room, Sign, Stack, Tab, Work } from './ProjectsStyles';

// The picture of each project, and the figures that explain it. Each figure has its own button.
const FIGURES = {
  Moumentela: { Screen: MoumentelaScreen },
  ContextTrace: { Screen: ContextTraceDemo, more: { 'When it refuses': Threshold, 'How it works': RetrievalPath } },
  'lob-m-e': { Screen: LobBook },
  'OpenAQ Data Platform': { Screen: OpenAqRoute },
  Frameprov: { Screen: TweetSample },
};

const Code = ({ project: p, sources }) => (
  <Work>
    <div>
      <h4>Built with</h4>
      <SkillNames items={p.tags} />
      {p.code && (
        <ButtonLinkSecondary href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}>
          Open on GitHub
        </ButtonLinkSecondary>
      )}
    </div>
    {sources.length > 0 && (
      <div>
        <h4>Where to check it</h4>
        <Proofs>
          {sources.map(({ text, file, href }) => (
            <li key={href}>
              {text}
              <a href={href} target="_blank" rel="noopener noreferrer">
                {file}
              </a>
            </li>
          ))}
        </Proofs>
      </div>
    )}
  </Work>
);

// The parts of a project, one for each button. Only the first one is open at the start.
const partsOf = (p) => {
  const { Screen, more = {} } = FIGURES[p.title];
  const { description: words, metric: figures } = marks[p.title] || {};
  const [description, metric] = numbered(words, figures);
  const sources = [...description, ...metric].filter((mark) => mark.href);

  return {
    Overview: (
      <Overview>
        <Description>
          <MarkedText text={p.description} marks={description} />
        </Description>
        <Picture>
          <Screen href={p.demo} />
        </Picture>
      </Overview>
    ),
    ...(p.steps && { 'How it works': <Blueprint steps={p.steps} passes={p.passes} /> }),
    ...Object.fromEntries(Object.entries(more).map(([name, Figure]) => [name, <Figure key={name} />])),
    ...(p.metric && {
      Results: (
        <Metric>
          <MarkedText text={p.metric} marks={metric} />
        </Metric>
      ),
    }),
    [p.code ? 'Code' : 'Built with']: <Code project={p} sources={sources} />,
  };
};

const Project = ({ project: p, place, open, onToggle }) => {
  const id = slug(p.title);
  const parts = partsOf(p);
  const [part, setPart] = useState('Overview');

  return (
    <Folder id={id} data-open={open || undefined} style={{ '--place': place }}>
      <CardTitle>
        <Tab type="button" aria-expanded={open} aria-controls={`${id}-inside`} onClick={onToggle}>
          {p.title}
        </Tab>
      </CardTitle>
      <Paper>
        <Line>
          <Kicker>{p.tagline}</Kicker>
          <Sign aria-hidden="true">
            <FiPlus size={22} />
          </Sign>
        </Line>
        <Inside id={`${id}-inside`} data-inside>
          <Clip>
            <Room>
              <Bar>
                <Choice label={`Parts of ${p.title}`} options={Object.keys(parts)} value={part} onChange={setPart} />
                {p.demo && (
                  <TextLink href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${p.title}`}>
                    Live demo
                  </TextLink>
                )}
              </Bar>
              {Object.entries(parts).map(([name, content]) => (
                <Place key={name} data-place hidden={name !== part}>
                  {content}
                </Place>
              ))}
            </Room>
          </Clip>
        </Inside>
      </Paper>
    </Folder>
  );
};

const ids = projects.map((p) => slug(p.title));

// The projects as a stack of folders. One folder is open at a time. It takes the window, and the
// address of the page names it, so a link can open it too.
const Projects = () => {
  const stack = useRef(null);
  const [open, setOpen] = useState('');

  // The folder goes to the top of the window while it opens. An open folder above it closes at the
  // same time, so its height does not count.
  const show = (id) => {
    const folders = [...stack.current.children];
    const folder = folders[ids.indexOf(id)];
    const above = folders.slice(0, ids.indexOf(id)).find((element) => element.id === open);
    const closes = above ? above.querySelector('[data-inside]').offsetHeight : 0;
    const space = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + parseFloat(getComputedStyle(folder).scrollMarginTop);
    setOpen(id);
    window.scrollTo({ top: folder.getBoundingClientRect().top + window.scrollY - closes - space });
  };
  useArrival(ids, show);

  const toggle = (id) => {
    const closes = open === id;
    window.history.replaceState(null, '', closes ? window.location.pathname + window.location.search : `#${id}`);
    if (closes) setOpen('');
    else show(id);
  };

  return (
    <Section id="projects">
      <Container>
        <SectionHeader>
          <SectionTitle>Projects</SectionTitle>
          <SectionText>Each project states the problem, what I built and a measured result.</SectionText>
        </SectionHeader>
        <Stack ref={stack}>
          {projects.map((p, i) => (
            <Project key={p.title} project={p} place={i} open={open === ids[i]} onToggle={() => toggle(ids[i])} />
          ))}
        </Stack>
      </Container>
    </Section>
  );
};

export default Projects;
