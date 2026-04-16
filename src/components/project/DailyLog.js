export default function DailyLog({ dailyLog }) {
  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">Daily logs</div>
          <div className="text-xs text-steel-400">Field-captured · geotagged · auto-weather</div>
        </div>
        <button className="text-xs px-3 py-1.5 rounded-lg bg-forge-500 hover:bg-forge-400 text-steel-900 font-medium">+ New log</button>
      </div>

      <ul className="mt-6 space-y-5">
        {dailyLog.map((l, idx) => (
          <li key={idx} className="panel-tight p-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-forge-400 to-forge-600 flex items-center justify-center text-sm font-semibold text-steel-900">
                  {l.author.split(' ').map((n) => n[0]).slice(0,2).join('')}
                </div>
                <div>
                  <div className="text-sm text-white font-medium">{l.author}</div>
                  <div className="text-[11px] text-steel-400 font-mono">{l.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono text-steel-300">
                <span className="inline-flex items-center gap-1.5">🌤 {l.weather}</span>
                <span>·</span>
                <span>Crew {l.crew}</span>
                <span>·</span>
                <span>{l.photos} photos</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-steel-200 leading-relaxed">{l.note}</p>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {Array.from({ length: Math.min(l.photos, 4) }).map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-md bg-gradient-to-br from-steel-600 to-steel-800 border border-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute bottom-1.5 left-1.5 text-[10px] font-mono text-white/60">IMG_{String(8412 + idx*4 + i).padStart(4,'0')}</div>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
