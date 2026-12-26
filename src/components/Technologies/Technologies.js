import dynamic from 'next/dynamic';
import React, { useMemo, useState } from 'react';

import { CardTitle, ChipList, Container, Hidden, Section, SectionHeader, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import { experience, projects, skills } from '../../constants/constants';
import { evidence } from '../../constants/usage';
import { neighbours, placesOf, usedIn } from '../../lib/usage.mjs';
import { useSkill } from '../Skill/SkillContext';
import SkillLayers from '../SkillLayers/SkillLayers';
import { Grid, Group, Groups, Panel, SkillButton, Views } from './TechnologiesStyles';

// The map loads when the visitor opens it. The list is in the static page.
const SkillMap = dynamic(() => import('../SkillMap/SkillMap'), { ssr: false });

const places = placesOf(projects, experience);
const all = skills.flatMap((group) => group.items);
const summary = (skill) => {
  const count = usedIn(skill, places, evidence).length;
  return `${skill}: used in ${count === 1 ? 'one place' : `${count} places`}`;
};

// The answer to "where was this used?", next to the skill that the visitor selected.
const Used = ({ skill }) => {
  const used = usedIn(skill, places, evidence);

  return (
    <Panel id="used">
      <p>{summary(skill)}</p>
      <ul>
        {used.map(({ id, name, about, proof }) => (
          <li key={id}>
            <a href={`#${id}`}>{name}</a>
            {proof.startsWith('https://') ? (
              <a href={proof} target="_blank" rel="noopener noreferrer">
                {proof.split('/').pop()}
              </a>
            ) : (
              <span>{proof ? `“${proof}”` : about}</span>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  );
};

const Technologies = () => {
  const [skill, setSkill] = useSkill();
  const [view, setView] = useState('List');
  // The group that the visitor points at. Its layer gets lighter.
  const [lifted, setLifted] = useState('');
  const near = useMemo(() => neighbours(skill, all, places, evidence), [skill]);
  const onKeyDown = (event) => {
    if (event.key === 'Escape') setSkill('');
  };

  return (
    <Section id="skills">
      <Container onKeyDown={onKeyDown}>
        <SectionHeader>
          <SectionTitle>Skills</SectionTitle>
          <SectionText>What I use at work and in my own projects.</SectionText>
          <SectionText>Pick a skill to see where.</SectionText>
        </SectionHeader>
        {/* Always on the page: a screen reader does not announce a region that arrives with its text. */}
        <Hidden role="status">{skill && summary(skill)}</Hidden>
        <Views role="radiogroup" aria-label="View of the skills">
          {['List', 'Map'].map((name) => (
            <label key={name}>
              <input type="radio" name="skill-view" checked={view === name} onChange={() => setView(name)} />
              <span>{name}</span>
            </label>
          ))}
        </Views>
        {view === 'Map' ? (
          <>
            <SkillMap skills={all} places={places} />
            {skill && <Used skill={skill} />}
          </>
        ) : (
        <Grid>
          <SkillLayers groups={skills} lifted={lifted} near={near} />
          <Groups>
            {skills.map((group) => (
              <Group
                key={group.group}
                onPointerEnter={() => setLifted(group.group)}
                onPointerLeave={() => setLifted('')}
                onFocus={() => setLifted(group.group)}
                onBlur={() => setLifted('')}
              >
                <CardTitle>{group.group}</CardTitle>
                <ChipList>
                  {group.items.map((item) => (
                    <li key={item}>
                      <SkillButton type="button" aria-pressed={item === skill} onClick={() => setSkill(item === skill ? '' : item)}>
                        {item}
                      </SkillButton>
                    </li>
                  ))}
                </ChipList>
                {group.items.includes(skill) && <Used skill={skill} />}
              </Group>
            ))}
          </Groups>
        </Grid>
        )}
      </Container>
    </Section>
  );
};

export default Technologies;
