import { TAU, hash, shape, type Pt } from './ink';
import type { SkyDef } from './scenes';

/** Puffs as [x, y, radius], one unit wide, sitting on y = 0. */
const CLOUDS: [number, number, number][][] = [
  [[-0.36, -0.07, 0.1], [-0.2, -0.15, 0.15], [0.01, -0.21, 0.19], [0.21, -0.14, 0.14], [0.37, -0.06, 0.09]],
  [[-0.38, -0.05, 0.08], [-0.24, -0.11, 0.12], [-0.05, -0.12, 0.12], [0.13, -0.19, 0.17], [0.32, -0.08, 0.11]],
  [[-0.3, -0.07, 0.1], [-0.1, -0.13, 0.14], [0.12, -0.1, 0.12], [0.31, -0.05, 0.08]],
];

const CLOUD_INK = '#c3cfce';

function cloud(ctx: CanvasRenderingContext2D, variant: number, time: number, tint: string) {
  const puffs = CLOUDS[variant % CLOUDS.length].map(([x, y, r], i): [number, number, number] => [
    // Puffs resting on the base hold still so they always meet it.
    x, y, y + r > 0.029 && r < 0.12 ? r : r * (1 + 0.045 * Math.sin(time * 0.5 + i * 1.9 + variant)),
  ]);
  const path = new Path2D();
  for (const [x, y, r] of puffs) {
    path.moveTo(x + r, y);
    path.arc(x, y, r, 0, TAU);
  }
  const first = puffs[0];
  const last = puffs[puffs.length - 1];
  path.rect(first[0], -0.05, last[0] - first[0], 0.08);

  // Inking every puff and then filling over it leaves only the outer contour.
  const width = ctx.lineWidth;
  ctx.lineWidth = width * 2;
  ctx.stroke(path);
  ctx.lineWidth = width;
  ctx.fillStyle = tint;
  ctx.fill(path);

  ctx.lineWidth = width * 0.75;
  for (const [i, [x, y, r]] of puffs.entries()) {
    const start = 3.5 + hash(i + variant) * 0.5;
    ctx.beginPath();
    ctx.arc(x + r * 0.12, y + r * 0.14, r * 0.68, start, start + 1.5);
    ctx.stroke();
  }
}

function gull(ctx: CanvasRenderingContext2D, time: number) {
  const flap = Math.sin(time * 5) * 0.16 * (0.5 + 0.5 * Math.sin(time * 0.7));
  const wing = (s: number): Pt[] => [
    [s * 0.5, -0.1 - flap], [s * 0.26, -0.2 - flap * 0.4], [0, 0.02], [s * 0.24, -0.11 - flap * 0.3],
  ];
  shape(ctx, wing(-1), '#fffaf0');
  shape(ctx, wing(1), '#fffaf0');
}

/** `shift` is how far (px) the horizon has risen: the sky leaves with it. */
export function paintSky(
  ctx: CanvasRenderingContext2D,
  sky: SkyDef,
  view: { w: number; h: number; unit: number; lineWidth: number; time: number; shift: number; ink: string },
) {
  const { w, h, unit, lineWidth, time, shift } = view;
  const wash = ctx.createLinearGradient(0, shift, 0, shift + h * 0.55);
  wash.addColorStop(0, sky.colors[0]);
  wash.addColorStop(1, sky.colors[1]);
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, w, h);

  const place = (x: number, y: number, size: number, draw: () => void) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.strokeStyle = view.ink;
    ctx.lineWidth = (lineWidth * 0.8) / size;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    draw();
    ctx.restore();
  };
  // Wraps by actual width so nothing pops at the sides of a narrow screen.
  const wrap = (x: number, room: number) => {
    const span = w + room * 2;
    return ((((x + room) % span) + span) % span) - room;
  };

  sky.clouds.forEach((c, i) => {
    const size = c.size * unit;
    const x = wrap(c.x * w + time * c.speed * unit, size * 0.6);
    place(x, c.y * h + shift + Math.sin(time * 0.25 + i) * unit * 0.004, size, () => {
      // Paler than the rest of the ink: text is read across these.
      ctx.strokeStyle = CLOUD_INK;
      cloud(ctx, i, time, c.color);
    });
  });
  sky.gulls.forEach((g, i) => {
    const x = wrap(g.x * w - time * 0.022 * unit, unit * 0.1);
    const y = g.y * h + shift + Math.sin(time * 0.5 + i * 2) * unit * 0.014;
    place(x, y, g.size * unit, () => gull(ctx, time + i * 1.7));
  });
}
