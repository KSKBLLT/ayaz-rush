const KEY = 'ayaz-rush-v1';
const DEF = { v: 2, cookies: 0, boards: ['classic'], board: 'classic', lang: 'ru', track: 0, mode: 'delivery', scores: { delivery: [], free: [], trick: [] } };

// localStorage can be blocked in an embedded frame; then the save lives in memory.
export class Save {
  constructor() {
    this.data = structuredClone(DEF);
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const old = JSON.parse(raw);
        this.data = { ...this.data, ...old, v: DEF.v };
        // the track list changed: an older save starts on the new first track
        if (old.v !== DEF.v) this.data.track = 0;
      }
      // saves from the first build counted mandarins
      if (this.data.mand) this.data.cookies += this.data.mand;
      delete this.data.mand;
    } catch {}
  }
  write() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.data));
    } catch {}
  }
  // returns true when the score is the new best for the mode
  addScore(mode, score, rank) {
    const list = this.data.scores[mode];
    const best = list.length ? list[0].score : 0;
    list.push({ score, rank, date: new Date().toISOString().slice(0, 10) });
    list.sort((a, b) => b.score - a.score);
    list.length = Math.min(list.length, 5);
    this.write();
    return score > best;
  }
}
