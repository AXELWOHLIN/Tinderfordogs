export const fmtMoney = (n) => {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
};

export const fmtMoneyExact = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const fmtNum = (n) => n.toLocaleString('en-US');

export const fmtSqft = (n) => `${(n / 1000).toFixed(0)}K sf`;

export const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);

export const healthPalette = {
  'on-track': { dot: 'bg-emerald-400', label: 'On track', text: 'text-emerald-300' },
  'watch':    { dot: 'bg-amber-400',   label: 'Watch',    text: 'text-amber-300' },
  'at-risk':  { dot: 'bg-rose-400',    label: 'At risk',  text: 'text-rose-300' },
};
