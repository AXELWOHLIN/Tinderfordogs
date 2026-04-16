import Link from 'next/link';
import Logo from '../common/Logo';

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-steel-900/70 border-b border-white/5">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo className="h-8 w-8" />
          <span className="text-[15px] font-semibold tracking-tight">BuildForge</span>
          <span className="hidden sm:inline text-[11px] font-mono text-steel-300 px-1.5 py-0.5 rounded border border-white/10">v4.2</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-steel-200">
          <a href="#platform" className="hover:text-white transition">Platform</a>
          <a href="#workflows" className="hover:text-white transition">Workflows</a>
          <a href="#proof" className="hover:text-white transition">Customers</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
          <Link href="/dashboard" className="hover:text-white transition">Live demo</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="hidden sm:inline-flex text-sm text-steel-200 hover:text-white">Sign in</Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg bg-forge-500 hover:bg-forge-400 text-steel-900 font-medium text-sm px-3.5 py-2 shadow-forge transition"
          >
            Open the demo
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
