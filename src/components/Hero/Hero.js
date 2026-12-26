import React from 'react';

import { ButtonLinkSecondary, Container } from '../../styles/GlobalComponents';
import { asset, hero, site } from '../../constants/constants';
import LiveSearch from './LiveSearch';
import LivingName from './LivingName';
import { Actions, Body, Columns, HeroSection, Intro, Sub, Tertiary } from './HeroStyles';

const Hero = () => (
  <HeroSection>
    <Container>
      <LivingName name={site.name} />
      <Columns>
        <Intro>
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
        </Intro>
        <LiveSearch />
      </Columns>
    </Container>
  </HeroSection>
);

export default Hero;
