const features = [
  {
    tag: 'Project Controls',
    title: 'One schedule. One budget. One truth.',
    body:
      'Pull-plan, cost-load, and resource-level schedules that stay in lockstep with committed costs, change orders, and field production. No more quarterly reconciliation marathons.',
    bullets: ['CPM + pull planning', 'Cost-loaded schedules', 'Earned value + CPI/SPI', 'Change-order routing'],
    icon: IconSchedule,
  },
  {
    tag: 'Field Operations',
    title: 'Built for the truck cab, not the boardroom.',
    body:
      'Daily logs, punch lists, inspections, and safety in two taps. Offline-first. Photos geotagged. The field actually uses it — because it works in gloves.',
    bullets: ['Offline-first PWA', 'Voice-to-log dictation', 'Geotagged photo evidence', 'Weather + crew auto-capture'],
    icon: IconField,
  },
  {
    tag: 'Financials',
    title: 'Forecast margin in real time.',
    body:
      'Commitments, invoices, retainage, and pay apps flow directly into a live margin forecast. Your CFO sees a drift before it becomes a write-off.',
    bullets: ['AIA G702/G703 pay apps', 'Commitment vs. budget alerts', 'Cashflow + draw scheduling', 'Revenue recognition (ASC 606)'],
    icon: IconFinancial,
  },
  {
    tag: 'Documents & RFIs',
    title: 'Drawings, submittals, RFIs — resolved in days.',
    body:
      'Sheet-set versioning, auto-routed RFIs with SLA clocks, and BIM-linked submittals. Every clash, every markup, every approval is auditable.',
    bullets: ['Sheet compare + versioning', 'SLA-driven RFI routing', 'BIM-linked submittals', '7-year audit trail'],
    icon: IconDocs,
  },
  {
    tag: 'Safety & Compliance',
    title: 'Zero-incident is a process, not a poster.',
    body:
      'JHA, toolbox talks, OSHA 300, and incident workflows in one place. Leading indicators surface risk before the lagging ones hurt you.',
    bullets: ['JHA + pre-task planning', 'OSHA 300A / 301 automation', 'Leading-indicator analytics', 'Third-party auditor access'],
    icon: IconSafety,
  },
  {
    tag: 'AI Copilot',
    title: 'A superintendent that never sleeps.',
    body:
      'BuildForge Copilot reads your specs, drawings, and contracts — then flags the scope gaps, budget drifts, and schedule slips before your 7am stand-up.',
    bullets: ['Spec-to-schedule gap analysis', 'Budget drift detection', 'Contract clause extraction', 'Natural-language reporting'],
    icon: IconCopilot,
  },
];

export default function Features() {
  return (
    <section id="platform" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-forge-300">The platform</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">
            Every workflow your builders need.<br />
            <span className="text-steel-300">None of the seams between them.</span>
          </h2>
          <p className="mt-5 text-steel-300 leading-relaxed">
            BuildForge replaces the patchwork of scheduling tools, spreadsheets, shared drives, and
            standalone field apps with one system of record that spans the entire build lifecycle.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-5">
          {features.map((f, i) => {
            const span = i === 0 || i === 5 ? 'md:col-span-7' : i === 1 || i === 4 ? 'md:col-span-5' : 'md:col-span-6';
            return (
              <div key={f.tag} className={`col-span-12 ${span} panel p-6 md:p-8 group hover:border-white/10 transition`}>
                <div className="flex items-start justify-between">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-forge-300">{f.tag}</div>
                  <f.icon />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">{f.title}</h3>
                <p className="mt-3 text-steel-300 leading-relaxed">{f.body}</p>
                <ul className="mt-5 grid grid-cols-2 gap-2 text-sm text-steel-200">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-forge-400" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function IconBase({ children }) {
  return (
    <div className="h-10 w-10 rounded-lg border border-white/10 bg-white/[0.02] flex items-center justify-center text-forge-300">
      {children}
    </div>
  );
}
function IconSchedule(){return(<IconBase><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg></IconBase>);}
function IconField(){return(<IconBase><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 21V10l9-7 9 7v11"/><path d="M9 21v-6h6v6"/></svg></IconBase>);}
function IconFinancial(){return(<IconBase><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 17l5-5 4 4 8-9"/><path d="M14 7h6v6"/></svg></IconBase>);}
function IconDocs(){return(<IconBase><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2h9l5 5v15a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z"/><path d="M14 2v6h6"/></svg></IconBase>);}
function IconSafety(){return(<IconBase><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg></IconBase>);}
function IconCopilot(){return(<IconBase><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="3.5"/></svg></IconBase>);}
