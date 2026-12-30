import { test, expect } from '@playwright/test';
import { assess } from '../src/lib/collateral';
import { CAPACITY, FIRST_PLAN, GUESTS, LATE, TABLES, replan, type Group, type Plan } from '../src/lib/seating';

test('collateral states follow the documented thresholds', () => {
  expect(assess(0).state).toBe('Safe');
  expect(assess(20).state).toBe('Warning');
  expect(assess(30).state).toBe('Warning');
  expect(assess(31).state).toBe('High Risk');
  const { value, sell } = assess(40);
  expect((70_000 - sell) / (value - sell)).toBeCloseTo(0.5);
});

const valid = (groups: Group[], plan: Plan) => {
  TABLES.forEach((_, t) => {
    const used = groups.filter((g) => plan[g.id] === t).reduce((n, g) => n + g.size, 0);
    expect(used).toBeLessThanOrEqual(CAPACITY);
  });
  expect(TABLES[plan.nani].heater).toBe(true);
  expect(plan.mama).not.toBe(plan.chacha);
};

for (const order of [['family', 'solo'], ['solo', 'family']]) {
  test(`seating keeps every rule when guests arrive as ${order.join(' then ')}`, () => {
    let groups = GUESTS;
    let plan = FIRST_PLAN;
    valid(groups, plan);
    for (const id of order) {
      groups = [...groups, LATE[id]];
      const next = replan(groups, plan)!;
      expect(next).not.toBeNull();
      valid(groups, next.plan);
      expect(next.guests).toBeLessThanOrEqual(6);
      plan = next.plan;
    }
  });
}
