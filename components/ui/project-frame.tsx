import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shared shell for every project screenshot on the site.
 *
 * Screenshots are captured at roughly 2.2:1, so the stage is fixed at 11:5 and
 * slides are expected to render with `object-contain`: a screenshot at any
 * other ratio is centred on the canvas colour rather than trimmed, and every
 * card keeps the same height.
 *
 * The bar above the stage names where the screenshot comes from (the live
 * domain, or the client when there is no public site) and carries the control
 * that opens the full-size viewer.
 */
export function ProjectFrame({
  barLabel,
  expandLabel,
  onExpand,
  stageProps,
  children,
  className,
}: {
  barLabel: string;
  /** Accessible name for the expand control, e.g. "View Wakili360 screenshots full size". */
  expandLabel: string;
  onExpand: () => void;
  /** Extra props for the stage element, such as keyboard and touch handlers. */
  stageProps?: HTMLAttributes<HTMLDivElement>;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex items-center justify-between gap-3 border border-b-0 border-line bg-surface px-3 py-2">
        <span className="caption min-w-0 truncate">{barLabel}</span>
        <button
          type="button"
          onClick={onExpand}
          aria-label={expandLabel}
          className={cn(
            "mono-label shrink-0 text-ink-secondary transition-colors duration-200",
            "hover:text-brick-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-bright"
          )}
        >
          Expand <span aria-hidden>&#10530;</span>
        </button>
      </div>

      <div
        {...stageProps}
        onClick={onExpand}
        className={cn(
          "relative aspect-[11/5] w-full cursor-zoom-in overflow-hidden border border-line bg-canvas-subtle",
          "outline-none focus-visible:ring-2 focus-visible:ring-brick-bright focus-visible:ring-offset-2",
          "focus-visible:ring-offset-canvas",
          stageProps?.className
        )}
      >
        {children}
      </div>
    </div>
  );
}
