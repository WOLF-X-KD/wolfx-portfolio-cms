export function WolfLogo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 10L16 18L24 14L32 18L40 10L38 26L24 41L10 26L8 10Z"
        fill="url(#wolfx_bg)"
        stroke="#818CF8"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M15 21L21 25L18 28L15 21ZM33 21L27 25L30 28L33 21Z"
        fill="#FFFFFF"
      />
      <path
        d="M20 31L24 35L28 31"
        stroke="#6366F1"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="wolfx_bg" x1="8" y1="10" x2="40" y2="41" gradientUnits="userSpaceOnUse">
          <stop stopColor="#312E81" />
          <stop offset="0.55" stopColor="#111827" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
      </defs>
    </svg>
  )
}
