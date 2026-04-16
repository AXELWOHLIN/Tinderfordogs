'use client';

import { useState } from 'react';

const priorityColor = {
  critical: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  high:     'bg-amber-500/15 text-amber-300 border-amber-500/30',
  medium:   'bg-sky-500/15 text-sky-300 border-sky-500/30',
  low:      'bg-steel-500/15 text-steel-300 border-steel-500/30',
};
const statusColor = {
  open: 'bg-white/5 text-steel-200 border-white/10',
  'in-review': 'bg-forge-500/15 text-forge-300 border-forge-500/30',
  closed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
};

export default function PunchList({ punchList }) {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? punchList : punchList.filter((p) => p.status === filter);
  const counts = {
    all: punchList.length,
    open: punchList.filter((p) => p.status === 'open').length,
    'in-review': punchList.filter((p) => p.status === 'in-review').length,
    closed: punchList.filter((p) => p.status === 'closed').length,
  };

  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="text-sm font-semibold text-white">Punch list</div>
          <div className="text-xs text-steel-400">Routed by trade · due-date driven</div>
        </div>
        <div className="flex items-center gap-2">
          {[
            { k: 'all', l: 'All' },
            { k: 'open', l: 'Open' },
            { k: 'in-review', l: 'In review' },
            { k: 'closed', l: 'Closed' },
          ].map((f) => (
            <button
              key={f.k}
              onClick={() => setFilter(f.k)}
              className={[
                'text-[11px] font-mono px-2 py-1 rounded border transition',
                filter === f.k ? 'border-forge-500/40 bg-forge-500/10 text-forge-300' : 'border-white/10 bg-white/[0.03] text-steel-300 hover:text-white',
              ].join(' ')}
            >
              {f.l} <span className="opacity-60">{counts[f.k]}</span>
            </button>
          ))}
          <button className="text-xs px-3 py-1.5 rounded-lg bg-forge-500 hover:bg-forge-400 text-steel-900 font-medium">+ New item</button>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto scrollbar-thin">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-[10px] font-mono uppercase tracking-widest text-steel-400 border-b border-white/5">
              <th className="text-left py-2 pr-3 font-normal">ID</th>
              <th className="text-left py-2 pr-3 font-normal">Item</th>
              <th className="text-left py-2 pr-3 font-normal">Trade</th>
              <th className="text-left py-2 pr-3 font-normal">Owner</th>
              <th className="text-left py-2 pr-3 font-normal">Priority</th>
              <th className="text-left py-2 pr-3 font-normal">Due</th>
              <th className="text-left py-2 pr-3 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                <td className="py-3 pr-3 font-mono text-[12px] text-steel-300">{p.id}</td>
                <td className="py-3 pr-3 text-steel-100">{p.title}</td>
                <td className="py-3 pr-3 text-steel-300">{p.trade}</td>
                <td className="py-3 pr-3 text-steel-300">{p.owner}</td>
                <td className="py-3 pr-3">
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${priorityColor[p.priority]}`}>{p.priority}</span>
                </td>
                <td className="py-3 pr-3 font-mono text-[12px] text-steel-300">{p.due}</td>
                <td className="py-3 pr-3">
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${statusColor[p.status]}`}>{p.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
