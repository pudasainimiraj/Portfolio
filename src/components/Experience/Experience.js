import React, { useState } from 'react';

import { Card, Clip, Container, Hidden, Inside, Section, SectionHeader, SectionText, SectionTitle } from '../../styles/GlobalComponents';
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

// The road map, and below it the details of one entry after a click. The blocks take a new form for
// each entry, also while the visitor only points at it.
const Experience = () => {
  const [open, setOpen] = useState(false);
  // The entry stays while the details close. The first one is the start of the road, so the blocks
  // move when the visitor opens a later entry.
  const [entry, setEntry] = useState(ids[ids.length - 1]);
  const [pointed, setPointed] = useState('');
  const selected = open ? entry : '';

  const show = (id, block) => {
    setEntry(id);
    setOpen(true);
    // On a phone the entry gets its place on the page only now.
    requestAnimationFrame(() => document.getElementById(id).scrollIntoView({ block }));
  };
  useArrival(ids, (id) => show(id, 'start'));

  const pick = (id) => {
    const closes = id === selected;
    window.history.replaceState(null, '', closes ? window.location.pathname + window.location.search : `#${id}`);
    if (closes) setOpen(false);
    else show(id, 'nearest');
  };

  return (
    <Section id="experience">
      <Container>
        <SectionHeader>
          <SectionTitle>Experience</SectionTitle>
          <SectionText>What I did in each role, with the outcome.</SectionText>
        </SectionHeader>

        <Card data-open={open || undefined}>
          <Timeline selected={selected} onPoint={setPointed} onPick={pick} />

          <Inside data-inside>
            <Clip>
              <Details>
                {roles.map((role) => (
                  <Entry key={role.id} id={role.id} data-place data-on={role.id === entry || undefined}>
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
                <Hidden as="h3" hidden={roles.some(({ id }) => id === entry)}>
                  Education
                </Hidden>
                {degrees.map((degree) => (
                  <Entry key={degree.id} id={degree.id} data-place data-on={degree.id === entry || undefined}>
                    <Meta>
                      <RoleTitle as="h4">{degree.degree}</RoleTitle>
                      <Company>{degree.school}</Company>
                      <Period>{degree.period}</Period>
                    </Meta>
                    <Points items={degree.bullets} />
                  </Entry>
                ))}
                <Figure>
                  <RoleFigure form={ids.indexOf(pointed || entry)} />
                </Figure>
              </Details>
            </Clip>
          </Inside>
        </Card>
      </Container>
    </Section>
  );
};

export default Experience;
