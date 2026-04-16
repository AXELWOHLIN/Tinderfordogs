export default function Logo({ className = 'h-7 w-7' }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <defs>
          <linearGradient id="lg-forge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFB749" />
            <stop offset="1" stopColor="#CC5E00" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="#131A23" />
        <path d="M16 46 L32 14 L48 46 Z" fill="url(#lg-forge)" />
        <rect x="28" y="34" width="8" height="12" fill="#131A23" />
      </svg>
    </div>
  );
}
