// Renders the four "photographs" of this deck. Nothing was shot: each one is a fragment shader, drawn once in Chrome and saved as JPEG.
// Usage: node examples/magazine/photos.mjs           writes dawn.jpg, nets.jpg, drops.jpg, dry.jpg next to this file
//        node examples/magazine/photos.mjs --embed   puts them into deck.html as data URIs instead
// Needs export/ installed (cd export && npm install).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = await import(pathToFileURL(path.join(here, '../../export/node_modules/playwright-core/index.mjs')).href);
const COMMON = `#version 300 es
precision highp float; out vec4 O; uniform vec2 R;
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h2(vec2 p){ return vec2(h1(p), h1(p + 17.17)); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p, int o){ float a = .5, s = 0.; for (int i = 0; i < o; i++) { s += a * n(p); p = mat2(1.6,1.2,-1.2,1.6) * p; a *= .5; } return s; }
vec3 film(vec3 c, vec2 uv){ c = pow(max(c, 0.), vec3(1.06)); float l = dot(c, vec3(.3,.6,.1)); c = mix(vec3(l), c, .92);
  c *= 1. - .32 * pow(length(uv - .5) * 1.25, 2.6); c += (h1(gl_FragCoord.xy) + h1(gl_FragCoord.yx + 3.7) - 1.) * .045; return c; }
`;
const RIDGES = `
vec3 sky(vec2 u){ vec3 c = mix(vec3(.93,.80,.68), vec3(.50,.61,.70), smoothstep(.45, 1.05, u.y)); float s = length((u - vec2(SUNX, .62)) * vec2(1.78, 1.)); c += vec3(1.,.72,.42) * (.36 * exp(-s*s*22.) + .16 * exp(-s*3.)); return c + .05 * (fbm(u * vec2(3., 9.), 4) - .5); }
float ridge(float x, float i){ float s = i * 7.31; return .16 * (1. - abs(2. * fbm(vec2(x * (1.1 + i * .16) + s, s), 7) - 1.)) + .10 * fbm(vec2(x * 3.1 + s, 2. + s), 6); }
float pines(float x, float d, float s){ float k = 0.; for (int j = 0; j < 3; j++) { float f = d * (1. + float(j) * .63), c = floor(x * f + float(j) * .37), r = h1(vec2(c, s + float(j))), u = fract(x * f + float(j) * .37) - .5; k = max(k, (.35 + .65 * r) * (1. - abs(u) * (2.4 + r))); } return max(k, 0.); }
vec3 land(vec2 u){ vec3 c = sky(u); const int N = 8;
  for (int i = 0; i < N; i++) { float t = float(i) / float(N - 1), fi = float(i);
    float y = mix(.60, -.02, pow(t, .86)) + ridge(u.x, fi) - .13; if (t > .55) y += pines(u.x, mix(130., 30., (t - .55) / .45), fi) * mix(.008, .10, pow((t - .55) / .45, 1.5));
    vec3 near = vec3(.050,.085,.095), far = vec3(.70,.70,.70), col = mix(far, near, pow(t, 1.25));
    float a = smoothstep(-.0012, .0012, y - u.y), dep = y - u.y;
    float mist = clamp(1.7 * smoothstep(.0, .26 - .06 * t, dep) * (.45 + .9 * fbm(vec2(u.x * 2.2 + fi, u.y * 6. - fi), 5)), 0., 1.) * (1. - t * t * .93);
    vec3 fog = mix(vec3(.95,.83,.72), vec3(.74,.79,.82), t * .9); col = mix(col, fog, mist * .93); c = mix(c, col, a); }
  return c; }`;
