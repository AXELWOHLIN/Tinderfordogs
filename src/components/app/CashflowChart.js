import { portfolioTrend } from '../../data/projects';

export default function CashflowChart() {
  const max = Math.max(...portfolioTrend.flatMap((p) => [p.invoiced, p.planned])) + 4;
  const w = 560, h = 180, pad = 28;
  const step = (w - pad * 2) / (portfolioTrend.length - 1);
  const y = (v) => h - pad - ((v / max) * (h - pad * 2));
  const invoicedPath = portfolioTrend.map((p, i) => `${i === 0 ? 'M' : 'L'} ${pad + i * step} ${y(p.invoiced)}`).join(' ');
  const plannedPath = portfolioTrend.map((p, i) => `${i === 0 ? 'M' : 'L'} ${pad + i * step} ${y(p.planned)}`).join(' ');
  const areaPath = `${invoicedPath} L ${pad + (portfolioTrend.length - 1) * step} ${h - pad} L ${pad} ${h - pad} Z`;

  return (
    <div className="panel p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm font-semibold text-white">Cashflow · invoiced vs plan</div>
          <div className="text-xs text-steel-400">Trailing 6 months · USD millions</div>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-mono">
          <span className="flex items-center gap-1.5 text-forge-300"><span className="h-1.5 w-3 rounded-full bg-forge-400" />Invoiced</span>
          <span className="flex items-center gap-1.5 text-steel-300"><span className="h-[2px] w-3 border-t-2 border-dashed border-steel-400" />Plan</span>
        </div>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 w-full h-44">
        <defs>
          <linearGradient id="area-forge" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#FFB749" stopOpacity="0.35" />
            <stop offset="1" stopColor="#FFB749" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={pad} x2={w - pad} y1={pad + i * ((h - pad * 2) / 3)} y2={pad + i * ((h - pad * 2) / 3)} stroke="rgba(255,255,255,0.06)" />
        ))}
        <path d={areaPath} fill="url(#area-forge)" />
        <path d={plannedPath} fill="none" stroke="#6B7A8A" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d={invoicedPath} fill="none" stroke="#FFB749" strokeWidth="2.5" />
        {portfolioTrend.map((p, i) => (
          <g key={p.m}>
            <circle cx={pad + i * step} cy={y(p.invoiced)} r="3.5" fill="#FFB749" stroke="#131A23" strokeWidth="2" />
            <text x={pad + i * step} y={h - 8} textAnchor="middle" fontSize="10" fill="#9AA7B5" fontFamily="ui-monospace">{p.m}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
