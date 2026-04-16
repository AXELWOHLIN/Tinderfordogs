export default function Team({ team }) {
  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">Team roster</div>
          <div className="text-xs text-steel-400">BuildForge PM · consultants · trade foremen</div>
        </div>
        <button className="text-xs px-3 py-1.5 rounded-lg bg-forge-500 hover:bg-forge-400 text-steel-900 font-medium">+ Invite</button>
      </div>

      <div className="mt-5 grid grid-cols-12 gap-3">
        {team.map((m) => (
          <div key={m.name} className="col-span-12 md:col-span-6 panel-tight p-4 flex items-center gap-4">
            <div className={`h-11 w-11 rounded-full ${m.color} flex items-center justify-center font-semibold text-steel-900`}>{m.initials}</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-white font-medium truncate">{m.name}</div>
              <div className="text-[12px] text-steel-300 truncate">{m.role}</div>
              <div className="text-[11px] text-steel-400 font-mono truncate">{m.company}</div>
            </div>
            <button className="text-[11px] font-mono text-steel-300 hover:text-white px-2 py-1 rounded border border-white/10">Message</button>
          </div>
        ))}
      </div>
    </div>
  );
}
