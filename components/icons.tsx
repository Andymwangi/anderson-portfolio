import type { ReactNode, SVGProps } from "react";

/** Solar "linear" icons, inlined so no icon script or request is needed at runtime. */
const PATHS = {
  moon: (
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 11.5373 21.3065 11.4608 21.0672 11.8568C19.9289 13.7406 17.8615 15 15.5 15C11.9101 15 9 12.0899 9 8.5C9 6.13845 10.2594 4.07105 12.1432 2.93276C12.5392 2.69347 12.4627 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="5" />
      <path d="M12 2V4M12 20V22M4 12H2M22 12H20M19.7773 4.22217L17.5553 6.25375M4.22266 4.22217L6.44467 6.25375M6.44531 17.5557L4.22309 19.7779M19.7773 19.7778L17.5553 17.5555" />
    </>
  ),
  menu: <path d="M20 7H4M20 12H4M20 17H4" />,
  close: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M14.5 9.5L9.5 14.5M9.5 9.5L14.5 14.5" />
    </>
  ),
  "arrow-down": <path d="M12 4V20M6 14L12 20L18 14" />,
  "arrow-left": <path d="M20 12H4M10 18L4 12L10 6" />,
  "arrow-right": <path d="M4 12H20M14 18L20 12L14 6" />,
  "arrow-up-right": <path d="M6 18L18 6M18 15V6H9" />,
  plus: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M15 12H9M12 9V15" />
    </>
  ),
  minus: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M15 12H9" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 20, ...props }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {PATHS[name]}
    </svg>
  );
}
