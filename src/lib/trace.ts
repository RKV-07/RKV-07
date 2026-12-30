export type Week = { start: string; count: number };

export const W = 1060;
export const H = 180;
const BASE = 138;

/** One heartbeat per week; the height of the spike is that week's contribution count. */
export function tracePath(weeks: Week[]) {
  const step = W / weeks.length;
  const max = Math.max(1, ...weeks.map((w) => w.count));
  const n = (v: number) => v.toFixed(1);
  let d = `M0 ${BASE}`;
  weeks.forEach(({ count }, i) => {
    const x = (f: number) => n((i + f) * step);
    if (!count) {
      d += `L${x(1)} ${BASE}`;
      return;
    }
    const a = 0.22 + 0.78 * Math.sqrt(count / max);
    const y = (f: number) => n(BASE - f * a);
    d += `L${x(0.12)} ${BASE}Q${x(0.2)} ${y(16)} ${x(0.28)} ${BASE}`;
    d += `L${x(0.4)} ${y(-10)}L${x(0.5)} ${y(122)}L${x(0.6)} ${y(-30)}L${x(0.67)} ${BASE}`;
    d += `Q${x(0.8)} ${y(26)} ${x(0.92)} ${BASE}L${x(1)} ${BASE}`;
  });
  return d;
}

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const day = (iso: string) => fmt.format(new Date(`${iso}T00:00:00Z`));
export const weekLabel = (w: Week) =>
  `Week of ${day(w.start)}: ${w.count || 'no'} contribution${w.count === 1 ? '' : 's'}`;
