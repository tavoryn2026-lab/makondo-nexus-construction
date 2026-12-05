"use client";

import { useEffect, useRef } from "react";
import {
  JIB_Z,
  REST_TIME,
  choreography,
  craneFrame,
  trolleyAt,
  type CraneFrame,
  type Face,
} from "./crane-motion";
import { SiteWorker } from "./SiteWorker";
import { WORKERS, workerPose } from "./site-workers";
import { f, iso } from "./tower-geometry";

/**
 * The crane's moving parts. The server renders the rest frame, which is also
 * what people see with reduced motion or without JavaScript.
 * Once mounted, and only when motion is allowed, a single requestAnimationFrame
 * loop updates a handful of path attributes directly, for the crane and for
 * the site workers (who are drawn wherever they belong in the scene's depth
 * order): no React re-renders, no libraries. The loop sleeps while the hero is
 * off screen or the tab is hidden, and runs at 30 fps on small or low-powered
 * devices.
 */

const FACE_SLOTS = 3;
const rest = craneFrame(REST_TIME);

type Refs = Record<string, SVGElement | undefined>;

function faceKeys(name: string) {
  return Array.from({ length: FACE_SLOTS }, (_, i) => `${name}${i}`);
}

function FaceGroup({ name, faces }: { name: string; faces: Face[] }) {
  return faceKeys(name).map((key, i) => (
    <path key={key} data-k={key} d={faces[i]?.d ?? ""} fill={faces[i]?.fill} stroke="none" />
  ));
}

function apply(refs: Refs, frame: CraneFrame) {
  const set = (key: string, d: string) => refs[key]?.setAttribute("d", d);
  const setFaces = (name: string, faces: Face[]) =>
    faces.forEach((face, i) => {
      const el = refs[`${name}${i}`];
      if (!el) return;
      el.setAttribute("d", face.d);
      el.setAttribute("fill", face.fill);
    });
  set("jib", frame.jib);
  set("trolley", frame.trolley);
  set("cable", frame.cable);
  set("slings", frame.slings);
  setFaces("cw", frame.counterweight);
  setFaces("cab", frame.cab);
  setFaces("hook", frame.hook);
  setFaces("load", frame.load);
  setFaces("placed", frame.placed);
  setFaces("waiting", frame.waiting);
  refs.placedGroup?.setAttribute("opacity", frame.placedOpacity.toFixed(3));
  refs.waitingGroup?.setAttribute("opacity", frame.waitingOpacity.toFixed(3));
}

const ALL_WORKERS = [...WORKERS.deck, ...WORKERS.scaffold, ...WORKERS.ground];
const RIGGERS = ALL_WORKERS.filter((plan) => plan.tagLine);

/** A tag line from a worker's hand to the nearer end of the hanging beam, with a little sag. */
function tagLine(hand: [number, number] | null, frame: CraneFrame) {
  if (!hand || !frame.carrying) return "";
  const [a, b] = frame.loadEnds.map(iso);
  const end =
    Math.hypot(a[0] - hand[0], a[1] - hand[1]) < Math.hypot(b[0] - hand[0], b[1] - hand[1]) ? a : b;
  const length = Math.hypot(end[0] - hand[0], end[1] - hand[1]);
  const mx = (hand[0] + end[0]) / 2;
  const my = (hand[1] + end[1]) / 2 + Math.min(14, length * 0.12);
  return `M${f(hand[0])} ${f(hand[1])}Q${f(mx)} ${f(my)} ${f(end[0])} ${f(end[1])}`;
}

function applyWorkers(refs: Refs, time: number, frame: CraneFrame) {
  for (const plan of ALL_WORKERS) {
    const p = workerPose(plan, time);
    refs[plan.id]?.setAttribute("transform", p.transform);
    refs[`${plan.id}-legs`]?.setAttribute("d", p.legs);
    refs[`${plan.id}-body`]?.setAttribute("transform", p.body);
    refs[`${plan.id}-arms`]?.setAttribute("d", p.arms);
    refs[`${plan.id}-prop`]?.setAttribute("opacity", String(p.prop));
    if (plan.tagLine) refs[`${plan.id}-tag`]?.setAttribute("d", tagLine(p.hand, frame));
  }
}

