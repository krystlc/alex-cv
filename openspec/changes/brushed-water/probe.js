/*
 * A probe for the motion checks in design.md. Paste it in the browser console at a
 * section, then run `await faces()`. Wait 3 seconds for the pictures first.
 *
 * It moves the animation forward by `seconds` and looks at each picture on the way:
 * - `flips`: how often it changed the side that it shows;
 * - `seenJumps`: how often it jumped while it was in view;
 * - `behind`: how often it was behind a text. The swimmers over the titles do not count.
 * All must be 0 for each picture. Reload the page after it.
 */
window.faces = async (seconds = 240) => {
  const mode = document.documentElement.dataset.backdrop;
  const wide = document.documentElement.clientWidth;
  const frame = () => new Promise(requestAnimationFrame);
  const seen = new Map();
  // Each line of text in the page, where it is now.
  const texts = [];
  const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (nodes.nextNode()) {
    const { currentNode: node } = nodes;
    const box = node.parentElement;
    // The text in a closed <details> has a place too, but nobody sees it.
    if (!node.data.trim() || !box.closest('main, footer') || box.closest('[aria-hidden]') || !box.checkVisibility()) continue;
    const words = document.createRange();
    words.selectNodeContents(node);
    texts.push(...[...words.getClientRects()].filter(({ width, height }) => width > 1 && height > 1));
  }
  const overText = (left, right, top, bottom) => texts.some((text) => (
    Math.min(right, text.right) - Math.max(left, text.left) > 2 && Math.min(bottom, text.bottom) - Math.max(top, text.top) > 2
  ));
  const look = (key, side, left, right, top, bottom, over) => {
    const one = seen.get(key) ?? { flips: 0, seenJumps: 0, behind: 0, from: Infinity, to: -Infinity, thinnest: Infinity };
    const inView = (range) => range[1] > 0 && range[0] < wide;
    if (one.side && side !== one.side) one.flips += 1;
    if (one.last && Math.abs(left - one.last[0]) > 40 && (inView(one.last) || inView([left, right]))) one.seenJumps += 1;
    if (!over && overText(left, right, top, bottom)) one.behind += 1;
    one.side = side;
    one.last = [left, right];
    one.from = Math.round(Math.min(one.from, left));
    one.to = Math.round(Math.max(one.to, right));
    one.thinnest = Math.round(Math.min(one.thinnest, right - left));
    seen.set(key, one);
  };

  if (mode === 'css') {
    const pictures = [...document.querySelectorAll('.sprite, .passer__body')].filter((el) => el.getClientRects().length > 0);
    const moves = document.getAnimations();
    moves.forEach((move) => move.pause());
    for (let t = 0; t < seconds; t += 0.5) {
      moves.forEach((move) => { move.currentTime = t * 1000; });
      for (const el of pictures) {
        const { scale, transform } = getComputedStyle(el);
        const across = scale === 'none' ? 1 : Number(scale.split(' ')[0]);
        const turned = transform === 'none' ? 1 : new DOMMatrix(transform).a;
        const { left, right, top, bottom } = el.getBoundingClientRect();
        const over = el.classList.contains('passer__body');
        look(el.dataset.layer ?? el.parentElement.className, Math.sign(across * turned), left, right, top, bottom, over);
      }
    }
    moves.forEach((move) => move.play());
  } else if (mode === 'live') {
    const canvas = document.querySelector('.scene canvas');
    const gl = canvas.getContext('webgl2');
    const proto = WebGL2RenderingContext.prototype;
    const { drawElements } = proto;
    const ids = new Map();
    const count = () => {
      const program = gl.getParameter(gl.CURRENT_PROGRAM);
      if (!gl.getUniformLocation(program, 'map')) return;
      const texture = gl.getParameter(gl.TEXTURE_BINDING_2D);
      if (!ids.has(texture)) ids.set(texture, `picture ${ids.size + 1}`);
      const matrix = gl.getUniform(program, gl.getUniformLocation(program, 'modelViewMatrix'));
      const half = Math.hypot(matrix[0], matrix[1]) / 2;
      const middle = matrix[12] + wide / 2;
      const tall = Math.hypot(matrix[4], matrix[5]) / 2;
      const level = canvas.getBoundingClientRect().height / 2 - matrix[13];
      look(ids.get(texture), Math.sign(matrix[0]), middle - half, middle + half, level - tall, level + tall);
    };
    // Steps of more than 1 second: the scene then moves on by 0.1 second, and does
    // not count the frame as a slow one.
    const { now } = performance;
    let clock = now.call(performance);
    performance.now = () => clock;
    proto.drawElements = function (...args) {
      if (this === gl) count();
      return drawElements.apply(this, args);
    };
    try {
      for (let i = 0; i < seconds * 10; i++) {
        clock += 1100;
        await frame();
      }
    } finally {
      proto.drawElements = drawElements;
      delete performance.now;
    }
  }
  const rows = Object.fromEntries([...seen].map(([name, { side, last, ...rest }]) => [name, rest]));
  const sum = (key) => Object.values(rows).reduce((total, row) => total + row[key], 0);
  return { mode, still: document.documentElement.dataset.backdrop, pictures: seen.size, flips: sum('flips'), seenJumps: sum('seenJumps'), behind: sum('behind'), rows };
};
