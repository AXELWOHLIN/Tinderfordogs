import { activityFeed } from '../../data/activity';

const kindMap = {
  log:    { color: 'bg-forge-400/20 text-forge-300 border-forge-500/30', label: 'LOG' },
  alert:  { color: 'bg-rose-500/15 text-rose-300 border-rose-500/30',    label: 'ALERT' },
  rfi:    { color: 'bg-sky-500/15 text-sky-300 border-sky-500/30',       label: 'RFI' },
  safety: { color: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', label: 'SAFETY' },
  punch:  { color: 'bg-amber-500/15 text-amber-300 border-amber-500/30', label: 'PUNCH' },
  po:     { color: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30', label: 'PO' },
};

export default function ActivityFeed() {
  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">Activity</div>
          <div className="text-xs text-steel-400">Across all projects · live</div>
        </div>
        <div className="text-[11px] font-mono text-emerald-300 flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />Live</div>
      </div>
      <ul className="mt-4 space-y-0">
        {activityFeed.map((a, i) => {
          const k = kindMap[a.kind];
          return (
            <li key={i} className="py-3 first:pt-0 border-b border-white/5 last:border-0">
              <div className="flex items-start gap-3">
                <span className={`flex-none text-[10px] font-mono tracking-widest px-1.5 py-0.5 rounded border ${k.color}`}>{k.label}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-steel-100 leading-snug">
                    <span className="font-medium text-white">{a.who}</span>{' '}
                    <span className="text-steel-300">{a.action}</span>
                  </div>
                  <div className="text-[11px] text-steel-400 mt-1 flex items-center gap-2">
                    <span>{a.project}</span><span>·</span><span>{a.meta}</span><span>·</span><span>{a.t}</span>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
