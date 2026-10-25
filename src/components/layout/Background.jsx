const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/** Fixed animated gradient mesh + subtle grain. Transform-only animation. */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="mesh-blob h-[60vmax] w-[60vmax] -left-[15vmax] -top-[20vmax] motion-reduce:!animate-none"
        style={{
          background: "radial-gradient(closest-side, var(--mesh-a), transparent)",
          animation: "mesh-a 26s ease-in-out infinite",
        }}
      />
      <div
        className="mesh-blob hide-mobile h-[55vmax] w-[55vmax] -right-[15vmax] top-[10vh]"
        style={{
          background: "radial-gradient(closest-side, var(--mesh-b), transparent)",
          animation: "mesh-b 32s ease-in-out infinite",
        }}
      />
      <div
        className="mesh-blob hide-mobile h-[50vmax] w-[50vmax] -bottom-[20vmax] left-[20vw]"
        style={{
          background: "radial-gradient(closest-side, var(--mesh-c), transparent)",
          animation: "mesh-c 36s ease-in-out infinite",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ backgroundImage: GRAIN, opacity: "var(--grain-opacity)" }}
      />
    </div>
  );
}
