// All sound is synthesised in WebAudio: no sample files, no licences.
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const HAPTIC = !!navigator.vibrate && matchMedia('(pointer: coarse)').matches;
const BUZZ = { jump: 8, launch: 16, land: 12, crash: [35, 40, 35], smash: 25, arch: 7, ring: 18, knock: 12, found: [20, 30, 20], deliver: 6, near: 5, alarm: [60, 60, 60], go: 30, hit: 14 };
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

// Half a second of silence as a WAV file, made here so nothing is downloaded.
function silence() {
  const n = 4000;
  const b = new DataView(new ArrayBuffer(44 + n));
  const str = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF');
  b.setUint32(4, 36 + n, true);
  str(8, 'WAVEfmt ');
  b.setUint32(16, 16, true);
  b.setUint16(20, 1, true);
  b.setUint16(22, 1, true);
  b.setUint32(24, 8000, true);
  b.setUint32(28, 8000, true);
  b.setUint16(32, 1, true);
  b.setUint16(34, 8, true);
  str(36, 'data');
  b.setUint32(40, n, true);
  for (let i = 0; i < n; i++) b.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
}

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.streak = 0;
    this.streakT = 0;
  }

  // Called from every gesture. A phone lets sound start only inside one, and
  // iOS also has states of its own ('interrupted' after a call or a switch
  // of apps), so anything but 'running' gets another resume.
  init() {
    if (this.ctx) {
      if (this.ctx.state !== 'running' && !document.hidden) this.ctx.resume().catch(() => {});
      this.session();
      return;
    }
    const C = (this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }));
    // iOS opens the output only once a sound starts inside a gesture
    const one = C.createBufferSource();
    one.buffer = C.createBuffer(1, 1, 22050);
    one.connect(C.destination);
    one.start(0);
    if (C.state !== 'running') C.resume().catch(() => {});
    this.session();
    const gain = (v, to) => {
      const g = C.createGain();
      g.gain.value = v;
      if (to) g.connect(to);
      return g;
    };
    const comp = C.createDynamicsCompressor();
    comp.threshold.value = -12;
    comp.ratio.value = 4;
    comp.attack.value = 0.004;
    comp.release.value = 0.18;
    comp.connect(C.destination);
    this.master = gain(0.85, comp);
    this.sfxBus = gain(0.75, this.master);
    this.musicBus = gain(0.62, this.master);
    this.musicFilter = C.createBiquadFilter();
    this.musicFilter.type = 'lowpass';
    this.musicFilter.frequency.value = 800;
    this.musicFilter.connect(this.musicBus);
    this.musicIn = gain(1, this.musicFilter);

    // reverb from a generated impulse
    const len = C.sampleRate * 2.4;
    const imp = C.createBuffer(2, len, C.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = imp.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    const conv = C.createConvolver();
    conv.buffer = imp;
    conv.connect(gain(0.5, this.master));
    this.rev = gain(1, conv);

    const dl = C.createDelay(1);
    dl.delayTime.value = 0.2586;
    const fb = gain(0.36, dl);
    const lp = C.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2800;
    dl.connect(lp);
    lp.connect(fb);
    lp.connect(gain(0.45, this.musicFilter));
    this.dly = gain(1, dl);

    const nb = C.createBuffer(1, C.sampleRate * 2, C.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.noiseBuf = nb;

    // continuous ride sounds: board on snow and wind
    const loop = (type, f, q) => {
      const s = C.createBufferSource();
      s.buffer = nb;
      s.loop = true;
      const fl = C.createBiquadFilter();
      fl.type = type;
      fl.frequency.value = f;
      fl.Q.value = q;
      const g = gain(0, this.sfxBus);
      s.connect(fl);
      fl.connect(g);
      s.start();
      return { fl, g };
    };
    this.carve = loop('bandpass', 1400, 0.7);
    this.wind = loop('lowpass', 420, 0.3);
    this.roar = loop('lowpass', 150, 0.9);
  }

  // An iPhone with the ring switch on silent mutes web audio, which is how
  // a game on a phone ended up without music. Media is let through: Safari
  // 16.4+ is told so outright, older ones get a silent clip on a loop.
  session() {
    if (!IOS) return;
    if (navigator.audioSession) {
      navigator.audioSession.type = 'playback';
      return;
    }
    if (!this.tag) {
      this.tag = new Audio(silence());
      this.tag.loop = true;
      this.tag.setAttribute('playsinline', '');
    }
    if (this.tag.paused && !document.hidden) this.tag.play().catch(() => {});
  }

  // a hidden page goes quiet and gives the phone its battery back
  sleep(hidden) {
    if (!this.ctx) return;
    if (hidden) {
      this.ctx.suspend().catch(() => {});
      this.tag?.pause();
    } else this.init();
  }

  get now() {
    return this.ctx.currentTime;
  }

  osc(type, f, t, dur, peak, o = {}) {
    const C = this.ctx;
    const s = C.createOscillator();
    s.type = type;
    s.frequency.setValueAtTime(f, t);
    if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + (o.glide || dur));
    if (o.detune) s.detune.value = o.detune;
    const g = C.createGain();
    const a = o.attack ?? 0.004;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    if (o.sus) {
      // held note: flat, then a short release
      g.gain.setValueAtTime(peak, t + a + dur * o.sus);
      g.gain.linearRampToValueAtTime(0.0001, t + a + dur);
    } else g.gain.exponentialRampToValueAtTime(0.0001, t + a + dur);
    s.connect(g);
    g.connect(o.dest || this.sfxBus);
    if (o.rev) {
      const r = C.createGain();
      r.gain.value = o.rev;
      g.connect(r);
      r.connect(this.rev);
    }
    if (o.dly) {
      const r = C.createGain();
      r.gain.value = o.dly;
      g.connect(r);
      r.connect(this.dly);
    }
    s.start(t);
    s.stop(t + a + dur + 0.05);
    return s;
  }

  noise(t, dur, peak, o = {}) {
    const C = this.ctx;
    const s = C.createBufferSource();
    s.buffer = this.noiseBuf;
    s.loop = true;
    const fl = C.createBiquadFilter();
    fl.type = o.type || 'bandpass';
    fl.frequency.setValueAtTime(o.f || 1000, t);
    if (o.f2) fl.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    fl.Q.value = o.q ?? 1;
    const g = C.createGain();
    const a = o.attack ?? 0.003;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dur);
    s.connect(fl);
    fl.connect(g);
    g.connect(o.dest || this.sfxBus);
    if (o.rev) {
      const r = C.createGain();
      r.gain.value = o.rev;
      g.connect(r);
      r.connect(this.rev);
    }
    s.start(t, Math.random());
    s.stop(t + a + dur + 0.05);
  }

  bell(t, midi, v = 0.2, dur = 0.7, dest) {
    const f = mtof(midi);
    this.osc('sine', f, t, dur, v, { rev: 0.5, dest });
    this.osc('sine', f * 2.76, t, dur * 0.4, v * 0.28, { dest });
    this.osc('triangle', f * 2, t, dur * 0.6, v * 0.25, { dest });
  }

  jingle(t, v = 0.2, dest) {
    for (const f of [5200, 6700, 8100]) this.osc('square', f * (1 + Math.random() * 0.02), t, 0.07, v * 0.12, { dest });
    this.noise(t, 0.06, v, { type: 'bandpass', f: 7600, q: 3, dest });
  }

  // called every frame while riding
  ride(speedN, carve, grounded, brake) {
    if (!this.ctx) return;
    const t = this.now;
    const on = grounded ? 1 : 0;
    this.carve.g.gain.setTargetAtTime(on * (0.05 + carve * 0.2 + brake * 0.28) * Math.min(1, speedN * 2), t, 0.05);
    this.carve.fl.frequency.setTargetAtTime(900 + speedN * 1500 + carve * 900, t, 0.08);
    this.wind.g.gain.setTargetAtTime(speedN * speedN * (grounded ? 0.22 : 0.4), t, 0.15);
    this.wind.fl.frequency.setTargetAtTime(300 + speedN * 700, t, 0.2);
  }
  // the avalanche: 0 far away, 1 on the heels
  rumble(n) {
    if (!this.ctx) return;
    this.roar.g.gain.setTargetAtTime(n * n * 0.9, this.now, 0.12);
    this.roar.fl.frequency.setTargetAtTime(110 + n * 260, this.now, 0.2);
  }
  silenceRide() {
    if (!this.ctx) return;
    this.carve.g.gain.setTargetAtTime(0, this.now, 0.1);
    this.wind.g.gain.setTargetAtTime(0, this.now, 0.2);
  }

  // music goes muffled when the rider wipes out, then opens again
  duck(sec = 0.9) {
    const f = this.musicFilter.frequency;
    const t = this.now;
    const back = this.cutoff || 18000;
    f.cancelScheduledValues(t);
    f.setTargetAtTime(260, t, 0.04);
    f.setTargetAtTime(back, t + sec, 0.25);
  }
  setCutoff(hz) {
    if (!this.ctx) return;
    this.cutoff = hz;
    this.musicFilter.frequency.setTargetAtTime(hz, this.now, 0.3);
  }

  sfx(name, a = 0, b = 0) {
    // a phone also feels the big moments in the hand
    if (BUZZ[name] && HAPTIC) navigator.vibrate(BUZZ[name]);
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.now + 0.005;
    const S = SFX[name];
    if (S) S(this, t, a, b);
  }
}

