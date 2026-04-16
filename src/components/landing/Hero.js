'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-forge pointer-events-none" />
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-28 md:pt-28 md:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase text-forge-300 border border-forge-500/30 bg-forge-500/5 rounded-full px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-forge-400 animate-pulse" />
            $1.28B in active contract value · 14 live projects
          </div>
          <h1 className="mt-6 text-5xl md:text-7xl font-semibold tracking-tight leading-[1.02]">
            The operating system
            <br />
            for <span className="forge-text-gradient">construction.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-steel-200 leading-relaxed max-w-2xl">
            BuildForge unifies project controls, field operations, and financials into one
            system — so superintendents, PMs, and CFOs finally see the same truth at the same time.
            Close RFIs in days. Forecast margin in real time. Ship the build.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-forge-500 hover:bg-forge-400 text-steel-900 font-medium px-5 py-3 shadow-forge transition"
            >
              Open the live demo
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
            <a
              href="#platform"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 hover:border-white/25 text-white font-medium px-5 py-3 transition"
            >
              See the platform
            </a>
            <div className="ml-2 hidden md:flex items-center gap-2 text-sm text-steel-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              SOC 2 Type II · ISO 19650 · OSHA 30 compliant
            </div>
          </div>
        </motion.div>

        <HeroPanel />
      </div>

      <div className="relative border-y border-white/5 bg-steel-850/60 overflow-hidden">
        <div className="flex whitespace-nowrap gap-14 py-5 text-[11px] font-mono tracking-[0.18em] text-steel-300 animate-marquee">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex gap-14">
              {['MERIDIAN CAPITAL','SEAPINE INDUSTRIAL','NORTHWIND COMPUTE','HOLBROOK CONSTRUCTION','ST. JUNIPER HEALTH','STUDIO ORREN','HALFORD STRUCTURAL','RYSER INDUSTRIAL','VERTICORE ELEVATORS','ALPINE READY-MIX','REDLINE PAVING','ARCLIGHT MECHANICAL'].map((l) => (
                <span key={`${dup}-${l}`}>{l}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-16 md:mt-20"
    >
      <div className="absolute -inset-8 bg-forge-500/10 blur-3xl rounded-[40px] pointer-events-none" />
      <div className="relative panel shadow-panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/5 bg-steel-850/70 px-5 py-3">
          <div className="flex items-center gap-2 text-xs text-steel-300">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="ml-2 font-mono">buildforge.app/portfolio</span>
          </div>
          <div className="text-[11px] font-mono text-steel-400">live · updated 4s ago</div>
        </div>

        <div className="grid grid-cols-12 gap-0">
          <aside className="col-span-12 md:col-span-3 border-b md:border-b-0 md:border-r border-white/5 p-5 space-y-4 bg-steel-850/40">
            <div className="text-[11px] font-mono uppercase tracking-widest text-steel-400">Portfolio</div>
            {[
              { label: 'Contract value', v: '$1.28B', up: true, delta: '+4.2%' },
              { label: 'Invoiced MTD', v: '$42.3M', up: true, delta: '+$1.8M vs plan' },
              { label: 'Forecast margin', v: '11.8%', up: false, delta: '−0.3 pt' },
              { label: 'Open RFIs', v: '73', up: false, delta: '12 overdue' },
            ].map((k) => (
              <div key={k.label} className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-steel-400">{k.label}</div>
                  <div className="text-xl font-semibold text-white mt-0.5">{k.v}</div>
                </div>
                <div className={`text-[11px] font-mono ${k.up ? 'text-emerald-300' : 'text-amber-300'}`}>{k.delta}</div>
              </div>
            ))}
          </aside>

          <div className="col-span-12 md:col-span-9 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-white">Active projects</div>
                <div className="text-xs text-steel-400">14 projects · 1,247 on site today</div>
              </div>
              <div className="flex gap-2 text-[11px] font-mono text-steel-300">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">All regions</span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">FY&apos;26</span>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-3">
              {[
                { name: 'Atlas Tower', loc: 'Denver · Mixed-Use', p: 64, health: 'bg-emerald-400', tone: 'text-emerald-300', badge: 'On track' },
                { name: 'Kestrel Data Campus', loc: 'Reno · Data Center', p: 94, health: 'bg-rose-400', tone: 'text-rose-300', badge: 'At risk · CSI-26' },
                { name: 'Harbor Logistics Hub', loc: 'Long Beach · Industrial', p: 82, health: 'bg-amber-400', tone: 'text-amber-300', badge: 'Watch' },
                { name: 'Juniper Medical Pavilion', loc: 'Austin · Healthcare', p: 28, health: 'bg-emerald-400', tone: 'text-emerald-300', badge: 'On track' },
              ].map((r) => (
                <div key={r.name} className="col-span-12 panel-tight p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2 w-2 rounded-full ${r.health}`} />
                      <div>
                        <div className="text-sm font-medium text-white">{r.name}</div>
                        <div className="text-[11px] text-steel-400">{r.loc}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`text-[11px] font-mono ${r.tone}`}>{r.badge}</div>
                      <div className="w-40 hidden sm:block">
                        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-forge-400 to-forge-600" style={{ width: `${r.p}%` }} />
                        </div>
                      </div>
                      <div className="text-xs font-mono text-steel-200 w-10 text-right">{r.p}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-12 md:col-span-7 panel-tight p-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold text-white">Cashflow · invoiced vs plan</div>
                  <div className="text-[11px] font-mono text-emerald-300">+2.3% vs plan</div>
                </div>
                <svg viewBox="0 0 320 90" className="mt-3 w-full h-20">
                  <defs>
                    <linearGradient id="fill-forge" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="#FFB749" stopOpacity="0.4" />
                      <stop offset="1" stopColor="#FFB749" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,70 L40,62 L80,55 L120,48 L160,40 L200,33 L240,28 L280,22 L320,14 L320,90 L0,90 Z" fill="url(#fill-forge)" />
                  <path d="M0,70 L40,62 L80,55 L120,48 L160,40 L200,33 L240,28 L280,22 L320,14" fill="none" stroke="#FFB749" strokeWidth="2" />
                  <path d="M0,74 L40,66 L80,59 L120,52 L160,45 L200,38 L240,34 L280,28 L320,20" fill="none" stroke="#6B7A8A" strokeWidth="1.5" strokeDasharray="3 3" />
                </svg>
              </div>
              <div className="col-span-12 md:col-span-5 panel-tight p-4">
                <div className="text-xs font-semibold text-white">AI alerts · last 24h</div>
                <div className="mt-3 space-y-2 text-[12px]">
                  <div className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-rose-400" /><span className="text-steel-200">Kestrel · electrical committed 102% of budget</span></div>
                  <div className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-400" /><span className="text-steel-200">Juniper · 4-day slip predicted on Wing B pour</span></div>
                  <div className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-400" /><span className="text-steel-200">Harbor · RFI-0118 idle 11 days with Ryser</span></div>
                  <div className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" /><span className="text-steel-200">Atlas · crane #2 inspection passed</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
