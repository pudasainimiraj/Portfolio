import { slug } from './usage.mjs';

// Everything that a visitor can reach on the page, as one list for the command palette.
export const buildCommands = ({ site, cv, sections, projects, experience, skills, questions }) => [
  ...sections.map((s) => ({ kind: 'Section', name: s.name, href: `#${s.id}`, first: true })),
  { kind: 'File', name: 'Download CV', href: cv, download: true, first: true },
  { kind: 'Contact', name: `Email ${site.email}`, href: `mailto:${site.email}`, first: true },
  { kind: 'Profile', name: 'GitHub', href: site.github, external: true, first: true },
  { kind: 'Profile', name: 'LinkedIn', href: site.linkedin, external: true, first: true },
  ...projects.map((p) => ({ kind: 'Project', name: p.title, about: p.tagline, href: `#${slug(p.title)}` })),
  ...experience.map((r) => ({ kind: 'Role', name: r.company, about: r.title, href: `#${slug(r.company)}` })),
  // The target is the answer panel, which is on the page when a skill is selected.
  ...skills.flatMap((group) => group.items.map((item) => ({ kind: 'Skill', name: item, skill: item, href: '#used' }))),
  ...questions.map((q) => ({ kind: 'Question', name: q.question, question: q.id, href: '#ask' })),
];

const words = (text) => text.toLowerCase().split(/[^a-z0-9@.]+/).filter(Boolean);

// Each typed word must be the start of a word in the name or in the short text. A match in the
// name comes before a match in the short text, and the start of the name comes first.
export const filterCommands = (commands, text, max = 9) => {
  const typed = words(text);
  if (typed.length === 0) return commands.filter((c) => c.first);
  const starts = (list, word) => list.some((w) => w.startsWith(word));
  const score = (command) => {
    const name = words(command.name);
    const all = [...name, ...words(command.about || ''), ...words(command.kind)];
    if (!typed.every((word) => starts(all, word))) return 0;
    if (name[0].startsWith(typed[0])) return 3;
    return typed.every((word) => starts(name, word)) ? 2 : 1;
  };
  return commands
    .map((command, order) => ({ command, order, score: score(command) }))
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, max)
    .map((c) => c.command);
};
