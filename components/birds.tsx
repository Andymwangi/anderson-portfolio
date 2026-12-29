/** Three birds crossing the sky together. */
export function Birds({ top, seconds, delay, size, className }: { top: string; seconds: number; delay: number; size: number; className: string }) {
  return (
    <span
      className={`hills-move hills-birds absolute left-0 dark:hidden ${className}`}
      style={{ top, animationDuration: `${seconds}s`, animationDelay: `${delay}s` }}
    >
      {[[0, 14], [26, 0], [44, 20]].map(([x, y], i) => (
        <svg
          key={x}
          width={size}
          height={size / 2}
          viewBox="0 0 24 12"
          className="hills-move hills-wings absolute"
          style={{ left: x, top: y, animationDelay: `${i * -0.35}s` }}
        >
          <path d="M1 8Q7 0 12 8Q17 0 23 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ))}
    </span>
  );
}
