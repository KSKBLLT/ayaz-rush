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

export const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap, ...opts });

// Alpha is free in an opaque frame, so it marks what gets an outline:
// props and the rider write 1, snow and sky write 0.
export function noInk(mat) {
  mat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n  gl_FragColor.a = 0.0;');
  };
  return mat;
}

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const FRAG = `
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uPx;
uniform vec3 uInk;
uniform float uNear;
varying vec2 vUv;
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer4(vec2 a){ return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float D(float x, float y){ return texture2D(tDepth, vUv + vec2(x, y) * uPx).r; }
float A(float x, float y){ return texture2D(tColor, vUv + vec2(x, y) * uPx).a; }
void main(){
  vec4 c = texture2D(tColor, vUv);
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

  render(scene, camera) {
    this.uni.uNear.value = camera.near;
    this.r.setRenderTarget(this.rt);
    this.r.render(scene, camera);
    this.r.setRenderTarget(null);
    this.r.render(this.scene, this.cam);
  }
}
