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
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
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
// clean square. It also keeps laptops without a GPU far above 30 fps.
const LINES = Number(new URLSearchParams(location.search).get('lines')) || 300;
function resize() {
  const w = innerWidth;
  const h = innerHeight;
  const dpr = Math.min(devicePixelRatio || 1, 3);
  const px = Math.max(1, Math.round((Math.min(w, h) * dpr) / LINES));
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

// browsers allow sound only after a gesture
const unlock = () => {
  audio.init();
  if (!music.timer) {
    music.start(save.data.track);
    music.setMode(game.state === 'title' || game.state === 'result', false);
  }
};
addEventListener('pointerdown', unlock);
addEventListener('keydown', unlock);
addEventListener('keydown', (e) => e.code === 'KeyM' && game.state !== 'title' && menus.nextTrack());
document.addEventListener('visibilitychange', () => document.hidden && game.state === 'play' && game.togglePause());

const q = new URLSearchParams(location.search);
game.auto = q.has('auto');
const fast = Number(q.get('fast')) || 1;

rider.setBoard(game.board());
game.enterTitle(save.data.mode);

// The first frame's timestamp can be earlier than any clock read here, so the
// step is taken between frames only and kept inside sane bounds.
let last = 0;
function frame(now) {
  const dt = last ? Math.min(0.05, Math.max(0.001, (now - last) / 1000)) : 0.016;
  last = now;
  for (let i = 0; i < fast; i++) game.update(dt);
  pipeline.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.__game = game; // handle for tests and the console
game.renderer = renderer;
