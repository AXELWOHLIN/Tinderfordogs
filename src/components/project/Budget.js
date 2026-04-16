import { fmtMoney } from '../../lib/format';

export default function Budget({ budget, changeOrders }) {
  const totals = budget.reduce(
    (a, r) => ({
      budget: a.budget + r.budget,
      committed: a.committed + r.committed,
      spent: a.spent + r.spent,
    }),
    { budget: 0, committed: 0, spent: 0 },
  );

  return (
    <div className="space-y-5">
      <div className="panel p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-white">Budget by CSI division</div>
            <div className="text-xs text-steel-400">Committed ÷ budget · live pay-app sync</div>
          </div>
          <div className="text-[11px] font-mono text-steel-300 flex items-center gap-3">
            <span>Budget <span className="text-white">{fmtMoney(totals.budget)}</span></span>
            <span>Committed <span className="text-white">{fmtMoney(totals.committed)}</span></span>
            <span>Spent <span className="text-white">{fmtMoney(totals.spent)}</span></span>
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          {budget.map((r) => {
            const committedPct = Math.round((r.committed / r.budget) * 100);
            const spentPct = Math.round((r.spent / r.budget) * 100);
            const over = committedPct > 100;
            return (
              <div key={r.csi} className="grid grid-cols-12 items-center gap-3 text-sm">
                <div className="col-span-5 md:col-span-4 text-steel-100 truncate">{r.csi}</div>
                <div className="col-span-5 md:col-span-6 relative h-5 rounded-md bg-white/[0.04] overflow-hidden">
                  <div className="absolute inset-y-0 left-0 bg-white/10" style={{ width: `${Math.min(committedPct, 100)}%` }} />
                  <div className={`absolute inset-y-0 left-0 ${over ? 'bg-gradient-to-r from-rose-400 to-rose-600' : 'bg-gradient-to-r from-forge-400 to-forge-600'}`} style={{ width: `${Math.min(spentPct, 100)}%` }} />
                  {over && (
                    <div className="absolute inset-y-0 right-0 w-0.5 bg-rose-400" />
                  )}
                </div>
                <div className="col-span-2 text-right font-mono text-[12px] text-steel-300">
                  <span className={over ? 'text-rose-300' : 'text-steel-200'}>{committedPct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="panel p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-white">Change orders</div>
            <div className="text-xs text-steel-400">Routed for approval · impact on contract value</div>
          </div>
          <button className="text-xs px-3 py-1.5 rounded-lg bg-forge-500 hover:bg-forge-400 text-steel-900 font-medium">+ New CO</button>
        </div>
        <ul className="mt-4 divide-y divide-white/5">
          {changeOrders.map((c) => (
            <li key={c.id} className="py-3 flex items-center gap-4">
              <div className="font-mono text-[12px] text-steel-300 w-16 flex-none">{c.id}</div>
              <div className="flex-1 text-sm text-steel-100">{c.description}</div>
              <div className="font-mono text-[13px] text-white">{fmtMoney(c.amount)}</div>
              <span className={[
                'text-[11px] font-mono px-2 py-0.5 rounded border flex-none',
                c.status === 'approved' ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' : 'bg-amber-500/15 text-amber-300 border-amber-500/30',
              ].join(' ')}>{c.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
