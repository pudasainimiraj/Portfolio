import React, { useRef, useState } from 'react';

import { ButtonLinkSecondary } from '../../styles/GlobalComponents';
import { asset, hero, site } from '../../constants/constants';
import { GROUPS, TOTAL } from '../../lib/passages.mjs';
import MotionSwitch from '../Motion/MotionSwitch';
import PassageField from '../PassageField/PassageField';
import LiveSearch from './LiveSearch';
import LivingName from './LivingName';
import { Actions, Body, Columns, Front, HeroSection, Intro, Note, Sub, Tertiary } from './HeroStyles';

const count = (number) => number.toLocaleString('en-GB');

const Hero = () => {
  const area = useRef(null);
  // The recorded question that the visitor picked in the search.
  const [asked, setAsked] = useState(null);
  const group = asked && GROUPS.find(({ repo }) => repo === asked.repo);

  return (
    <HeroSection ref={area}>
      <PassageField asked={asked} area={area} />
      <Front>
        <LivingName name={site.name} />
        <Columns>
          <Intro data-text>
            <Sub>{hero.headline}</Sub>
            <Body>{hero.body}</Body>
            <Actions>
              <ButtonLinkSecondary href="#projects">View work</ButtonLinkSecondary>
              <ButtonLinkSecondary href={asset(site.cv)} download>
                Download CV
              </ButtonLinkSecondary>
            </Actions>
            <Tertiary>
              {site.availability}. <a href={`mailto:${site.email}`}>Email {site.email}</a>
            </Tertiary>
            <Note>
              {group
                ? `Lit: passages of ${group.repo}, the repository of this question. The index has ${count(group.passages)} of them. `
                : `Each point is one of the ${count(TOTAL)} passages in the evaluation index of 15 October 2026. `}
              <MotionSwitch />
            </Note>
          </Intro>
          <LiveSearch onAnswer={setAsked} />
        </Columns>
      </Front>
    </HeroSection>
  );
};

export default Hero;
