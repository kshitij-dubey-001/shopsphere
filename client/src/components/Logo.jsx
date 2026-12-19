export default function Logo({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="ShopSphere logo">
      <defs>
        <linearGradient id="ss-globe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>

      <ellipse
        cx="32"
        cy="32"
        rx="28"
        ry="13"
        fill="none"
        stroke="#93C5FD"
        strokeWidth="2.5"
        transform="rotate(-25 32 32)"
      />

      <circle cx="32" cy="32" r="16" fill="url(#ss-globe)" />

      <path
        d="M21 27c2.5 1.5 5 .5 7.5 2s1.5 5 4 5.5 3.5-1 5.5.5-.5 4.5-3 5.5-6.5.5-9-1-6-3-6-6.5 0-6.5 1-6z"
        fill="#A7F3D0"
        opacity="0.95"
      />
      <path
        d="M36 20c2 0 4.5 1 6 2.5s1.5 3.5.5 4.5-3 .5-4.5-.5-3-2.5-3.5-4-.2-2.5 1.5-2.5z"
        fill="#A7F3D0"
        opacity="0.95"
      />

      <g transform="translate(44 12) rotate(-25)">
        <path
          d="M0 0h3.2l2.8 10.5h9.4L18.5 4H6.4"
          fill="none"
          stroke="#0A1B31"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="8.5" cy="14.5" r="2.1" fill="#0A1B31" />
        <circle cx="15" cy="14.5" r="2.1" fill="#0A1B31" />
      </g>
    </svg>
  )
}
