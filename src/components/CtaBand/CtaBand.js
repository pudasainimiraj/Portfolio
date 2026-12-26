import React from 'react';
import styled from 'styled-components';

import { ButtonLink, ButtonLinkSecondary, Container, Section } from '../../styles/GlobalComponents';
import { asset, cta, site } from '../../constants/constants';
import FlowField from '../FlowField/FlowField';

// The last window: one sentence and the primary action. The end of the footer shows below it.
const Band = styled(Section)`
  position: relative;
  isolation: isolate;
  min-height: calc(100vh - 6rem);
  min-height: calc(100svh - 6rem);

  @media ${(props) => props.theme.breakpoints.md} {
    min-height: 0;
    padding: 5rem 0;
  }
`;

const Statement = styled.p`
  max-width: 24ch;
  margin-bottom: 3rem;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 4rem;
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: ${(props) => props.theme.colors.textStrong};

  @media ${(props) => props.theme.breakpoints.lg} {
    font-size: 3rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-bottom: 2rem;
    font-size: 1.75rem;
    letter-spacing: -0.02em;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  width: fit-content;
`;

const CtaBand = () => (
  <Band id="contact">
    <FlowField />
    <Container>
      <Statement data-around>{cta.line}</Statement>
      <Actions data-around>
        <ButtonLink href={`mailto:${site.email}`}>{cta.button}</ButtonLink>
        <ButtonLinkSecondary href={asset(site.cv)} download>
          Download CV
        </ButtonLinkSecondary>
      </Actions>
    </Container>
  </Band>
);

export default CtaBand;
