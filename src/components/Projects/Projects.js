import React, { useState } from 'react';

import { Card, CardTitle, Container, Kicker, Section, SectionHeader, SectionText, SectionTitle, TextLink } from '../../styles/GlobalComponents';
import { projects } from '../../constants/constants';
import { marks } from '../../constants/marks';
import { slug } from '../../lib/usage.mjs';
import Blueprint from '../Blueprint/Blueprint';
import MarkedText from '../MarkedText/MarkedText';
import { LobBook, MoumentelaScreen, OpenAqRoute, TweetSample } from '../ProjectFigure/ProjectFigure';
import RetrievalPath from '../RetrievalPath/RetrievalPath';
import SkillChips from '../Skill/SkillChips';
import Threshold from '../Threshold/Threshold';
import { Beside, Description, Grid, Links, Metric, Sources, Stack, WideCard } from './ProjectsStyles';

// The picture of each project. A wide project gets the full width of the page.
const FIGURES = {
  Moumentela: { wide: true, Screen: MoumentelaScreen },
  ContextTrace: { wide: true, Below: [RetrievalPath, Threshold] },
  'lob-m-e': { wide: true, Screen: LobBook },
  'OpenAQ Data Platform': { Below: [OpenAqRoute] },
  Frameprov: { Below: [TweetSample] },
};

const Project = ({ project: p }) => {
  const { wide, Screen, Below = [] } = FIGURES[p.title] || {};
  // The source that the visitor points at, in the text or in the list.
  const [lit, setLit] = useState('');
  const { description = [], metric = [] } = marks[p.title] || {};
  const sources = [...description, ...metric].filter((mark) => mark.href);

  const text = (
    <Stack>
      <div>
        <CardTitle>{p.title}</CardTitle>
        <Kicker>{p.tagline}</Kicker>
      </div>
      <Description>
        <MarkedText text={p.description} marks={description} lit={lit} onLit={setLit} />
      </Description>
      {p.metric && (
        <Metric>
          <MarkedText text={p.metric} marks={metric} lit={lit} onLit={setLit} />
        </Metric>
      )}
      {sources.length > 0 && (
        <Sources>
          <p>Sources</p>
          <ol>
            {sources.map((source) => (
              <li key={source.href} data-lit={lit === source.href || undefined}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${source.file}, source of "${source.text}"`}
                  onPointerEnter={() => setLit(source.href)}
                  onPointerLeave={() => setLit('')}
                  onFocus={() => setLit(source.href)}
                  onBlur={() => setLit('')}
                >
                  {source.file}
                </a>
              </li>
            ))}
          </ol>
        </Sources>
      )}
    </Stack>
  );

  return (
    <Card id={slug(p.title)} as={wide && WideCard}>
      {Screen ? (
        <Beside>
          {text}
          <Screen href={p.demo} />
        </Beside>
      ) : (
        text
      )}
      {p.steps && <Blueprint steps={p.steps} passes={p.passes} />}
      {Below.map((Figure, i) => (
        <Figure key={i} />
      ))}
      <SkillChips items={p.tags} />
      {(p.code || p.demo) && (
        <Links>
          {p.code && (
            <TextLink href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${p.title}`}>
              Code
            </TextLink>
          )}
          {p.demo && (
            <TextLink href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${p.title}`}>
              Live demo
            </TextLink>
          )}
        </Links>
      )}
    </Card>
  );
};

const Projects = () => (
  <Section id="projects">
    <Container>
      <SectionHeader>
        <SectionTitle>Projects</SectionTitle>
        <SectionText>Each project states the problem, what I built and a measured result.</SectionText>
      </SectionHeader>
      <Grid>
        {projects.map((p) => (
          <Project key={p.title} project={p} />
        ))}
      </Grid>
    </Container>
  </Section>
);

export default Projects;
