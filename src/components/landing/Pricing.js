import Link from 'next/link';

const tiers = [
  {
    name: 'Field',
    price: '$39',
    unit: '/ user / month',
    pitch: 'For superintendents and foremen running the build day-to-day.',
    features: [
      'Daily logs, punch lists, inspections',
      'Offline-first mobile + tablet',
      'Photo & video capture · geotagged',
      'Toolbox talks · JHA · OSHA 300A',
      'Unlimited projects',
    ],
    cta: 'Start 30-day trial',
    ctaHref: '/dashboard',
    highlight: false,
  },
  {
    name: 'Project',
    price: '$229',
    unit: '/ user / month',
    pitch: 'For project managers running schedule, RFIs, submittals, and cost.',
    features: [
      'Everything in Field',
      'CPM + pull planning',
      'Cost-loaded schedules · EV / CPI / SPI',
      'RFI + submittal workflows with SLAs',
      'Drawings · sheet-set versioning',
      'Change orders · ASI / CCD / PCO',
    ],
    cta: 'Book a walkthrough',
    ctaHref: '/dashboard',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: 'volume + self-hosted options',
    pitch: 'For builders running $500M+ of work across divisions and regions.',
    features: [
      'Everything in Project',
      'Portfolio financials · ASC 606 rev rec',
      'AIA G702/G703 pay apps',
      'BuildForge Copilot · AI analytics',
      'SSO · SCIM · audit · data residency',
      'Dedicated success engineer',
    ],
    cta: 'Talk to sales',
    ctaHref: '/dashboard',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-forge-300">Pricing</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">Priced like payroll.<br /><span className="text-steel-300">Scaled like your backlog.</span></h2>
          <p className="mt-5 text-steel-300 leading-relaxed">
            Per-user pricing with unlimited projects. No overage fees, no module-by-module
            upsells, no per-photo storage tax. You pay for humans who log in.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-5">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={[
                'col-span-12 md:col-span-4 panel p-7 relative flex flex-col',
                t.highlight ? 'border-forge-500/40 shadow-forge' : '',
              ].join(' ')}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-7 text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded bg-forge-500 text-steel-900">Most popular</div>
              )}
              <div className="text-sm text-steel-300">{t.name}</div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <div className="text-4xl font-semibold tracking-tight text-white">{t.price}</div>
                <div className="text-sm text-steel-400">{t.unit}</div>
              </div>
              <p className="mt-3 text-sm text-steel-300 leading-relaxed">{t.pitch}</p>
              <ul className="mt-6 space-y-2.5 text-sm text-steel-200 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <svg className="mt-0.5 flex-none" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF9A1E" strokeWidth="2.5"><path d="M5 12l5 5 9-11" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={t.ctaHref}
                className={[
                  'mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition',
                  t.highlight
                    ? 'bg-forge-500 hover:bg-forge-400 text-steel-900 shadow-forge'
                    : 'border border-white/10 hover:border-white/25 text-white',
                ].join(' ')}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
