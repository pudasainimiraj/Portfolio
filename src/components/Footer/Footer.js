import React from 'react';

import { Container } from '../../styles/GlobalComponents';
import { asset, sections, site } from '../../constants/constants';
import MotionSwitch from '../Motion/MotionSwitch';
import { Bottom, Column, ColumnTitle, FooterGrid, FooterLink, FooterWrap } from './FooterStyles';

const Footer = () => (
  <FooterWrap>
    <Container>
      <FooterGrid>
        <Column>
          <ColumnTitle>Contact</ColumnTitle>
          <FooterLink href={`mailto:${site.email}`}>{site.email}</FooterLink>
          <FooterLink href={asset(site.cv)} download>Download CV</FooterLink>
        </Column>
        <Column>
          <ColumnTitle>Profiles</ColumnTitle>
          <FooterLink href={site.github} target="_blank" rel="noopener noreferrer">GitHub</FooterLink>
          <FooterLink href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</FooterLink>
        </Column>
        <Column>
          <ColumnTitle>On this page</ColumnTitle>
          {sections.map(({ id, name }) => (
            <FooterLink key={id} href={`#${id}`}>{name}</FooterLink>
          ))}
        </Column>
      </FooterGrid>
      <Bottom>
        <span>© {new Date().getFullYear()} {site.name}</span>
        <MotionSwitch />
      </Bottom>
    </Container>
  </FooterWrap>
);

export default Footer;