const SCENES = {
  dawn: `#define SUNX .74\n${RIDGES}\nvoid main(){ vec2 u = gl_FragCoord.xy / R; O = vec4(film(land(u), u), 1.); }`,
  // nets on poles, receding along a ridge; the mesh is thin enough to see the valley through it
  nets: `#define SUNX .16\n${RIDGES}
void main(){ vec2 u = gl_FragCoord.xy / R; vec3 c = land(vec2(u.x * .8 + 2.3, u.y * .86 + .20));
  float g0 = .19 + .05 * sin(u.x * 2.2 + .6) + .035 * fbm(vec2(u.x * 6., 1.), 5);
  for (int i = 5; i >= 0; i--) { float z = pow(1.42, float(i)), x0 = 1.03 - .98 / z + .02, w = .46 / z, h = .60 / z, y0 = .10 + .26 * (1. - 1. / z);
    float X = (u.x - x0) / w, fade = exp(-float(i) * .46); vec3 dark = mix(vec3(.80,.80,.79), vec3(.075,.095,.10), fade);
    float sag = .035 * sin(clamp(X, 0., 1.) * 3.14159) / z, top = y0 + h - sag, bot = y0 + h * .34 - sag * .6;
    if (X > 0. && X < 1. && u.y < top && u.y > bot) { vec2 m = vec2(X * 96., (u.y - bot) / (top - bot) * 58.); vec2 q = abs(fract(m + .25 * vec2(sin(m.y * .7), 0.)) - .5); float th = smoothstep(.30, .46, max(q.x, q.y)); float wet = fbm(vec2(X * 5. + float(i), u.y * 14.), 5);
      c = mix(c, mix(dark, vec3(.88,.86,.82), .45 * wet), (.34 + .30 * th) * mix(.6, 1., fade)); }
    float px = 1. / R.x, cable = min(abs(u.y - top), abs(u.y - bot)); if (X > 0. && X < 1.) c = mix(c, dark, smoothstep(2.6 / z / R.y + 1. / R.y, .0, cable) * .9);
    for (int k = 0; k < 2; k++) { float d = abs(u.x - x0 - float(k) * w), t = .0040 / z; if (u.y < y0 + h * 1.03 && u.y > y0 - .3) c = mix(c, dark, smoothstep(t + px, t - px, d)); } }
  float gr = g0 + .014 * pow(n(vec2(u.x * 210., 3.)), 3.) + .018 * n(vec2(u.x * 60., 8.)); vec3 soil = mix(vec3(.055,.065,.06), vec3(.16,.155,.13), fbm(u * vec2(24., 60.), 5));
  c = mix(c, soil, smoothstep(-.002, .002, gr - u.y)); O = vec4(film(c, u), 1.); }`,
  // drops on the mesh, close up: every drop is a small lens that shows the background upside down
  drops: `
vec3 bg(vec2 p){ vec3 c = mix(vec3(.10,.20,.21), vec3(.80,.78,.66), smoothstep(-.7, 1.1, p.y + .35 * sin(p.x * 1.4 + .8))); for (int i = 0; i < 26; i++) { float f = float(i); vec2 q = (h2(vec2(f, 3.)) * 2. - 1.) * vec2(1.9, 1.05); float r = .07 + .15 * h1(vec2(f, 9.)), d = length(p - q); c += mix(vec3(.95,.72,.40), vec3(.60,.80,.78), h1(vec2(f, 5.))) * .13 * smoothstep(r, r - .022, d) * (.75 + .5 * smoothstep(r - .05, r, d)); } return c; }
void main(){ vec2 u = gl_FragCoord.xy / R, p = (u * 2. - 1.) * vec2(R.x / R.y, 1.); vec3 c = bg(p);
  vec2 g = mat2(.966,.259,-.259,.966) * p * 2.15; g += .035 * vec2(sin(g.y * 3.1), sin(g.x * 2.7)); float foc = smoothstep(1.5, .15, abs(p.x * .55 + p.y * .8 - .1)); float soft = mix(.055, .008, foc);
  vec2 e = abs(fract(g) - .5); vec2 w = .5 - e; for (int k = 0; k < 2; k++) { float d = k == 0 ? w.x : w.y, along = k == 0 ? g.y : g.x, tw = .5 + .5 * sin(along * 70. + d * 60.); float a = smoothstep(.040 + soft, .040 - soft * .6, d); vec3 th = mix(vec3(.03,.045,.05), vec3(.42,.40,.34), .55 * tw * smoothstep(.04, .0, d)); c = mix(c, th, a * mix(.62, .97, foc)); }
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) for (int s = 0; s < 3; s++) { vec2 id = floor(g) + vec2(i, j); float r0 = h1(id + float(s) * 11.3); vec2 q; float r;
      if (s == 0) { q = id + vec2(0., -.03); r = .10 + .115 * r0; } else if (s == 1) { q = id + vec2(.18 + .64 * r0, -.02); r = .035 + .075 * h1(id + 4.); } else { q = id + vec2(.0, .2 + .6 * r0); r = .03 + .06 * h1(id + 8.); }
      vec2 d = (g - q) / r; float l = length(d * vec2(1., .93)); float a = smoothstep(1. + soft * 4., 1. - soft * 3., l); if (a <= 0.) continue;
      float z = sqrt(max(0., 1. - l * l)); vec3 N = vec3(d, z); vec3 lens = bg(-d * 1.05 + vec2(.2, .1)); lens *= .62 + .55 * z; lens *= mix(1., .28, smoothstep(.72, 1., l) * smoothstep(-.6, .7, d.y)); lens += vec3(.35) * smoothstep(.55, 1., -d.y) * smoothstep(1., .7, l);
      float sp = pow(max(0., dot(normalize(N), normalize(vec3(-.42,.60,.72)))), 90.); lens += sp * 1.5 * mix(.5, 1., foc); c = mix(c, lens, a * mix(.75, 1., foc)); }
  O = vec4(film(c, u), 1.); }`,
  // a dry reservoir floor, low camera, shallow focus
  dry: `
vec3 vor(vec2 p){ vec2 i = floor(p), f = fract(p); float a = 8., b = 8.; vec2 id; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec2 g = vec2(x, y), o = h2(i + g) * .86 + .07, r = g + o - f; float d = dot(r, r); if (d < a) { b = a; a = d; id = i + g; } else if (d < b) b = d; } return vec3(sqrt(b) - sqrt(a), h1(id), sqrt(a)); }
void main(){ vec2 u = gl_FragCoord.xy / R; float hz = .70; vec3 sky = mix(vec3(.90,.82,.70), vec3(.66,.71,.73), smoothstep(hz, 1.05, u.y));
  float m = hz + .020 + .055 * fbm(vec2(u.x * 3.4 + 4., 2.), 6), m2 = hz + .006 + .03 * fbm(vec2(u.x * 5. + 9., 5.), 6); vec3 c = mix(sky, vec3(.70,.63,.55), smoothstep(-.002, .002, m - u.y)); c = mix(c, vec3(.60,.51,.42), smoothstep(-.002, .002, m2 - u.y));
  if (u.y < hz) { vec3 acc = vec3(0.); float z0 = .30 / (hz - u.y + .012); float blur = clamp(abs(z0 - 1.05) * .035, 0., .22);
    for (int k = 0; k < 12; k++) { float an = float(k) * 2.4, rr = sqrt((float(k) + .5) / 12.) * blur; vec2 w = vec2((u.x - .5) * z0 * 3.3, z0 * 2.5) + rr * vec2(cos(an), sin(an) * 1.6); w += .12 * vec2(fbm(w * 2., 4), fbm(w * 2. + 9., 4)); vec3 v = vor(w * 1.55), v2 = vor(w * 5.2 + 3.);
      float cr = smoothstep(.02, .13, v.x), fine = smoothstep(.0, .07, v2.x); float curl = smoothstep(.13, .34, v.x); float tx = fbm(w * 21., 5); vec3 s = mix(vec3(.60,.46,.34), vec3(.80,.67,.52), .55 * v.y + .45 * tx); s *= .84 + .20 * (1. - curl) ; s *= mix(.86, 1., fine); s *= .90 + .22 * tx; acc += mix(vec3(.10,.065,.045), s, cr); }
    acc /= 12.; float haze = smoothstep(hz - .22, hz, u.y); c = mix(acc, vec3(.80,.70,.58), haze * .72); }
  O = vec4(film(c * vec3(1.02,.99,.95), u), 1.); }`,
};
const W = 1600, H = 900, browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
const out = {};
for (const [name, frag] of Object.entries(SCENES)) {
  const b64 = await page.evaluate(({ src, W, H }) => {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('webgl2', { preserveDrawingBuffer: true }), P = g.createProgram();
    for (const [t, s] of [[g.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }'], [g.FRAGMENT_SHADER, src]]) { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); g.attachShader(P, o); }
    g.linkProgram(P); g.useProgram(P); g.viewport(0, 0, W, H); g.uniform2f(g.getUniformLocation(P, 'R'), W, H); g.drawArrays(g.TRIANGLES, 0, 3); g.finish();
    return cv.toDataURL('image/jpeg', .8).split(',')[1];
  }, { src: COMMON + frag, W, H });
  out[name] = b64; console.log(`${name}  ${(b64.length * .75 / 1024).toFixed(0)} KB`);
  if (!process.argv.includes('--embed')) fs.writeFileSync(path.join(here, `${name}.jpg`), Buffer.from(b64, 'base64'));
}
await browser.close();
if (process.argv.includes('--embed')) {
  const f = path.join(here, 'deck.html'); let h = fs.readFileSync(f, 'utf8');
  for (const [k, b] of Object.entries(out)) h = h.replace(new RegExp(`(--${k}: url\\()[^)]*(\\))`), (_, a, z) => `${a}data:image/jpeg;base64,${b}${z}`);
  fs.writeFileSync(f, h); console.log(`embedded into deck.html (${(h.length / 1024).toFixed(0)} KB)`);
}