export function AnimatedCrane() {
  const rootRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const wrapper = root?.closest<HTMLElement>(".tower");
    if (!root || !wrapper) return;
    // Look up every animated element once (workers on the deck live outside this group).
    const els: Refs = {};
    wrapper.querySelectorAll<SVGElement>("[data-k]").forEach((el) => {
      els[el.dataset.k!] = el;
    });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lowPower =
      window.matchMedia("(max-width: 640px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4;
    const minFrame = lowPower ? 1000 / 30 : 0;

    // Pendulum state (plan offset of the hook from the trolley, and velocity).
    let sx = 0;
    let sy = 0;
    let vx = 0;
    let vy = 0;
    let t = REST_TIME;
    let last = 0;
    let lastDraw = 0;
    let raf = 0;
    let visible = true;
    const G = 14; // tuned so a 1.5-unit cable swings about once every 2 s
    const DAMP = 0.55;

    const accel = (time: number) => {
      const h = 1 / 60;
      const a = trolleyAt(time - h);
      const b = trolleyAt(time);
      const c = trolleyAt(time + h);
      return { x: (a.x - 2 * b.x + c.x) / (h * h), y: (a.y - 2 * b.y + c.y) / (h * h) };
    };

    const step = (now: number) => {
      raf = 0;
      if (!last) last = now;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      // Integrate the pendulum in small fixed steps for stability.
      const sub = Math.max(1, Math.ceil(dt / (1 / 120)));
      const h = dt / sub;
      for (let i = 0; i < sub; i++) {
        t += h;
        const length = Math.max(0.6, JIB_Z - choreography(t).hookZ);
        const a = accel(t);
        const wind = 0.03 * Math.sin(t * 0.9) + 0.015 * Math.sin(t * 2.3 + 1);
        vx += (-(G / length) * sx - DAMP * vx - a.x + wind) * h;
        vy += (-(G / length) * sy - DAMP * vy - a.y + wind * 0.6) * h;
        sx += vx * h;
        sy += vy * h;
      }
      if (now - lastDraw >= minFrame) {
        lastDraw = now;
        const frame = craneFrame(t, { x: sx, y: sy });
        apply(els, frame);
        applyWorkers(els, t, frame);
      }
      schedule();
    };

    const running = () => !reduce.matches && visible && !document.hidden;

    const schedule = () => {
      if (!raf && running()) raf = requestAnimationFrame(step);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };
    const update = () => {
      if (running()) schedule();
      else stop();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    io.observe(wrapper);
    document.addEventListener("visibilitychange", update);
    const onReduce = () => {
      if (reduce.matches) {
        stop();
        apply(els, rest);
        applyWorkers(els, REST_TIME, rest);
        t = REST_TIME;
      } else update();
    };
    reduce.addEventListener("change", onReduce);
    update();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  return (
    <g ref={rootRef} className="crane-moving">
      {/* Ground crew, in front of the building and behind the laydown beam */}
      {WORKERS.ground.map((plan) => (
        <SiteWorker key={plan.id} plan={plan} />
      ))}
      {/* Jib, counter-jib and tie bars */}
      <g stroke="#9aa0a9" strokeOpacity="0.75" strokeWidth="1.1" strokeLinecap="round">
        <path data-k="jib" d={rest.jib} />
      </g>
      <FaceGroup name="cw" faces={rest.counterweight} />
      <FaceGroup name="cab" faces={rest.cab} />
      <path data-k="trolley" d={rest.trolley} fill="#dcdfe3" fillOpacity="0.8" stroke="none" />
      {/* Beam already set on the tower, and the next one waiting */}
      <g data-k="placedGroup" opacity={rest.placedOpacity}>
        <FaceGroup name="placed" faces={rest.placed} />
      </g>
      <g data-k="waitingGroup" opacity={rest.waitingOpacity}>
        <FaceGroup name="waiting" faces={rest.waiting} />
      </g>
      {/* Hoist: cable, hook block, slings and load */}
      <path data-k="cable" d={rest.cable} stroke="#dcdfe3" strokeOpacity="0.75" strokeWidth="0.9" />
      <path
        data-k="slings"
        d={rest.slings}
        stroke="#dcdfe3"
        strokeOpacity="0.5"
        strokeWidth="0.8"
      />
      <FaceGroup name="hook" faces={rest.hook} />
      {/* Tag lines from the riggers' hands to the beam ends */}
      <g stroke="#d8b878" strokeOpacity="0.85" strokeWidth="0.8" fill="none">
        {RIGGERS.map((plan) => (
          <path
            key={plan.id}
            data-k={`${plan.id}-tag`}
            d={tagLine(workerPose(plan, REST_TIME).hand, rest)}
          />
        ))}
      </g>
      <FaceGroup name="load" faces={rest.load} />
    </g>
  );
}
