import { cn } from "@/lib/cn";

/**
 * Blueprint-style construction scene: an isometric structural frame under
 * construction, a tower crane lifting a beam, setting-out grid lines and
 * level markers. Drawn in code, so the site needs no stock photography and
 * shows no real (or invented) project. Purely decorative: hidden from
 * assistive technology.
 *
 * Geometry is computed once at render time on the server; the output is a
 * static SVG. Lines "draw on" once on load where motion is allowed (see
 * `.scene-draw` in globals.css).
 */

type P3 = [number, number, number];

const S = 64; // scale: pixels per grid unit
const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);
const LEVEL = 0.85; // storey height in grid units

function iso([x, y, z]: P3): [number, number] {
  return [(x - y) * COS * S, (x + y) * SIN * S - z * S];
}

function line(a: P3, b: P3) {
  const [x1, y1] = iso(a);
  const [x2, y2] = iso(b);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function poly(points: P3[]) {
  return (
    points
      .map((p, i) => {
        const [x, y] = iso(p);
        return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join("") + "Z"
  );
}

const BAYS_X = 5;
const BAYS_Y = 3;
const LEVELS = 4;

/** Columns finished to the top except the last bay, which is one storey short. */
function columnTop(i: number) {
  return i === BAYS_X ? LEVELS - 1 : LEVELS;
}

function buildScene() {
  const ground: string[] = [];
  const frame: string[] = [];
  const pending: string[] = [];
  const glow: string[] = [];
  const slabs: string[] = [];
  const crane: string[] = [];

  // Setting-out grid on the ground.
  for (let x = -2; x <= 9; x++) ground.push(line([x, -2, 0], [x, 6, 0]));
  for (let y = -2; y <= 6; y++) ground.push(line([-2, y, 0], [9, y, 0]));

  // Floor slabs (faint fills) on completed levels.
  for (let z = 1; z < LEVELS; z++) {
    const h = z * LEVEL;
    slabs.push(
      poly([
        [0, 0, h],
        [BAYS_X, 0, h],
        [BAYS_X, BAYS_Y, h],
        [0, BAYS_Y, h],
      ]),
    );
  }

  // Columns.
  for (let i = 0; i <= BAYS_X; i++) {
    for (let j = 0; j <= BAYS_Y; j++) {
      const top = columnTop(i) * LEVEL;
      (i === 0 && j === 0 ? glow : frame).push(line([i, j, 0], [i, j, top]));
      if (columnTop(i) < LEVELS) pending.push(line([i, j, top], [i, j, LEVELS * LEVEL]));
    }
  }

  // Beams at each level.
  for (let z = 1; z <= LEVELS; z++) {
    const h = z * LEVEL;
    for (let j = 0; j <= BAYS_Y; j++) {
      for (let i = 0; i < BAYS_X; i++) {
        const done = z < LEVELS || i < BAYS_X - 1;
        const d = line([i, j, h], [i + 1, j, h]);
        (done ? (z === 2 && j === 0 ? glow : frame) : pending).push(d);
      }
    }
    for (let i = 0; i <= BAYS_X; i++) {
      for (let j = 0; j < BAYS_Y; j++) {
        const done = z < LEVELS || i < BAYS_X;
        (done ? frame : pending).push(line([i, j, h], [i, j + 1, h]));
      }
    }
  }

  // Bracing in two end bays.
  for (let z = 0; z < LEVELS; z++) {
    frame.push(line([0, 0, z * LEVEL], [1, 0, (z + 1) * LEVEL]));
    frame.push(line([0, BAYS_Y, z * LEVEL], [0, BAYS_Y - 1, (z + 1) * LEVEL]));
  }

  // Tower crane: lattice mast, jib, counter-jib, tie bars, trolley and hook.
  const mx = 6.6;
  const my = 1.2;
  const w = 0.32;
  const mastTop = 6.6;
  const corners: [number, number][] = [
    [mx, my],
    [mx + w, my],
    [mx + w, my + w],
    [mx, my + w],
  ];
  for (const [cx, cy] of corners) crane.push(line([cx, cy, 0], [cx, cy, mastTop]));
  for (let z = 0; z < mastTop; z += 0.4) {
    crane.push(line([mx, my, z], [mx + w, my, z + 0.4]));
    crane.push(line([mx, my + w, z + 0.4], [mx, my, z]));
  }
  const jibEnd = -1.2;
  const counterEnd = mx + 2.4;
  const jibZ = mastTop;
  crane.push(line([jibEnd, my, jibZ], [counterEnd, my, jibZ]));
  crane.push(line([jibEnd, my + w, jibZ], [counterEnd, my + w, jibZ]));
  for (let x = jibEnd; x < counterEnd; x += 0.5) {
    crane.push(line([x, my, jibZ], [x + 0.5, my + w, jibZ]));
  }
  const apex: P3 = [mx + w / 2, my + w / 2, jibZ + 1.1];
  crane.push(line([mx, my, jibZ], apex));
  crane.push(line([mx + w, my + w, jibZ], apex));
  glow.push(line(apex, [jibEnd + 0.4, my + w / 2, jibZ]));
  glow.push(line(apex, [counterEnd - 0.2, my + w / 2, jibZ]));
  // Counterweight block.
  crane.push(
    poly([
      [counterEnd - 0.7, my - 0.05, jibZ],
      [counterEnd, my - 0.05, jibZ],
      [counterEnd, my - 0.05, jibZ - 0.45],
      [counterEnd - 0.7, my - 0.05, jibZ - 0.45],
    ]),
  );
  // Trolley, hoist cable and a beam on the hook, landing on the top level.
  const tx = 3.2;
  const hookZ = LEVELS * LEVEL + 0.55;
  glow.push(line([tx, my + w / 2, jibZ], [tx, my + w / 2, hookZ]));
  glow.push(line([tx - 0.5, my + w / 2 - 0.05, hookZ - 0.15], [tx, my + w / 2, hookZ]));
  glow.push(line([tx + 0.5, my + w / 2 + 0.05, hookZ - 0.15], [tx, my + w / 2, hookZ]));
  glow.push(
    line([tx - 0.5, my + w / 2 - 0.05, hookZ - 0.15], [tx + 0.5, my + w / 2 + 0.05, hookZ - 0.15]),
  );

  // Grid bubbles and level markers.
  const bubbles = Array.from({ length: BAYS_X + 1 }, (_, i) => {
    const [x, y] = iso([i, -1, 0]);
    return { x, y, label: String.fromCharCode(65 + i) };
  }).concat(
    Array.from({ length: BAYS_Y + 1 }, (_, j) => {
      const [x, y] = iso([-1, j, 0]);
      return { x, y, label: String(j + 1) };
    }),
  );
  const levels = Array.from({ length: LEVELS + 1 }, (_, z) => {
    const [x, y] = iso([BAYS_X + 0.35, BAYS_Y + 0.15, z * LEVEL]);
    return { x, y, label: `L${String(z).padStart(2, "0")}  +${(z * 3.2).toFixed(3)}` };
  });

  // Dimension line along the front edge.
  const dimA: P3 = [0, BAYS_Y + 0.7, 0];
  const dimB: P3 = [BAYS_X, BAYS_Y + 0.7, 0];
  const dims = [
    line(dimA, dimB),
    line([0, BAYS_Y + 0.55, 0], [0, BAYS_Y + 0.85, 0]),
    line([BAYS_X, BAYS_Y + 0.55, 0], [BAYS_X, BAYS_Y + 0.85, 0]),
  ];
  const [dlx, dly] = iso([BAYS_X / 2, BAYS_Y + 1.05, 0]);

  // View box from every drawn point.
  const pts: [number, number][] = [];
  for (const x of [-2, 9]) for (const y of [-2, 6]) pts.push(iso([x, y, 0]));
  pts.push(iso(apex), iso([jibEnd, my, jibZ]), iso([counterEnd, my, jibZ]));
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 24;
  const box = {
    x: Math.min(...xs) - pad,
    y: Math.min(...ys) - pad,
    w: Math.max(...xs) - Math.min(...xs) + pad * 2,
    h: Math.max(...ys) - Math.min(...ys) + pad * 2,
  };

  return {
    ground,
    frame,
    pending,
    glow,
    slabs,
    crane,
    bubbles,
    levels,
    dims,
    dimLabel: { x: dlx, y: dly },
    box,
  };
}

const scene = buildScene();

export function ConstructionScene({
  className,
  id = "scene",
}: {
  className?: string;
  id?: string;
}) {
  const { box } = scene;
  const ref = (name: string) => `${id}-${name}`;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`${box.x.toFixed(0)} ${box.y.toFixed(0)} ${box.w.toFixed(0)} ${box.h.toFixed(0)}`}
      className={cn("scene", className)}
      fill="none"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id={ref("beam")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#6aa6f2" />
          <stop offset="1" stopColor="#5fd39a" />
        </linearGradient>
        <radialGradient id={ref("fade")} cx="0.55" cy="0.55" r="0.6">
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id={ref("mask")}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={`url(#${ref("fade")})`} />
        </mask>
        <filter id={ref("glow")} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <g mask={`url(#${ref("mask")})`}>
        <path d={scene.ground.join("")} stroke="#6aa6f2" strokeOpacity="0.12" strokeWidth="1" />
      </g>
      <path d={scene.slabs.join("")} fill="#6aa6f2" fillOpacity="0.05" stroke="none" />

      <g className="scene-draw">
        <path
          d={scene.frame.join("")}
          stroke="#c4c5c8"
          strokeOpacity="0.55"
          strokeWidth="1.6"
          pathLength={1}
        />
        <path
          d={scene.crane.join("")}
          stroke="#c4c5c8"
          strokeOpacity="0.5"
          strokeWidth="1.2"
          pathLength={1}
        />
      </g>
      <path
        d={scene.pending.join("")}
        stroke="#6aa6f2"
        strokeOpacity="0.6"
        strokeWidth="1.4"
        strokeDasharray="4 6"
      />

      <path
        d={scene.glow.join("")}
        stroke={`url(#${ref("beam")})`}
        strokeWidth="6"
        strokeOpacity="0.5"
        filter={`url(#${ref("glow")})`}
      />
      <path d={scene.glow.join("")} stroke={`url(#${ref("beam")})`} strokeWidth="2.2" />

      <g stroke="#6aa6f2" strokeOpacity="0.55" strokeWidth="1">
        <path d={scene.dims.join("")} />
      </g>
      <g fontFamily="ui-monospace, monospace" fontSize="11" fill="#a8a9ad" letterSpacing="1">
        {scene.bubbles.map((b) => (
          <g key={b.label}>
            <circle cx={b.x} cy={b.y} r="11" fill="#1a1b1e" stroke="#6aa6f2" strokeOpacity="0.6" />
            <text x={b.x} y={b.y + 4} textAnchor="middle" fill="#6aa6f2">
              {b.label}
            </text>
          </g>
        ))}
        {scene.levels.map((l) => (
          <g key={l.label}>
            <path d={`M${l.x - 4} ${l.y}h44`} stroke="#5fd39a" strokeOpacity="0.6" />
            <text x={l.x + 48} y={l.y + 4}>
              {l.label}
            </text>
          </g>
        ))}
        <text x={scene.dimLabel.x} y={scene.dimLabel.y + 18} textAnchor="middle" fill="#6aa6f2">
          GRID A–F
        </text>
      </g>
    </svg>
  );
}
