import { cn } from "@/lib/cn";

/**
 * Hero illustration: one building read from drawing to built. The lower
 * floors are solid and lit, the middle floors are a glass curtain wall, and
 * the top floors are still a wireframe frame under a tower crane. Drawn in
 * code with shaded isometric faces, so the site needs no stock photography
 * and shows no real (or invented) project. Decorative only: hidden from
 * assistive technology, and every label says it is an illustration.
 *
 * The geometry is computed on the server and ships as static SVG. Where
 * motion is allowed, the wireframe draws itself once on load and the layers
 * drift a little as the page scrolls (see `.tower-*` in globals.css).
 */

type P3 = [number, number, number];

const S = 46; // pixels per grid unit
const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);
const FLOOR = 0.62; // storey height in grid units

function iso([x, y, z]: P3): [number, number] {
  return [(x - y) * COS * S, (x + y) * SIN * S - z * S];
}

const f = (n: number) => n.toFixed(1);

function path(points: P3[], close = true) {
  return (
    points
      .map((p, i) => {
        const [x, y] = iso(p);
        return `${i ? "L" : "M"}${f(x)} ${f(y)}`;
      })
      .join("") + (close ? "Z" : "")
  );
}

function seg(a: P3, b: P3) {
  return path([a, b], false);
}

interface Box {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
}

/** The three visible faces of a box: top, the x-facing side and the y-facing side. */
function faces({ x0, x1, y0, y1, z0, z1 }: Box) {
  return {
    top: path([
      [x0, y0, z1],
      [x1, y0, z1],
      [x1, y1, z1],
      [x0, y1, z1],
    ]),
    // Face at x = x1: the lower-right face on screen, lit by the key light.
    side: path([
      [x1, y0, z0],
      [x1, y1, z0],
      [x1, y1, z1],
      [x1, y0, z1],
    ]),
    // Face at y = y1: the lower-left face on screen, in shade.
    front: path([
      [x0, y1, z0],
      [x1, y1, z0],
      [x1, y1, z1],
      [x0, y1, z1],
    ]),
  };
}

/** Horizontal lines across both visible faces at a given height (floor edges, mullion rails). */
function rails(b: Box, z: number) {
  return [seg([b.x0, b.y1, z], [b.x1, b.y1, z]), seg([b.x1, b.y1, z], [b.x1, b.y0, z])];
}

/** Vertical lines on both visible faces every `step` units (mullions). */
function mullions(b: Box, step: number, z0 = b.z0, z1 = b.z1) {
  const out: string[] = [];
  for (let x = b.x0 + step; x < b.x1 - 0.01; x += step) out.push(seg([x, b.y1, z0], [x, b.y1, z1]));
  for (let y = b.y0 + step; y < b.y1 - 0.01; y += step) out.push(seg([b.x1, y, z0], [b.x1, y, z1]));
  return out;
}

/** Strip windows on the solid floors: one inset band per floor on each face. */
function windowBands(b: Box, floors: number[]) {
  const out: string[] = [];
  for (const z of floors) {
    const lo = z + FLOOR * 0.3;
    const hi = z + FLOOR * 0.78;
    out.push(
      path([
        [b.x0 + 0.18, b.y1, lo],
        [b.x1 - 0.18, b.y1, lo],
        [b.x1 - 0.18, b.y1, hi],
        [b.x0 + 0.18, b.y1, hi],
      ]),
      path([
        [b.x1, b.y0 + 0.18, lo],
        [b.x1, b.y1 - 0.18, lo],
        [b.x1, b.y1 - 0.18, hi],
        [b.x1, b.y0 + 0.18, hi],
      ]),
    );
  }
  return out;
}

const PODIUM: Box = { x0: 0, x1: 6.4, y0: 0, y1: 4.4, z0: 0, z1: 1.1 };
const ANNEX: Box = { x0: 4.7, x1: 7.1, y0: 3.1, y1: 5.3, z0: 0, z1: 1.5 };
const TOWER = { x0: 1.1, x1: 4.6, y0: 0.6, y1: 3.4 };
const SOLID_FLOORS = 3;
const GLASS_FLOORS = 4;
const FRAME_FLOORS = 3;

