export default function Schedule({ schedule }) {
  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">Schedule · phase view</div>
          <div className="text-xs text-steel-400">Cost-loaded CPM · 7-phase master</div>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-steel-300">
          <button className="px-2 py-1 rounded border border-white/10 bg-white/[0.04]">Gantt</button>
          <button className="px-2 py-1 rounded border border-white/10 text-steel-400">Pull-plan</button>
          <button className="px-2 py-1 rounded border border-white/10 text-steel-400">Look-ahead</button>
        </div>
      </div>

      <div className="mt-6 space-y-2.5">
        {schedule.map((s) => {
          const startCol = monthToCol(s.start);
          const endCol = monthToCol(s.end);
          return (
            <div key={s.phase} className="grid grid-cols-12 items-center gap-3 text-xs">
              <div className="col-span-4 md:col-span-3 text-steel-100">{s.phase}</div>
              <div className="col-span-6 md:col-span-7 relative h-7 rounded-md bg-white/[0.03] border border-white/5 overflow-hidden">
                <div
                  className="absolute inset-y-0 rounded-md bg-gradient-to-r from-forge-500/20 to-forge-500/10 border-y border-forge-500/30"
                  style={{ left: `${startCol}%`, width: `${endCol - startCol}%` }}
                >
                  <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-forge-400 to-forge-600" style={{ width: `${s.pct}%` }} />
                </div>
              </div>
              <div className="col-span-2 text-right font-mono text-steel-300">{s.pct}%</div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-12 text-[10px] font-mono text-steel-400 pl-[25%] md:pl-[25%]">
        {['2024','2025','2026','2027'].map((y) => (
          <div key={y} className="col-span-3 border-l border-white/5 pl-2">{y}</div>
        ))}
      </div>
    </div>
  );
}

function monthToCol(ym) {
  // Maps 'YYYY-MM' in range 2024-01..2027-12 (48 months) → 0..100
  const [y, m] = ym.split('-').map(Number);
  const idx = (y - 2024) * 12 + (m - 1);
  return Math.max(0, Math.min(100, (idx / 47) * 100));
}
