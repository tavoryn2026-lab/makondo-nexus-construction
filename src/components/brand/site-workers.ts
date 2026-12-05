import { LOOP_SECONDS } from "./crane-motion";
import { LEVELS, f, iso, type P3 } from "./tower-geometry";

/**
 * Site workers for the hero illustration: small figures in hard hats and
 * hi-vis vests who walk, signal and work on the same 26-second cycle as the
 * crane, so the whole scene loops without a seam.
 *
 * Each worker follows a timed plan of walks and actions. Walking speed is
 * about 0.3 grid units a second (a grid unit is roughly five metres at this
 * scale, so close to a real walking pace), and the stride is derived from the
 * distance travelled, so feet do not slide. Pure functions only: the server
 * draws the rest pose and the client animates the same poses.
 */

type Action = "stand" | "signal" | "work" | "inspect";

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
}
type Step = Hold | Walk;

export interface WorkerPlan {
  id: string;
  z: number;
  start: [number, number];
  steps: Step[];
}

const deck = LEVELS.glassTop;

/* Plans in grid units and seconds. Every plan ends where it starts. */
export const WORKERS: Record<"deck" | "ground", WorkerPlan[]> = {
  // On the slab at the top of the glass floors, inside the steel frame.
  deck: [
    {
      id: "d1",
      z: deck,
      start: [1.5, 3.0],
      steps: [
        { until: 3, at: [1.5, 3.0], action: "inspect", face: 1 },
        { until: 11, to: [3.9, 3.0] },
        { until: 15, at: [3.9, 3.0], action: "work", face: 1 },
        { until: 23, to: [1.5, 3.0] },
        { until: 26, at: [1.5, 3.0], action: "inspect", face: -1 },
      ],
    },
    {
      // Banksman: signals the crane driver while the beam is set, standing clear of the load.
      id: "d2",
      z: deck,
      start: [3.3, 1.1],
      steps: [
        { until: 4.5, at: [3.3, 1.1], action: "work", face: 1 },
        { until: 9.5, to: [1.7, 1.6] },
        { until: 15.5, at: [1.7, 1.6], action: "signal", face: 1 },
        { until: 20.5, to: [3.3, 1.1] },
        { until: 26, at: [3.3, 1.1], action: "work", face: 1 },
      ],
    },
  ],
  // On the ground, in front of the building.
  ground: [
    {
      // Rigger at the laydown area: guides the pick and the next hook-up.
      id: "g1",
      z: 0,
      start: [2.1, 5.9],
      steps: [
        { until: 4.8, at: [2.1, 5.9], action: "signal", face: 1 },
        { until: 7.5, at: [2.1, 5.9], action: "stand", face: 1 },
        { until: 13, to: [3.6, 6.75] },
        { until: 18, at: [3.6, 6.75], action: "inspect", face: 1 },
        { until: 23.5, to: [2.1, 5.9] },
        { until: 26, at: [2.1, 5.9], action: "signal", face: 1 },
      ],
    },
    {
      id: "g2",
      z: 0,
      start: [7.7, 2.6],
      steps: [
        { until: 10, to: [7.7, 5.8] },
        { until: 13, at: [7.7, 5.8], action: "inspect", face: -1 },
        { until: 23, to: [7.7, 2.6] },
        { until: 26, at: [7.7, 2.6], action: "stand", face: 1 },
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
}

const rad = (deg: number) => (deg * Math.PI) / 180;

/** A limb hanging from a joint, swung by `deg` (0 = straight down, positive = forward). */
function limb(x: number, y: number, length: number, deg: number) {
  return `M${f(x)} ${f(-y)}L${f(x + Math.sin(rad(deg)) * length)} ${f(-y + Math.cos(rad(deg)) * length)}`;
}

function screen(z: number, [x, y]: [number, number]) {
  return iso([x, y, z] as P3);
}

export function workerPose(plan: WorkerPlan, time: number): WorkerPose {
  const t = ((time % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS;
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
        const swing = Math.sin(phase) * STRIDE_DEG;
        return pose(screen(plan.z, p), bx >= ax ? 1 : -1, swing, {
          left: -swing * 0.8,
          right: swing * 0.8,
        });
      }
      return hold(plan, step, t - t0, t);
    }
    from = "to" in step ? step.to : step.at;
    t0 = step.until;
  }
  return pose(screen(plan.z, plan.start), 1, 0, { left: 0, right: 0 });
}

function hold(plan: WorkerPlan, step: Hold, since: number, t: number) {
  const at = screen(plan.z, step.at);
  // A little life even when standing: a slow weight shift.
  const idle = Math.sin(t * 1.3 + plan.id.length) * 2;
  switch (step.action) {
    case "signal": {
      // One arm up to the crane driver, moving slowly; the other at rest.
      const wave = Math.sin(since * 2.4) * 12;
      return pose(at, step.face, 0, { left: 4, right: 165 + wave }, 3);
    }
    case "work": {
      // Bent forward, a steady hammering or tying motion.
      const beat = Math.max(0, Math.sin(since * 4.2)) * 55;
      return pose(at, step.face, 0, { left: 35, right: 30 + beat }, 8, 22);
    }
    case "inspect":
      return pose(at, step.face, 0, { left: 50, right: 20 + idle }, 4, 8);
    default:
      return pose(at, step.face, 0, { left: 3 + idle, right: -3 }, 4 + idle);
  }
}

function pose(
  [x, y]: [number, number],
  face: 1 | -1,
  swing: number,
  arms: { left: number; right: number },
  stance = 0,
  lean = 0,
): WorkerPose {
  const legs =
    stance > 0
      ? limb(0, HIP, LEG, stance) + limb(0, HIP, LEG, -stance)
      : limb(0, HIP, LEG, swing) + limb(0, HIP, LEG, -swing);
  // Keep the feet on the ground: the hips drop as the legs spread.
  const drop = LEG * (1 - Math.cos(rad(Math.max(Math.abs(swing), stance))));
  return {
    transform: `translate(${f(x)} ${f(y + drop)}) scale(${face} 1)`,
    legs,
    body: `rotate(${f(lean)} 0 ${-HIP})`,
    arms: limb(0, SHOULDER, ARM, arms.right) + limb(-0.6, SHOULDER, ARM, arms.left),
  };
}
