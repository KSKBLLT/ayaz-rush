import { fillMailbox, renewMailbox } from './quests.js';

const KEY = 'ayaz-rush-v1';
// letters: the mailbox; done: letters fulfilled; bonus: pickups bought in the shop
const DEF = {
  v: 4, cookies: 0, boards: ['classic'], board: 'classic', hero: 'ayaz', lang: 'ru', track: 0, mode: 'delivery',
  scores: { delivery: [], free: [], trick: [] }, letters: [], done: 0, mail: 0, runs: 0, bonus: ['milk'],
};

// localStorage can be blocked in an embedded frame; then the save lives in memory.
export class Save {
  constructor() {
    this.data = structuredClone(DEF);
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const old = JSON.parse(raw);
        this.data = { ...this.data, ...old, v: DEF.v };
        // v4 put the dombra track first and brought letters that change the
        // course: an older save starts on that track with two of those letters
        if (!(old.v >= 4)) {
          this.data.track = 0;
          renewMailbox(this.data);
        }
      }
      // saves from the first build counted mandarins
      if (this.data.mand) this.data.cookies += this.data.mand;
      delete this.data.mand;
    } catch {}
    fillMailbox(this.data);
  }
  write() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.data));
    } catch {}
  }
  // returns true when the score is the new best for the mode
  addScore(mode, score, rank, hero) {
    const list = this.data.scores[mode];
    const best = list.length ? list[0].score : 0;
    list.push({ score, rank, hero, date: new Date().toISOString().slice(0, 10) });
    list.sort((a, b) => b.score - a.score);
    list.length = Math.min(list.length, 5);
    this.write();
    return score > best;
  }
}
