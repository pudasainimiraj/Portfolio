import React, { useEffect, useRef, useState } from 'react';

import { ButtonLink, ButtonLinkSecondary, Kicker, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import { projects, retrievalPath, threshold } from '../../constants/constants';
import { marks } from '../../constants/marks';
import { slug } from '../../lib/usage.mjs';
import Blueprint from '../Blueprint/Blueprint';
import MarkedText from '../MarkedText/MarkedText';
import { LobBook, MoumentelaScreen, OpenAqRoute, PassageIndex, TweetSample } from '../ProjectFigure/ProjectFigure';
import RetrievalPath from '../RetrievalPath/RetrievalPath';
import SkillChips from '../Skill/SkillChips';
import Threshold from '../Threshold/Threshold';
import { Close, Description, Links, Metric, Opening, Panel, PanelHead, Side, Sources, Split, Title, Toggle, Window, Wrap } from './ProjectsStyles';

// A project with a picture gets a full window. The others stand side by side, each with a figure.
const PICTURES = { Moumentela: MoumentelaScreen, ContextTrace: PassageIndex, 'lob-m-e': LobBook };
const FIGURES = { 'OpenAQ Data Platform': OpenAqRoute, Frameprov: TweetSample };

const windows = projects.reduce((list, project) => {
  const last = list[list.length - 1];
  if (last && !PICTURES[last[0].title] && !PICTURES[project.title]) last.push(project);
  else list.push([project]);
  return list;
}, []);

const cited = ({ title }) => Object.values(marks[title] || {}).flat().filter((mark) => mark.href);

const SourceList = ({ project }) => (
  <Sources>
    {cited(project).map(({ text, file, href }) => (
      <li key={href}>
        <span>{text}</span>
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${file}, source of "${text}"`}>
          {file}
        </a>
      </li>
    ))}
  </Sources>
);

// What a visitor can open below the window of a project.
const detailsOf = (project) =>
  [
    project.steps && { title: 'How it works', content: <Blueprint steps={project.steps} passes={project.passes} /> },
    project.title === 'ContextTrace' && { title: retrievalPath.title, content: <RetrievalPath /> },
    project.title === 'ContextTrace' && { title: threshold.title, content: <Threshold /> },
    cited(project).length > 0 && { title: 'Sources', content: <SourceList project={project} /> },
  ]
    .filter(Boolean)
    .map((detail) => ({ ...detail, id: `${slug(project.title)}-${slug(detail.title)}` }));

const Project = ({ project: p, open, onToggle }) => {
  const Figure = FIGURES[p.title];
  const figures = ((marks[p.title] || {}).metric || []).filter((mark) => !mark.href);

  return (
    <Side id={slug(p.title)}>
      <div>
        <Title data-small={Boolean(Figure) || undefined}>{p.title}</Title>
        <Kicker>{p.tagline}</Kicker>
      </div>
      <Description>{p.description}</Description>
      {p.metric && (
        <Metric>
          <MarkedText text={p.metric} marks={figures} />
        </Metric>
      )}
      {Figure && <Figure />}
      <SkillChips items={p.tags} />
      <Links>
        {p.demo && (
          <ButtonLink href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${p.title}`}>
            Live demo
          </ButtonLink>
        )}
        {p.code && (
          <ButtonLinkSecondary href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${p.title}`}>
            Code
          </ButtonLinkSecondary>
        )}
        {detailsOf(p).map(({ id, title }) => (
          <Toggle
            key={id}
            id={`${id}-toggle`}
            type="button"
            aria-expanded={open === id}
            aria-controls={id}
            onClick={() => onToggle(open === id ? '' : id)}
          >
            {title}
          </Toggle>
        ))}
      </Links>
    </Side>
  );
};

// One window: the text and the picture of a project, or two small projects. The details open below
// it, one at a time, and get the full width. All of them are in the static page; without script
// they are open (see the style in _document.js).
const ProjectWindow = ({ list }) => {
  const frame = useRef(null);
  const [open, setOpen] = useState('');
  const Picture = PICTURES[list[0].title];

  useEffect(() => {
    if (!open) return;
    const panel = document.getElementById(open);
    panel.focus({ preventScroll: true });
    panel.scrollIntoView();
  }, [open]);

  // Goes back to the project, or to the button where the project is higher than the screen.
  const close = () => {
    const toggle = document.getElementById(`${open}-toggle`);
    toggle.focus({ preventScroll: true });
    if (frame.current.firstElementChild.offsetHeight > window.innerHeight) toggle.scrollIntoView({ block: 'center' });
    else frame.current.scrollIntoView();
    setOpen('');
  };
  const onKeyDown = (event) => {
    if (event.key === 'Escape') close();
  };

  return (
    <Window ref={frame}>
      <Split data-two={!Picture || undefined}>
        {list.map((project) => (
          <Project key={project.title} project={project} open={open} onToggle={setOpen} />
        ))}
        {Picture && <Picture href={list[0].demo} />}
      </Split>
      {list.flatMap(detailsOf).map(({ id, title, content }) => (
        <Panel key={id} id={id} data-panel hidden={open !== id} tabIndex={-1} onKeyDown={onKeyDown}>
          <PanelHead>
            <h4>{title}</h4>
            <Close type="button" onClick={close}>
              Close
            </Close>
          </PanelHead>
          {content}
        </Panel>
      ))}
    </Window>
  );
};

const Projects = () => (
  <Wrap id="projects">
    <Opening>
      <SectionTitle>Projects</SectionTitle>
      <SectionText>Each project states the problem, what I built and a measured result.</SectionText>
    </Opening>
    {windows.map((list) => (
      <ProjectWindow key={list[0].title} list={list} />
    ))}
  </Wrap>
);

export default Projects;
