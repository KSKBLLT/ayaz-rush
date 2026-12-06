import * as THREE from 'three';

// The look of the game in one place: cel-shaded materials, and a low-resolution
// frame that gets an ink outline and a 15-bit dither before it is stretched
// to the window with hard pixels.

// Light falls in three flat tones: shade, half-light, full light. The two
// numbers are where the half and the full tone begin, in sixteenths of N·L.
export function tones(half, full) {
  const ramp = new Uint8Array(16);
  for (let i = 0; i < 16; i++) ramp[i] = i < half ? 0 : i < full ? 150 : 255;
  const tex = new THREE.DataTexture(ramp, 16, 1, THREE.RedFormat);
  tex.minFilter = tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}
const gradientMap = tones(8, 11);

// Uniforms every material shares; the sky moves them with the hour.
export const POOLS = 14;
const uTime = { value: 0 };
export const LOOK = {
  uTime,
  uRim: { value: new THREE.Color(0) },
  uPoolCol: { value: new THREE.Color(0xffedc4) },
  uPoolI: { value: 0 },
  uPools: { value: Array.from({ length: POOLS }, () => new THREE.Vector3(0, 0, 0.001)) }, // x, z, radius
};

// Lamps and windows throw warm light: a flat disc with a checkered rim, no
// falloff. Snow is repainted by it, props standing in it are warmed.
const POOL = `
  float pk = 0.0;
  for (int i = 0; i < ${POOLS}; i++) { vec2 q = vPool - uPools[i].xy; pk = max(pk, 1.0 - dot(q, q) / (uPools[i].z * uPools[i].z)); }
  float core = step(0.4, pk);
  float pl = (core + (step(0.0001, pk) - core) * mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0)) * uPoolI;
`;
const SNOW = `
  outgoingLight = mix(outgoingLight, diffuseColor.rgb * uPoolCol * (0.82 + 0.18 * core), pl);
  // Now and then a crystal in the snow near the board catches the light.
  // Each cell of 40 cm flashes on its own beat; far off they would flicker.
  vec2 gc = floor(vPool * 2.5);
  float gh = fract(sin(dot(gc, vec2(127.1, 311.7))) * 43758.5453);
  float glint = step(0.982, gh) * step(0.55, fract(gh * 37.0 + uTime * 1.3)) * (1.0 - smoothstep(18.0, 42.0, length(vViewPosition)));
  outgoingLight += vec3(0.7, 0.85, 1.0) * glint;
`;
// A fourth tone on props: a hard edge of light on the side that faces the
// moon, the way cel animation rims a figure against a dark sky.
const PROP = `
  outgoingLight += diffuseColor.rgb * uPoolCol * pl * 0.6;
  #if NUM_DIR_LIGHTS > 0
    float rimF = 1.0 - max(dot(normalize(vViewPosition), normal), 0.0);
    outgoingLight += (diffuseColor.rgb * 0.5 + 0.5) * uRim * step(0.5, rimF) * step(0.05, dot(normal, directionalLights[0].direction));
  #endif
`;
// Alpha is free in an opaque frame, so it marks what gets an outline:
// props and the rider write 1, snow and sky write 0.
const NO_INK = '#include <dithering_fragment>\n  gl_FragColor.a = 0.0;';

// kind: 'prop' (rim, warmed by pools, inked), 'snow' (pools, no ink), 'bare' (no ink only)
function look(mat, kind) {
  mat.onBeforeCompile = (s) => {
    let f = s.fragmentShader;
    if (kind !== 'bare') {
      Object.assign(s.uniforms, LOOK);
      s.vertexShader = 'varying vec2 vPool;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  vPool = (modelMatrix * vec4(transformed, 1.0)).xz;');
      f = `uniform float uTime; uniform vec3 uRim; uniform vec3 uPools[${POOLS}]; uniform vec3 uPoolCol; uniform float uPoolI; varying vec2 vPool;\n` + f.replace('#include <opaque_fragment>', POOL + (kind === 'snow' ? SNOW : PROP) + '#include <opaque_fragment>');
    }
    if (kind !== 'prop') f = f.replace('#include <dithering_fragment>', NO_INK);
    s.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => kind;
  return mat;
}
export const toon = (opts) => look(new THREE.MeshToonMaterial({ gradientMap, ...opts }), 'prop');
export const noInk = (mat, pools = false) => look(mat, pools ? 'snow' : 'bare');

