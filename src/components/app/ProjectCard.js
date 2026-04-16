import Link from 'next/link';
import { fmtMoney, fmtSqft, healthPalette } from '../../lib/format';

export default function ProjectCard({ p }) {
  const h = healthPalette[p.health];
  const budgetPct = Math.round((p.spent / p.budget) * 100);
  return (
    <Link
      href={`/projects/${p.id}`}
      className="panel overflow-hidden hover:border-white/15 transition group"
    >
      <div className={`relative h-28 bg-gradient-to-br ${p.cover} overflow-hidden`}>
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-steel-900/90 to-transparent" />
        <div className="absolute top-3 left-4 right-4 flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-widest text-white/80">{p.type}</span>
          <span className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-0.5 rounded-full bg-steel-900/60 border border-white/10 ${h.text}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${h.dot}`} /> {h.label}
          </span>
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
          <div>
            <div className="text-[13px] text-white/80">{p.client}</div>
            <div className="text-xl font-semibold text-white tracking-tight leading-tight">{p.name}</div>
          </div>
        </div>
      </div>
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between text-xs text-steel-300">
          <span>{p.location}</span>
          <span>{fmtSqft(p.sqft)}</span>
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-mono text-steel-400">
            <span>Progress · {p.phase}</span>
            <span className="text-steel-200">{p.progress}%</span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-forge-400 to-forge-600" style={{ width: `${p.progress}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <Cell label="Budget" value={fmtMoney(p.budget)} sub={`${fmtMoney(p.spent)} spent · ${budgetPct}%`} />
          <Cell label="Next milestone" value={`${p.daysToMilestone}d`} sub={p.milestoneLabel} />
          <Cell label="Open RFIs" value={p.openRfis} sub={p.openRfis > 10 ? `${Math.max(1, Math.floor(p.openRfis/3))} overdue` : 'All inside SLA'} />
          <Cell label="Crew today" value={p.crew} sub={p.incidents30d === 0 ? 'Incident-free 30d' : `${p.incidents30d} incident(s) 30d`} />
        </div>
      </div>
    </Link>
  );
}

function Cell({ label, value, sub }) {
  return (
    <div className="panel-tight p-3">
      <div className="text-[10px] font-mono uppercase tracking-widest text-steel-400">{label}</div>
      <div className="mt-1 text-white font-semibold text-[15px]">{value}</div>
      <div className="text-[11px] text-steel-400 mt-0.5 truncate">{sub}</div>
    </div>
  );
}
