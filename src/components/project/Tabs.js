'use client';

export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="border-b border-white/5 flex items-end gap-1 overflow-x-auto scrollbar-thin">
      {tabs.map((t) => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={[
              'relative px-4 py-3 text-sm transition whitespace-nowrap',
              isActive ? 'text-white' : 'text-steel-300 hover:text-white',
            ].join(' ')}
          >
            <span className="flex items-center gap-2">
              {t.label}
              {typeof t.count === 'number' && (
                <span className={[
                  'text-[10px] font-mono px-1.5 py-0.5 rounded border',
                  isActive ? 'border-forge-500/40 bg-forge-500/10 text-forge-300' : 'border-white/10 bg-white/[0.04] text-steel-300',
                ].join(' ')}>{t.count}</span>
              )}
            </span>
            {isActive && (
              <span className="absolute left-3 right-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-forge-400 to-forge-600" />
            )}
          </button>
        );
      })}
    </div>
  );
}
