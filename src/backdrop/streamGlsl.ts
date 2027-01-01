import { BRUSH, FLOW, LIFT, TAPER, TAU, type Ripple } from './streams';

// A file of its own, so that only the canvas loads it.

const rippleGlsl = (ripples: readonly Ripple[]) => ripples.map(([size, cycles, shift, speed]) => (
  `${size.toFixed(3)} * sin(TAU * ${cycles.toFixed(3)} * u + ${shift.toFixed(3)} * v + ${speed.toFixed(3)} * turn)`
)).join(' + ');

/** The formulas of `streams.ts` for the shaders, with the uniforms they need. */
export const streamGlsl = /* glsl */ `
  uniform float cycles, phase, amp, bunch, turn;
  const float TAU = ${TAU.toFixed(6)};
  float bend(float u, float v) {
    float x = u + ${FLOW.warp} * sin(TAU * ${FLOW.warpCycles} * u + ${FLOW.warpSpeed} * turn + phase);
    float angle = TAU * cycles * x + phase;
    float height = ${FLOW.calm} + ${FLOW.swell} * sin(TAU * ${FLOW.swellCycles} * u - ${FLOW.swellSpeed} * turn + phase);
    return height * (
      ${FLOW.main} * sin(angle + bunch * v - turn)
      + ${FLOW.detail} * sin(${FLOW.detailCycles} * angle - ${FLOW.detailBunch} * bunch * v + ${FLOW.detailSpeed} * turn + ${FLOW.detailPhase})
    );
  }
  float hand(float u, float v) { return ${rippleGlsl(BRUSH.hand)}; }
  float press(float u, float v) { return 1.0 + ${rippleGlsl(BRUSH.press)}; }
  float lift(float u, float v) {
    float away = (u - fract(${LIFT.spread.toFixed(1)} * sin(${LIFT.mix} * v))) / ${LIFT.reach};
    return 1.0 - ${LIFT.depth} * exp(-away * away);
  }
  float taper(float u, vec2 span) {
    return smoothstep(0.0, ${TAPER}, u - span.x) * smoothstep(0.0, ${TAPER}, span.y - u);
  }
  float load(float u, float v) { return 0.8 + ${rippleGlsl(BRUSH.load)}; }
`;
