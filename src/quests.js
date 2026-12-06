// Letters to Ayaz Ata. Each one asks for something on the piste and pays in
// cookies. Three lie in the mailbox at a time; a finished one is swapped for
// a new one in the yard between runs.

// n: the target by tier, r: the reward by tier.
// sum: counted over several runs; without it the best single run counts.
export const QUESTS = {
  tricks: { n: [15, 30, 50], r: [25, 45, 70], sum: true },
  line: { n: [3, 4, 5], r: [30, 60, 100] }, // different tricks in one flight
  cookies: { n: [50, 100, 160], r: [20, 40, 60], sum: true },
  circle: { n: [1, 3, 6], r: [35, 60, 90], sum: true }, // circle tricks
  near: { n: [4, 8, 14], r: [25, 45, 70], sum: true },
  gifts: { n: [30, 60, 90], r: [25, 45, 70], sum: true },
  combo: { n: [5000, 15000, 40000], r: [30, 60, 100] },
  perfect: { n: [2, 5, 9], r: [25, 45, 70], sum: true }, // perfect launches
  grab: { n: [4, 8, 14], r: [25, 45, 70], sum: true },
  escape: { n: [1, 2, 3], r: [35, 60, 90], sum: true }, // let the avalanche close in, then get away
  clean: { n: [1, 1, 1], r: [50, 70, 90] }, // a delivery with no fall
  dist: { n: [2500, 4500, 7000], r: [30, 60, 100] }, // metres in one free ride
  arches: { n: [30, 45, 60], r: [30, 60, 100] }, // arches in one run
  // These change the course. A find_* letter puts the lost thing on the
  // piste; the other four bring their mini-game to the first fork.
  find_hat: { n: [1, 1, 1], r: [40, 55, 70] },
  find_mitten: { n: [1, 1, 1], r: [40, 55, 70] },
  asyk: { n: [5, 10, 14], r: [35, 60, 90], sum: true }, // asyks knocked over
  ring: { n: [2, 4, 6], r: [35, 60, 90], sum: true }, // shanyraks flown through
  baige: { n: [1, 2, 3], r: [40, 65, 95], sum: true }, // sleigh races won
  mergen: { n: [4, 8, 14], r: [35, 60, 90], sum: true }, // targets of the range knocked down
};
// the first three show what a letter can do; after that the order is drawn
const FIRST = ['find_hat', 'asyk', 'line'];
const POOL = Object.keys(QUESTS);
const isFind = (q) => q.startsWith('find_');

// name in Cyrillic, name in Latin, age, town key
export const WHO = [
  ['Айсұлу', 'Aisulu', 7, 'krg'], ['Данияр', 'Daniyar', 9, 'tmt'], ['Мадина', 'Madina', 6, 'ala'], ['Арман', 'Arman', 10, 'brb'],
  ['Аружан', 'Aruzhan', 8, 'ast'], ['Тимур', 'Timur', 11, 'shm'], ['Сая', 'Saya', 5, 'blk'], ['Ержан', 'Yerzhan', 12, 'zhz'],
  ['Томирис', 'Tomiris', 9, 'krg'], ['Алихан', 'Alikhan', 7, 'srn'], ['Дана', 'Dana', 10, 'akt'], ['Нұрлан', 'Nurlan', 8, 'sem'],
];

const tier = (D) => Math.min(2, Math.floor(D.done / 3));

export function newLetter(D) {
  D.mail = (D.mail || 0) + 1;
  const who = (D.mail * 5 + 3) % WHO.length;
  const k = tier(D);
  // every fourth envelope is a parcel: cookies and no task
  if (D.mail % 4 === 0) return { q: 'parcel', n: 0, r: 12 + k * 8, who, p: 0, open: false };
  const have = D.letters.map((l) => l.q);
  // one lost thing at a time: the piste holds only one
  const left = POOL.filter((q) => !have.includes(q) && !(isFind(q) && have.some(isFind)));
  const q = D.mail <= FIRST.length ? FIRST[D.mail - 1] : left[Math.floor(Math.random() * left.length)];
  return { q, n: QUESTS[q].n[k], r: QUESTS[q].r[k], who, p: 0, open: D.mail <= FIRST.length };
}

// A mailbox from before these letters existed: what is ready to collect
// stays, and the first new letters take the other places.
export function renewMailbox(D) {
  D.letters = (D.letters || []).filter(isDone).slice(0, 1);
  const k = tier(D);
  for (const q of FIRST.slice(0, 2)) D.letters.push({ q, n: QUESTS[q].n[k], r: QUESTS[q].r[k], who: (D.letters.length * 5 + 3) % WHO.length, p: 0, open: true });
}

export function fillMailbox(D) {
  D.letters ||= [];
  while (D.letters.length < 3) D.letters.push(newLetter(D));
}

// what the run in progress adds to a letter
function runValue(q, R, mode) {
  switch (q) {
    case 'tricks': return R.tricks;
    case 'line': return R.bestLine;
    case 'cookies': return R.cookiesAll;
    case 'circle': return R.circles;
    case 'near': return R.nears;
    case 'gifts': return R.gifts;
    case 'combo': return R.bestCombo;
    case 'perfect': return R.perfects;
    case 'grab': return R.grabs;
    case 'escape': return R.escapes;
    case 'clean': return mode === 'delivery' && R.win && R.crashes === 0 ? 1 : 0;
    case 'dist': return mode === 'free' ? Math.floor(R.dist) : 0;
    case 'arches': return R.arches;
    case 'asyk': return R.asyks;
    case 'ring': return R.rings;
    case 'baige': return R.baige;
    case 'mergen': return R.mergen;
  }
  if (isFind(q)) return R.found === q.slice(5) ? 1 : 0;
  return 0;
}

export function progress(l, R, mode) {
  if (l.q === 'parcel') return 0;
  const v = runValue(l.q, R, mode);
  return Math.min(l.n, QUESTS[l.q].sum ? l.p + v : Math.max(l.p, v));
}

export const isDone = (l) => l.q === 'parcel' || l.p >= l.n;

// after a run: write the progress down. Returns the letters it finished.
export function commit(D, R, mode) {
  const out = [];
  for (const l of D.letters) {
    if (isDone(l)) continue;
    l.p = progress(l, R, mode);
    if (isDone(l)) out.push(l);
  }
  return out;
}

export function claim(D, i) {
  const l = D.letters[i];
  if (!l || !isDone(l)) return 0;
  D.cookies += l.r;
  if (l.q !== 'parcel') D.done++;
  D.letters.splice(i, 1);
  fillMailbox(D);
  return l.r;
}
