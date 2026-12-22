import { useId } from "react";

/**
 * Original banner art: Azarus watching over a night lattice of generated
 * nodes. Pure SVG + the operator's Azarus pixel portrait; no third-party art.
 */
export function AzarusBanner({ line = "IMAGINE IT. GENERATE IT." }: { line?: string }) {
  const id = useId().replace(/:/g, "");
  const nodes = [
    [70, 150], [150, 92], [230, 170], [300, 110], [380, 196], [520, 70], [600, 160], [690, 104], [770, 186], [850, 120], [930, 168], [460, 140],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [1, 3], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [7, 9], [4, 11], [11, 5], [3, 11], [6, 11]];
  return (
    <svg viewBox="0 0 1000 300" role="img" aria-label={`Azarus over the generative lattice: ${line}`} style={{ display: "block", width: "100%", height: "auto" }}>
      <defs>
        <radialGradient id={`${id}sky`} cx="50%" cy="38%" r="70%">
          <stop offset="0" stopColor="#1d2456" />
          <stop offset="0.55" stopColor="#0b0f2e" />
          <stop offset="1" stopColor="#000416" />
        </radialGradient>
        <radialGradient id={`${id}halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#7389ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7389ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7389ff" stopOpacity="0" />
          <stop offset="1" stopColor="#7389ff" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <rect width="1000" height="300" fill={`url(#${id}sky)`} />
      {Array.from({ length: 70 }).map((_, i) => {
        const x = (i * 137.5) % 1000, y = (i * 61.7) % 210, r = i % 7 === 0 ? 1.6 : 0.9;
        return <circle key={i} cx={x} cy={y} r={r} fill="#fff4cf" opacity={0.25 + (i % 5) * 0.12} />;
      })}
      <g opacity="0.9">
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`h${i}`} x1="0" x2="1000" y1={230 + i * i * 0.7} y2={230 + i * i * 0.7} stroke="#7389ff" strokeOpacity={0.08 + i * 0.012} />
        ))}
        {Array.from({ length: 21 }).map((_, i) => (
          <line key={`v${i}`} x1={500 + (i - 10) * 18} y1="230" x2={500 + (i - 10) * 110} y2="300" stroke="#7389ff" strokeOpacity="0.12" />
        ))}
        <rect y="230" width="1000" height="70" fill={`url(#${id}floor)`} />
        <line x1="0" x2="1000" y1="230" y2="230" stroke="#ff8a3d" strokeOpacity="0.45" />
      </g>
      <g stroke="#a3b2ff" strokeOpacity="0.35" strokeWidth="1.2">
        {edges.map(([a, b], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="#7389ff" opacity="0.14" />
          <rect x={x - 3} y={y - 3} width="6" height="6" fill={i === 4 || i === 9 ? "#ff8a3d" : i % 3 === 0 ? "#fff4cf" : "#a3b2ff"} className={i % 2 ? "az-glow" : undefined} />
        </g>
      ))}
      <circle cx="500" cy="118" r="120" fill={`url(#${id}halo)`} />
      <g className="az-drift">
        <rect x="446" y="40" width="108" height="140" rx="6" fill="#000416" stroke="#2a3166" />
        <image href="/azarus.png" x="447.5" y="41.5" width="105" height="137" className="px" preserveAspectRatio="xMidYMid slice" />
      </g>
      <text x="500" y="262" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontSize="30" letterSpacing="3" fill="#fff4cf" stroke="#000416" strokeWidth="5" paintOrder="stroke">
        {line}
      </text>
    </svg>
  );
}

/** Original diagram: prompt → pipeline → working app. */
export function PipelineFigure() {
  const id = useId().replace(/:/g, "");
  const box = (x: number, k: string, t: string, s: string) => (
    <g>
      <rect x={x} y="64" width="230" height="132" rx="14" fill="#090c24" stroke="#2a3166" />
      <text x={x + 20} y="98" fontFamily="var(--font-pixel), monospace" fontSize="13" fill="#ff8a3d" letterSpacing="1">{k}</text>
      <text x={x + 20} y="134" fontFamily="var(--font-inter), system-ui" fontSize="22" fontWeight="700" fill="#ecebf7">{t}</text>
      <text x={x + 20} y="166" fontFamily="var(--font-inter), system-ui" fontSize="15" fill="#a9acd0">{s}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 1000 260" role="img" aria-label="Your prompt goes into a GEN pipeline and comes out as a working app" style={{ display: "block", width: "100%", height: "auto" }}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" x2="1">
          <stop offset="0" stopColor="#060925" /><stop offset="1" stopColor="#0e1230" />
        </linearGradient>
        <marker id={`${id}ar`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 10 5 0 10z" fill="#a3b2ff" />
        </marker>
      </defs>
      <rect width="1000" height="260" fill={`url(#${id}bg)`} />
      {box(40, "01  PROMPT", "Your idea", "Plain words, no code")}
      {box(385, "02  PIPELINE", "GEN builds", "Plan, write, test, fix")}
      {box(730, "03  RESULT", "A working app", "Preview, refine, share")}
      <line x1="280" y1="130" x2="375" y2="130" stroke="#a3b2ff" strokeWidth="2" strokeDasharray="6 6" markerEnd={`url(#${id}ar)`} />
      <line x1="625" y1="130" x2="720" y2="130" stroke="#a3b2ff" strokeWidth="2" strokeDasharray="6 6" markerEnd={`url(#${id}ar)`} />
      <text x="500" y="236" textAnchor="middle" fontFamily="var(--font-pixel), monospace" fontSize="14" fill="#ffb27a" letterSpacing="2">DESCRIBE  ›  GENERATE  ›  ITERATE</text>
    </svg>
  );
}
