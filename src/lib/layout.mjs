// Places the projects and roles on an ellipse, and each skill between the places where it was
// used. There is no chance in it, so every visitor gets the same map.
//
// `hubs` are { id, width, height }. `skills` are { id, width, height, hubs: [id] }. The result
// is a map from each id to the centre of its box. No two boxes overlap.
const STEPS = 300;
const SPACE = 6;
const SEEDS = 5000;

export const layoutMap = (hubs, skills, width, height) => {
  const boxes = [
    ...hubs.map((hub, i) => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / hubs.length;
      return {
        ...hub,
        fixed: true,
        x: width / 2 + Math.cos(angle) * (width / 2 - hub.width / 2),
        y: height / 2 + Math.sin(angle) * (height / 2 - hub.height / 2),
      };
    }),
  ];
  const at = Object.fromEntries(boxes.map((box) => [box.id, box]));

  skills.forEach((skill, i) => {
    const mean = (axis) => skill.hubs.reduce((sum, id) => sum + at[id][axis], 0) / skill.hubs.length;
    // A skill with one place stands near it, on the side of the centre.
    const inward = skill.hubs.length === 1 ? 0.42 : 0.12;
    const x = mean('x') + (width / 2 - mean('x')) * inward;
    const y = mean('y') + (height / 2 - mean('y')) * inward;
    // A small turn for each skill, so that two skills with the same places do not start as one.
    boxes.push({ ...skill, x: x + Math.cos(i * 2.4) * 12, y: y + Math.sin(i * 2.4) * 12, goal: { x, y } });
  });

  // True if a skill can leave a place sideways: no edge and no other place is in its way.
  const hasRoom = (skill, place, push) => {
    const x = skill.x + (skill.x > place.x ? push : -push);
    if (x < skill.width / 2 || x > width - skill.width / 2) return false;
    return hubs.every(({ id }) => {
      const other = at[id];
      return other === place || Math.abs(x - other.x) >= (skill.width + other.width) / 2 || Math.abs(skill.y - other.y) >= (skill.height + other.height) / 2;
    });
  };

  for (let step = 0; step < STEPS; step++) {
    const pull = 0.04 * (1 - step / STEPS);
    boxes.forEach((box) => {
      if (box.fixed) return;
      box.x += (box.goal.x - box.x) * pull;
      box.y += (box.goal.y - box.y) * pull;
    });
    // The places come first in the list, so `b` is a place only if `a` is one.
    boxes.forEach((a, i) => {
      for (let j = i + 1; j < boxes.length; j++) {
        const b = boxes[j];
        const overlapX = (a.width + b.width) / 2 + SPACE - Math.abs(a.x - b.x);
        const overlapY = (a.height + b.height) / 2 + SPACE - Math.abs(a.y - b.y);
        if (overlapX > 0 && overlapY > 0) {
          // Two places on a narrow screen go apart vertically, because their names are long.
          const sideways = overlapX < overlapY && !b.fixed && (!a.fixed || hasRoom(b, a, overlapX));
          const axis = sideways ? 'x' : 'y';
          const distance = (sideways ? overlapX : overlapY) * (a[axis] < b[axis] ? 1 : -1);
          if (a.fixed && !b.fixed) b[axis] += distance;
          else {
            a[axis] -= distance / 2;
            b[axis] += distance / 2;
          }
        }
      }
    });
    boxes.forEach((box) => {
      box.x = Math.min(Math.max(box.x, box.width / 2), width - box.width / 2);
      box.y = Math.min(Math.max(box.y, box.height / 2), height - box.height / 2);
    });
  }

  // A skill can be caught between two places. It then goes to the nearest free place. The places to
  // try lie like the seeds of a sunflower, so they cover the map evenly from near to far.
  const isFree = (box) =>
    box.x >= box.width / 2 &&
    box.x <= width - box.width / 2 &&
    box.y >= box.height / 2 &&
    box.y <= height - box.height / 2 &&
    boxes.every((other) => other === box || Math.abs(box.x - other.x) >= (box.width + other.width) / 2 || Math.abs(box.y - other.y) >= (box.height + other.height) / 2);
  boxes.forEach((box) => {
    if (box.fixed) return;
    const { x, y } = box;
    for (let i = 1; i <= SEEDS && !isFree(box); i++) {
      box.x = x + Math.cos(i * 2.4) * Math.sqrt(i) * 6;
      box.y = y + Math.sin(i * 2.4) * Math.sqrt(i) * 6;
    }
  });

  return new Map(boxes.map(({ id, x, y }) => [id, { x: Math.round(x), y: Math.round(y) }]));
};
