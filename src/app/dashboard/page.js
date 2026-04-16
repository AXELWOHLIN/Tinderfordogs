import AppShell from '../../components/app/AppShell';
import KpiCard from '../../components/app/KpiCard';
import ProjectCard from '../../components/app/ProjectCard';
import ActivityFeed from '../../components/app/ActivityFeed';
import CashflowChart from '../../components/app/CashflowChart';
import { projects, portfolioKpis } from '../../data/projects';
import { fmtMoney, fmtNum } from '../../lib/format';

export const metadata = { title: 'Portfolio · BuildForge' };

export default function Dashboard() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1400px] px-6 py-8 space-y-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-forge-300">Portfolio · FY&apos;26 · all regions</div>
            <h1 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-white">Good morning, Diane.</h1>
            <p className="mt-1 text-sm text-steel-300">
              4 projects need your attention today. 2 schedule risks, 1 budget drift, 1 open RFI past SLA.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-sm px-3 py-2 rounded-lg border border-white/10 hover:border-white/25 text-steel-100">Export</button>
            <button className="text-sm px-3 py-2 rounded-lg border border-white/10 hover:border-white/25 text-steel-100">Filters</button>
            <button className="text-sm px-3.5 py-2 rounded-lg bg-forge-500 hover:bg-forge-400 text-steel-900 font-medium shadow-forge">+ New project</button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <KpiCard
              label="Active contract value"
              value={fmtMoney(portfolioKpis.contractValue)}
              delta="+4.2% QoQ"
              deltaTone="up"
              sub={`${portfolioKpis.activeProjects} active projects`}
              spark="M2,26 L10,22 L18,24 L26,18 L34,20 L42,14 L50,16 L58,10 L66,12 L74,6"
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <KpiCard
              label="Invoiced MTD"
              value={fmtMoney(portfolioKpis.invoicedThisMonth)}
              delta="+$1.8M vs plan"
              deltaTone="up"
              sub="Forecast close: $48.1M"
              spark="M2,24 L10,22 L18,20 L26,17 L34,15 L42,13 L50,12 L58,10 L66,9 L74,8"
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <KpiCard
              label="Forecast margin"
              value={`${portfolioKpis.forecastedMarginPct}%`}
              delta="−0.3 pt"
              deltaTone="down"
              sub="Kestrel electrical drift"
              spark="M2,12 L10,12 L18,13 L26,14 L34,14 L42,15 L50,16 L58,17 L66,18 L74,20"
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <KpiCard
              label="Open RFIs"
              value={portfolioKpis.openRfis}
              delta="12 overdue"
              deltaTone="down"
              sub="SLA: 7 days"
              spark="M2,14 L10,16 L18,14 L26,18 L34,16 L42,20 L50,18 L58,22 L66,20 L74,24"
            />
          </div>
        </div>

        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-8 space-y-5">
            <CashflowChart />

            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-white">Active projects</div>
                <div className="text-xs text-steel-400">{fmtNum(portfolioKpis.crewOnSite)} on site today · {portfolioKpis.incidentFreeDays} incident-free days</div>
              </div>
              <div className="flex gap-2 text-[11px] font-mono text-steel-300">
                <span className="px-2 py-1 rounded bg-white/[0.04] border border-white/10">All phases</span>
                <span className="px-2 py-1 rounded bg-white/[0.04] border border-white/10">All regions</span>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-4">
              {projects.map((p) => (
                <div key={p.id} className="col-span-12 md:col-span-6">
                  <ProjectCard p={p} />
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-5">
            <CopilotPanel />
            <ActivityFeed />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function CopilotPanel() {
  return (
    <div className="panel p-5 relative overflow-hidden">
      <div className="absolute -top-16 -right-10 h-40 w-40 rounded-full bg-forge-500/20 blur-3xl" />
      <div className="relative">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded bg-forge-500/20 text-forge-300 border border-forge-500/30">AI · COPILOT</span>
          <span className="text-[11px] text-steel-400 font-mono">updated 12s ago</span>
        </div>
        <div className="mt-4 text-[15px] text-white leading-relaxed">
          <span className="text-forge-300 font-semibold">Heads up:</span> Kestrel Data Campus is tracking to a <span className="font-semibold">−$2.1M</span> electrical variance.
          Two RFIs on hall 3 energization have been idle <span className="font-semibold">9 days</span> with the EOR.
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] font-mono">
          <button className="rounded-lg border border-white/10 bg-white/[0.03] hover:border-forge-500/40 py-2 text-steel-200">Draft RFI nudge</button>
          <button className="rounded-lg border border-white/10 bg-white/[0.03] hover:border-forge-500/40 py-2 text-steel-200">Open budget</button>
          <button className="rounded-lg border border-white/10 bg-white/[0.03] hover:border-forge-500/40 py-2 text-steel-200">Schedule meet</button>
        </div>
      </div>
    </div>
  );
}
