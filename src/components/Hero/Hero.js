import React from 'react';

import { ButtonLinkSecondary } from '../../styles/GlobalComponents';
import { asset, hero, site } from '../../constants/constants';
import LiveSearch from './LiveSearch';
import LivingName from './LivingName';
import { Actions, Body, Columns, Front, HeroSection, Intro, Sub, Tertiary, WorkLink } from './HeroStyles';

const Hero = () => (
  <HeroSection>
    <Front>
      <LivingName name={site.name} />
      <Columns>
        <Intro>
          <Sub>{hero.headline}</Sub>
          <Body>{hero.body}</Body>
          <Actions>
            <WorkLink href="#projects">View work</WorkLink>
            <ButtonLinkSecondary href={asset(site.cv)} download>
              Download CV
            </ButtonLinkSecondary>
          </Actions>
          <Tertiary>
            {site.availability}. <a href={`mailto:${site.email}`}>Email {site.email}</a>
          </Tertiary>
        </Intro>
        <LiveSearch />
      </Columns>
    </Front>
  </HeroSection>
);

export default Hero;
