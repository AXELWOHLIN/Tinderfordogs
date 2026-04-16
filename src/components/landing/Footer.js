import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-steel-900">
      <div className="mx-auto max-w-7xl px-6 py-14 grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-4">
          <div className="flex items-center gap-2.5">
            <Logo className="h-8 w-8" />
            <span className="text-[15px] font-semibold tracking-tight">BuildForge</span>
          </div>
          <p className="mt-4 text-sm text-steel-300 max-w-sm leading-relaxed">
            The operating system for construction. Built for the builders turning
            skylines, supply chains, and hospitals into reality.
          </p>
          <p className="mt-6 text-[11px] font-mono text-steel-400">
            SOC 2 Type II · ISO 19650 · ISO 27001 · OSHA 30
          </p>
        </div>
        <FooterCol title="Platform" items={['Project Controls', 'Field Operations', 'Financials', 'Documents & RFIs', 'Safety & Compliance', 'AI Copilot']} />
        <FooterCol title="Solutions" items={['Commercial', 'Industrial', 'Healthcare', 'Data Centers', 'Infrastructure', 'Owner-Builders']} />
        <FooterCol title="Company" items={['About', 'Careers', 'Security', 'Trust', 'Contact', 'Press']} />
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-steel-400">
          <div>© {new Date().getFullYear()} BuildForge, Inc.  ·  Denver · Chicago · Austin</div>
          <div className="flex gap-5">
            <span>Status: all systems operational</span>
            <span>v4.2.1</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div className="col-span-6 md:col-span-2">
      <div className="text-[11px] font-mono uppercase tracking-widest text-steel-400">{title}</div>
      <ul className="mt-4 space-y-2.5 text-sm text-steel-200">
        {items.map((i) => <li key={i} className="hover:text-white cursor-pointer transition">{i}</li>)}
      </ul>
    </div>
  );
}
