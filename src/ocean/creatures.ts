import { TAU, css, curve, lerp, type Pt, type Rgb } from './ink';

export type CreatureKind = 'whale' | 'fish' | 'squid' | 'ancient' | 'minnow';

/*
 * Creatures face +x and are one unit long. Each outline is written as two
 * halves, nose to tail then tail to nose, and resampled to the same number of
 * points, so any creature can be morphed into any other.
 */
const outlines: Record<CreatureKind, { top: Pt[]; bottom: Pt[] }> = {
  whale: {
    top: [[0.5, 0.02], [0.45, -0.07], [0.3, -0.13], [0.08, -0.145], [-0.14, -0.1], [-0.3, -0.045], [-0.39, -0.03], [-0.47, -0.11], [-0.56, -0.13], [-0.52, -0.04], [-0.48, 0]],
    bottom: [[-0.48, 0], [-0.53, 0.06], [-0.54, 0.13], [-0.46, 0.09], [-0.38, 0.025], [-0.25, 0.05], [-0.08, 0.09], [0.06, 0.11], [0.0, 0.19], [-0.05, 0.25], [0.08, 0.22], [0.18, 0.115], [0.34, 0.11], [0.46, 0.08], [0.5, 0.02]],
  },
  fish: {
    top: [[0.5, 0], [0.4, -0.06], [0.22, -0.1], [0.12, -0.11], [0.0, -0.165], [-0.08, -0.17], [-0.06, -0.085], [-0.25, -0.05], [-0.36, -0.025], [-0.46, -0.1], [-0.54, -0.13], [-0.49, -0.04], [-0.45, 0]],
    bottom: [[-0.45, 0], [-0.48, 0.05], [-0.52, 0.13], [-0.43, 0.08], [-0.35, 0.025], [-0.25, 0.045], [-0.23, 0.085], [-0.12, 0.07], [0, 0.09], [0.08, 0.1], [0.0, 0.17], [0.07, 0.165], [0.2, 0.09], [0.4, 0.055], [0.5, 0]],
  },
  squid: {
    top: [[0.46, 0], [0.52, -0.025], [0.45, -0.035], [0.5, -0.07], [0.41, -0.065], [0.44, -0.105], [0.33, -0.085], [0.24, -0.075], [0.2, -0.085], [0.15, -0.115], [0, -0.13], [-0.16, -0.12], [-0.28, -0.1], [-0.33, -0.18], [-0.42, -0.14], [-0.5, -0.04], [-0.52, 0]],
    bottom: [[-0.52, 0], [-0.5, 0.04], [-0.42, 0.14], [-0.33, 0.18], [-0.28, 0.1], [-0.16, 0.12], [0, 0.13], [0.15, 0.115], [0.2, 0.085], [0.24, 0.075], [0.33, 0.085], [0.44, 0.105], [0.41, 0.065], [0.5, 0.07], [0.45, 0.035], [0.52, 0.025], [0.46, 0]],
  },
  ancient: {
    top: [[0.5, 0], [0.45, -0.045], [0.32, -0.075], [0.24, -0.08], [0.18, -0.15], [0.14, -0.15], [0.15, -0.08], [0, -0.078], [-0.06, -0.14], [-0.1, -0.135], [-0.09, -0.07], [-0.22, -0.055], [-0.28, -0.11], [-0.32, -0.1], [-0.31, -0.04], [-0.44, -0.05], [-0.54, -0.02], [-0.55, 0]],
    bottom: [[-0.55, 0], [-0.54, 0.02], [-0.44, 0.05], [-0.31, 0.04], [-0.32, 0.1], [-0.28, 0.11], [-0.22, 0.055], [-0.09, 0.07], [-0.1, 0.135], [-0.06, 0.14], [0, 0.078], [0.15, 0.08], [0.14, 0.15], [0.18, 0.15], [0.24, 0.08], [0.32, 0.075], [0.45, 0.045], [0.5, 0]],
  },
  minnow: {
    top: [[0.5, 0], [0.36, -0.09], [0.12, -0.14], [-0.12, -0.09], [-0.28, -0.03], [-0.42, -0.12], [-0.52, -0.14], [-0.46, -0.04], [-0.43, 0]],
    bottom: [[-0.43, 0], [-0.46, 0.05], [-0.5, 0.14], [-0.4, 0.1], [-0.28, 0.03], [-0.1, 0.09], [0.14, 0.12], [0.36, 0.08], [0.5, 0]],
  },
};

const HALF = 44;

