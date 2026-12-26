import React from 'react';

import { Container, Section, SectionHeader, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import { education, experience } from '../../constants/constants';
import { slug } from '../../lib/usage.mjs';
import MarkedText from '../MarkedText/MarkedText';
import SkillChips from '../Skill/SkillChips';
import { Bullets, Company, Meta, Period, Role, RoleList, RoleTitle, StackRow, SubTitle } from './ExperienceStyles';

const percentages = (text) => (text.match(/\d+%/g) || []).map((figure) => ({ text: figure }));

const Experience = () => (
  <Section id="experience">
    <Container>
      <SectionHeader>
        <SectionTitle>Experience</SectionTitle>
        <SectionText>What I did in each role, with the outcome.</SectionText>
      </SectionHeader>

      <RoleList>
        {experience.map((role) => (
          <Role key={`${role.title}-${role.company}`} id={slug(role.company)}>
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
        {education.map((entry) => (
          <Role key={entry.degree}>
            <Meta>
              <Period>{entry.period}</Period>
            </Meta>
            <Meta>
              <RoleTitle as="h4">{entry.degree}</RoleTitle>
              <Company>{entry.school}</Company>
            </Meta>
          </Role>
        ))}
      </RoleList>
    </Container>
  </Section>
);

export default Experience;
