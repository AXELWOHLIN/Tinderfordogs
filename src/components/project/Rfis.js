export default function Rfis({ rfis }) {
  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="text-sm font-semibold text-white">Requests for Information</div>
          <div className="text-xs text-steel-400">SLA 7 days · auto-routed by discipline</div>
        </div>
        <button className="text-xs px-3 py-1.5 rounded-lg bg-forge-500 hover:bg-forge-400 text-steel-900 font-medium">+ New RFI</button>
      </div>
      <ul className="mt-4 divide-y divide-white/5">
        {rfis.map((r) => {
          const overdue = r.status === 'pending' && r.age > 7;
          return (
            <li key={r.id} className="py-4 flex items-start gap-4">
              <div className="font-mono text-[12px] text-steel-300 w-16 flex-none">{r.id}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-white">{r.subject}</div>
                <div className="text-[11px] text-steel-400 mt-0.5">→ {r.to} · {r.age}d {overdue && <span className="text-rose-300">· past SLA</span>}</div>
              </div>
              <span className={[
                'text-[11px] font-mono px-2 py-0.5 rounded border self-center flex-none',
                r.status === 'pending'
                  ? overdue ? 'bg-rose-500/15 text-rose-300 border-rose-500/30' : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
              ].join(' ')}>{r.status}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
