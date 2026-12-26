import React from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import styled from 'styled-components';

import { useMotion } from './MotionContext';

const Switch = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 0;
  border: 0;
  background: none;
  font-family: ${(props) => props.theme.fonts.main};
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.text};
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;

  /* Nothing moves by itself, so there is nothing to pause. */
  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

// Stops everything on the page that goes on moving by itself (WCAG 2.2.2). Only the entrance of
// the name, shorter than 2 seconds, runs before the script knows the choice.
const MotionSwitch = () => {
  const { paused, toggle } = useMotion();

  return (
    <Switch type="button" onClick={toggle}>
      {paused ? <FiPlay size={14} aria-hidden="true" /> : <FiPause size={14} aria-hidden="true" />}
      {paused ? 'Play motion' : 'Pause motion'}
    </Switch>
  );
};

export default MotionSwitch;
