import { LOOP_SECONDS } from "./crane-motion";
import { FLOOR, LEVELS, f, iso, type P3 } from "./tower-geometry";

/**
 * Site workers for the hero illustration: small figures in hard hats and
 * hi-vis vests, each doing a recognisable site task on the same 26-second
 * cycle as the crane, so the whole scene loops without a seam.
 *
 * - A rigger at the laydown area steadies the beam on a tag line as it is
 *   lifted, then signals the next pick.
 * - A steel fixer on the open top deck takes the beam on a tag line as it is
 *   lowered, then signals the driver once it is set.
 * - A carpenter fixes rebar on the formwork; another worker works along the
 *   scaffold at the slab edge.
 * - A labourer carries timber from one stack to another; a supervisor walks
 *   the site with a clipboard.
 *
 * Walking speed is about 0.3 grid units a second (a grid unit is roughly
 * five metres at this scale, so close to a real walking pace), and the stride
 * is derived from the distance travelled, so feet do not slide. Pure
 * functions only: the server draws the rest pose and the client animates the
 * same poses.
 */

type Action = "stand" | "signal" | "work" | "inspect" | "guide" | "pickup" | "putdown" | "write";

interface Hold {
  until: number;
  at: [number, number];
  action: Action;
  /** Which way the figure faces on screen while it holds: 1 right, -1 left. */
  face: 1 | -1;
}
interface Walk {
  until: number;
  to: [number, number];
  /** Walking with a plank on the shoulder. */
  carry?: boolean;
}
type Step = Hold | Walk;

/** What a worker holds: a plank of timber, or a clipboard. */
export type Prop = "plank" | "clipboard";

export interface WorkerPlan {
  id: string;
  z: number;
  start: [number, number];
  steps: Step[];
  prop?: Prop;
  /** Holds a tag line to the hanging beam while guiding. */
  tagLine?: boolean;
}

const { glassTop } = LEVELS;
/** The open deck: the top concrete slab, below the last steel storey. */
export const DECK_Z = glassTop + 2 * FLOOR;
/** The scaffold's working board along the front face, at the slab edge. */
export const SCAFFOLD = { y: 3.67, z: glassTop + 0.03 };

/* Plans in grid units and seconds. Every plan ends where it starts. */
export const WORKERS: Record<"deck" | "scaffold" | "ground", WorkerPlan[]> = {
  deck: [
    {
      // Steel fixer: takes the beam on a tag line as it comes down, then signals it set.
      id: "dA",
      z: DECK_Z,
      start: [2.4, 1.5],
      tagLine: true,
      steps: [
        { until: 5.5, at: [2.4, 1.5], action: "work", face: 1 },
        { until: 9.4, to: [2.85, 2.6] },
        { until: 14.6, at: [2.85, 2.6], action: "guide", face: 1 },
        { until: 17.4, at: [2.85, 2.6], action: "signal", face: 1 },
        { until: 21, to: [2.4, 1.5] },
        { until: 26, at: [2.4, 1.5], action: "work", face: -1 },
      ],
    },
    {
      // Fixing rebar on the formwork for the next pour.
      id: "dB",
      z: DECK_Z + 0.03,
      start: [3.9, 1.0],
      steps: [
        { until: 7, at: [3.9, 1.0], action: "work", face: -1 },
        { until: 11, to: [4.0, 2.3] },
        { until: 19, at: [4.0, 2.3], action: "work", face: 1 },
        { until: 23, to: [3.9, 1.0] },
        { until: 26, at: [3.9, 1.0], action: "inspect", face: -1 },
      ],
    },
  ],
  scaffold: [
    {
      // Working along the slab edge from the scaffold board.
      id: "s1",
      z: SCAFFOLD.z,
      start: [1.6, SCAFFOLD.y],
      steps: [
        { until: 6, at: [1.6, SCAFFOLD.y], action: "work", face: 1 },
        { until: 13, to: [3.6, SCAFFOLD.y] },
        { until: 19, at: [3.6, SCAFFOLD.y], action: "work", face: -1 },
        { until: 26, to: [1.6, SCAFFOLD.y] },
      ],
    },
  ],
  ground: [
    {
      // Rigger at the laydown area: steadies the pick, then checks the next beam.
      id: "g1",
      z: 0,
      start: [2.1, 5.9],
      tagLine: true,
      steps: [
        { until: 0.3, at: [2.1, 5.9], action: "stand", face: 1 },
        { until: 2.8, at: [2.1, 5.9], action: "guide", face: 1 },
        { until: 7.5, at: [2.1, 5.9], action: "stand", face: 1 },
        { until: 13, to: [3.4, 6.85] },
        { until: 18, at: [3.4, 6.85], action: "inspect", face: 1 },
        { until: 23.5, to: [2.1, 5.9] },
        { until: 26, at: [2.1, 5.9], action: "signal", face: 1 },
      ],
    },
    {
      // Labourer moving formwork timber from the stack towards the building.
      id: "c1",
      z: 0,
      start: [1.05, 6.6],
      prop: "plank",
      steps: [
        { until: 2.4, at: [1.05, 6.6], action: "pickup", face: -1 },
        { until: 9, to: [1.95, 5.1], carry: true },
        { until: 11, at: [1.95, 5.1], action: "putdown", face: 1 },
        { until: 17.5, to: [1.05, 6.6] },
        { until: 26, at: [1.05, 6.6], action: "work", face: -1 },
      ],
    },
    {
      // Site supervisor checking the work, clipboard in hand.
      id: "i1",
      z: 0,
      start: [7.6, 5.3],
      prop: "clipboard",
      steps: [
        { until: 6, at: [7.6, 5.3], action: "write", face: -1 },
        { until: 14, to: [7.7, 2.7] },
        { until: 19, at: [7.7, 2.7], action: "write", face: -1 },
        { until: 26, to: [7.6, 5.3] },
      ],
    },
  ],
};