const SFX = {
  ui: (A, t) => A.osc('square', 660, t, 0.07, 0.12, { f2: 990, glide: 0.05 }),
  uiMove: (A, t) => A.osc('square', 440, t, 0.04, 0.08),
  buy: (A, t) => [0, 4, 7, 12].forEach((n, i) => A.bell(t + i * 0.06, 76 + n, 0.16, 0.5)),
  deny: (A, t) => A.osc('sawtooth', 160, t, 0.18, 0.14, { f2: 90 }),
  count: (A, t) => A.osc('square', 440, t, 0.12, 0.18, { rev: 0.2 }),
  go: (A, t) => {
    A.osc('square', 880, t, 0.4, 0.2, { rev: 0.3 });
    A.osc('sawtooth', 440, t, 0.4, 0.12);
    A.noise(t, 0.5, 0.2, { type: 'highpass', f: 3000, f2: 9000 });
  },
  jump: (A, t) => {
    A.noise(t, 0.22, 0.22, { f: 500, f2: 2600, q: 1.5 });
    A.osc('sine', 170, t, 0.16, 0.25, { f2: 420 });
  },
  launch: (A, t, q) => {
    A.noise(t, 0.4, 0.3, { f: 400, f2: 4200, q: 1.2 });
    A.osc('sine', 140, t, 0.3, 0.3, { f2: 560 });
    if (q) [0, 7, 12].forEach((n, i) => A.bell(t + i * 0.05, (q === 2 ? 81 : 76) + n, 0.14, 0.5));
  },
  // each trick in the same air sounds a step higher
  trick: (A, t, n) => {
    const m = 64 + PENTA[Math.min(n, PENTA.length - 1)];
    A.osc('sawtooth', mtof(m - 12), t, 0.16, 0.13, { f2: mtof(m), glide: 0.07 });
    A.osc('square', mtof(m), t + 0.05, 0.14, 0.1, { rev: 0.3 });
    A.osc('square', mtof(m + 7), t + 0.09, 0.16, 0.08, { rev: 0.3 });
    A.noise(t, 0.12, 0.12, { type: 'highpass', f: 5000 });
  },
  // a circle trick: a rising sweep and a bright chord on top
  circle: (A, t) => {
    A.noise(t, 0.5, 0.2, { f: 500, f2: 7000, q: 1.4 });
    [0, 7, 12, 16, 19].forEach((n, i) => A.osc('square', mtof(69 + n), t + 0.1 + i * 0.05, 0.3, 0.09, { rev: 0.4 }));
    A.osc('sine', 110, t + 0.1, 0.4, 0.35, { f2: 55 });
  },
  alarm: (A, t) => [0, 1, 2].forEach((i) => A.osc('square', 520, t + i * 0.16, 0.1, 0.14, { f2: 390 })),
  quest: (A, t) => {
    [0, 5, 9, 12, 17].forEach((n, i) => A.bell(t + i * 0.07, 79 + n, 0.16, 0.7));
    A.jingle(t + 0.3, 0.25);
  },
  letter: (A, t) => {
    A.noise(t, 0.12, 0.2, { f: 2400, f2: 900, q: 2 });
    A.bell(t + 0.08, 86, 0.14, 0.4);
  },
  whoosh: (A, t) => A.noise(t, 0.3, 0.16, { f: 700, f2: 2400, q: 2 }),
  land: (A, t, big) => {
    A.osc('sine', 130, t, 0.2, 0.5, { f2: 45 });
    A.noise(t, 0.25 + big * 0.2, 0.3, { type: 'lowpass', f: 1800, f2: 400 });
  },
  clean: (A, t, n) => [0, 4, 7, 12, 16].slice(0, 2 + Math.min(3, n)).forEach((k, i) => A.bell(t + i * 0.055, 79 + k, 0.15, 0.6)),
  bank: (A, t) => {
    A.bell(t, 88, 0.2, 0.5);
    A.bell(t + 0.08, 93, 0.22, 0.8);
    A.jingle(t, 0.25);
    A.jingle(t + 0.08, 0.2);
  },
  throw: (A, t) => {
    A.noise(t, 0.2, 0.22, { f: 900, f2: 3400, q: 2 });
    A.osc('sine', 500, t, 0.14, 0.1, { f2: 900 });
  },
  deliver: (A, t, q) => {
    const notes = q === 2 ? [0, 4, 7, 12, 16] : q === 1 ? [0, 4, 7] : [0, 7];
    notes.forEach((n, i) => A.bell(t + i * 0.07, 77 + n, 0.17, 0.8));
    for (let i = 0; i < (q === 2 ? 6 : 3); i++) A.jingle(t + i * 0.085, 0.22);
  },
  miss: (A, t) => A.osc('triangle', 300, t, 0.2, 0.1, { f2: 160 }),
  cookie: (A, t) => {
    if (t - A.streakT > 0.9) A.streak = 0;
    A.streakT = t;
    const m = 76 + PENTA[A.streak % 8];
    A.streak++;
    A.osc('triangle', mtof(m), t, 0.12, 0.16, { rev: 0.15 });
    A.osc('sine', mtof(m + 12), t + 0.03, 0.1, 0.07);
  },
  near: (A, t) => {
    A.noise(t, 0.22, 0.25, { f: 3200, f2: 500, q: 2.5 });
    A.osc('square', 1200, t, 0.06, 0.05);
  },
  crash: (A, t) => {
    A.noise(t, 0.5, 0.5, { type: 'lowpass', f: 2600, f2: 200 });
    A.osc('sine', 190, t, 0.35, 0.5, { f2: 38 });
    A.osc('sawtooth', 330, t + 0.02, 0.25, 0.1, { f2: 110 });
    A.duck();
  },
  smash: (A, t) => {
    A.noise(t, 0.3, 0.4, { type: 'lowpass', f: 3000, f2: 500 });
    A.bell(t, 84, 0.12, 0.3);
  },
  power: (A, t) => [0, 4, 7, 11, 12, 16].forEach((n, i) => A.osc('square', mtof(72 + n), t + i * 0.045, 0.12, 0.09, { rev: 0.3 })),
  swag: (A, t) => {
    // riser, then an airhorn chord
    A.noise(t, 0.5, 0.25, { f: 400, f2: 8000, q: 1.2, attack: 0.4 });
    for (const [m, d] of [[69, 0], [69, 9], [73, -7], [76, 5]]) A.osc('sawtooth', mtof(m), t + 0.42, 0.55, 0.09, { f2: mtof(m) * 0.94, glide: 0.5, detune: d, rev: 0.3 });
    A.osc('sine', 110, t + 0.42, 0.5, 0.4, { f2: 50 });
  },
  zone: (A, t) => {
    A.noise(t, 0.6, 0.2, { f: 300, f2: 3000, q: 1 });
    A.osc('sine', 90, t + 0.3, 0.6, 0.4, { f2: 40 });
    A.bell(t + 0.3, 69, 0.15, 1);
  },
  tick: (A, t) => A.osc('square', 1500, t, 0.03, 0.12),
  // every arch in a row rings a step higher, then the scale starts again
  arch: (A, t, n) => {
    const m = 74 + PENTA[(n - 1) % PENTA.length];
    A.bell(t, m, 0.2, 0.5);
    A.bell(t + 0.06, m + 7, 0.12, 0.4);
    A.noise(t, 0.16, 0.14, { f: 1200, f2: 5200, q: 2 });
  },
  // a fork ahead: a short call on two strings, like a dombra picked twice
  event: (A, t) => {
    for (const [m, dt] of [[62, 0], [69, 0], [67, 0.16], [74, 0.16], [69, 0.32], [76, 0.32]]) A.osc('triangle', mtof(m), t + dt, 0.3, 0.16, { f2: mtof(m) * 0.995, rev: 0.3 });
    A.noise(t, 0.05, 0.12, { type: 'highpass', f: 3000 });
  },
  // bone on bone
  knock: (A, t, n) => {
    A.osc('square', 520 + n * 45, t, 0.05, 0.16, { f2: 260 });
    A.noise(t, 0.09, 0.3, { f: 2400, f2: 900, q: 3 });
    A.osc('sine', 150, t, 0.1, 0.3, { f2: 70 });
  },
  ring: (A, t, n) => {
    [0, 7, 12].forEach((k, i) => A.bell(t + i * 0.05, 72 + n * 2 + k, 0.2, 0.9));
    A.noise(t, 0.4, 0.2, { f: 900, f2: 6000, q: 1.2 });
  },
  found: (A, t) => {
    [0, 4, 7, 12, 16, 19].forEach((n, i) => A.bell(t + i * 0.06, 76 + n, 0.17, 0.8));
    A.jingle(t + 0.2, 0.25);
    A.jingle(t + 0.32, 0.2);
  },
  // the start of the baige: a horn and a crack of the whip
  race: (A, t) => {
    A.osc('sawtooth', 220, t, 0.5, 0.14, { f2: 233, rev: 0.3 });
    A.osc('sawtooth', 330, t, 0.5, 0.1, { f2: 349, rev: 0.3 });
    A.noise(t + 0.45, 0.08, 0.35, { type: 'highpass', f: 4000 });
  },
  fail: (A, t) => [0, -1, -3, -7].forEach((n, i) => A.osc('triangle', mtof(64 + n), t + i * 0.2, 0.35, 0.16, { rev: 0.4 })),
  win: (A, t) => {
    [0, 4, 7, 12, 7, 12, 16].forEach((n, i) => {
      A.osc('square', mtof(72 + n), t + i * 0.11, 0.2, 0.1, { rev: 0.4 });
      A.osc('sawtooth', mtof(60 + n), t + i * 0.11, 0.2, 0.06);
    });
    for (let i = 0; i < 8; i++) A.jingle(t + i * 0.11, 0.22);
  },
  firework: (A, t) => {
    A.noise(t, 0.15, 0.1, { f: 600, f2: 2400, q: 3 });
    A.osc('sine', 90, t + 0.18, 0.4, 0.35, { f2: 40 });
    A.noise(t + 0.18, 0.9, 0.3, { type: 'highpass', f: 2500, rev: 0.5 });
  },
};
