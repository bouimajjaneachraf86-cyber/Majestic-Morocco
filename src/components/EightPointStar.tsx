interface EightPointStarProps {
  className?: string;
}

export function EightPointStar({ className = 'w-4 h-4' }: EightPointStarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect x="5" y="5" width="14" height="14" stroke="currentColor" strokeWidth="1.4" />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        transform="rotate(45 12 12)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
