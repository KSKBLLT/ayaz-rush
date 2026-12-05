// Step sequencer for the radio tracks. A step is a 16th note.
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const has = (pattern, step) => pattern[step] && pattern[step] !== '.';

export const TRACKS = [
  { id: 'kui', name: 'ҚОҢЫРАУ КҮЙІ 172', bpm: 172 },
  { id: 'snow', name: 'ҚАРЛЫ ТҮС 172', bpm: 172 },
  { id: 'liquid', name: 'LIQUID ШЫМБҰЛАҚ', bpm: 174 },
  { id: 'jungle', name: 'JUNGLE АЯЗ', bpm: 170 },
  { id: 'lofi', name: 'LO-FI МЕДЕУ', bpm: 87 },
];

export class Music {
  constructor(audio) {
    this.A = audio;
    this.idx = 0;
    this.timer = null;
    this.step = 0;
    this.next = 0;
    this.swag = false;
    this.menu = true;
  }

  start(idx = this.idx) {
    this.idx = idx;
    this.step = 0;
    if (!this.A.ctx) return;
    this.next = this.A.now + 0.1;
    if (!this.timer) this.timer = setInterval(() => this.tick(), 25);
  }

  setMode(menu, swag = false) {
    this.menu = menu;
    this.swag = swag;
    this.A.setCutoff(menu ? 900 : 18000);
  }

  tick() {
    const A = this.A;
    if (!A.ctx || A.ctx.state !== 'running') return;
    const tr = TRACKS[this.idx];
    const dur = 60 / tr.bpm / 4;
    if (this.next < A.now - 0.3) this.next = A.now + 0.05; // tab was asleep
    while (this.next < A.now + 0.14) {
      const swing = this.step % 2 ? dur * (tr.id === 'lofi' ? 0.14 : tr.id === 'snow' ? 0.07 : 0) : 0;
      this[tr.id](this.step, this.next + swing, dur);
      this.next += dur;
      this.step++;
    }
  }

  // ---- instruments -------------------------------------------------------
  get out() {
    return this.A.musicIn;
  }
  kick(t, v = 1) {
    this.A.osc('sine', 165, t, 0.26, 0.95 * v, { f2: 44, glide: 0.11, attack: 0.002, dest: this.out });
    this.A.noise(t, 0.012, 0.3 * v, { type: 'highpass', f: 2500, dest: this.out });
  }
  snare(t, v = 1) {
    this.A.noise(t, 0.17, 0.5 * v, { type: 'bandpass', f: 2300, q: 0.6, dest: this.out, rev: 0.12 });
    this.A.noise(t, 0.07, 0.3 * v, { type: 'highpass', f: 6500, dest: this.out });
    this.A.osc('triangle', 225, t, 0.09, 0.42 * v, { f2: 175, dest: this.out });
  }
  hat(t, v = 1, open = false) {
    this.A.noise(t, open ? 0.16 : 0.03, 0.17 * v, { type: 'highpass', f: 8500, dest: this.out });
  }
  sub(t, midi, dur, v = 1) {
    const f = mtof(midi);
    this.A.osc('sine', f, t, dur, 0.5 * v, { attack: 0.01, sus: 0.8, dest: this.out });
    this.A.osc('triangle', f * 2, t, dur * 0.8, 0.1 * v, { attack: 0.01, sus: 0.6, dest: this.out });
  }
  reese(t, midi, dur, v = 1) {
    const C = this.A.ctx;
    const f = mtof(midi);
    const lp = C.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 5;
    lp.frequency.setValueAtTime(260, t);
    lp.frequency.linearRampToValueAtTime(950, t + dur * 0.6);
    lp.frequency.linearRampToValueAtTime(300, t + dur);
    lp.connect(this.out);
    for (const d of [-16, 16]) this.A.osc('sawtooth', f, t, dur, 0.2 * v, { detune: d, attack: 0.015, sus: 0.85, dest: lp });
    this.A.osc('sine', f, t, dur, 0.34 * v, { attack: 0.01, sus: 0.85, dest: this.out });
  }
  pad(t, notes, dur, v = 1) {
    const C = this.A.ctx;
    const lp = C.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1500;
    lp.connect(this.out);
    const send = C.createGain();
    send.gain.value = 0.5;
    lp.connect(send);
    send.connect(this.A.rev);
    for (const n of notes) for (const d of [-7, 7]) this.A.osc('sawtooth', mtof(n), t, dur, 0.028 * v, { detune: d, attack: dur * 0.2, sus: 0.7, dest: lp });
  }
  keys(t, notes, dur, v = 1) {
    for (const n of notes) {
      this.A.osc('sine', mtof(n), t, dur, 0.085 * v, { attack: 0.008, dest: this.out, rev: 0.25 });
      this.A.osc('triangle', mtof(n) * 2, t, dur * 0.4, 0.02 * v, { dest: this.out });
    }
  }
  bell(t, midi, v = 1) {
    this.A.bell(t, midi, 0.1 * v, 0.6, this.out);
    this.A.osc('sine', mtof(midi), t, 0.3, 0.05 * v, { dest: this.A.dly });
  }
  // two strings a fourth apart, struck one after the other like a dombyra
  pluck(t, midi, v = 1) {
    const C = this.A.ctx;
    for (const [n, off, g] of [[midi, 0, 1], [midi - 5, 0.022, 0.55]]) {
      const lp = C.createBiquadFilter();
      lp.type = 'lowpass';
      lp.Q.value = 2;
      lp.frequency.setValueAtTime(4200, t + off);
      lp.frequency.exponentialRampToValueAtTime(500, t + off + 0.13);
      lp.connect(this.out);
      const send = C.createGain();
      send.gain.value = 0.25;
      lp.connect(send);
      send.connect(this.A.dly);
      this.A.osc('sawtooth', mtof(n), t + off, 0.2, 0.15 * v * g, { attack: 0.002, dest: lp });
    }
  }
  stab(t, notes, v = 1) {
    for (const n of notes) this.A.osc('sawtooth', mtof(n), t, 0.16, 0.05 * v, { attack: 0.003, dest: this.out, dly: 0.5, rev: 0.3 });
  }
  crash(t) {
    this.A.noise(t, 1.3, 0.2, { type: 'highpass', f: 5200, dest: this.out, rev: 0.4 });
  }
  jingle(t, v) {
    this.A.jingle(t, v, this.out);
  }