function resample(control: Pt[]): Pt[] {
  const dense: Pt[] = [];
  const at = (i: number) => control[Math.min(control.length - 1, Math.max(0, i))];
  for (let i = 0; i < control.length - 1; i += 1) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let s = 0; s < 12; s += 1) {
      const t = s / 12;
      const f = (k: 0 | 1) =>
        0.5 *
        (2 * b[k] +
          (c[k] - a[k]) * t +
          (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
          (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
      dense.push([f(0), f(1)]);
    }
  }
  dense.push(at(control.length - 1));

  const lengths = [0];
  for (let i = 1; i < dense.length; i += 1) {
    lengths.push(lengths[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  }
  const total = lengths[lengths.length - 1];
  let j = 0;
  return Array.from({ length: HALF }, (_, i) => {
    const target = (total * i) / HALF;
    while (j < lengths.length - 2 && lengths[j + 1] < target) j += 1;
    const t = (target - lengths[j]) / (lengths[j + 1] - lengths[j] || 1);
    return [lerp(dense[j][0], dense[j + 1][0], t), lerp(dense[j][1], dense[j + 1][1], t)] as Pt;
  });
}

const silhouettes = Object.fromEntries(
  Object.entries(outlines).map(([kind, o]) => [kind, [...resample(o.top), ...resample(o.bottom)]]),
) as unknown as Record<CreatureKind, Pt[]>;

const marks: Record<CreatureKind, Pt[][]> = {
  whale: [
    [[0.49, 0.03], [0.36, 0.045], [0.22, 0.04]],
    [[0.4, 0.09], [0.2, 0.075], [0.02, 0.07], [-0.16, 0.05]],
  ],
  fish: [
    [[0.3, -0.07], [0.26, 0], [0.3, 0.06]],
    [[0.18, 0.01], [-0.05, 0.015], [-0.34, 0]],
  ],
  squid: [
    [[0.46, -0.02], [0.34, -0.03], [0.24, -0.02]],
    [[0.46, 0.03], [0.34, 0.03], [0.24, 0.03]],
    [[0.41, -0.06], [0.32, -0.06], [0.25, -0.05]],
    [[0.41, 0.06], [0.32, 0.06], [0.25, 0.055]],
    [[0.15, -0.11], [0.19, 0], [0.15, 0.11]],
    [[-0.28, -0.09], [-0.36, 0], [-0.28, 0.09]],
  ],
  ancient: [
    [[0.33, -0.07], [0.29, 0], [0.33, 0.07]],
    [[0.25, 0], [0, 0.01], [-0.5, 0]],
  ],
  minnow: [
    [[0.27, -0.1], [0.21, 0], [0.27, 0.09]],
    [[0.18, 0], [0, 0.01], [-0.25, 0]],
  ],
};

const eyes: Record<CreatureKind, Pt[]> = {
  whale: [[0.32, -0.005]],
  fish: [[0.39, -0.015]],
  squid: [[0.21, -0.085], [0.21, 0.085]],
  ancient: [[0.42, -0.018]],
  minnow: [[0.36, -0.02]],
};

export interface CreaturePose {
  from: CreatureKind;
  to: CreatureKind;
  morph: number;
  x: number;
  y: number;
  angle: number;
  size: number;
  /** 1 faces right, -1 left. */
  facing: 1 | -1;
  color: Rgb;
  alpha: number;
  ink: string;
  lineWidth: number;
  /** Swim cycle, in radians. */
  stroke: number;
}

export function drawCreature(ctx: CanvasRenderingContext2D, pose: CreaturePose) {
  const { from, to, morph, size, stroke } = pose;
  const swim = ([x, y]: Pt): Pt => {
    const tail = Math.max(0, 0.42 - x);
    return [x * size, (y + Math.sin(x * TAU * 0.85 + stroke) * 0.075 * tail) * size];
  };

  ctx.save();
  ctx.translate(pose.x, pose.y);
  ctx.rotate(pose.angle);
  ctx.scale(pose.facing, 1);

  const a = silhouettes[from];
  const b = silhouettes[to];
  ctx.beginPath();
  a.forEach((p, i) => {
    const [x, y] = swim([lerp(p[0], b[i][0], morph), lerp(p[1], b[i][1], morph)]);
    if (i) ctx.lineTo(x, y);
    else ctx.moveTo(x, y);
  });
  ctx.closePath();
  ctx.globalAlpha = pose.alpha;
  ctx.fillStyle = css(pose.color);
  ctx.fill();
  ctx.strokeStyle = pose.ink;
  ctx.lineWidth = pose.lineWidth;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  const details: [CreatureKind, number][] =
    from === to ? [[from, 1]] : [[from, 1 - morph * 2], [to, morph * 2 - 1]];
  for (const [kind, weight] of details) {
    if (weight <= 0) continue;
    ctx.globalAlpha = pose.alpha * weight;
    ctx.lineWidth = pose.lineWidth * 0.7;
    ctx.beginPath();
    for (const mark of marks[kind]) curve(ctx, mark.map(swim));
    ctx.stroke();
    for (const eye of eyes[kind]) {
      const [x, y] = swim(eye);
      ctx.beginPath();
      if (kind === 'squid') {
        ctx.ellipse(x, y, size * 0.026, size * 0.02, 0, 0, TAU);
        ctx.fillStyle = '#f29a9c';
      } else {
        ctx.arc(x, y, Math.max(1.2, size * 0.011), 0, TAU);
        ctx.fillStyle = pose.ink;
      }
      ctx.fill();
      if (kind === 'squid') ctx.stroke();
    }
  }
  ctx.restore();
}
