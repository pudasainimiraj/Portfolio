import React from 'react';

import { Card, CardTitle, Chip, ChipList, Container, Kicker, Section, SectionHeader, SectionText, SectionTitle, TextLink } from '../../styles/GlobalComponents';
import { projects } from '../../constants/constants';
import { Description, Grid, Links, Metric, Step, Steps, StepsTitle, WideCard } from './ProjectsStyles';

const Projects = () => (
  <Section id="projects">
    <Container>
      <SectionHeader>
        <SectionTitle>Projects</SectionTitle>
        <SectionText>Each project states the problem, what I built and a measured result.</SectionText>
      </SectionHeader>
      <Grid>
        {projects.map((p) => (
          <Card key={p.title} as={p.steps && WideCard}>
            <div>
              <CardTitle>{p.title}</CardTitle>
              <Kicker>{p.tagline}</Kicker>
            </div>
            <Description>{p.description}</Description>
            {p.steps && (
              <div>
                <StepsTitle>How it works</StepsTitle>
                <Steps>
                  {p.steps.map((s) => (
                    <Step key={s.name}>
                      <strong>{s.name}</strong>
                      <p>{s.text}</p>
                    </Step>
                  ))}
                </Steps>
              </div>
            )}
            {p.metric && <Metric>{p.metric}</Metric>}
            <ChipList aria-label="Stack">
              {p.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </ChipList>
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
        ))}
      </Grid>
    </Container>
  </Section>
);

export default Projects;
