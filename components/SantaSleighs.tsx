const sleighPaths = (
  <svg
    viewBox="0 0 240 80"
    className="h-full w-full"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="sleighGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="50%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
      <linearGradient id="reindeerFur" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fde68a" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
    <g strokeLinecap="round" strokeLinejoin="round">
      {[0, 1, 2, 3].map((index) => (
        <g key={index} transform={`translate(${index * 42}, 0)`}>
          <path
            d="M50 36c6-12 6-18 4-20-4-4-14 6-18 2s-2-8-12-8"
            stroke="url(#reindeerFur)"
            strokeWidth={3}
          />
          <circle cx="16" cy="44" r="5" fill="#fef3c7" />
          <path
            d="M4 48c10 2 36 12 52 12s24-10 30-22"
            stroke="url(#sleighGlow)"
            strokeWidth={4}
          />
        </g>
      ))}
    </g>
    <g>
      <rect
        x="180"
        y="28"
        width="36"
        height="18"
        rx="6"
        fill="url(#sleighGlow)"
        opacity={0.9}
      />
      <path
        d="M186 44c4 10 18 18 36 16"
        stroke="url(#sleighGlow)"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle cx="210" cy="26" r="6" fill="#fef3c7" />
    </g>
  </svg>
);

const sleighConfigs = [
  { className: "sleigh glide-left", delay: "0s" },
  { className: "sleigh glide-right", delay: "8s" },
  { className: "sleigh glide-diagonal", delay: "12s" },
];

export const SantaSleighs = () => (
  <div className="pointer-events-none absolute inset-0">
    {sleighConfigs.map((config, index) => (
      <div
        key={index}
        className={config.className}
        style={{
          animationDelay: config.delay,
        }}
      >
        {sleighPaths}
      </div>
    ))}
  </div>
);

export default SantaSleighs;
