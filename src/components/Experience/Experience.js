import React, { useState } from 'react';

import { Card, Container, Hidden, Section, SectionHeader, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import { education, experience } from '../../constants/constants';
import { useArrival } from '../../hooks/useArrival';
import { slug } from '../../lib/usage.mjs';
import MarkedText from '../MarkedText/MarkedText';
import RoleFigure from '../RoleFigure/RoleFigure';
import SkillNames from '../Skill/SkillNames';
import Timeline, { degreeName } from '../Timeline/Timeline';
import { Bullets, Company, Details, Entry, Figure, Meta, Period, RoleTitle } from './ExperienceStyles';

const percentages = (text) => (text.match(/\d+(\.\d+)?%/g) || []).map((figure) => ({ text: figure }));

const Points = ({ items }) => (
  <Bullets>
    {items.map((item) => (
      <li key={item}>
        <MarkedText text={item} marks={percentages(item)} />
      </li>
    ))}
  </Bullets>
);

const roles = experience.map((role) => ({ ...role, id: slug(role.company) }));
const degrees = education.map((entry) => ({ ...entry, id: slug(degreeName(entry.degree)) }));
const ids = [...roles, ...degrees].map(({ id }) => id);

// The road map and the details of one entry of it. The blocks take a new form for each entry, also
// while the visitor only points at it.
const Experience = () => {
  const [selected, setSelected] = useState(ids[0]);
  const [pointed, setPointed] = useState('');

  const show = (id, block) => {
    setSelected(id);
    // On a phone the entry gets its place on the page only now.
    requestAnimationFrame(() => document.getElementById(id).scrollIntoView({ block }));
  };
  useArrival(ids, (id) => show(id, 'start'));

  const pick = (id) => {
    window.history.replaceState(null, '', `#${id}`);
    show(id, 'nearest');
  };

  return (
    <Section id="experience">
      <Container>
        <SectionHeader>
          <SectionTitle>Experience</SectionTitle>
          <SectionText>What I did in each role, with the outcome.</SectionText>
        </SectionHeader>

        <Card>
          <Timeline selected={selected} pointed={pointed} onPoint={setPointed} onPick={pick} />

          <Details>
            {roles.map((role) => (
              <Entry key={role.id} id={role.id} data-place data-on={role.id === selected || undefined}>
                <Meta>
                  <RoleTitle>{role.title}</RoleTitle>
                  <Company>{role.company}</Company>
                  <Period>{role.period}</Period>
                </Meta>
                <div>
                  <Points items={role.bullets} />
                  <SkillNames items={role.stack} />
                </div>
              </Entry>
            ))}
            <Hidden as="h3" hidden={roles.some(({ id }) => id === selected)}>
              Education
            </Hidden>
            {degrees.map((entry) => (
              <Entry key={entry.id} id={entry.id} data-place data-on={entry.id === selected || undefined}>
                <Meta>
                  <RoleTitle as="h4">{entry.degree}</RoleTitle>
                  <Company>{entry.school}</Company>
                  <Period>{entry.period}</Period>
                </Meta>
                <Points items={entry.bullets} />
              </Entry>
            ))}
            <Figure>
              <RoleFigure form={ids.indexOf(pointed || selected)} />
            </Figure>
          </Details>
        </Card>
      </Container>
    </Section>
  );
};

export default Experience;
