import { useMemo } from 'react';

/**
 * Original generated artwork used wherever no real photo has been uploaded.
 * Deterministic: the same seed (e.g. a project title) always draws the same picture,
 * so every card looks distinct without needing stock or AI images.
 */

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 400;
const H = 300;
const GOLD = '#d99a28';
const GOLD_SOFT = '#ffc857';
const BLUE = '#168bda';

function Rings(r: () => number) {
  const cx = 80 + r() * 240;
  const cy = 60 + r() * 180;
  const n = 11 + Math.floor(r() * 5);
  const step = 14 + r() * 8;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={18 + i * step}
          fill="none"
          stroke={i % 5 === 0 ? GOLD_SOFT : GOLD}
          strokeOpacity={Math.max(0.08, 0.7 - i * 0.055)}
          strokeWidth={i % 5 === 0 ? 1.6 : 0.8}
        />
      ))}
      <circle cx={cx} cy={cy} r={4} fill={GOLD_SOFT} />
    </>
  );
}

function Dots(r: () => number) {
  const cols = 22;
  const rows = 16;
  const fx = r() * 6;
  const fy = r() * 6;
  const out = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const v = (Math.sin(x * 0.55 + fx) + Math.cos(y * 0.6 + fy) + 2) / 4;
      out.push(
        <circle
          key={`${x}-${y}`}
          cx={14 + x * 17.5}
          cy={14 + y * 17.5}
          r={0.8 + v * 4.2}
          fill={v > 0.78 ? GOLD_SOFT : v > 0.5 ? GOLD : BLUE}
          fillOpacity={0.15 + v * 0.8}
        />,
      );
    }
  }
  return <>{out}</>;
}

function Lines(r: () => number) {
  const n = 34;
  const tilt = 0.35 + r() * 0.5;
  const hot = Math.floor(r() * n);
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const x = -60 + i * 16;
        const len = 120 + r() * 220;
        const y1 = r() * (H - 60);
        return (
          <line
            key={i}
            x1={x}
            y1={y1}
            x2={x + len * tilt}
            y2={y1 + len}
            stroke={i === hot || i === (hot + 7) % n ? GOLD_SOFT : GOLD}
            strokeOpacity={i === hot ? 0.95 : 0.12 + r() * 0.35}
            strokeWidth={i === hot ? 2 : 0.9}
          />
        );
      })}
    </>
  );
}

function Network(r: () => number) {
  const pts = Array.from({ length: 17 }).map(() => ({ x: 24 + r() * (W - 48), y: 24 + r() * (H - 48) }));
  const edges: [number, number][] = [];
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach((o) => edges.push([i, o.j]));
  });
  return (
    <>
      {edges.map(([a, b], i) => (
        <line key={i} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} stroke={GOLD} strokeOpacity={0.32} strokeWidth={0.9} />
      ))}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={i % 4 === 0 ? 9 : 5} fill="none" stroke={i % 4 === 0 ? GOLD_SOFT : BLUE} strokeOpacity={0.7} />
          <circle cx={p.x} cy={p.y} r={i % 4 === 0 ? 3.2 : 2} fill={i % 4 === 0 ? GOLD_SOFT : GOLD} />
        </g>
      ))}
    </>
  );
}

const MOTIFS = [Rings, Dots, Lines, Network];

export function Art({ seed = 'pentatech', className }: { seed?: string; className?: string }) {
  const { node, id } = useMemo(() => {
    const h = hash(seed);
    const r = rng(h);
    const Motif = MOTIFS[h % MOTIFS.length];
    return { node: Motif(r), id: `art${h}` };
  }, [seed]);

  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label=""
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#15130c" />
          <stop offset="1" stopColor="#0a0a09" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.2" cy="0.9" r="0.9">
          <stop offset="0" stopColor={GOLD} stopOpacity="0.28" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-bg)`} />
      <rect width={W} height={H} fill={`url(#${id}-glow)`} />
      {node}
    </svg>
  );
}

/** Large animated backdrop for the home hero when no photo is set. Pure CSS, cheap on phones. */
export function HeroArt() {
  return (
    <div className="heroart" aria-hidden="true">
      <span className="heroart__blob heroart__blob--a" />
      <span className="heroart__blob heroart__blob--b" />
      <span className="heroart__blob heroart__blob--c" />
      <span className="heroart__grid" />
      <svg className="heroart__ring" viewBox="0 0 600 600" fill="none">
        {[90, 150, 210, 270].map((r, i) => (
          <circle key={r} cx="300" cy="300" r={r} stroke={GOLD} strokeOpacity={0.5 - i * 0.1} strokeWidth="1" strokeDasharray={i % 2 ? '2 10' : undefined} />
        ))}
        <circle cx="300" cy="30" r="5" fill={GOLD_SOFT} />
        <circle cx="570" cy="300" r="3.5" fill={BLUE} />
        <circle cx="118" cy="478" r="4" fill={GOLD} />
      </svg>
    </div>
  );
}

/** Initials badge used when a team member has no photo. */
export function Monogram({ name }: { name: string }) {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
  return (
    <div className="mono-badge">
      <span>{letters || 'PT'}</span>
    </div>
  );
}
