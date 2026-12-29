// A wireframe stadium behind the page, loosely modelled on Stamford Bridge (one long stand is taller),
// with a Chelsea blue glow and the club motto. Built from 3D points in metres and projected once at build time.

type Point = [x: number, y: number, z: number]; // x along the pitch, y up, z towards the viewer

const YAW = -0.42; // turn of the stadium
const TILT = 0.62; // how far the camera looks down
const DISTANCE = 330;

function project([x, y, z]: Point): [number, number] {
  const rx = x * Math.cos(YAW) - z * Math.sin(YAW);
  const rz = x * Math.sin(YAW) + z * Math.cos(YAW);
  const depth = y * Math.sin(TILT) + rz * Math.cos(TILT);
  const up = y * Math.cos(TILT) - rz * Math.sin(TILT);
  const scale = (DISTANCE / (DISTANCE - depth)) * 6;
  return [rx * scale, -up * scale];
}

const bounds = { left: 0, right: 0, top: 0, bottom: 0 };

function line(points: Point[]) {
  return points
    .map((point, i) => {
      const [x, y] = project(point);
      bounds.left = Math.min(bounds.left, x);
      bounds.right = Math.max(bounds.right, x);
      bounds.top = Math.min(bounds.top, y);
      bounds.bottom = Math.max(bounds.bottom, y);
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join("");
}

// Points around the ground: a base on a rounded rectangle and the direction pointing outwards.
type Spoke = { x: number; z: number; nx: number; nz: number };

function outline() {
  const cx = 50;
  const cz = 31;
  const spokes: Spoke[] = [];
  const side = (from: [number, number], to: [number, number], nx: number, nz: number, steps: number) => {
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      spokes.push({ x: from[0] + (to[0] - from[0]) * t, z: from[1] + (to[1] - from[1]) * t, nx, nz });
    }
  };
  const corner = (x: number, z: number, start: number) => {
    for (let i = 0; i < 5; i++) {
      const a = start + (i / 5) * (Math.PI / 2);
      spokes.push({ x, z, nx: Math.cos(a), nz: Math.sin(a) });
    }
  };
  side([-cx, -cz], [cx, -cz], 0, -1, 14);
  corner(cx, -cz, -Math.PI / 2);
  side([cx, -cz], [cx, cz], 1, 0, 8);
  corner(cx, cz, 0);
  side([cx, cz], [-cx, cz], 0, 1, 14);
  corner(-cx, cz, Math.PI / 2);
  side([-cx, cz], [-cx, -cz], -1, 0, 8);
  corner(-cx, -cz, Math.PI);
  return spokes;
}

const spokes = outline();

// d = distance out from the pitch, h = height. The far stand is raised by `tall`.
const at = (s: Spoke, d: number, h: number): Point => [s.x + s.nx * d, h, s.z + s.nz * d];
const tall = (s: Spoke) => Math.max(0, -s.nz);
const ring = (d: number, h: (s: Spoke) => number) => line([...spokes, spokes[0]].map((s) => at(s, d, h(s))));

const roofFront = (s: Spoke) => 27 + 13 * tall(s);
const roofBack = (s: Spoke) => 31 + 14 * tall(s);
const upperTop = (s: Spoke) => 23 + 12 * tall(s);

const seats = [
  // lower tier
  ...[0, 1, 2, 3].map((i) => ring(9 + i * 3.6, () => 1.5 + i * 2.4)),
  // upper tier
  ...[0, 1, 2, 3].map((i) => ring(18 + i * 4.5, (s) => 12 + (i / 3) * (upperTop(s) - 12))),
].join("");

const frame = spokes
  .map(
    (s) =>
      line([at(s, 9, 1.5), at(s, 19.8, 8.7), at(s, 18, 12), at(s, 31.5, upperTop(s)), at(s, 34, roofBack(s)), at(s, 34, 0)]) +
      // roof truss: top chord, bottom chord and a diagonal brace
      line([at(s, 34, roofBack(s)), at(s, 15, roofFront(s)), at(s, 34, roofBack(s) - 6), at(s, 24, roofFront(s) + 2)]),
  )
  .join("");

const rims = [ring(15, roofFront), ring(34, roofBack), ring(34, () => 0), ring(34, () => 11)].join("");

const flat = (points: [number, number][]) => line(points.map(([x, z]) => [x, 0, z]));
const circle = flat(
  Array.from({ length: 49 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    return [Math.cos(a) * 9.15, Math.sin(a) * 9.15];
  }),
);
const pitch = [
  flat([[-52.5, -34], [52.5, -34], [52.5, 34], [-52.5, 34], [-52.5, -34]]),
  flat([[0, -34], [0, 34]]),
  circle,
  ...[-1, 1].flatMap((end) => [
    flat([[end * 52.5, -20.15], [end * 36, -20.15], [end * 36, 20.15], [end * 52.5, 20.15]]),
    flat([[end * 52.5, -9.15], [end * 47, -9.15], [end * 47, 9.15], [end * 52.5, 9.15]]),
  ]),
].join("");

// floodlights along the front edge of the roof
const lights = spokes.map((s) => line([at(s, 15, roofFront(s))]) + "h.01").join("");

const viewBox = [bounds.left - 10, bounds.top - 10, bounds.right - bounds.left + 20, bounds.bottom - bounds.top + 20]
  .map(Math.round)
  .join(" ");

export default function StadiumBackdrop() {
  return (
    <div aria-hidden="true" className="chelsea-glow pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg viewBox={viewBox} className="stadium absolute left-1/2 top-[8%] h-[84%] w-[96%] min-w-[860px] -translate-x-1/2">
        <path d={seats} strokeOpacity="0.1" />
        <path d={frame} strokeOpacity="0.1" />
        <path d={rims} strokeOpacity="0.22" />
        <path d={pitch} strokeOpacity="0.2" />
        <path d={lights} className="lights" />
      </svg>
      <p className="absolute inset-x-0 bottom-4 hidden whitespace-nowrap sm:block text-center text-[clamp(1rem,4.2vw,3.5rem)] font-extrabold uppercase tracking-tight text-brand/15">
        Keep the blue flag flying high
      </p>
    </div>
  );
}
