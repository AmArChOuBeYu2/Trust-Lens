export function Logo({
  className = 'h-9',
  withBadge = false,
}: {
  className?: string
  withBadge?: boolean
}) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className={`relative flex items-center justify-center ${className}`}>
        <svg
          viewBox="0 0 40 40"
          className="h-9 w-9 drop-shadow-[0_2px_10px_rgba(20,184,166,0.25)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Cyber Shield Background */}
          <path
            d="M20 3L6 8V18C6 26.8 12 34.6 20 37C28 34.6 34 26.8 34 18V8L20 3Z"
            fill="#0B1F3A"
            stroke="#14B8A6"
            strokeWidth="1.5"
          />
          {/* Digital Grid Circuit accents */}
          <path d="M14 12H26M10 18H30M13 24H27" stroke="#1E3A5F" strokeWidth="1" strokeDasharray="2 2" />
          {/* Magnifying Verification Lens */}
          <circle cx="19" cy="18" r="6" stroke="#2DD4BF" strokeWidth="2" fill="#0E2847" />
          <path d="M23.5 22.5L28.5 27.5" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          {/* Glowing Center Check Dot */}
          <circle cx="19" cy="18" r="2" fill="#38BDF8" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className="font-display text-xl font-bold tracking-tight text-navy">
            TRUST<span className="text-teal-bright">LENS</span>
          </span>
          {withBadge && (
            <span className="rounded-full bg-teal-light px-2 py-0.5 text-[10px] font-bold tracking-wider text-teal uppercase">
              Agent
            </span>
          )}
        </div>
        <span className="text-[10px] font-semibold tracking-wider text-muted uppercase">
          Evidence-First AI
        </span>
      </div>
    </div>
  )
}
