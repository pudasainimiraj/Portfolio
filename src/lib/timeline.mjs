const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

// 'Feb 2023' and '2023-02' give the number of months since year 0.
export const month = (text) => {
  const iso = text.match(/^(\d{4})-(\d{2})$/);
  if (iso) return Number(iso[1]) * 12 + Number(iso[2]) - 1;
  const [name, year] = text.trim().split(/\s+/);
  return Number(year) * 12 + MONTHS.indexOf(name.slice(0, 3).toLowerCase());
};

// The place of 'April 2019 – June 2020' on an axis, in percent. The last month counts in full.
// 'present' runs to the end of the axis.
export const span = (period, from, to) => {
  const [start, end] = period.split('–').map((s) => s.trim());
  const percent = (months) => ((months - from) / (to - from)) * 100;
  const left = percent(month(start));
  const right = end === 'present' ? 100 : percent(month(end) + 1);
  return { start: left, long: right - left, open: end === 'present' };
};

// The first month of each year on the axis.
export const years = (from, to) => {
  const first = Math.ceil(from / 12);
  return Array.from({ length: Math.floor((to - 1) / 12) - first + 1 }, (_, i) => first + i);
};
