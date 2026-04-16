import Link from 'next/link';

export default function CTA() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="panel relative overflow-hidden p-10 md:p-14">
          <div className="absolute inset-0 bg-radial-forge opacity-80 pointer-events-none" />
          <div className="absolute inset-0 grid-bg opacity-70 pointer-events-none" />
          <div className="relative flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
                Stop losing margin in the seams.
              </h2>
              <p className="mt-4 text-steel-200 leading-relaxed">
                See BuildForge running a live 412,000 sqft high-rise, a logistics mega-hub,
                a medical pavilion, and a data campus — with real budget, RFI, and safety data.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-forge-500 hover:bg-forge-400 text-steel-900 font-medium px-5 py-3 shadow-forge transition"
              >
                Open the live demo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 hover:border-white/25 text-white font-medium px-5 py-3 transition"
              >
                Talk to sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