function build() {
  const base = PODIUM.z1;
  const solidTop = base + SOLID_FLOORS * FLOOR;
  const glassTop = solidTop + GLASS_FLOORS * FLOOR;
  const frameTop = glassTop + FRAME_FLOORS * FLOOR;

  const solid: Box = { ...TOWER, z0: base, z1: solidTop };
  const glass: Box = { ...TOWER, z0: solidTop, z1: glassTop };

  // Site plate and setting-out grid.
  const plate = path([
    [-1.5, -1.5, 0],
    [9.5, -1.5, 0],
    [9.5, 7, 0],
    [-1.5, 7, 0],
  ]);
  const grid: string[] = [];
  for (let x = -1; x <= 9; x++) grid.push(seg([x, -1.5, 0], [x, 7, 0]));
  for (let y = -1; y <= 7; y++) grid.push(seg([-1.5, y, 0], [9.5, y, 0]));

  // Solid floors: floor-edge lines and window bands.
  const solidFloors = Array.from({ length: SOLID_FLOORS }, (_, i) => base + i * FLOOR);
  const solidLines = solidFloors.slice(1).flatMap((z) => rails(solid, z));

  // Glass: floor rails and mullions.
  const glassLines = [
    ...Array.from({ length: GLASS_FLOORS - 1 }, (_, i) =>
      rails(glass, solidTop + (i + 1) * FLOOR),
    ).flat(),
    ...mullions(glass, 0.5),
  ];

  // Wireframe floors: columns, perimeter beams and a little bracing.
  const frame: string[] = [];
  const pending: string[] = [];
  const cols: [number, number][] = [];
  for (let x = TOWER.x0; x <= TOWER.x1 + 0.01; x += (TOWER.x1 - TOWER.x0) / 3)
    for (let y = TOWER.y0; y <= TOWER.y1 + 0.01; y += (TOWER.y1 - TOWER.y0) / 2) cols.push([x, y]);
  for (const [x, y] of cols) {
    const last = x > TOWER.x1 - 0.1 && y > TOWER.y1 - 0.1;
    frame.push(seg([x, y, glassTop], [x, y, last ? frameTop - FLOOR : frameTop]));
    if (last) pending.push(seg([x, y, frameTop - FLOOR], [x, y, frameTop]));
  }
  for (let i = 1; i <= FRAME_FLOORS; i++) {
    const z = glassTop + i * FLOOR;
    const ring = path(
      [
        [TOWER.x0, TOWER.y0, z],
        [TOWER.x1, TOWER.y0, z],
        [TOWER.x1, TOWER.y1, z],
        [TOWER.x0, TOWER.y1, z],
      ],
      true,
    );
    (i === FRAME_FLOORS ? pending : frame).push(ring);
  }
  frame.push(
    seg([TOWER.x0, TOWER.y1, glassTop], [TOWER.x0 + 1.17, TOWER.y1, glassTop + FLOOR]),
    seg([TOWER.x1, TOWER.y0, glassTop + FLOOR], [TOWER.x1, TOWER.y0 + 1.4, glassTop + 2 * FLOOR]),
  );

  // The active level: where glazing stops and the frame starts.
  const active = path(
    [
      [TOWER.x0, TOWER.y1, glassTop],
      [TOWER.x1, TOWER.y1, glassTop],
      [TOWER.x1, TOWER.y0, glassTop],
    ],
    false,
  );

  // Tower crane, standing behind the building on the right.
  const mx = 6.9;
  const my = 0.2;
  const w = 0.26;
  const mastTop = frameTop + 2.1;
  const crane: string[] = [];
  const mastCorners: [number, number][] = [
    [mx, my],
    [mx + w, my],
    [mx + w, my + w],
    [mx, my + w],
  ];
  for (const [x, y] of mastCorners) crane.push(seg([x, y, 0], [x, y, mastTop]));
  for (let z = 0; z < mastTop - 0.01; z += 0.45) {
    crane.push(seg([mx, my + w, z], [mx + w, my + w, z + 0.45]));
    crane.push(seg([mx + w, my, z], [mx + w, my + w, z + 0.45]));
  }
  const jz = mastTop;
  const jibEnd = -1.2;
  const counter = mx + 2.4;
  crane.push(
    seg([jibEnd, my, jz], [counter, my, jz]),
    seg([jibEnd, my + w, jz], [counter, my + w, jz]),
    seg([jibEnd, my, jz], [jibEnd, my + w, jz]),
    seg([mx + w / 2, my + w / 2, jz], [mx + w / 2, my + w / 2, jz + 1.1]),
    seg([mx + w / 2, my + w / 2, jz + 1.1], [jibEnd + 1.2, my + w / 2, jz]),
    seg([mx + w / 2, my + w / 2, jz + 1.1], [counter, my + w / 2, jz]),
  );
  for (let x = jibEnd; x < mx; x += 0.5) crane.push(seg([x, my, jz], [x + 0.5, my + w, jz]));
  const counterWeight = faces({
    x0: counter - 0.7,
    x1: counter,
    y0: my - 0.05,
    y1: my + w + 0.05,
    z0: jz - 0.5,
    z1: jz,
  });
  const cab = faces({ x0: mx + w, x1: mx + w + 0.3, y0: my, y1: my + w, z0: jz - 0.4, z1: jz });
  const hookX = (TOWER.x0 + TOWER.x1) / 2 + 0.2;
  const hookTop: P3 = [hookX, my + w / 2, jz];
  const beamZ = frameTop + 0.75;
  crane.push(seg(hookTop, [hookX, my + w / 2, beamZ + 0.25]));
  const load = faces({
    x0: hookX - 1.1,
    x1: hookX + 1.1,
    y0: my + w / 2 - 0.08,
    y1: my + w / 2 + 0.08,
    z0: beamZ - 0.12,
    z1: beamZ,
  });
  const slings = [
    seg([hookX, my + w / 2, beamZ + 0.25], [hookX - 0.9, my + w / 2, beamZ]),
    seg([hookX, my + w / 2, beamZ + 0.25], [hookX + 0.9, my + w / 2, beamZ]),
  ];

  // Level markers on the left, in drawing style.
  const levels = [base, solidTop, glassTop, frameTop].map((z, i) => {
    const [x, y] = iso([TOWER.x0, TOWER.y1 + 1.4, z]);
    return {
      x,
      y,
      label: `L${String(i === 0 ? 1 : i === 1 ? 4 : i === 2 ? 8 : 11).padStart(2, "0")}`,
    };
  });

  // Anchor points for the HTML callouts, as fractions of the view box.
  const anchors = {
    frame: iso([TOWER.x1, TOWER.y0, glassTop + 2 * FLOOR]),
    glass: iso([TOWER.x1, (TOWER.y0 + TOWER.y1) / 2, solidTop + 2 * FLOOR]),
    solid: iso([(TOWER.x0 + TOWER.x1) / 2, TOWER.y1, base + FLOOR]),
  };

  const all = [plate, ...crane].join("");
  const nums = all.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const xs = nums.filter((_, i) => i % 2 === 0);
  const ys = nums.filter((_, i) => i % 2 === 1);
  const pad = 24;
  const box = {
    x: Math.min(...xs) - pad,
    y: Math.min(...ys, iso([counter, my, jz + 1.1])[1]) - pad,
    w: 0,
    h: 0,
  };
  box.w = Math.max(...xs) + pad - box.x;
  box.h = Math.max(...ys) + pad - box.y;

  const pct = ([x, y]: [number, number]) => ({
    left: `${(((x - box.x) / box.w) * 100).toFixed(2)}%`,
    top: `${(((y - box.y) / box.h) * 100).toFixed(2)}%`,
  });

  return {
    box,
    plate,
    grid,
    podium: faces(PODIUM),
    podiumBands: windowBands(PODIUM, [0.15]),
    annex: faces(ANNEX),
    annexLines: [...rails(ANNEX, 0.75), ...mullions(ANNEX, 0.5)],
    solid: faces(solid),
    solidLines,
    solidBands: windowBands(solid, solidFloors),
    glass: faces(glass),
    glassLines,
    frame,
    pending,
    active,
    crane,
    counterWeight,
    cab,
    load,
    slings,
    levels,
    callouts: {
      frame: pct(anchors.frame),
      glass: pct(anchors.glass),
      solid: pct(anchors.solid),
    },
  };
}

