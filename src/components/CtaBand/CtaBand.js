import React from 'react';
import styled, { keyframes } from 'styled-components';

import { ButtonLink, ButtonLinkSecondary, Container, Section } from '../../styles/GlobalComponents';
import { asset, cta, site } from '../../constants/constants';
import Emblem from '../Emblem/Emblem';
import FlowField from '../FlowField/FlowField';

// One contrasting statement band before the footer: a single sentence and the primary action.
const Band = styled(Section)`
  position: relative;
  isolation: isolate;
  /* The corners of the box of the mark leave the page while it turns. */
  overflow: clip;
  padding: 96px 0;

  @media ${(props) => props.theme.breakpoints.md} {
    padding: 64px 0;
  }
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 48px;
`;

const Inner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;

  @media ${(props) => props.theme.breakpoints.sm} {
    gap: 24px;
  }
`;

const Statement = styled.p`
  max-width: 46ch;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 2.25rem;
  line-height: 1.25;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.colors.textStrong};

  @media ${(props) => props.theme.breakpoints.wide} {
    /* Two lines beside the mark. */
    font-size: clamp(1.75rem, 2.4vw, 3rem);
  }

  @media ${(props) => props.theme.breakpoints.md} {
    font-size: 1.75rem;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.5rem;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  width: 100%;

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
    gap: 12px;
  }
`;

const turn = keyframes`
  from {
    transform: rotate(-90deg);
  }

  to {
    transform: rotate(90deg);
  }
`;

const Mark = styled.div`
  flex: none;
  width: 380px;

  @media ${(props) => props.theme.breakpoints.lg} {
    display: none;
  }

  /* The scroll turns the mark, so it stands still when the visitor stops. */
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      animation: ${turn} 1s linear both;
      animation-timeline: view();
    }
  }
`;

const CtaBand = () => (
  <Band band id="contact">
    <FlowField />
    <Container>
      <Row>
        <Inner>
          <Statement data-around>{cta.line}</Statement>
          <Actions>
            <ButtonLink href={`mailto:${site.email}`} data-around>
              {cta.button}
            </ButtonLink>
            <ButtonLinkSecondary href={asset(site.cv)} download data-around>
              Download CV
            </ButtonLinkSecondary>
          </Actions>
        </Inner>
        <Mark data-around="circle">
          <Emblem />
        </Mark>
      </Row>
    </Container>
  </Band>
);

export default CtaBand;
