export default function Logo({ size = 34, withText = true }) {
  return (
    <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Afterly home">
      <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="12" fill="#4f7d6e" />
        <path d="M24 35c0-9 5-15 13-16-1 9-6 15-13 16z" fill="#e9f1ec" />
        <path d="M24 35c0-7-4-12-10-13 1 7 4 11 10 13z" fill="#c79a5b" />
        <path d="M24 36V22" stroke="#e9f1ec" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      {withText && (
        <span className="font-serif text-xl font-600 text-ink tracking-tight">
          After<span className="text-sage">ly</span>
        </span>
      )}
    </a>
  );
}