const T = build();

const callouts = [
  { key: "frame", code: "L09–L11", label: "Frame in progress", tone: "lime" },
  { key: "glass", code: "L05–L08", label: "Curtain wall", tone: "steel" },
  { key: "solid", code: "L01–L04", label: "Structure complete", tone: "steel" },
] as const;

interface NexusTowerProps {
  id: string;
  className?: string;
  /** Show the floating labels (hidden on small screens either way). */
  labels?: boolean;
}

export function NexusTower({ id, className, labels = true }: NexusTowerProps) {
  const g = (name: string) => `${id}-${name}`;
  const url = (name: string) => `url(#${g(name)})`;
  return (
    <div aria-hidden="true" className={cn("tower relative select-none", className)}>
      <svg
        className="scene tower-svg relative block h-auto w-full"
        viewBox={`${f(T.box.x)} ${f(T.box.y)} ${f(T.box.w)} ${f(T.box.h)}`}
        fill="none"
        focusable="false"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={g("top")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3a414c" />
            <stop offset="1" stopColor="#262b33" />
          </linearGradient>
          <linearGradient id={g("lit")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2b313a" />
            <stop offset="1" stopColor="#181b21" />
          </linearGradient>
          <linearGradient id={g("shade")} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#15181d" />
            <stop offset="1" stopColor="#0c0e11" />
          </linearGradient>
          <linearGradient id={g("glass-lit")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8fb3d9" stopOpacity="0.34" />
            <stop offset="0.45" stopColor="#5a7899" stopOpacity="0.16" />
            <stop offset="0.55" stopColor="#c2f14b" stopOpacity="0.1" />
            <stop offset="1" stopColor="#1c2026" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id={g("glass-shade")} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a7899" stopOpacity="0.2" />
            <stop offset="1" stopColor="#0c0e11" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id={g("window")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#9ab8d6" stopOpacity="0.28" />
            <stop offset="1" stopColor="#9ab8d6" stopOpacity="0.06" />
          </linearGradient>
          <radialGradient id={g("plate")} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#c2f14b" stopOpacity="0.08" />
            <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <filter id={g("glow")} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {/* Site plate and setting-out grid */}
        <g className="tower-layer-back">
          <path d={T.plate} fill={url("plate")} />
          <path d={T.grid.join("")} stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
        </g>

        {/* Crane (behind the building) */}
        <g className="tower-layer-crane" stroke="#9aa0a9" strokeOpacity="0.7" strokeWidth="1.1">
          <path d={T.crane.join("")} strokeLinecap="round" />
          <path d={T.counterWeight.top} fill="#2b313a" />
          <path d={T.counterWeight.front} fill="#101216" />
          <path d={T.counterWeight.side} fill="#1c2026" />
          <path d={T.cab.front} fill="#c2f14b" fillOpacity="0.85" stroke="none" />
          <path d={T.cab.side} fill="#86b020" stroke="none" />
          <path d={T.slings.join("")} strokeOpacity="0.5" />
          <path d={T.load.top} fill="#c2f14b" stroke="none" />
          <path d={T.load.front} fill="#86b020" stroke="none" />
          <path d={T.load.side} fill="#5f7d16" stroke="none" />
        </g>

        {/* Building */}
        <g className="tower-layer-main" strokeLinejoin="round">
          {/* Podium */}
          <path d={T.podium.side} fill={url("lit")} />
          <path d={T.podium.front} fill={url("shade")} />
          <path d={T.podium.top} fill={url("top")} />
          <path d={T.podiumBands.join("")} fill={url("window")} />

          {/* Solid lower floors */}
          <path d={T.solid.side} fill={url("lit")} />
          <path d={T.solid.front} fill={url("shade")} />
          <path d={T.solidBands.join("")} fill={url("window")} />
          <path d={T.solidLines.join("")} stroke="#ffffff" strokeOpacity="0.12" />

          {/* Glass curtain wall */}
          <path d={T.glass.side} fill={url("glass-lit")} />
          <path d={T.glass.front} fill={url("glass-shade")} />
          <path d={T.glassLines.join("")} stroke="#cfe0f2" strokeOpacity="0.22" strokeWidth="0.8" />
          <path
            d={T.glass.top}
            fill="#1c2026"
            fillOpacity="0.9"
            stroke="#ffffff"
            strokeOpacity="0.18"
          />

          {/* Edges that catch the key light */}
          <path
            d={[T.podium.top, T.solid.side, T.glass.side].join("")}
            stroke="#ffffff"
            strokeOpacity="0.14"
            strokeWidth="0.8"
          />

          {/* Wireframe upper floors */}
          <g className="tower-draw">
            <path
              d={T.frame.join("")}
              pathLength={1}
              stroke="#dcdfe3"
              strokeOpacity="0.7"
              strokeWidth="1.1"
            />
          </g>
          <path
            d={T.pending.join("")}
            stroke="#9aa0a9"
            strokeOpacity="0.55"
            strokeDasharray="4 5"
            strokeWidth="1"
          />

          {/* Active level, with a soft glow */}
          <path
            d={T.active}
            stroke="#c2f14b"
            strokeWidth="5"
            strokeOpacity="0.45"
            filter={url("glow")}
          />
          <path d={T.active} stroke="#c2f14b" strokeWidth="1.6" />

          {/* Annex, in front */}
          <path d={T.annex.side} fill={url("glass-lit")} />
          <path d={T.annex.front} fill={url("glass-shade")} />
          <path d={T.annexLines.join("")} stroke="#cfe0f2" strokeOpacity="0.2" strokeWidth="0.8" />
          <path d={T.annex.top} fill={url("top")} stroke="#ffffff" strokeOpacity="0.14" />
        </g>

        {/* Level markers */}
        <g className="tower-layer-back" fontFamily="var(--font-plex-mono), monospace" fontSize="12">
          {T.levels.map((level) => (
            <g key={level.label}>
              <path
                d={`M${f(level.x - 4)} ${f(level.y)}H${f(level.x - 34)}`}
                stroke="#7c838d"
                strokeOpacity="0.7"
              />
              <text x={f(level.x - 66)} y={f(level.y + 3)} fill="#7c838d">
                {level.label}
              </text>
            </g>
          ))}
        </g>
      </svg>

      {labels ? (
        <div className="tower-layer-labels pointer-events-none absolute inset-0 hidden sm:block">
          {callouts.map((item) => (
            <span
              key={item.key}
              className="absolute flex -translate-y-1/2 items-center"
              style={T.callouts[item.key]}
            >
              <span
                className={cn(
                  "size-2 rounded-full",
                  item.tone === "lime"
                    ? "bg-lime-400 shadow-[0_0_12px_2px_rgb(194_241_75/0.6)]"
                    : "bg-steel-300",
                )}
              />
              <span className="h-px w-10 bg-white/30 lg:w-14" />
              <span className="flex flex-col glass px-3 py-2 font-mono text-[0.6875rem] leading-4 tracking-wider whitespace-nowrap uppercase">
                <span className={item.tone === "lime" ? "text-lime-400" : "text-steel-300"}>
                  {item.code}
                </span>
                <span className="text-white">{item.label}</span>
              </span>
            </span>
          ))}
          <span className="absolute right-2 bottom-2 font-mono text-[0.625rem] tracking-[0.2em] text-steel-500 uppercase">
            Illustration
          </span>
        </div>
      ) : null}
    </div>
  );
}