  // One bus for the break. A stepped curve crushes it to a few bits, the way
  // a nineties sampler did, and a low-pass takes the fizz off the top.
  get breakBus() {
    if (this._break) return this._break;
    const C = this.A.ctx;
    const ws = C.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) curve[i] = Math.round(Math.tanh(((i / 1023) * 2 - 1) * 2.2) * 20) / 20;
    ws.curve = curve;
    const lp = C.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 7600;
    const g = C.createGain();
    g.gain.value = 0.5;
    const room = C.createGain();
    room.gain.value = 0.1;
    ws.connect(lp);
    lp.connect(g);
    g.connect(this.out);
    lp.connect(room);
    room.connect(this.A.rev);
    return (this._break = ws);
  }
  // amen-style hits: a short dry kick, a woody snare, a ride
  bkick(t, v = 1) {
    this.A.osc('sine', 150, t, 0.2, 0.9 * v, { f2: 48, glide: 0.09, attack: 0.002, dest: this.breakBus });
    this.A.noise(t, 0.01, 0.25 * v, { type: 'highpass', f: 2000, dest: this.breakBus });
  }
  bsnare(t, v = 1) {
    this.A.noise(t, 0.13, 0.5 * v, { type: 'bandpass', f: 1900, q: 0.8, dest: this.breakBus });
    this.A.noise(t, 0.08, 0.28 * v, { type: 'highpass', f: 5200, dest: this.breakBus });
    this.A.osc('triangle', 196, t, 0.08, 0.5 * v, { f2: 158, dest: this.breakBus });
  }
  ride(t, v = 1) {
    this.A.noise(t, 0.22, 0.1 * v, { type: 'bandpass', f: 6200, q: 2.5, dest: this.breakBus });
    this.A.osc('square', 5400, t, 0.12, 0.012 * v, { dest: this.breakBus });
  }
  // a soft voice that slides in from the note before it
  lead(t, midi, from, dur, v = 1) {
    this.A.osc('triangle', mtof(from), t, dur, 0.1 * v, { f2: mtof(midi), glide: 0.07, attack: 0.02, sus: 0.7, dest: this.out, dly: 0.45, rev: 0.5 });
    this.A.osc('sine', mtof(midi) * 2, t + 0.04, dur * 0.6, 0.018 * v, { attack: 0.03, dest: this.out, rev: 0.5 });
  }

  // A dombyra string: a click of noise goes round a delay line one period
  // long and is softened on every pass (Karplus-Strong). Each pitch is
  // rendered once; an upstroke gets its own, brighter click.
  string(midi, up) {
    const key = midi * 2 + (up ? 1 : 0);
    if (!this._str) this._str = new Map();
    if (this._str.has(key)) return this._str.get(key);
    const C = this.A.ctx;
    const n = Math.round(C.sampleRate / mtof(midi) + 0.5);
    const buf = C.createBuffer(1, Math.floor(C.sampleRate * 0.6), C.sampleRate);
    const d = buf.getChannelData(0);
    let seed = key * 7919 + 1;
    for (let i = 0; i < n; i++) {
      seed = (seed * 16807) % 2147483647;
      d[i] = seed / 1073741823.5 - 1;
    }
    for (let pass = up ? 1 : 3; pass > 0; pass--) for (let i = n - 1; i > 0; i--) d[i] = (d[i] + d[i - 1]) / 2;
    for (let i = n; i < d.length; i++) d[i] = 0.494 * (d[i - n] + d[i - n + 1]);
    const tail = Math.floor(d.length * 0.25);
    for (let i = 0; i < tail; i++) d[d.length - 1 - i] *= i / tail;
    // the averaging takes half a sample off the period: the rate puts the pitch back
    const str = { buf, rate: (mtof(midi) * (n - 0.5)) / C.sampleRate };
    this._str.set(key, str);
    return str;
  }
  get dombyraBus() {
    if (this._dom) return this._dom;
    const C = this.A.ctx;
    const body = C.createBiquadFilter(); // the wooden belly
    body.type = 'peaking';
    body.frequency.value = 360;
    body.Q.value = 1.1;
    body.gain.value = 6;
    const lp = C.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 4600;
    const room = C.createGain();
    room.gain.value = 0.14;
    body.connect(lp);
    lp.connect(this.out);
    lp.connect(room);
    room.connect(this.A.rev);
    return (this._dom = body);
  }
  // One stroke across both strings. Down meets the low string first; up
  // meets the high one and is lighter. A new stroke stops the last one, as
  // a finger does on a real string.
  strum(t, hi, lo, v = 1, up = false) {
    const C = this.A.ctx;
    for (const g of this._ring || []) g.gain.setTargetAtTime(0, t, 0.006);
    this._ring = [];
    for (const [midi, off, lvl] of up ? [[hi, 0, 0.8], [lo, 0.011, 0.3]] : [[lo, 0, 0.55], [hi, 0.013, 1]]) {
      if (!midi) continue;
      const str = this.string(midi, up);
      const src = C.createBufferSource();
      src.buffer = str.buf;
      src.playbackRate.value = str.rate;
      const g = C.createGain();
      g.gain.value = 0.5 * v * lvl;
      src.connect(g);
      g.connect(this.dombyraBus);
      src.start(t + off);
      this._ring.push(g);
    }
    if (!up) this.A.noise(t, 0.012, 0.05 * v, { type: 'bandpass', f: 1700, q: 1, dest: this.dombyraBus }); // nails on the soundboard
  }

  // ---- tracks ------------------------------------------------------------
  // «Jingle Bells» (J. Pierpont, 1857, public domain) played the way a kui
  // is: the tune on the upper string of a dombyra, a drone on the lower one
  // and a galloping strum that never stops. Chorus, then verse; a bar of the
  // tune takes two bars of the break, and each letter is an eighth note.
  kui(step, t, dur) {
    const TUNE = [
      'b.b.b...', 'b.b.b...', 'b.d.g..a', 'b.......', 'c.c.c..c', 'c.b.b.bb', 'b.a.a.b.', 'a...d...',
      'b.b.b...', 'b.b.b...', 'b.d.g..a', 'b.......', 'c.c.c..c', 'c.b.b.bb', 'd.d.c.a.', 'g.......',
      'D.b.a.g.', 'D.....DD', 'D.b.a.g.', 'E.....E.', 'E.c.b.a.', 'F.......', 'd.d.c.a.', 'b.......',
      'D.b.a.g.', 'D.......', 'D.b.a.g.', 'E.....E.', 'E.c.b.a.', 'd.d.d.d.', 'e.d.c.a.', 'g...d...',
    ];
    const CHORD = 'GGGGCGADGGGGCGDGGGGCCDDGGGGCCDDG';
    const NOTE = { D: 50, E: 52, F: 54, g: 55, a: 57, b: 59, c: 60, d: 62, e: 64 };
    // bass, drone string, pad
    const HARM = { G: [43, 50, [55, 59, 62]], C: [36, 52, [55, 60, 64]], D: [38, 50, [54, 57, 62]], A: [33, 52, [57, 61, 64]] };
    const pos = step % (TUNE.length * 32);
    const mb = Math.floor(pos / 32);
    const s = step % 16;
    const bar = Math.floor(step / 16);
    const quiet = this.menu ? 0.5 : 1;
    const [bass, drone, chord] = HARM[CHORD[mb]];

    const fill = bar % 4 === 3;
    if (has(fill ? 'x.....x...x.....' : 'x.........x.....', s)) this.bkick(t, quiet);
    const sn = (fill ? '....x..o.o..x.oo' : '....x.......x...')[s];
    if (sn !== '.') this.bsnare(t, quiet * (sn === 'x' ? 1 : 0.34));
    if (s % 2 === 0) this.ride(t, quiet * (s % 4 === 0 ? 0.8 : 0.45));
    if (s % 4 === 0) this.jingle(t, 0.12);
    else if (s % 4 === 2) this.jingle(t, 0.06);
    if (s === 0) this.sub(t, bass, dur * 6);
    if (s === 10) this.sub(t, bass + (bar % 2 ? 7 : 0), dur * 4, 0.8);
    if (pos % 32 === 0) this.pad(t, chord, dur * 32, 0.5);

    // the gallop: a full downstroke on the beat, then a light down and an up
    let e = Math.floor((pos % 32) / 4);
    const q = pos % 4;
    const fresh = TUNE[mb][e] !== '.' && q === 0;
    while (TUNE[mb][e] === '.') e--;
    const note = NOTE[TUNE[mb][e]];
    if (q === 0) this.strum(t, note, drone, fresh ? 1 : 0.5);
    else if (q === 2) this.strum(t, note, 0, 0.36);
    else if (q === 3) this.strum(t, note, drone, 0.42, true);
    if (this.swag) {
      if (fresh) this.bell(t, note + 24, 0.7);
      if (pos % 64 === 0) this.crash(t);
      if (s % 2) this.hat(t, 0.3);
    }
  }

  // Atmospheric jungle: a chopped break under slow wide chords, glass bells
  // and a soft lead. Sixteen bars; the lead enters in the second eight.
  snow(step, t, dur) {
    const cyc = Math.floor(step / 16) % 16;
    const bar = cyc % 8;
    const s = step % 16;
    const quiet = this.menu ? 0.5 : 1;
    const KICK = ['x.x.......xx....', 'x.x.......x.....', 'x..x..x...x.....', 'x.x.....x.......'];
    const SNARE = ['....x..o.o..x..o', '....x..o.o....x.', '....x.o..o..x.oo', '....x..ox.x.xorr'];
    const p = [0, 1, 0, 2, 0, 1, 2, 3][bar];
    if (has(KICK[p], s)) this.bkick(t, quiet);
    const sn = SNARE[p][s];
    if (sn === 'x') this.bsnare(t, quiet);
    else if (sn === 'o') this.bsnare(t, quiet * 0.34);
    else if (sn === 'r') {
      this.bsnare(t, quiet * 0.5);
      this.bsnare(t + dur / 2, quiet * 0.42);
    }
    if (s % 2 === 0) this.ride(t, quiet * (s % 4 === 0 ? 1 : 0.6));
    else this.hat(t, 0.16);
    if (s === 6 && bar % 2) this.hat(t, 0.7, true);
    if (s % 8 === 4) this.jingle(t, 0.07);

    // Gbmaj9, Ab add9, Bbm9, Fm7: two bars each
    const CH = [[54, 58, 61, 65, 68], [56, 60, 63, 70, 72], [58, 61, 65, 68, 72], [53, 56, 60, 63, 67]];
    const ROOT = [42, 44, 46, 41];
    const c = Math.floor(bar / 2);
    if (s === 0 && bar % 2 === 0) {
      this.pad(t, CH[c], dur * 32, 1.15);
      for (const n of CH[c].slice(3)) this.A.osc('sine', mtof(n + 12), t, dur * 30, 0.022, { attack: dur * 10, sus: 0.6, dest: this.out, rev: 0.7 });
    }
    if (s === 0) this.sub(t, ROOT[c], dur * 5);
    if (s === 6) this.sub(t, ROOT[c], dur * 3, 0.8);
    if (s === 10) this.sub(t, ROOT[c] + (bar % 2 ? 7 : 12), dur * 4, 0.7);

    const ARP = [0, -1, 2, 4, -1, 1, -1, 3, 0, -1, 4, 2, -1, 3, 1, -1];
    if (ARP[s] >= 0) this.bell(t, CH[c][ARP[s]] + 12, s % 4 === 0 ? 0.8 : 0.5);

    const MEL = [
      { 0: 77, 6: 75, 10: 73 }, { 0: 68, 8: 70, 12: 73 },
      { 0: 75, 6: 72, 10: 70 }, { 0: 68, 6: 63, 12: 68, 14: 70 },
      { 0: 73, 4: 77, 8: 80, 14: 77 }, { 0: 75, 6: 73, 10: 72, 12: 68 },
      { 0: 75, 6: 72, 10: 68 }, { 0: 67, 4: 68, 8: 72, 12: 75 },
    ];
    if (MEL[bar][s] && (cyc >= 8 || this.swag)) {
      this.lead(t, MEL[bar][s], this.lastLead || MEL[bar][s], dur * 5, 1);
      this.lastLead = MEL[bar][s];
    }
    if (this.swag) {
      if (ARP[s] >= 0) this.bell(t, CH[c][ARP[s]] + 24, 0.35);
      if (s === 0 && bar % 2 === 0) this.crash(t);
      if (s % 2) this.hat(t, 0.3);
    }
  }

  liquid(step, t, dur) {
    const bar = Math.floor(step / 16) % 8;
    const s = step % 16;
    const quiet = this.menu ? 0.55 : 1;
    const fill = bar % 4 === 3;
    const K = fill ? 'x......x..x.....' : 'x.........x.....';
    const S = fill ? '....x.......x..o' : '....x.......x...';
    if (has(K, s)) this.kick(t, quiet);
    if (has(S, s)) this.snare(t, S[s] === 'o' ? 0.4 : quiet);
    this.hat(t, s % 2 ? 0.3 : 0.8, s === 14 && bar % 2 === 1);
    if (s % 4 === 0) this.jingle(t, 0.1);
    const CH = [[50, 53, 57, 60, 64], [46, 50, 53, 57, 60], [53, 57, 60, 64, 67], [48, 52, 55, 57, 62]];
    const ROOT = [38, 34, 41, 36];
    const c = Math.floor(bar / 2);
    if (s === 0 && bar % 2 === 0) this.pad(t, CH[c], dur * 32, 1);
    if (s === 0) this.sub(t, ROOT[c], dur * 5);
    if (s === 6) this.sub(t, ROOT[c], dur * 3, 0.8);
    if (s === 10) this.sub(t, ROOT[c] + (bar % 2 ? 7 : 0), dur * 5, 0.9);
    const MEL = [
      { 0: 69, 3: 72, 6: 74, 10: 69, 14: 67 }, { 2: 65, 6: 69, 12: 74 },
      { 0: 77, 3: 74, 6: 72, 10: 69, 14: 65 }, { 4: 67, 8: 69, 12: 72 },
      { 0: 69, 3: 72, 6: 76, 10: 79, 14: 76 }, { 2: 72, 6: 69, 12: 67 },
      { 0: 76, 3: 74, 6: 72, 10: 69, 14: 67 }, { 4: 64, 8: 67, 12: 69, 14: 72 },
    ];
    if (MEL[bar][s]) this.bell(t, MEL[bar][s], 1);
    if (this.swag) {
      if (s % 2 === 0) this.pluck(t, CH[c][(s / 2) % CH[c].length] + 12, 0.7);
      if (s === 0 && bar % 2 === 0) this.crash(t);
      if (s === 7 || s === 15) this.snare(t, 0.3);
    }
  }

  jungle(step, t, dur) {
    const bar = Math.floor(step / 16) % 8;
    const s = step % 16;
    const quiet = this.menu ? 0.55 : 1;
    let K = 'x.x.......xx....';
    let S = '....x..o.o..x..o';
    if (bar % 2 === 1) {
      K = 'x.x.......x.....';
      S = '....x..o.o....x.';
    }
    if (bar === 7) {
      K = 'x.x.............';
      S = '....x..o.ox.xoxx';
    }
    if (has(K, s)) this.kick(t, quiet);
    if (has(S, s)) this.snare(t, S[s] === 'o' ? 0.38 : quiet * 0.95);
    if (s % 2 === 0) this.hat(t, s % 4 === 2 ? 1 : 0.6, s % 4 === 2);
    else this.hat(t, 0.22);
    if (s % 4 === 2) this.jingle(t, 0.08);
    const BASS = [[40, 40], [40, 38], [36, 36], [38, 35]];
    const b = BASS[Math.floor(bar / 2)][bar % 2];
    if (s === 0) this.reese(t, b, dur * 7);
    if (s === 10) this.reese(t, b + (bar % 2 ? -2 : 3), dur * 5, 0.9);
    const RIFF = bar % 2 === 0 ? { 0: 64, 2: 64, 3: 67, 6: 69, 8: 71, 10: 69, 11: 67, 14: 64 } : { 0: 74, 2: 71, 3: 69, 6: 71, 8: 69, 10: 67, 12: 64, 14: 67 };
    if (RIFF[s] && (bar >= 2 || this.swag)) this.pluck(t, RIFF[s], 1);
    if (s === 0 && bar % 4 === 0) this.stab(t, bar === 0 ? [52, 55, 59, 62] : [48, 52, 55, 59], 1);
    if (s === 6 && bar % 4 === 0) this.stab(t, bar === 0 ? [52, 55, 59, 62] : [48, 52, 55, 59], 0.7);
    if (this.swag) {
      if (RIFF[s]) this.pluck(t, RIFF[s] + 12, 0.6);
      if (s === 0 && bar % 2 === 0) this.crash(t);
      this.hat(t, 0.35);
    }
  }

  lofi(step, t, dur) {
    const bar = Math.floor(step / 16) % 4;
    const s = step % 16;
    const quiet = this.menu ? 0.6 : 0.9;
    if (has('x......x..x.....', s)) this.kick(t, quiet * 0.9);
    if (has('....x.......x...', s)) this.snare(t, quiet * 0.6);
    this.hat(t, s % 2 ? 0.25 : 0.7, false);
    if (s % 4 === 0) this.jingle(t, 0.07);
    if (Math.random() < 0.25) this.A.noise(t + Math.random() * dur, 0.004, 0.05, { type: 'highpass', f: 4000, dest: this.out });
    const CH = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60, 64], [48, 52, 55, 59, 62]];
    const ROOT = [41, 40, 38, 36];
    if (s === 0) this.keys(t, CH[bar], dur * 7, 1);
    if (s === 10) this.keys(t, CH[bar], dur * 4, 0.6);
    if (s === 0) this.sub(t, ROOT[bar], dur * 6, 0.9);
    if (s === 10) this.sub(t, ROOT[bar], dur * 4, 0.7);
    const MEL = [{ 4: 76, 8: 72, 14: 69 }, { 4: 74, 8: 71 }, { 2: 69, 6: 72, 10: 76 }, { 4: 67, 8: 64, 12: 67 }];
    if (MEL[bar][s]) this.bell(t, MEL[bar][s], 1.1);
    if (this.swag && s % 2 === 0) this.pluck(t, CH[bar][(s / 2) % CH[bar].length] + 12, 0.6);
  }
}
