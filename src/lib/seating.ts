export type Group = { id: string; name: string; size: number; near?: 'heater'; apart?: string };
export type Plan = Record<string, number>;

export const CAPACITY = 6;
export const TABLES = [{ heater: true }, { heater: false }, { heater: false }, { heater: false }];

export const GUESTS: Group[] = [
  { id: 'nani', name: 'Nani & Nana', size: 2, near: 'heater' },
  { id: 'mama', name: 'Mamaji’s family', size: 3, apart: 'chacha' },
  { id: 'chacha', name: 'Chachaji’s family', size: 4 },
  { id: 'cousin', name: 'Priya', size: 1 },
  { id: 'sharma', name: 'The Sharmas', size: 3 },
  { id: 'college', name: 'College friends', size: 2 },
  { id: 'mehta', name: 'The Mehtas', size: 3 },
  { id: 'neighbours', name: 'Neighbours', size: 2 },
];
export const FIRST_PLAN: Plan = { nani: 0, mama: 0, chacha: 1, cousin: 1, sharma: 2, college: 2, mehta: 3, neighbours: 3 };
export const LATE: Record<string, Group> = {
  family: { id: 'late-family', name: 'Late family', size: 3 },
  solo: { id: 'late-solo', name: 'Late uncle', size: 1 },
};

/** Exhaustive search with pruning: every rule kept, fewest already-seated guests moved. */
export function replan(groups: Group[], current: Plan): { plan: Plan; moved: string[]; guests: number } | null {
  const order = [...groups].sort((a, b) => b.size - a.size);
  const free = TABLES.map(() => CAPACITY);
  const plan: Plan = {};
  let best: Plan | null = null;
  let bestCost = Infinity;

  const clashes = (g: Group, t: number) =>
    order.some((o) => plan[o.id] === t && (o.apart === g.id || g.apart === o.id));

  const place = (i: number, cost: number) => {
    if (cost >= bestCost) return;
    if (i === order.length) {
      best = { ...plan };
      bestCost = cost;
      return;
    }
    const g = order[i];
    const home = current[g.id];
    const tables = TABLES.map((_, t) => t).sort((a, b) => Number(b === home) - Number(a === home));
    for (const t of tables) {
      if (free[t] < g.size || (g.near === 'heater' && !TABLES[t].heater) || clashes(g, t)) continue;
      plan[g.id] = t;
      free[t] -= g.size;
      place(i + 1, cost + (home === undefined || home === t ? 0 : g.size));
      free[t] += g.size;
      delete plan[g.id];
    }
  };
  place(0, 0);
  if (!best) return null;
  const found: Plan = best;
  const moved = groups.filter((g) => g.id in current && current[g.id] !== found[g.id]).map((g) => g.id);
  return { plan: found, moved, guests: bestCost };
}

export function tablesHtml(groups: Group[], plan: Plan, moved: string[] = [], added: string[] = []) {
  return TABLES.map((table, t) => {
    const seated = groups.filter((g) => plan[g.id] === t);
    const used = seated.reduce((n, g) => n + g.size, 0);
    const rows = seated
      .map((g) => {
        const tag = moved.includes(g.id) ? 'moved' : added.includes(g.id) ? 'new' : '';
        return `<li${tag ? ` class="${tag}"` : ''}><span>${g.name}</span><span class="seats" aria-label="${g.size} seat${g.size > 1 ? 's' : ''}" role="img">${'<i></i>'.repeat(g.size)}</span>${tag ? `<b>${tag}</b>` : ''}</li>`;
      })
      .join('');
    return `<li class="table"><h4>Table ${t + 1}${table.heater ? ' <small>by the heater</small>' : ''}<span>${used}/${CAPACITY}</span></h4><ul>${rows}</ul></li>`;
  }).join('');
}
