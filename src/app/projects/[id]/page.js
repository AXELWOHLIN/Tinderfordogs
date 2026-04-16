'use client';

import { useState } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import AppShell from '../../../components/app/AppShell';
import ProjectHeader from '../../../components/project/ProjectHeader';
import Tabs from '../../../components/project/Tabs';
import Schedule from '../../../components/project/Schedule';
import DailyLog from '../../../components/project/DailyLog';
import PunchList from '../../../components/project/PunchList';
import Rfis from '../../../components/project/Rfis';
import Budget from '../../../components/project/Budget';
import Team from '../../../components/project/Team';
import { projects } from '../../../data/projects';
import { projectDetail } from '../../../data/project-detail';

export default function ProjectPage({ params }) {
  const { id } = params;
  const p = projects.find((x) => x.id === id);
  if (!p) return notFound();
  const detail = projectDetail[id] || projectDetail['atlas-tower'];

  const [tab, setTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'log', label: 'Daily log', count: detail.dailyLog.length },
    { id: 'punch', label: 'Punch list', count: detail.punchList.length },
    { id: 'rfi', label: 'RFIs', count: detail.rfis.length },
    { id: 'budget', label: 'Budget' },
    { id: 'team', label: 'Team', count: detail.team.length },
  ];

  return (
    <AppShell>
      <div className="mx-auto max-w-[1400px] px-6 py-8 space-y-6">
        <nav className="text-[12px] font-mono text-steel-400 flex items-center gap-2">
          <Link href="/dashboard" className="hover:text-white">Portfolio</Link>
          <span>/</span>
          <span className="text-steel-200">{p.name}</span>
        </nav>

        <ProjectHeader p={p} />

        <Tabs tabs={tabs} active={tab} onChange={setTab} />

        {tab === 'overview' && <Overview p={p} detail={detail} goTab={setTab} />}
        {tab === 'schedule' && <Schedule schedule={detail.schedule} />}
        {tab === 'log' && <DailyLog dailyLog={detail.dailyLog} />}
        {tab === 'punch' && <PunchList punchList={detail.punchList} />}
        {tab === 'rfi' && <Rfis rfis={detail.rfis} />}
        {tab === 'budget' && <Budget budget={detail.budget} changeOrders={detail.changeOrders} />}
        {tab === 'team' && <Team team={detail.team} />}
      </div>
    </AppShell>
  );
}

function Overview({ p, detail, goTab }) {
  const latest = detail.dailyLog[0];
  const openRfis = detail.rfis.filter((r) => r.status === 'pending');
  return (
    <div className="grid grid-cols-12 gap-5">
      <div className="col-span-12 lg:col-span-8 space-y-5">
        <Schedule schedule={detail.schedule} />

        <div className="panel p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-white">Latest from site</div>
              <div className="text-xs text-steel-400">{latest.date} · {latest.author}</div>
            </div>
            <button onClick={() => goTab('log')} className="text-[11px] font-mono text-forge-300 hover:text-forge-200">View all logs →</button>
          </div>
          <p className="mt-4 text-sm text-steel-200 leading-relaxed">{latest.note}</p>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-md bg-gradient-to-br from-steel-600 to-steel-800 border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-40" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-5">
        <div className="panel p-5 relative overflow-hidden">
          <div className="absolute -top-16 -right-10 h-40 w-40 rounded-full bg-forge-500/20 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded bg-forge-500/20 text-forge-300 border border-forge-500/30">AI · COPILOT</span>
            <div className="mt-4 text-[14px] text-white leading-relaxed">
              {p.name} is <span className="text-emerald-300 font-semibold">on schedule</span> for the {p.milestoneLabel} in <span className="font-semibold">{p.daysToMilestone} days</span>.
              Concrete pump #2 is flagged — schedule drift risk if not repaired in 48h.
            </div>
            <div className="mt-4 flex gap-2 text-[11px] font-mono">
              <button onClick={() => goTab('schedule')} className="rounded-lg border border-white/10 bg-white/[0.03] hover:border-forge-500/40 px-2 py-1.5 text-steel-200">Open schedule</button>
              <button onClick={() => goTab('punch')} className="rounded-lg border border-white/10 bg-white/[0.03] hover:border-forge-500/40 px-2 py-1.5 text-steel-200">Punch list</button>
            </div>
          </div>
        </div>

        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-white">Open RFIs</div>
            <button onClick={() => goTab('rfi')} className="text-[11px] font-mono text-forge-300">View all →</button>
          </div>
          <ul className="mt-3 divide-y divide-white/5">
            {openRfis.slice(0, 4).map((r) => (
              <li key={r.id} className="py-2.5 flex items-start gap-3">
                <div className="font-mono text-[11px] text-steel-300 w-14 flex-none">{r.id}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-steel-100 leading-snug">{r.subject}</div>
                  <div className="text-[11px] text-steel-400 mt-0.5">→ {r.to} · {r.age}d</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel p-5">
          <div className="text-sm font-semibold text-white">Health signals · 30d</div>
          <div className="mt-4 space-y-3 text-sm">
            <SignalRow label="Safety" value="0 incidents" tone="up" />
            <SignalRow label="Schedule SPI" value="0.98" tone="neutral" />
            <SignalRow label="Cost CPI" value="1.03" tone="up" />
            <SignalRow label="Submittal cycle" value="4.8 days" tone="up" />
            <SignalRow label="Field adoption" value="94%" tone="up" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SignalRow({ label, value, tone }) {
  const dot = tone === 'up' ? 'bg-emerald-400' : tone === 'down' ? 'bg-rose-400' : 'bg-steel-300';
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-steel-300"><span className={`h-1.5 w-1.5 rounded-full ${dot}`} />{label}</div>
      <div className="text-white font-mono text-[13px]">{value}</div>
    </div>
  );
}
