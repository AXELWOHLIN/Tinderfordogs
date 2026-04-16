export default function KpiCard({ label, value, delta, deltaTone = 'neutral', sub, spark }) {
  const tone = deltaTone === 'up' ? 'text-emerald-300' : deltaTone === 'down' ? 'text-rose-300' : 'text-steel-300';
  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-mono uppercase tracking-widest text-steel-400">{label}</div>
        {delta && <div className={`text-[11px] font-mono ${tone}`}>{delta}</div>}
      </div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <div>
          <div className="text-3xl font-semibold tracking-tight text-white">{value}</div>
          {sub && <div className="text-xs text-steel-400 mt-1">{sub}</div>}
        </div>
        {spark && (
          <svg viewBox="0 0 80 32" className="w-24 h-8 text-forge-400">
            <path d={spark} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
}
