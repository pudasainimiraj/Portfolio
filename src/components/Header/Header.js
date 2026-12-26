import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { FiGithub, FiLinkedin, FiSearch } from 'react-icons/fi';

import { asset, sections, site } from '../../constants/constants';
import { EmblemMark } from '../Emblem/Emblem';
import { Actions, Bar, Brand, CvLink, IconLink, Inner, Nav, NavLink, SearchButton } from './HeaderStyles';

const Header = ({ active, onSearch }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Bar data-scrolled={scrolled || undefined}>
      <Inner>
        <Link href="/" passHref>
          <Brand>
            <EmblemMark />
            {site.name}
          </Brand>
        </Link>
        <Nav aria-label="Sections">
          {sections.map(({ id, name }) => (
            <NavLink key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              {name}
            </NavLink>
          ))}
        </Nav>
        <Actions>
          <SearchButton type="button" aria-label="Search this page" aria-keyshortcuts="Meta+K Control+K" title="Search this page (⌘K or Ctrl K)" onClick={onSearch}>
            <FiSearch size={22} />
          </SearchButton>
          <IconLink href={site.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <FiGithub size={22} />
          </IconLink>
          <IconLink href={site.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <FiLinkedin size={22} />
          </IconLink>
          <CvLink href={asset(site.cv)} download>CV</CvLink>
        </Actions>
      </Inner>
    </Bar>
  );
};

export default Header;
