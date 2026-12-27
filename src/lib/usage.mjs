// The id of the card of a project or a role.
export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// The projects and the roles as places where a skill was used.
export const placesOf = (projects, experience) => [
  ...projects.map((p) => ({ id: slug(p.title), name: p.title, about: p.tagline, skills: p.tags })),
  ...experience.map((r) => ({ id: slug(r.company), name: r.company, about: `${r.title}, ${r.period}`, skills: r.stack })),
];

// The boxes of the map in pixels: a name for each place and for each skill, or only a point for
// each skill on a small screen. The width follows the number of letters. `scale` is the size of
// the text: 1 is 16 pixels.
export const mapBoxes = (skills, places, evidence, small, scale = 1) => {
  const letter = small ? 6.6 : 7.9;
  const size = (pixels) => Math.ceil(pixels * scale);
  return {
    hubs: places.map(({ id, name }) => ({ id, name, width: size(name.length * letter * 1.1 + (small ? 16 : 28)), height: size(small ? 32 : 40) })),
    items: skills.map((name) => ({
      id: `skill-${name}`,
      name,
      hubs: usedIn(name, places, evidence).map((place) => place.id),
      width: small ? 24 : size(name.length * letter + 24),
      height: small ? 24 : size(32),
    })),
  };
};

// The other skills that were used in the same places as `skill`.
export const neighbours = (skill, skills, places, evidence) => {
  if (!skill) return new Set();
  const own = new Set(usedIn(skill, places, evidence).map((place) => place.id));
  return new Set(skills.filter((s) => s !== skill && usedIn(s, places, evidence).some((place) => own.has(place.id))));
};

// The places of one skill, each with its proof. The match is exact: "SQL" is not "PostgreSQL".
export const usedIn = (skill, places, evidence) => {
  const proofs = evidence[skill] || {};
  return places
    .filter((place) => place.skills.includes(skill) || proofs[place.name])
    .map((place) => ({ ...place, proof: proofs[place.name] || '' }));
};
