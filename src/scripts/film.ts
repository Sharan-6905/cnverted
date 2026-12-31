// Draws the still again on a canvas, pushing only the pixels near the cloud. The push fades out before the hand
// (or the chair) that holds the string, and before the ground, so only the string bends.
const VERT = 'attribute vec2 p; varying vec2 uv; void main() { uv = p * vec2(.5, -.5) + .5; gl_Position = vec4(p, 0., 1.); }';
const FRAG = `precision highp float; varying vec2 uv; uniform sampler2D still; uniform vec2 cloud, push; uniform float k;
void main() { float d = length((uv - cloud) * vec2(2.4, 1. / k)); gl_FragColor = texture2D(still, uv - push * (1. - smoothstep(.24, .5, d)) * (1. - smoothstep(.4, .6, 1. - (1. - uv.y) / k))); }`;

function start(film: HTMLElement) {
  const img = film.querySelector('img')!, canvas = document.createElement('canvas'), gl = canvas.getContext('webgl', { antialias: false, preserveDrawingBuffer: true });
  if (!gl) return;
  canvas.width = img.naturalWidth; canvas.height = img.naturalHeight; canvas.setAttribute('aria-hidden', 'true'); gl.viewport(0, 0, canvas.width, canvas.height);
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!; gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, 'p'); gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  const [x, y] = film.dataset.cloud!.split(',').map(Number);
  const k = canvas.width / 3 / canvas.height; // how much of the picture's height is the original still, at the bottom
  gl.uniform1f(gl.getUniformLocation(program, 'k'), k);
  gl.uniform2f(gl.getUniformLocation(program, 'cloud'), x, 1 - k + y * k);
  const push = gl.getUniformLocation(program, 'push');

  let toX = 0, toY = 0, nowX = 0, nowY = 0, seen = false, frame = 0;
  film.addEventListener('pointermove', (e) => { const b = film.getBoundingClientRect(); toX = (e.clientX - b.left) / b.width - .5; toY = (e.clientY - b.top) / b.height - .5; });
  film.addEventListener('pointerleave', () => { toX = toY = 0; });
  const draw = (t: number) => {
    nowX += (toX - nowX) * .025; nowY += (toY - nowY) * .025;
    gl.uniform2f(push, Math.sin(t / 2900) * .006 + nowX * .022, (Math.sin(t / 2100) * .016 + nowY * .035) * k);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = seen ? requestAnimationFrame(draw) : 0;
  };
  img.after(canvas);
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen && !frame) frame = requestAnimationFrame(draw); }).observe(film);
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (const film of document.querySelectorAll<HTMLElement>('.film')) film.querySelector('img')!.decode().then(() => start(film), () => {});
