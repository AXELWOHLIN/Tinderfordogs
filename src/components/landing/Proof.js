import { testimonials } from '../../data/testimonials';

export default function Proof() {
  return (
    <section id="proof" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-forge-300">Proof</div>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">
              Builders don&apos;t do marketing quotes.<br />
              <span className="text-steel-300">These are closed variances.</span>
            </h2>
          </div>
          <div className="text-sm text-steel-300 max-w-sm">
            <span className="text-white font-semibold">$180M+</span> in forecasted margin drift surfaced
            before it became a write-off. This quarter alone.
          </div>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-5">
          {testimonials.map((t, i) => (
            <figure key={i} className="col-span-12 md:col-span-6 panel p-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-forge-300 border border-forge-500/30 bg-forge-500/5 rounded-full px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-forge-400" />
                {t.stat}
              </div>
              <blockquote className="mt-5 text-xl md:text-[22px] leading-snug text-white font-medium">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-sm">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-steel-400 to-steel-700 flex items-center justify-center text-[12px] font-semibold text-white">
                  {t.author.split(' ').map((n) => n[0]).slice(0,2).join('')}
                </div>
                <div>
                  <div className="text-white font-medium">{t.author}</div>
                  <div className="text-steel-400">{t.role} · {t.company}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
