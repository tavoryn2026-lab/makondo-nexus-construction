import { LEVELS, TOWER, f, iso, path, seg, type P3 } from "./tower-geometry";

/**
 * The hero's tower crane as a small kinematic model: a fixed lattice mast,
 * and a slewing jib with a trolley, hoist cable, hook block and load. The
 * choreography is one lift on a 26-second cycle: pick a beam up from the
 * laydown area, slew to the tower, lower it onto the top floor, return empty.
 * The hook hangs on a damped pendulum driven by the trolley's acceleration,
 * so it trails and settles the way a real load does.
 *
 * Everything here is pure. The server renders one frame of it as the static
 * drawing; the client animates the same frames (see AnimatedCrane.tsx).
 */

/* Crane layout, in grid units. */
export const MAST = { x: 6.9, y: 0.2, w: 0.26 };
const CX = MAST.x + MAST.w / 2;
const CY = MAST.y + MAST.w / 2;
export const JIB_Z = LEVELS.frameTop + 2.1;
const JIB = 7.6; // jib length from the mast
const COUNTER = 2.4; // counter-jib length
const APEX = 1.1; // tower head height above the jib
const HALF = MAST.w / 2;

/* Where the hook works: over the top floor, setting a beam between two
   columns on the third column line, and over a laydown area. */
const COL_X = TOWER.x0 + ((TOWER.x1 - TOWER.x0) * 2) / 3;
const COL_SPAN = (TOWER.y1 - TOWER.y0) / 2;
const TOWER_CENTRE = { x: COL_X, y: TOWER.y0 + COL_SPAN / 2 };
const LAYDOWN = { x: 3.2, y: 6.0 };
const polar = (p: { x: number; y: number }) => ({
  theta: Math.atan2(p.y - CY, p.x - CX),
  radius: Math.hypot(p.x - CX, p.y - CY),
});
const AT_TOWER = polar(TOWER_CENTRE);
const AT_LAYDOWN = polar(LAYDOWN);
/* The beam hangs square to the jib; the riggers turn it on its tag lines as it
   comes down so it lands along the column line (+y). */
/** The turn (mod a half turn, smallest) that brings a beam hung square to the jib onto `yaw`. */
const turnTo = (yaw: number, theta: number) => {
  const d = yaw - (theta + Math.PI / 2);
  return Math.atan2(Math.sin(2 * d), Math.cos(2 * d)) / 2;
};
const TURN = turnTo(Math.PI / 2, AT_TOWER.theta);
/* Beams in the laydown area lie along the grid (+x), so they read as beams. */
const PICK_TURN = turnTo(0, AT_LAYDOWN.theta);

/* Load: a steel beam hung from two slings. */
const BEAM_HALF = COL_SPAN / 2;
const BEAM_H = 0.12;
const BEAM_W = 0.14;
const SLING = 0.34; // hook to beam top
const PLACE_Z = LEVELS.frameTop + 0.02; // beam underside on the top floor
const GROUND_Z = 0.02;
const CARRY_HOOK_Z = LEVELS.frameTop + 1.35;

export const LOOP_SECONDS = 26;
/** The frame drawn on the server and shown when motion is off: the beam just above the tower. */
export const REST_TIME = 11.2;

/* Smooth piecewise keyframes: [time, value], eased with smootherstep. */
type Track = [number, number][];
const ease = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);
function sample(track: Track, t: number) {
  if (t <= track[0][0]) return track[0][1];
  for (let i = 1; i < track.length; i++) {
    const [t1, v1] = track[i];
    const [t0, v0] = track[i - 1];
    if (t <= t1) return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0));
  }
  return track[track.length - 1][1];
}

const beamTopFromHook = (hookZ: number) => hookZ - SLING;
const hookForBeamAt = (underside: number) => underside + BEAM_H + SLING;

