import React, { useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { asset, experience, projects, sections, site, skills } from '../../constants/constants';
import evaluation from '../../data/evaluation.json';
import { buildCommands, filterCommands } from '../../lib/commands.mjs';
import { Hidden } from '../../styles/GlobalComponents';
import { useSkill } from '../Skill/SkillContext';
import { Box, Dialog, Empty, Field, List, Option } from './PaletteStyles';

const NOTHING = 'Nothing on this page matches.';

const commands = buildCommands({
  site,
  cv: asset(site.cv),
  sections,
  projects,
  experience,
  skills,
  questions: evaluation.questions,
});

// The command palette. The native dialog keeps the focus inside, closes on Esc and gives the
// focus back. The focus stays in the field; the arrow keys move the selection in the list.
const Palette = ({ onClose }) => {
  const dialog = useRef(null);
  const list = useRef(null);
  const [text, setText] = useState('');
  const [selected, setSelected] = useState(0);
  const [, setSkill] = useSkill();
  const found = useMemo(() => filterCommands(commands, text), [text]);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  useEffect(() => {
    const option = list.current.children[selected];
    if (option) option.scrollIntoView({ block: 'nearest' });
  }, [selected, found]);

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && found.length > 0) {
      event.preventDefault();
      setSelected((selected + step + found.length) % found.length);
    }
    if (event.key === 'Enter' && found.length > 0) {
      event.preventDefault();
      list.current.children[selected].click();
    }
  };

  // The link itself does the navigation, the download or the mail.
  const run = (command) => {
    // The answer panel must be on the page before the link goes to it.
    if (command.skill) flushSync(() => setSkill(command.skill));
    if (command.question) window.dispatchEvent(new CustomEvent('ask-question', { detail: command.question }));
    dialog.current.close();
  };

  return (
    <Dialog
      ref={dialog}
      aria-label="Search this page"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
    >
      <Box>
        <Field
          type="text"
          role="combobox"
          aria-label="Search this page"
          aria-expanded={found.length > 0}
          aria-controls="palette-list"
          aria-activedescendant={found.length > 0 ? `palette-${selected}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          autoFocus
          placeholder="Project, role, skill or question"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setSelected(0);
          }}
          onKeyDown={onKeyDown}
        />
        <List ref={list} id="palette-list" role="listbox" aria-label="Results">
          {found.map((command, i) => (
            <Option
              key={`${command.kind}-${command.name}`}
              id={`palette-${i}`}
              role="option"
              tabIndex={-1}
              aria-selected={i === selected}
              href={command.href}
              download={command.download}
              target={command.external ? '_blank' : undefined}
              rel={command.external ? 'noopener noreferrer' : undefined}
              onPointerMove={() => setSelected(i)}
              onClick={() => run(command)}
            >
              <span>{command.name}</span>
              <small>{command.kind}</small>
            </Option>
          ))}
        </List>
        {found.length === 0 && <Empty aria-hidden="true">{NOTHING}</Empty>}
        <Hidden role="status">{text && (found.length > 0 ? `Results: ${found.length}` : NOTHING)}</Hidden>
      </Box>
    </Dialog>
  );
};

export default Palette;
