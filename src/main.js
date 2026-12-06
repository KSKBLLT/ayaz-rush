import * as THREE from 'three';
import { FX, Trail } from './fx.js';
import { Sky } from './sky.js';
import { Pipeline } from './post.js';
import { World } from './world.js';
import { Rider } from './rider.js';
import { AudioEngine } from './audio.js';
import { Music } from './music.js';
import { Hud } from './hud.js';
import { Input } from './input.js';
import { Save } from './save.js';
import { Game } from './game.js';
import { setupMenus } from './menus.js';
import { setLang } from './i18n.js';

const canvas = document.getElementById('c');
// Without WebGL there is no game: say so on the page instead of a black screen.
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
} catch (err) {
  const m = document.createElement('p');
  m.id = 'nogl';
  m.textContent = 'Браузер не дал WebGL: включите аппаратное ускорение или откройте игру в Chrome. · Браузер WebGL бермеді. · This browser gave no WebGL: turn on hardware acceleration or open the game in Chrome.';
  document.body.append(m);
  throw err;
}
// Served from a site, the page can be installed to the home screen. From
// the disk a manifest only fails to load, so it is added for http(s) alone.
if (location.protocol.startsWith('http')) {
  const l = document.createElement('link');
  l.rel = 'manifest';
  l.href = 'assets/icon/manifest.webmanifest';
  document.head.append(l);
}
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.BasicShadowMap; // hard edges, one tap
const pipeline = new Pipeline(renderer);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, 1, 0.3, 1700);

const save = new Save();
setLang(save.data.lang);
const fx = new FX(scene);
const sky = new Sky(scene);
const world = new World(scene, fx);
const rider = new Rider(world.matLit, world.matGlow);
scene.add(rider.root, rider.shadow);
const trail = new Trail(scene);
const audio = new AudioEngine();
const music = new Music(audio);
const hud = new Hud();
const input = new Input(canvas, document.getElementById('stick'));
const game = new Game({ scene, camera, world, sky, fx, rider, trail, audio, music, hud, input, save });
const menus = setupMenus(game);

// The picture is drawn about LINES pixels across the short side and stretched
// to the window by a whole number of screen pixels, so every game pixel is a
// clean square. BUDGET caps the pixels drawn per frame, which keeps phones and
// laptops without a GPU far above 30 fps.
let lines = Number(new URLSearchParams(location.search).get('lines')) || 480;
const BUDGET = 620000;
function resize() {
  const w = innerWidth;
  const h = innerHeight;
  const dpr = Math.min(devicePixelRatio || 1, 3);
  let px = Math.max(1, Math.round((Math.min(w, h) * dpr) / lines));
  while ((w * dpr * h * dpr) / (px * px) > BUDGET) px++;
  const iw = Math.ceil((w * dpr) / px);
  const ih = Math.ceil((h * dpr) / px);
  renderer.setPixelRatio(1);
  renderer.setSize(iw, ih, false);
  pipeline.setSize(iw, ih);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  game.viewH = ih;
}
addEventListener('resize', resize);
resize();

// Browsers allow sound only inside a gesture. For a finger that is the lift
// (touchend, pointerup), not the touch: Safari ignores a sound started on
// touchstart or pointerdown. Every kind is listened to, before the game sees it.
const unlock = () => {
  audio.init();
  if (!music.timer) {
    music.start(save.data.track);
    music.setMode(game.state === 'title' || game.state === 'result', false);
  }
};
for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(ev, unlock, { capture: true, passive: true });
addEventListener('keydown', (e) => e.code === 'KeyM' && game.state !== 'title' && menus.nextTrack());
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.state === 'play') game.togglePause();
  audio.sleep(document.hidden);
});

// iOS ignores user-scalable=no: a pinch or a double tap would zoom the page
for (const ev of ['gesturestart', 'dblclick']) document.addEventListener(ev, (e) => e.preventDefault());
input.rampNear = () => game.state === 'play' && game.player.grounded && !!game.player.rampAhead();
input.aimNear = () => game.state === 'play' && game.aiming();

const q = new URLSearchParams(location.search);
game.auto = q.has('auto');
game.noLane = q.get('auto') === 'main'; // the autopilot keeps to the piste and leaves the forks alone
const fast = Number(q.get('fast')) || 1;

rider.setBoard(game.board());
rider.setHero(game.hero().id);
game.enterTitle(save.data.mode);

// The first frame's timestamp can be earlier than any clock read here, so the
// step is taken between frames only and kept inside sane bounds.
// A slow machine gets a coarser picture, not a slow game: when ninety frames
// in a row average under 36 a second, the frame loses a fifth of its lines.
let last = 0;
let spent = 0;
let seen = 0;
function frame(now) {
  const dt = last ? Math.min(0.05, Math.max(0.001, (now - last) / 1000)) : 0.016;
  if (last && fast === 1) {
    spent += Math.min(100, now - last);
    if (++seen === 90) {
      if (spent / seen > 1000 / 36 && lines > 260) {
        lines = Math.max(260, Math.round(lines * 0.8));
        resize();
      }
      spent = seen = 0;
    }
  }
  last = now;
  for (let i = 0; i < fast; i++) game.update(dt);
  pipeline.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.__game = game; // handle for tests and the console
game.renderer = renderer;
game.pipeline = pipeline;
game.lines = () => lines;