// What the frame pass is told from the game: the avalanche frost at the
// edges, the swag shimmer, and a ring that runs through the picture when
// the rider lands big (x, y on screen, when it started, how strong).
export const POST = {
  uTime,
  uFrost: { value: 0 },
  uSwag: { value: 0 },
  uWave: { value: new THREE.Vector4(0.5, 0.5, -9, 0) },
};

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const FRAG = `
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uPx;
uniform vec3 uInk;
uniform float uNear;
uniform float uTime;
uniform float uFrost;
uniform float uSwag;
uniform vec4 uWave;
varying vec2 vUv;
vec2 uv;
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer4(vec2 a){ return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float D(float x, float y){ return texture2D(tDepth, uv + vec2(x, y) * uPx).r; }
float A(float x, float y){ return texture2D(tColor, uv + vec2(x, y) * uPx).a; }
void main(){
  vec2 asp = vec2(uPx.y / uPx.x, 1.0);
  uv = vUv;
  // the landing ring bends the picture as it passes
  float age = uTime - uWave.z;
  if (age > 0.0 && age < 0.55) {
    vec2 q = (vUv - uWave.xy) * asp;
    float d = length(q);
    float band = max(0.0, 1.0 - abs(d - age * 1.7) / 0.07) * (1.0 - age / 0.55) * uWave.w;
    uv += q / max(d, 1e-4) / asp * band * 0.018;
  }
  vec4 c = texture2D(tColor, uv);
  // with swag on, red and blue part a pixel or two toward the edges
  if (uSwag > 0.0) {
    vec2 o = (uv - 0.5) * uSwag * 3.0 * uPx;
    c.r = texture2D(tColor, uv + o).r;
    c.b = texture2D(tColor, uv - o).b;
  }
  // Depth is linear across a flat surface on screen, so its second difference
  // is zero there and jumps only where one thing ends in front of another.
  float d0 = D(0.0, 0.0), dl = D(-1.0, 0.0), dr = D(1.0, 0.0), du = D(0.0, 1.0), dd = D(0.0, -1.0);
  float mn = min(d0, min(min(dl, dr), min(du, dd)));
  float inv = 1.0 / max(1e-7, 1.0 - mn);
  float jump = abs(dl + dr + du + dd - 4.0 * d0) * inv;
  float behind = (d0 - mn) * inv; // ink goes on the far side: props grow a rim
  float mask = max(max(c.a, A(-1.0, 0.0)), max(max(A(1.0, 0.0), A(0.0, 1.0)), A(0.0, -1.0)));
  float z = uNear * inv;
  float ink = step(0.1, jump) * step(0.04, behind) * step(0.5, mask) * (1.0 - smoothstep(110.0, 230.0, z));
  vec3 col = mix(c.rgb, uInk, ink * 0.9);
  // The avalanche close behind: ice grows in from the edges of the frame in
  // cells of three pixels, each with its own threshold, so the edge is ragged.
  if (uFrost > 0.0) {
    vec2 p = (vUv - vec2(0.5, 0.44)) * asp;
    float h = hash(floor(gl_FragCoord.xy / 3.0));
    float ang = atan(p.y, p.x);
    float e = length(p * vec2(1.0 / asp.x, 1.0)) * 1.7 + h * 0.22 + 0.05 * sin(ang * 11.0 + h * 1.5) + 0.03 * sin(ang * 23.0);
    float f = step(1.12 - uFrost * 0.62, e);
    col = mix(col, mix(vec3(0.62, 0.8, 1.0), vec3(1.0), step(0.55, h)), f * 0.92);
  }
  gl_FragColor = linearToOutputTexel(vec4(col, 1.0));
  gl_FragColor.rgb = floor(gl_FragColor.rgb * 31.0 + bayer4(gl_FragCoord.xy)) / 31.0;
}`;

export class Pipeline {
  constructor(renderer) {
    this.r = renderer;
    const float = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
    this.rt = new THREE.WebGLRenderTarget(4, 4, {
      type: float ? THREE.HalfFloatType : THREE.UnsignedByteType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthTexture: new THREE.DepthTexture(4, 4),
    });
    this.uni = {
      tColor: { value: this.rt.texture },
      tDepth: { value: this.rt.depthTexture },
      uPx: { value: new THREE.Vector2() },
      uInk: { value: new THREE.Color(0x0c1030) },
      uNear: { value: 0.3 },
      ...POST,
    };
    const mat = new THREE.ShaderMaterial({ uniforms: this.uni, vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false });
    this.scene = new THREE.Scene();
    this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }

  setSize(w, h) {
    this.rt.setSize(w, h);
    this.uni.uPx.value.set(1 / w, 1 / h);
  }

  // a ring through the frame from a point of the world
  wave(pos, camera, strength = 1) {
    const v = pos.clone().project(camera);
    POST.uWave.value.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5, uTime.value, strength);
  }

  render(scene, camera) {
    uTime.value = performance.now() / 1000;
    this.uni.uNear.value = camera.near;
    this.r.setRenderTarget(this.rt);
    this.r.render(scene, camera);
    this.r.setRenderTarget(null);
    this.r.render(this.scene, this.cam);
  }
}
