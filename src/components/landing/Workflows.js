const lanes = [
  {
    role: 'Superintendent',
    title: 'From truck cab to topped-out.',
    steps: [
      'Capture daily log in 90 seconds — weather, crew, notes, photos.',
      'Mark punch items by walking the floor, voice-to-text.',
      'Push issues up to PM with one tap; no second email chain.',
    ],
    accent: 'from-forge-500 to-forge-700',
  },
  {
    role: 'Project Manager',
    title: 'The week, at a glance.',
    steps: [
      'Morning stand-up: overdue RFIs, schedule drift, committed-vs-budget.',
      'Route change orders and submittals with SLA clocks visible to all.',
      'Export owner report — branded, one click, same numbers as finance.',
    ],
    accent: 'from-emerald-500 to-emerald-700',
  },
  {
    role: 'CFO / Controller',
    title: 'Close the month in hours, not weeks.',
    steps: [
      'Live WIP: revenue recognized, under/over-billings, retainage.',
      'Forecasted margin per project, per division, per portfolio.',
      'Auto-generated AIA G702/G703 pay apps tied to the schedule.',
    ],
    accent: 'from-sky-500 to-sky-700',
  },
];

export default function Workflows() {
  return (
    <section id="workflows" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-forge-300">Who it&apos;s for</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">
            One platform.<br/><span className="text-steel-300">Three roles that finally agree.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-5">
          {lanes.map((l, i) => (
            <div key={l.role} className="col-span-12 md:col-span-4 panel p-6 relative overflow-hidden">
              <div className={`absolute -top-24 -right-20 h-56 w-56 rounded-full bg-gradient-to-br ${l.accent} opacity-20 blur-3xl`} />
              <div className="relative">
                <div className="text-[11px] font-mono uppercase tracking-widest text-steel-300">{`0${i+1} · ${l.role}`}</div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">{l.title}</h3>
                <ol className="mt-6 space-y-4">
                  {l.steps.map((s, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-steel-200 leading-relaxed">
                      <span className="flex-none h-6 w-6 rounded-md border border-white/10 bg-white/[0.03] flex items-center justify-center text-[11px] font-mono text-forge-300">{idx+1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
