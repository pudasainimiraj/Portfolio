// The walkthrough of a system: passes, and in each pass the stops at some of its steps.
export const START = { pass: 0, stop: 0, playing: false, forward: false, cycles: 0, manual: false };
const MAX_CYCLES = 2;

export const createReducer = (passes) => {
  const next = (state) => {
    if (state.stop + 1 < passes[state.pass].stops.length) return { ...state, stop: state.stop + 1, forward: true };
    const pass = (state.pass + 1) % passes.length;
    return { ...state, pass, stop: 0, forward: false, cycles: state.cycles + (pass === 0 ? 1 : 0) };
  };
  const previous = (state) => {
    if (state.stop > 0) return { ...state, stop: state.stop - 1, forward: false };
    const pass = (state.pass + passes.length - 1) % passes.length;
    return { ...state, pass, stop: passes[pass].stops.length - 1, forward: false };
  };
  // The visitor is in control after each manual action, so the automatic play stops.
  const manual = (state) => ({ ...state, playing: false, manual: true });

  return (state, action) => {
    switch (action.type) {
      case 'tick': {
        const after = next(state);
        return after.cycles >= MAX_CYCLES ? { ...after, playing: false, cycles: 0 } : after;
      }
      case 'start':
        // The figure comes on the screen. It plays only when the visitor did not use a control yet.
        return state.manual ? state : { ...state, playing: true, cycles: 0 };
      case 'play':
        return { ...state, playing: true, manual: false, cycles: 0 };
      case 'pause':
        return manual(state);
      case 'next':
        return manual(next(state));
      case 'previous':
        return manual(previous(state));
      case 'pass':
        return { ...manual(state), pass: action.pass, stop: 0, forward: false };
      case 'step': {
        // The step can be missing in this pass; then the first pass that has it is shown.
        const pass = [state.pass, ...passes.keys()].find((p) => passes[p].stops.some((s) => s.step === action.step));
        return { ...manual(state), pass, stop: passes[pass].stops.findIndex((s) => s.step === action.step), forward: false };
      }
      default:
        return state;
    }
  };
};

// The SVG path from one marker to another. In one column the line runs down the margin. In one
// row it runs from marker to marker. A change of row goes around the right edge, in the space
// between the rows. When markers lie between the two, the line bows around them.
export const segment = (points, from, to, width) => {
  if (points.length === 0) return '';
  const a = points[from];
  const b = points[to];
  const start = `M${a.x} ${a.y}`;
  const skips = to - from > 1;
  if (points.every((p) => p.x === a.x)) {
    return skips ? `${start} C${a.x - 30} ${a.y + 40} ${b.x - 30} ${b.y - 40} ${b.x} ${b.y}` : `${start} V${b.y}`;
  }
  if (a.y === b.y) {
    return skips ? `${start} C${a.x + 60} ${a.y - 44} ${b.x - 60} ${b.y - 44} ${b.x} ${b.y}` : `${start} H${b.x}`;
  }
  const r = 14;
  const right = width - 1;
  const gap = b.y - 54;
  return [
    `${start} H${right - r} Q${right} ${a.y} ${right} ${a.y + r}`,
    `V${gap - r} Q${right} ${gap} ${right - r} ${gap}`,
    `H${b.x + r} Q${b.x} ${gap} ${b.x} ${gap + r} V${b.y}`,
  ].join(' ');
};
