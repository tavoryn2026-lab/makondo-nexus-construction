import { REST_TIME } from "./crane-motion";
import { HIP, SHOULDER, workerPose, type WorkerPlan } from "./site-workers";

/**
 * One small site worker: hard hat, hi-vis vest, limbs as strokes, and the
 * plank or clipboard they carry. Rendered in its rest pose; AnimatedCrane
 * moves it by rewriting the attributes marked with data-k, so no React work
 * happens per frame.
 */
export function SiteWorker({ plan }: { plan: WorkerPlan }) {
  const p = workerPose(plan, REST_TIME);
  const top = -SHOULDER - 0.6;
  return (
    <g data-k={plan.id} transform={p.transform}>
      <ellipse cx="0" cy="0" rx="4.2" ry="1.5" fill="#000" fillOpacity="0.4" />
      <path
        data-k={`${plan.id}-legs`}
        d={p.legs}
        stroke="#4f5864"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <g data-k={`${plan.id}-body`} transform={p.body}>
        <path d={`M-2.5 ${top}L2.5 ${top}L2.3 ${-HIP + 0.4}L-2.3 ${-HIP + 0.4}Z`} fill="#c2f14b" />
        <path
          d={`M-2.4 ${-HIP - 2.6}H2.4`}
          stroke="#eef0f2"
          strokeOpacity="0.8"
          strokeWidth="0.7"
        />
        {plan.prop === "plank" ? (
          // A length of formwork timber on the shoulder.
          <path
            data-k={`${plan.id}-prop`}
            opacity={p.prop}
            d={`M-9 ${-SHOULDER - 0.4}L9 ${-SHOULDER - 2.2}`}
            stroke="#b08a55"
            strokeWidth="1.8"
            strokeLinecap="butt"
          />
        ) : null}
        <path
          data-k={`${plan.id}-arms`}
          d={p.arms}
          stroke="#8a929c"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {plan.prop === "clipboard" ? (
          <rect
            data-k={`${plan.id}-prop`}
            opacity={p.prop}
            x="2.3"
            y={-SHOULDER + 1.2}
            width="2.6"
            height="3.4"
            fill="#e4e7ea"
            stroke="#6b5a3e"
            strokeWidth="0.5"
          />
        ) : null}
        <circle cx="0.3" cy={-SHOULDER - 2.7} r="1.9" fill="#8d6244" />
        <path
          d={`M-2.2 ${-SHOULDER - 3.1}A2.3 2.3 0 0 1 2.4 ${-SHOULDER - 3.1}L3.2 ${-SHOULDER - 2.9}L-2.6 ${-SHOULDER - 2.9}Z`}
          fill="#eef0f2"
        />
      </g>
    </g>
  );
}
