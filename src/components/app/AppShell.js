'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '../common/Logo';

const nav = [
  { label: 'Portfolio', href: '/dashboard', icon: IconGrid },
  { label: 'Projects', href: '/dashboard/projects', icon: IconStack, match: (p) => p.startsWith('/dashboard/projects') || p.startsWith('/projects') },
  { label: 'Schedule', href: '/dashboard', icon: IconCal, disabled: true },
  { label: 'Financials', href: '/dashboard', icon: IconChart, disabled: true },
  { label: 'Documents', href: '/dashboard', icon: IconDoc, disabled: true },
  { label: 'Safety', href: '/dashboard', icon: IconShield, disabled: true },
  { label: 'Copilot', href: '/dashboard', icon: IconSpark, disabled: true, badge: 'AI' },
];

export default function AppShell({ children, right }) {
  const pathname = usePathname() || '/dashboard';
  return (
    <div className="min-h-screen flex bg-steel-900">
      <aside className="hidden md:flex flex-col w-[232px] flex-none border-r border-white/5 bg-steel-850/60 sticky top-0 h-screen">
        <Link href="/" className="flex items-center gap-2.5 px-5 h-16 border-b border-white/5">
          <Logo className="h-7 w-7" />
          <span className="text-[14px] font-semibold tracking-tight">BuildForge</span>
        </Link>
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {nav.map((n) => {
            const active = n.match ? n.match(pathname) : pathname === n.href;
            return (
              <Link
                key={n.label}
                href={n.disabled ? '#' : n.href}
                className={[
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition',
                  active ? 'bg-white/[0.06] text-white' : 'text-steel-300 hover:text-white hover:bg-white/[0.03]',
                  n.disabled ? 'opacity-50 cursor-not-allowed' : '',
                ].join(' ')}
              >
                <n.icon active={active} />
                <span className="flex-1">{n.label}</span>
                {n.badge && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-forge-500/20 text-forge-300 border border-forge-500/30">{n.badge}</span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="m-3 p-3 panel-tight text-xs text-steel-300">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-forge-400 to-forge-600 flex items-center justify-center font-semibold text-steel-900">DO</div>
            <div className="flex-1">
              <div className="text-white text-[13px] font-medium">Diane Okafor</div>
              <div className="text-[11px] text-steel-400">Gen. Supt. · Atlas Tower</div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 backdrop-blur-xl bg-steel-900/70 border-b border-white/5 h-16 flex items-center px-6 gap-4">
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
              <input
                placeholder="Search projects, RFIs, drawings, people…"
                className="w-full bg-white/[0.03] border border-white/10 focus:border-forge-500/40 focus:ring-0 outline-none rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-steel-400"
              />
              <span className="hidden md:inline absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-steel-400 border border-white/10 px-1.5 py-0.5 rounded">⌘K</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <button className="px-3 py-1.5 rounded-lg text-steel-200 hover:text-white hover:bg-white/[0.04] transition">Invite</button>
            <button className="relative h-9 w-9 rounded-lg border border-white/10 hover:border-white/25 flex items-center justify-center text-steel-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 8a6 6 0 1112 0c0 7 3 7 3 9H3c0-2 3-2 3-9zM10 21a2 2 0 004 0"/></svg>
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-forge-400" />
            </button>
            <div className="ml-2 h-9 w-9 rounded-full bg-gradient-to-br from-forge-400 to-forge-600 flex items-center justify-center text-[12px] font-semibold text-steel-900">DO</div>
          </div>
        </header>

        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}

function IconGrid({active}){return(<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active?'#FF9A1E':'currentColor'} strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>);}
function IconStack({active}){return(<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active?'#FF9A1E':'currentColor'} strokeWidth="2"><path d="M12 2l10 5-10 5L2 7l10-5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>);}
function IconCal({active}){return(<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active?'#FF9A1E':'currentColor'} strokeWidth="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>);}
function IconChart({active}){return(<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active?'#FF9A1E':'currentColor'} strokeWidth="2"><path d="M3 3v18h18M7 15l4-4 4 4 5-7"/></svg>);}
function IconDoc({active}){return(<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active?'#FF9A1E':'currentColor'} strokeWidth="2"><path d="M6 2h9l5 5v15a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zM14 2v6h6"/></svg>);}
function IconShield({active}){return(<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active?'#FF9A1E':'currentColor'} strokeWidth="2"><path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"/></svg>);}
function IconSpark({active}){return(<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active?'#FF9A1E':'currentColor'} strokeWidth="2"><path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3z"/></svg>);}
