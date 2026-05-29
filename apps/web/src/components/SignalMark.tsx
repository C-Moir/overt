// Signal mark — radiating arcs, #6366F1 indigo
// Scales via className w-* h-* — fill is currentColor so parent color applies

interface Props {
  className?: string;
}

export function SignalMark({ className = "w-8 h-8" }: Props) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Centre dot */}
      <circle cx="16" cy="16" r="2.5" fill="#6366F1" />

      {/* Inner arc */}
      <path
        d="M10.5 16a5.5 5.5 0 0 1 5.5-5.5"
        stroke="#6366F1"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M21.5 16a5.5 5.5 0 0 1-5.5 5.5"
        stroke="#6366F1"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Outer arc */}
      <path
        d="M6 16a10 10 0 0 1 10-10"
        stroke="#6366F1"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M26 16a10 10 0 0 1-10 10"
        stroke="#6366F1"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}
