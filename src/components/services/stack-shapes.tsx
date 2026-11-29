// One flat Moss shape per stacked chapter box (stack-box.tsx), after the
// solid geometric marks on saapro.ae's numbered boxes (owner, 2026-11-29),
// drawn fresh for Mantis: each is a few circles, ellipses and rectangles
// on a 100-unit square. Decorative only.
const SHAPES = [
  // Stacked discs, widening downward.
  <g key="discs">
    <ellipse cx="50" cy="22" rx="34" ry="6" />
    <ellipse cx="50" cy="36" rx="38" ry="9" />
    <ellipse cx="50" cy="55" rx="42" ry="12" />
    <ellipse cx="50" cy="79" rx="46" ry="15" />
  </g>,
  // Four circles round an open centre.
  <g key="clover">
    <circle cx="50" cy="24" r="20" />
    <circle cx="76" cy="50" r="20" />
    <circle cx="50" cy="76" r="20" />
    <circle cx="24" cy="50" r="20" />
  </g>,
  // Two half discs facing apart.
  <g key="halves">
    <path d="M8 46a42 42 0 0 1 84 0z" />
    <path d="M8 54h84a42 42 0 0 1-84 0z" />
  </g>,
  // Three capsules of rising height.
  <g key="capsules">
    <rect x="8" y="46" width="22" height="50" rx="11" />
    <rect x="39" y="26" width="22" height="70" rx="11" />
    <rect x="70" y="4" width="22" height="92" rx="11" />
  </g>,
  // Concentric arches.
  <g key="arches" fill="none" strokeWidth="10" className="stroke-current">
    <path d="M10 92a40 40 0 0 1 80 0" />
    <path d="M28 92a22 22 0 0 1 44 0" />
    <path d="M44 92a6 6 0 0 1 12 0" />
  </g>,
  // A leaf of two quarter circles.
  <g key="leaf">
    <path d="M6 94V50A44 44 0 0 1 50 6h44v44a44 44 0 0 1-44 44z" />
  </g>,
  // Four squares turned into a diamond.
  <g key="diamond" transform="rotate(45 50 50)">
    <rect x="22" y="22" width="26" height="26" rx="4" />
    <rect x="52" y="22" width="26" height="26" rx="4" />
    <rect x="22" y="52" width="26" height="26" rx="4" />
    <rect x="52" y="52" width="26" height="26" rx="4" />
  </g>,
  // A disc with a quarter taken out.
  <g key="pie">
    <path d="M50 50V6a44 44 0 1 1-44 44z" />
  </g>,
  // Each page from here has its own family (owner, 2026-11-29: no shape
  // repeats across pages). Refactoring UI, "balance weight and contrast":
  // every mark is drawn to about the same filled area on the 100 grid, so
  // none feels heavier than its neighbours; depth comes from lighter
  // faces, not extra colours ("even flat designs can have depth").
  //
  // 8-10 Quality's three cards.
  // A timeline: three stops on one line (Project Management).
  <g key="timeline">
    <rect x="18" y="44" width="64" height="12" />
    <circle cx="18" cy="50" r="16" />
    <circle cx="50" cy="50" r="16" />
    <circle cx="82" cy="50" r="16" />
  </g>,
  // Three sheets fanned back to front (QA/QC test plans and documents).
  <g key="sheets">
    <rect x="42" y="6" width="52" height="52" rx="8" fillOpacity="0.35" />
    <rect x="24" y="24" width="52" height="52" rx="8" fillOpacity="0.65" />
    <rect x="6" y="42" width="52" height="52" rx="8" />
  </g>,
  // A lens with its handle (Client Audits).
  <g key="lens-handle">
    <path
      fillRule="evenodd"
      d="M42 6a36 36 0 1 0 0 72a36 36 0 1 0 0-72zm0 16a20 20 0 1 1 0 40a20 20 0 1 1 0-40z"
    />
    <rect
      x="62"
      y="72"
      width="36"
      height="16"
      rx="8"
      transform="rotate(45 80 80)"
    />
  </g>,
  // 11-14 Quality's boxes.
  // A target: ring round a centre.
  <g key="target">
    <path
      fillRule="evenodd"
      d="M50 6a44 44 0 1 0 0 88a44 44 0 1 0 0-88zm0 14a30 30 0 1 1 0 60a30 30 0 1 1 0-60z"
    />
    <circle cx="50" cy="50" r="16" />
  </g>,
  // Three chevrons rising: the standard lifted step by step.
  <g key="chevrons">
    {[6, 32, 58].map((t, i) => (
      <path
        key={t}
        fillOpacity={[0.4, 0.7, 1][i]}
        d={`M12 ${t + 24}L50 ${t}l38 ${24}v16L50 ${t + 16}L12 ${t + 40}z`}
      />
    ))}
  </g>,
  // A tile with a check cut out of it.
  <g key="check-tile">
    <path
      fillRule="evenodd"
      d="M20 6h60a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14H20A14 14 0 0 1 6 80V20A14 14 0 0 1 20 6zM22 52l8-8 14 14 26-26 8 8-34 34z"
    />
  </g>,
  // A seal: a disc with a scalloped edge.
  <g key="seal">
    <circle cx="50" cy="50" r="34" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return (
        <circle
          key={i}
          cx={(50 + 36 * Math.cos(a)).toFixed(2)}
          cy={(50 + 36 * Math.sin(a)).toFixed(2)}
          r="10"
        />
      );
    })}
  </g>,
  // 15-16 Product & UX: interface parts.
  // Two sliders: tracks and their knobs (settings, tuned per user).
  <g key="slider">
    <rect x="6" y="20" width="88" height="16" rx="8" fillOpacity="0.4" />
    <rect x="6" y="20" width="62" height="16" rx="8" />
    <circle cx="68" cy="28" r="20" />
    <rect x="6" y="64" width="88" height="16" rx="8" fillOpacity="0.4" />
    <rect x="6" y="64" width="34" height="16" rx="8" />
    <circle cx="34" cy="72" r="20" />
  </g>,
  // A window: a frame with its title bar.
  <g key="window">
    <path
      fillRule="evenodd"
      d="M20 10h60a14 14 0 0 1 14 14v52a14 14 0 0 1-14 14H20A14 14 0 0 1 6 76V24a14 14 0 0 1 14-14zM18 36v40h64V36z"
    />
    <rect x="18" y="44" width="30" height="24" rx="4" fillOpacity="0.4" />
  </g>,
  // 17-19 AI Agents: connections.
  // Three nodes joined in a triangle.
  <g key="network">
    <path
      fill="none"
      strokeWidth="10"
      className="stroke-current"
      d="M24 74h52L50 26z"
      strokeLinejoin="round"
    />
    <circle cx="50" cy="26" r="16" />
    <circle cx="24" cy="74" r="16" />
    <circle cx="76" cy="74" r="16" />
  </g>,
  // A loop with a token riding it: the automation that keeps running.
  <g key="loop">
    <path
      fillRule="evenodd"
      d="M36 18h28a32 32 0 0 1 0 64H36a32 32 0 0 1 0-64zm0 18a14 14 0 0 0 0 28h28a14 14 0 0 0 0-28z"
    />
    <circle cx="66" cy="27" r="19" />
  </g>,
  // One input branching to two outcomes.
  <g key="branch">
    <path
      fill="none"
      strokeWidth="10"
      className="stroke-current"
      d="M22 50h22l34-28M44 50l34 28"
      strokeLinejoin="round"
    />
    <circle cx="22" cy="50" r="16" />
    <circle cx="78" cy="22" r="14" />
    <circle cx="78" cy="78" r="14" />
  </g>,
  // 20-22 3D Renders: solids, lit from above (lighter top faces).
  // A cube.
  <g key="cube">
    <path fillOpacity="0.4" d="M50 6l40 22-40 22-40-22z" />
    <path d="M10 28l40 22v44L10 72z" />
    <path fillOpacity="0.7" d="M90 28L50 50v44l40-22z" />
  </g>,
  // A cylinder.
  <g key="cylinder">
    <path d="M16 24a34 14 0 0 0 68 0v52a34 14 0 0 1-68 0z" />
    <ellipse cx="50" cy="24" rx="34" ry="14" fillOpacity="0.4" />
  </g>,
  // A pyramid.
  <g key="pyramid">
    <path d="M50 6L8 82l42 12z" />
    <path fillOpacity="0.6" d="M50 6l42 76-42 12z" />
  </g>,
];

export const SHAPE_COUNT = SHAPES.length;

/** `tone`: the shape's colour as a text colour class (Moss by default). */
export function StackShape({
  index,
  className = "",
  tone = "text-moss",
}: {
  index: number;
  className?: string;
  tone?: string;
}) {
  const shape = SHAPES[index % SHAPES.length];
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className={`fill-current ${tone} ${className}`}
    >
      {shape}
    </svg>
  );
}
