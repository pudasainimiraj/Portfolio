import React, { useState } from 'react';

import { Container, Section, SectionHeader, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import { education, experience } from '../../constants/constants';
import { slug } from '../../lib/usage.mjs';
import MarkedText from '../MarkedText/MarkedText';
import SkillChips from '../Skill/SkillChips';
import Timeline, { degreeName } from '../Timeline/Timeline';
import { Bullets, Company, Meta, Period, Role, RoleList, RoleTitle, StackRow, SubTitle } from './ExperienceStyles';

const percentages = (text) => (text.match(/\d+%/g) || []).map((figure) => ({ text: figure }));

const Experience = () => {
  // The entry whose bar the visitor points at in the timeline.
  const [pointed, setPointed] = useState('');

  return (
    <Section id="experience">
      <Container>
        <SectionHeader>
          <SectionTitle>Experience</SectionTitle>
          <SectionText>What I did in each role, with the outcome.</SectionText>
        </SectionHeader>

        <Timeline onPoint={setPointed} />

        <RoleList>
          {experience.map((role) => (
            <Role key={`${role.title}-${role.company}`} id={slug(role.company)} data-pointed={pointed === role.company || undefined}>
              <Meta>
                <RoleTitle>{role.title}</RoleTitle>
                <Company>{role.company}</Company>
                <Period>{role.period}</Period>
              </Meta>
              <div>
                <Bullets>
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>
                      <MarkedText text={bullet} marks={percentages(bullet)} />
                    </li>
                  ))}
                </Bullets>
                {role.stack.length > 0 && (
                  <StackRow>
                    <SkillChips items={role.stack} />
                  </StackRow>
                )}
              </div>
            </Role>
          ))}
        </RoleList>

        <SubTitle>Education</SubTitle>
        <RoleList>
          {education.map((entry) => {
            const name = degreeName(entry.degree);
            return (
              <Role key={entry.degree} id={slug(name)} data-pointed={pointed === name || undefined}>
                <Meta>
                  <Period>{entry.period}</Period>
                </Meta>
                <Meta>
                  <RoleTitle as="h4">{entry.degree}</RoleTitle>
                  <Company>{entry.school}</Company>
                </Meta>
              </Role>
            );
          })}
        </RoleList>
      </Container>
    </Section>
  );
};

export default Experience;
