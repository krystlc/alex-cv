/*
 * A probe for the checks in design.md. Paste it in the browser console, then run
 * `await probe()`. It reads one frame and changes nothing.
 */
window.probe = async () => {
  const root = document.documentElement;
  const pictures = [...document.querySelectorAll('img[data-layer], svg.creature, .passer__body')];
  const nameOf = (el) => el.dataset.layer ?? el.parentElement.className;
  const isBox = (el) => {
    const { outlineStyle, outlineWidth, opacity, filter, objectFit } = getComputedStyle(el);
    const empty = el.tagName === 'IMG'
      ? objectFit === 'none'
      : [...el.children].every((child) => getComputedStyle(child).visibility === 'hidden');
    return outlineStyle === 'solid' && outlineWidth === '1px' && opacity === '1' && filter === 'none' && empty;
  };
  const shapes = [...document.querySelectorAll('.wave path, .band path, .glints path')];
  const out = {
    mode: root.dataset.backdrop,
    spec: root.hasAttribute('data-spec'),
    scrollY: Math.round(scrollY),
    pictures: pictures.length,
    // HTML: what is not an empty box, how many shapes have a fill, and where the text has no edge.
    notBoxes: pictures.filter((el) => !isBox(el)).map(nameOf),
    filledShapes: shapes.filter((el) => getComputedStyle(el).fill !== 'none').length,
    raysPainted: getComputedStyle(document.querySelector('.rays')).backgroundImage !== 'none',
    noTextEdge: [...document.querySelectorAll('.chapter, .footer')]
      .filter((el) => getComputedStyle(el).textShadow === 'none').map(({ id }) => id),
  };
  const canvas = document.querySelector('.scene canvas');
  if (!canvas || out.mode !== 'live') return out;

  const gl = canvas.getContext('webgl2');
  const proto = WebGL2RenderingContext.prototype;
  const { drawElements } = proto;
  const frame = () => new Promise(requestAnimationFrame);
  const draws = { picture: 0, filled: 0, ink: 0, line: 0 };
  const inkColors = new Set();
  const opacities = [];
  const shaders = new Set();
  const value = (program, name) => gl.getUniform(program, gl.getUniformLocation(program, name));

  const count = () => {
    const program = gl.getParameter(gl.CURRENT_PROGRAM);
    const total = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    const names = Array.from({ length: total }, (_, i) => gl.getActiveUniform(program, i).name);
    for (const shader of gl.getAttachedShaders(program)) shaders.add(gl.getShaderSource(shader));
    if (names.includes('map')) {
      draws.picture += 1;
      opacities.push(Number(value(program, 'opacity').toFixed(2)));
    } else if (names.includes('strength')) draws.line += 1;
    else if (names.includes('width')) {
      draws.ink += 1;
      inkColors.add(`#${[...value(program, 'color')].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('')}`);
    } else draws.filled += 1;
  };

  await frame();
  // The canvas asked for the next frame before this did, so it draws first.
  proto.drawElements = function (...args) {
    if (this === gl) count();
    return drawElements.apply(this, args);
  };
  try {
    await frame();
  } finally {
    proto.drawElements = drawElements;
  }

  const { width, height } = canvas;
  const pixels = new Uint8Array(width * height * 4);
  gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  let painted = 0;
  for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 8) painted += 1;

  const ratio = width / canvas.clientWidth;
  /** The strongest pixel within 1.5 CSS pixels of a place on the screen. */
  const near = (x, y) => {
    let most = 0;
    for (let dx = -1.5; dx <= 1.5; dx += 0.5) {
      for (let dy = -1.5; dy <= 1.5; dy += 0.5) {
        const column = Math.floor((x + dx) * ratio);
        const row = height - 1 - Math.floor((y + dy) * ratio);
        if (column < 0 || row < 0 || column >= width || row >= height) continue;
        most = Math.max(most, pixels[(row * width + column) * 4 + 3]);
      }
    }
    return most;
  };
  const inView = ([x, y]) => x > 2 && y > 2 && x < canvas.clientWidth - 2 && y < canvas.clientHeight - 2;
  // The pictures that stay in one place: they only sway, or do nothing.
  const still = pictures.filter((el) => el.dataset.layer && !/sprite--/.test(el.getAttribute('class')));
  const borders = {};
  for (const el of still) {
    const { left, top, right, bottom } = el.getBoundingClientRect();
    if (right === left) continue;
    const points = [0.1, 0.3, 0.5, 0.7, 0.9].flatMap((share) => {
      const x = left + share * (right - left);
      const y = top + share * (bottom - top);
      return [[x, top + 0.5], [x, bottom - 0.5], [left + 0.5, y], [right - 0.5, y]];
    }).filter(inView);
    if (points.length > 0) borders[el.dataset.layer] = points.every(([x, y]) => near(x, y) > 120);
  }

  return {
    ...out,
    draws,
    drawCalls: Object.values(draws).reduce((sum, n) => sum + n, 0),
    inkColors: [...inkColors].sort(),
    opacities: opacities.sort(),
    paintedShare: Number((painted / (width * height)).toFixed(3)),
    borders,
    shaders: [...shaders].sort(),
  };
};
