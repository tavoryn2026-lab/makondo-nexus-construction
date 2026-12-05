/**
 * Shared isometric geometry for the hero tower and its crane. Pure functions
 * and constants only, so the server-rendered drawing and the client-side
 * crane animation always agree to the pixel.
 */

export type P3 = [number, number, number];

export const S = 46; // pixels per grid unit
const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);

export function iso([x, y, z]: P3): [number, number] {
  return [(x - y) * COS * S, (x + y) * SIN * S - z * S];
}

export const f = (n: number) => n.toFixed(1);

export function path(points: P3[], close = true) {
  return (
    points
      .map((p, i) => {
        const [x, y] = iso(p);
        return `${i ? "L" : "M"}${f(x)} ${f(y)}`;
      })
      .join("") + (close ? "Z" : "")
  );
}

export function seg(a: P3, b: P3) {
  return path([a, b], false);
}

/* Building: a podium, then solid and glass floors, and open structure on top. */
export const FLOOR = 0.62; // storey height in grid units
export const PODIUM = { x0: 0, x1: 6.4, y0: 0, y1: 4.4, z0: 0, z1: 1.1 };
export const ANNEX = { x0: 4.7, x1: 7.1, y0: 3.1, y1: 5.3, z0: 0, z1: 1.5 };
export const TOWER = { x0: 1.1, x1: 4.6, y0: 0.6, y1: 3.4 };
export const SOLID_FLOORS = 3;
export const GLASS_FLOORS = 4;
export const FRAME_FLOORS = 3;

export const LEVELS = (() => {
  const base = PODIUM.z1;
  const solidTop = base + SOLID_FLOORS * FLOOR;
  const glassTop = solidTop + GLASS_FLOORS * FLOOR;
  const frameTop = glassTop + FRAME_FLOORS * FLOOR;
  return { base, solidTop, glassTop, frameTop };
})();
