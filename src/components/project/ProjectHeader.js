import { fmtMoney, fmtSqft, healthPalette, pct } from '../../lib/format';

export default function ProjectHeader({ p }) {
  const h = healthPalette[p.health];
  const budgetPct = pct(p.spent, p.budget);
  return (
    <div className="panel overflow-hidden">
      <div className={`relative h-40 bg-gradient-to-br ${p.cover}`}>
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-steel-900 to-transparent" />
        <div className="absolute top-5 left-6 right-6 flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-widest text-white/80">{p.type} · {p.location}</span>
          <span className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-steel-900/60 border border-white/10 ${h.text}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${h.dot}`} /> {h.label}
          </span>
        </div>
        <div className="absolute bottom-5 left-6 right-6">
          <div className="text-[13px] text-white/80">{p.client}</div>
          <div className="text-3xl font-semibold tracking-tight text-white">{p.name}</div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-0 border-t border-white/5">
        <Stat label="Contract" value={fmtMoney(p.budget)} sub={`${fmtMoney(p.spent)} spent · ${budgetPct}%`} bar={budgetPct} />
        <Stat label="Progress" value={`${p.progress}%`} sub={p.phase} bar={p.progress} accent="emerald" />
        <Stat label="Next milestone" value={`${p.daysToMilestone}d`} sub={p.milestoneLabel} />
        <Stat label="Size" value={fmtSqft(p.sqft)} sub={`Start ${p.start} · Target ${p.target}`} />
        <Stat label="Crew today" value={p.crew} sub={`${p.incidents30d === 0 ? '0' : p.incidents30d} incidents / 30d`} />
        <Stat label="Open RFIs" value={p.openRfis} sub="SLA 7d" last />
      </div>
    </div>
  );
}

function Stat({ label, value, sub, bar, accent, last }) {
  return (
    <div className={`col-span-6 md:col-span-2 p-5 ${last ? '' : 'border-r border-white/5'} border-t md:border-t-0`}>
      <div className="text-[10px] font-mono uppercase tracking-widest text-steel-400">{label}</div>
      <div className="mt-1.5 text-2xl font-semibold tracking-tight text-white">{value}</div>
      <div className="text-[11px] text-steel-400 mt-0.5 truncate">{sub}</div>
      {typeof bar === 'number' && (
        <div className="mt-3 h-1 rounded-full bg-white/5 overflow-hidden">
          <div className={`h-full ${accent === 'emerald' ? 'bg-gradient-to-r from-emerald-400 to-emerald-600' : 'bg-gradient-to-r from-forge-400 to-forge-600'}`} style={{ width: `${bar}%` }} />
        </div>
      )}
    </div>
  );
}