/* Figure proportions, in screen pixels at the scene's scale (about 17 px tall). */
export const HIP = 7.5;
const LEG = 7.5;
export const SHOULDER = 13;
const ARM = 6;
const STRIDE_DEG = 24;
const STRIDE_PX = 2 * LEG * Math.sin((STRIDE_DEG * Math.PI) / 180);

export interface WorkerPose {
  /** Group transform: position on screen and facing. */
  transform: string;
  legs: string;
  /** Upper body lean, rotating about the hips. */
  body: string;
  arms: string;
  /** Opacity of the worker's prop (plank or clipboard). */
  prop: number;
  /** Screen position of the hand holding a tag line, while guiding a load. */
  hand: [number, number] | null;
}

const rad = (deg: number) => (deg * Math.PI) / 180;
const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/** A limb hanging from a joint, swung by `deg` (0 = straight down, positive = forward). */
function limb(x: number, y: number, length: number, deg: number) {
  return `M${f(x)} ${f(-y)}L${f(x + Math.sin(rad(deg)) * length)} ${f(-y + Math.cos(rad(deg)) * length)}`;
}

function screen(z: number, [x, y]: [number, number]) {
  return iso([x, y, z] as P3);
}

export function workerPose(plan: WorkerPlan, time: number): WorkerPose {
  const t = ((time % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS;
  const holdsClipboard = plan.prop === "clipboard";
  let from = plan.start;
  let t0 = 0;
  for (const step of plan.steps) {
    if (t <= step.until) {
      if ("to" in step) {
        const k = (t - t0) / (step.until - t0);
        const p: [number, number] = [
          from[0] + (step.to[0] - from[0]) * k,
          from[1] + (step.to[1] - from[1]) * k,
        ];
        const [ax, ay] = screen(plan.z, from);
        const [bx, by] = screen(plan.z, step.to);
        const travelled = Math.hypot(bx - ax, by - ay) * k;
        const phase = (travelled / (2 * STRIDE_PX)) * Math.PI * 2;
        // A shorter, steadier stride under a load.
        const swing = Math.sin(phase) * STRIDE_DEG * (step.carry ? 0.8 : 1);
        const arms = step.carry
          ? { left: -swing * 0.6, right: 150 }
          : holdsClipboard
            ? { left: 55, right: swing * 0.8 }
            : { left: -swing * 0.8, right: swing * 0.8 };
        return pose(screen(plan.z, p), bx >= ax ? 1 : -1, swing, arms, {
          prop: step.carry || holdsClipboard ? 1 : 0,
          lean: step.carry ? 4 : 0,
        });
      }
      return hold(plan, step, t - t0, step.until - t0, t);
    }
    from = "to" in step ? step.to : step.at;
    t0 = step.until;
  }
  return pose(screen(plan.z, plan.start), 1, 0, { left: 0, right: 0 });
}

function hold(plan: WorkerPlan, step: Hold, since: number, length: number, t: number) {
  const at = screen(plan.z, step.at);
  const face = step.face;
  const k = since / length;
  // A little life even when standing: a slow weight shift.
  const idle = Math.sin(t * 1.3 + plan.id.charCodeAt(1)) * 2;
  const prop = plan.prop === "clipboard" ? 1 : 0;
  switch (step.action) {
    case "signal": {
      // One arm up to the crane driver, moving slowly; the other at rest.
      const wave = Math.sin(since * 2.4) * 12;
      return pose(at, face, 0, { left: 4, right: 165 + wave }, { stance: 3, prop });
    }
    case "guide": {
      // Both hands on the tag line, paying it out and checking the load.
      const tug = Math.sin(since * 1.6) * 6;
      return pose(
        at,
        face,
        0,
        { left: 100 + tug, right: 118 + tug },
        {
          stance: 7,
          lean: -6 + tug * 0.3,
          hand: true,
        },
      );
    }
    case "work": {
      // Bent forward, a steady hammering or tying motion.
      const beat = Math.max(0, Math.sin(since * 4.2)) * 55;
      return pose(at, face, 0, { left: 35, right: 30 + beat }, { stance: 8, lean: 22, prop });
    }
    case "pickup":
    case "putdown": {
      // Bend, lift the plank to the shoulder (or lower it), straighten up.
      const lifting = step.action === "pickup";
      const bend = lifting
        ? smooth(0, 0.25, k) * (1 - smooth(0.55, 0.95, k))
        : smooth(0.05, 0.45, k) * (1 - smooth(0.7, 1, k));
      const holding = lifting ? k > 0.55 : k < 0.6;
      return pose(
        at,
        face,
        0,
        holding ? { left: 10, right: 150 } : { left: 15 + bend * 20, right: 10 + bend * 25 },
        { stance: 6 + bend * 6, lean: bend * 48, prop: holding ? 1 : 0 },
      );
    }
    case "write": {
      // Clipboard held at the chest, writing hand moving in short strokes.
      const pen = Math.sin(since * 7) * 6 + Math.sin(since * 2.1) * 4;
      return pose(at, face, 0, { left: 55, right: 48 + pen }, { stance: 4, lean: 8, prop });
    }
    case "inspect":
      return pose(at, face, 0, { left: 50, right: 20 + idle }, { stance: 4, lean: 8, prop });
    default:
      return pose(at, face, 0, { left: 3 + idle, right: -3 }, { stance: 4 + idle, prop });
  }
}

function pose(
  [x, y]: [number, number],
  face: 1 | -1,
  swing: number,
  arms: { left: number; right: number },
  { stance = 0, lean = 0, prop = 0, hand = false } = {},
): WorkerPose {
  const legs =
    stance > 0
      ? limb(0, HIP, LEG, stance) + limb(0, HIP, LEG, -stance)
      : limb(0, HIP, LEG, swing) + limb(0, HIP, LEG, -swing);
  // Keep the feet on the ground: the hips drop as the legs spread.
  const drop = LEG * (1 - Math.cos(rad(Math.max(Math.abs(swing), stance))));
  let handAt: [number, number] | null = null;
  if (hand) {
    // The leading hand, rotated with the upper body about the hips.
    const hx = Math.sin(rad(arms.right)) * ARM;
    const hy = -SHOULDER + Math.cos(rad(arms.right)) * ARM;
    const c = Math.cos(rad(lean));
    const s = Math.sin(rad(lean));
    const rx = hx * c - (hy + HIP) * s;
    const ry = hx * s + (hy + HIP) * c - HIP;
    handAt = [x + face * rx, y + drop + ry];
  }
  return {
    transform: `translate(${f(x)} ${f(y + drop)}) scale(${face} 1)`,
    legs,
    body: `rotate(${f(lean)} 0 ${-HIP})`,
    arms: limb(0, SHOULDER, ARM, arms.right) + limb(-0.6, SHOULDER, ARM, arms.left),
    prop,
    hand: handAt,
  };
}
