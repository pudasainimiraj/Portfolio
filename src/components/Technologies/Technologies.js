import React from 'react';

import { CardTitle, ChipList, Container, Section, SectionHeader, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import { experience, projects, skills } from '../../constants/constants';
import { evidence } from '../../constants/usage';
import { placesOf, usedIn } from '../../lib/usage.mjs';
import { useSkill } from '../Skill/SkillContext';
import { Grid, Group, Panel, SkillButton } from './TechnologiesStyles';

const places = placesOf(projects, experience);

// The answer to "where was this used?", next to the skill that the visitor selected.
const Used = ({ skill }) => {
  const used = usedIn(skill, places, evidence);

  return (
    <Panel>
      <p role="status">
        {skill}: used in {used.length === 1 ? 'one place' : `${used.length} places`}
      </p>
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
  const onKeyDown = (event) => {
    if (event.key === 'Escape') setSkill('');
  };

  return (
    <Section id="skills">
      <Container>
        <SectionHeader>
          <SectionTitle>Skills</SectionTitle>
          <SectionText>What I use at work and in my own projects.</SectionText>
          <SectionText>Pick a skill to see where.</SectionText>
        </SectionHeader>
        <Grid onKeyDown={onKeyDown}>
          {skills.map((group) => (
            <Group key={group.group}>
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
        </Grid>
      </Container>
    </Section>
  );
};

export default Technologies;