const thetaTrack: Track = [
  [0, AT_LAYDOWN.theta],
  [3.4, AT_LAYDOWN.theta],
  [10, AT_TOWER.theta],
  [16.6, AT_TOWER.theta],
  [23, AT_LAYDOWN.theta],
  [26, AT_LAYDOWN.theta],
];
const radiusTrack: Track = [
  [0, AT_LAYDOWN.radius],
  [4.2, AT_LAYDOWN.radius],
  [10.4, AT_TOWER.radius],
  [17, AT_TOWER.radius],
  [22.6, AT_LAYDOWN.radius],
  [26, AT_LAYDOWN.radius],
];
const hookTrack: Track = [
  [0, hookForBeamAt(GROUND_Z)],
  [0.6, hookForBeamAt(GROUND_Z)],
  [4.6, CARRY_HOOK_Z],
  [10.2, CARRY_HOOK_Z],
  [13, hookForBeamAt(PLACE_Z)],
  [14.6, hookForBeamAt(PLACE_Z)],
  [17.2, CARRY_HOOK_Z],
  [22.8, CARRY_HOOK_Z],
  [25.6, hookForBeamAt(GROUND_Z)],
  [26, hookForBeamAt(GROUND_Z)],
];

const turnTrack: Track = [
  [0, PICK_TURN],
  [3, PICK_TURN],
  [9.4, 0],
  [12.6, TURN],
  [14.6, TURN],
  [16, PICK_TURN],
  [26, PICK_TURN],
];

export interface Choreography {
  theta: number;
  radius: number;
  hookZ: number;
  /** How far the riggers have turned the hanging beam, in radians. */
  turn: number;
  /** The beam hangs from the hook (otherwise the hook is empty). */
  carrying: boolean;
  /** Opacity of the beam already set on the tower, and of the next beam waiting. */
  placed: number;
  waiting: number;
}

