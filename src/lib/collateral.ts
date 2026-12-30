// Same arithmetic as the Collateral README, on one made-up account.
export const ACCOUNT = { portfolio: 200_000, loan: 70_000, limit: 0.5 };

export function assess(dropPct: number) {
  const value = ACCOUNT.portfolio * (1 - dropPct / 100);
  const maxLoan = value * ACCOUNT.limit;
  const headroom = maxLoan - ACCOUNT.loan;
  const state = headroom < 0 ? 'High Risk' : headroom < 0.25 * maxLoan ? 'Warning' : 'Safe';
  // Selling shrinks the collateral and the loan together, hence the divisor.
  const sell = headroom < 0 ? -headroom / (1 - ACCOUNT.limit) : 0;
  return { value, ltv: ACCOUNT.loan / value, headroom, state, sell };
}

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

export function collateralView(dropPct: number) {
  const r = assess(dropPct);
  const advice = {
    Safe: `You could still borrow ${usd(r.headroom)} more.`,
    Warning: `Only ${usd(r.headroom)} of room left before a margin call.`,
    'High Risk': `Margin call. Selling ${usd(r.sell)} brings the loan back to the limit.`,
  }[r.state]!;
  return { ...r, advice, valueText: usd(r.value), ltvText: `${(r.ltv * 100).toFixed(1)}%` };
}
