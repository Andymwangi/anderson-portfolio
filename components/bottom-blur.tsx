/** Blur strength in pixels, and where each layer fades in and out (percent from the top of the strip). */
const layers = [
  { blur: 4, mask: "transparent 0%, #000 20%, #000 40%, transparent 60%" },
  { blur: 6, mask: "transparent 20%, #000 40%, #000 60%, transparent 80%" },
  { blur: 8, mask: "transparent 40%, #000 60%, #000 80%, transparent 100%" },
  { blur: 10, mask: "transparent 60%, #000 80%, #000 100%" },
  { blur: 12, mask: "transparent 80%, #000 100%" },
];

/** Softens the page as it leaves the bottom of the screen, getting stronger towards the edge. */
export function BottomBlur() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-20 print:hidden">
      {layers.map(({ blur, mask }) => (
        <div
          key={blur}
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${blur}px)`,
            WebkitBackdropFilter: `blur(${blur}px)`,
            maskImage: `linear-gradient(${mask})`,
            WebkitMaskImage: `linear-gradient(${mask})`,
          }}
        />
      ))}
    </div>
  );
}