export function choreography(time: number): Choreography {
  const t = ((time % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS;
  const carrying = t < 14.6;
  // The set beam stays, then fades into the frame as the next pick starts.
  const placed = t < 14.6 ? 0 : t < 22 ? 1 : Math.max(0, 1 - (t - 22) / 3.6);
  const waiting = t < 14.6 ? 0 : t < 17 ? 0 : Math.min(1, (t - 17) / 6);
  return {
    theta: sample(thetaTrack, t),
    radius: sample(radiusTrack, t),
    hookZ: sample(hookTrack, t),
    turn: sample(turnTrack, t),
    carrying,
    placed,
    waiting,
  };
}

/** The trolley's position in plan, for the pendulum. */
export function trolleyAt(time: number) {
  const { theta, radius } = choreography(time);
  return { x: CX + radius * Math.cos(theta), y: CY + radius * Math.sin(theta) };
}

/* Rotated boxes: the visible faces and their light, as path strings. */
export interface Face {
  d: string;
  fill: string;
}

function box(
  centre: { x: number; y: number },
  theta: number,
  u0: number,
  u1: number,
  v0: number,
  v1: number,
  z0: number,
  z1: number,
  palette: { top: string; lit: string; shade: string },
): Face[] {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const at = (u: number, v: number, z: number): P3 => [
    centre.x + u * c - v * s,
    centre.y + u * s + v * c,
    z,
  ];
  const faces: Face[] = [
    {
      d: path([at(u0, v0, z1), at(u1, v0, z1), at(u1, v1, z1), at(u0, v1, z1)]),
      fill: palette.top,
    },
  ];
  // Side faces with outward normals; the viewer looks along -x -y, so a face
  // is visible when its normal points towards +x +y. Light comes from +x.
  const sides: [P3[], number, number][] = [
    [[at(u1, v0, z0), at(u1, v1, z0), at(u1, v1, z1), at(u1, v0, z1)], c, s],
    [[at(u0, v0, z0), at(u0, v1, z0), at(u0, v1, z1), at(u0, v0, z1)], -c, -s],
    [[at(u0, v1, z0), at(u1, v1, z0), at(u1, v1, z1), at(u0, v1, z1)], -s, c],
    [[at(u0, v0, z0), at(u1, v0, z0), at(u1, v0, z1), at(u0, v0, z1)], s, -c],
  ];
  const visible = sides
    .filter(([, nx, ny]) => nx + ny > 0.001)
    .map(([pts, nx, ny]) => ({ d: path(pts), fill: nx >= ny ? palette.lit : palette.shade }));
  while (visible.length < 2) visible.push({ d: "", fill: palette.shade });
  return [...visible.slice(0, 2), faces[0]];
}

const STEEL = { top: "#2b313a", lit: "#1c2026", shade: "#101216" };
/** Primed structural steel: the beams being lifted and stacked. */
const BEAM = { top: "#c3c9d0", lit: "#8e959e", shade: "#5e656e" };
const LIME = { top: "#c2f14b", lit: "#86b020", shade: "#5f7d16" };
const CAB = { top: "#2b313a", lit: "#c2f14b", shade: "#86b020" };

export interface CraneFrame {
  /** Jib, counter-jib, lattice and tie bars (one path). */
  jib: string;
  counterweight: Face[];
  cab: Face[];
  trolley: string;
  cable: string;
  hook: Face[];
  slings: string;
  load: Face[];
  placed: Face[];
  waiting: Face[];
  placedOpacity: number;
  waitingOpacity: number;
  carrying: boolean;
  /** Both ends of the hanging beam, at mid-depth, for the riggers' tag lines. */
  loadEnds: [P3, P3];
}

/** Hook sway in plan (grid units), from the pendulum. */
export interface Sway {
  x: number;
  y: number;
}

export function craneFrame(time: number, sway: Sway = { x: 0, y: 0 }): CraneFrame {
  const k = choreography(time);
  const c = Math.cos(k.theta);
  const s = Math.sin(k.theta);
  // Local frame: u runs out along the jib, v across it.
  const at = (u: number, v: number, z: number): P3 => [CX + u * c - v * s, CY + u * s + v * c, z];

  const jib: string[] = [];
  for (const v of [-HALF, HALF]) jib.push(seg(at(0, v, JIB_Z), at(JIB, v, JIB_Z)));
  for (const v of [-HALF, HALF]) jib.push(seg(at(0, v, JIB_Z), at(-COUNTER, v, JIB_Z)));
  jib.push(seg(at(JIB, -HALF, JIB_Z), at(JIB, HALF, JIB_Z)));
  for (let u = 0; u < JIB - 0.01; u += 0.5)
    jib.push(seg(at(u, -HALF, JIB_Z), at(Math.min(u + 0.5, JIB), HALF, JIB_Z)));
  const apex: P3 = [CX, CY, JIB_Z + APEX];
  jib.push(
    seg([CX, CY, JIB_Z], apex),
    seg(apex, at(JIB * 0.72, 0, JIB_Z)),
    seg(apex, at(-COUNTER, 0, JIB_Z)),
  );

  const counterweight = box(
    { x: CX, y: CY },
    k.theta,
    -COUNTER,
    -COUNTER + 0.7,
    -HALF - 0.05,
    HALF + 0.05,
    JIB_Z - 0.5,
    JIB_Z,
    STEEL,
  );
  const cab = box(
    { x: CX, y: CY },
    k.theta,
    -0.15,
    0.15,
    HALF,
    HALF + 0.3,
    JIB_Z - 0.4,
    JIB_Z,
    CAB,
  );

  // Trolley on the jib, cable down to the swaying hook block.
  const trolleyTop = at(k.radius, 0, JIB_Z);
  const trolley = path([
    at(k.radius - 0.18, -HALF, JIB_Z - 0.06),
    at(k.radius + 0.18, -HALF, JIB_Z - 0.06),
    at(k.radius + 0.18, HALF, JIB_Z - 0.06),
    at(k.radius - 0.18, HALF, JIB_Z - 0.06),
  ]);
  const hookPos = { x: trolleyTop[0] + sway.x, y: trolleyTop[1] + sway.y };
  const cable = seg(trolleyTop, [hookPos.x, hookPos.y, k.hookZ + 0.14]);
  const hook = box(hookPos, k.theta, -0.07, 0.07, -0.07, 0.07, k.hookZ, k.hookZ + 0.14, LIME);

  // The beam hangs level, aligned with the jib, its slings meeting at the hook.
  const beamTop = beamTopFromHook(k.hookZ);
  const yaw = k.theta + Math.PI / 2 + k.turn;
  const load = box(
    hookPos,
    yaw,
    -BEAM_HALF,
    BEAM_HALF,
    -BEAM_W / 2,
    BEAM_W / 2,
    beamTop - BEAM_H,
    beamTop,
    BEAM,
  );
  const sl = (u: number): P3 => [
    hookPos.x + u * Math.cos(yaw),
    hookPos.y + u * Math.sin(yaw),
    beamTop,
  ];
  const mid = beamTop - BEAM_H / 2;
  const end = (u: number): P3 => [...sl(u).slice(0, 2), mid] as P3;
  const slings = [
    seg([hookPos.x, hookPos.y, k.hookZ], sl(-BEAM_HALF * 0.8)),
    seg([hookPos.x, hookPos.y, k.hookZ], sl(BEAM_HALF * 0.8)),
  ].join("");

  const placed = box(
    TOWER_CENTRE,
    AT_TOWER.theta + Math.PI / 2 + TURN,
    -BEAM_HALF,
    BEAM_HALF,
    -BEAM_W / 2,
    BEAM_W / 2,
    PLACE_Z,
    PLACE_Z + BEAM_H,
    BEAM,
  );
  const waiting = box(
    LAYDOWN,
    0,
    -BEAM_HALF,
    BEAM_HALF,
    -BEAM_W / 2,
    BEAM_W / 2,
    GROUND_Z,
    GROUND_Z + BEAM_H,
    BEAM,
  );

  return {
    jib: jib.join(""),
    counterweight,
    cab,
    trolley,
    cable,
    hook,
    slings: k.carrying ? slings : "",
    load: k.carrying ? load : load.map((face) => ({ ...face, d: "" })),
    placed,
    waiting,
    placedOpacity: k.placed,
    waitingOpacity: k.waiting,
    carrying: k.carrying,
    loadEnds: [end(-BEAM_HALF), end(BEAM_HALF)],
  };
}

/** Static parts: the lattice mast and a stack of beams in the laydown area. */
export function craneStatic() {
  const mast: string[] = [];
  const { x: mx, y: my, w } = MAST;
  const corners: [number, number][] = [
    [mx, my],
    [mx + w, my],
    [mx + w, my + w],
    [mx, my + w],
  ];
  for (const [x, y] of corners) mast.push(seg([x, y, 0], [x, y, JIB_Z]));
  for (let z = 0; z < JIB_Z - 0.01; z += 0.45) {
    mast.push(seg([mx, my + w, z], [mx + w, my + w, Math.min(z + 0.45, JIB_Z)]));
    mast.push(seg([mx + w, my, z], [mx + w, my + w, Math.min(z + 0.45, JIB_Z)]));
  }
  const stack = [0, 1].flatMap((i) =>
    box(
      { x: LAYDOWN.x + 0.75, y: LAYDOWN.y + 0.4 },
      0,
      -BEAM_HALF,
      BEAM_HALF,
      -BEAM_W / 2 + i * 0.02,
      BEAM_W / 2 + i * 0.02,
      i * BEAM_H,
      (i + 1) * BEAM_H,
      { top: "#9da4ad", lit: "#727982", shade: "#4d535b" },
    ),
  );
  return { mast: mast.join(""), stack };
}

/** Screen bounds of everything the crane can reach over a full cycle. */
export function craneBounds() {
  const xs: number[] = [];
  const ys: number[] = [];
  for (let t = 0; t < LOOP_SECONDS; t += 0.5) {
    const k = choreography(t);
    for (const u of [JIB + 0.2, -COUNTER - 0.2])
      for (const v of [-0.5, 0.5]) {
        const c = Math.cos(k.theta);
        const s = Math.sin(k.theta);
        const [x, y] = iso([CX + u * c - v * s, CY + u * s + v * c, JIB_Z]);
        xs.push(x);
        ys.push(y);
      }
  }
  const [ax, ay] = iso([CX, CY, JIB_Z + APEX]);
  xs.push(ax);
  ys.push(ay);
  return { xs, ys };
}

export const fmt = f;
