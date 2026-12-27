import React from 'react';
import styled from 'styled-components';

const Pill = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  max-width: 100%;
  border-radius: 24px;
  background: ${(props) => props.theme.colors.fillSubtle};

  label {
    cursor: pointer;
  }

  input {
    position: absolute;
    opacity: 0;
  }

  span {
    display: block;
    padding: 10px 20px;
    border-radius: 24px;
    line-height: 1.5;
    color: ${(props) => props.theme.colors.textMuted};
    transition: background 0.2s ease, color 0.2s ease;
  }

  input:checked + span {
    background: ${(props) => props.theme.colors.fillHover};
    color: ${(props) => props.theme.colors.textStrong};
  }

  @media (hover: hover) {
    span:hover {
      color: ${(props) => props.theme.colors.textStrong};
    }
  }

  input:focus-visible + span {
    outline: 2px solid ${(props) => props.theme.colors.accent1};
    outline-offset: 2px;
  }
`;

// A choice between views that share one place on the page. The radio buttons bring the arrow keys.
const Choice = ({ label, options, value, onChange }) => (
  <Pill role="radiogroup" aria-label={label}>
    {options.map((option) => (
      <label key={option}>
        <input type="radio" name={label} checked={option === value} onChange={() => onChange(option)} />
        <span>{option}</span>
      </label>
    ))}
  </Pill>
);

export default Choice;
