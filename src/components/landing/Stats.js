export default function Stats() {
  const items = [
    { k: '$1.28B', l: 'Active contract value under management' },
    { k: '68%', l: 'Faster RFI turnaround vs. legacy tools' },
    { k: '412', l: 'Incident-free days across active sites' },
    { k: '92%', l: 'Field adoption within 30 days of rollout' },
  ];
  return (
    <section className="relative border-y border-white/5 bg-steel-850/40">
      <div className="mx-auto max-w-7xl px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        {items.map((i) => (
          <div key={i.l}>
            <div className="text-3xl md:text-4xl font-semibold tracking-tight text-white">{i.k}</div>
            <div className="mt-2 text-sm text-steel-300 leading-relaxed">{i.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
