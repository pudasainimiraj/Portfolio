import React from 'react';

import { CardTitle, Container, Hidden, Section, SectionHeader, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import { experience, projects, skills } from '../../constants/constants';
import { evidence } from '../../constants/usage';
import { placesOf, usedIn } from '../../lib/usage.mjs';
import { useSkill } from '../Skill/SkillContext';
import { Group, Groups, List, Panel, SkillButton } from './TechnologiesStyles';

const places = placesOf(projects, experience);
const summary = (skill) => {
  const count = usedIn(skill, places, evidence).length;
  return `${skill}: used in ${count === 1 ? 'one place' : `${count} places`}`;
};

// The answer to "where was this used?", below the group of the skill that the visitor selected.
const Used = ({ skill }) => (
  <Panel id="used">
    <p>{summary(skill)}</p>
    <ul>
      {usedIn(skill, places, evidence).map(({ id, name, about, proof }) => (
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

const Technologies = () => {
  const [skill, setSkill] = useSkill();
  const onKeyDown = (event) => {
    if (event.key === 'Escape') setSkill('');
  };

  return (
    <Section id="skills">
      <Container onKeyDown={onKeyDown}>
        <SectionHeader>
          <SectionTitle>Skills</SectionTitle>
          <div>
            <SectionText>What I use at work and in my own projects.</SectionText>
            <SectionText>Pick a skill to see where.</SectionText>
          </div>
        </SectionHeader>
        {/* Always on the page: a screen reader does not announce a region that arrives with its text. */}
        <Hidden role="status">{skill && summary(skill)}</Hidden>
        <Groups>
          {skills.map(({ group, items }) => (
            <Group key={group}>
              <CardTitle>{group}</CardTitle>
              <List>
                {items.map((item) => (
                  <li key={item}>
                    <SkillButton type="button" aria-pressed={item === skill} onClick={() => setSkill(item === skill ? '' : item)}>
                      {item}
                    </SkillButton>
                  </li>
                ))}
              </List>
              {items.includes(skill) && <Used skill={skill} />}
            </Group>
          ))}
        </Groups>
      </Container>
    </Section>
  );
};

export default Technologies;
