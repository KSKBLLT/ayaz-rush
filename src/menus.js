import { BOARDS, MODE_IDS } from './config.js';
import { LANGS, setLang, t } from './i18n.js';
import { TRACKS } from './music.js';
import { Menu, el } from './hud.js';
import { fmt } from './util.js';

const $ = (id) => document.getElementById(id);
const LANG_NAME = { ru: 'Русский', kk: 'Қазақша', en: 'English' };
const cyc = (n, i, d) => (i + d + n) % n;

// Title, pause and result menus. The title has no separate shop screen:
// boards are tried on the rider standing in the scene.
export function setupMenus(g) {
  const { save, audio, music, rider } = g;
  const D = save.data;
  const sfx = (n) => audio.sfx(n);
  const title = new Menu($('menu'), sfx);
  const pause = new Menu($('pmenu'), sfx);
  const result = new Menu($('rmenu'), sfx);
  let showRec = false;
  let note = '';
  let bi = Math.max(0, BOARDS.findIndex((b) => b.id === D.board));
  const owned = () => D.boards.includes(BOARDS[bi].id);

  const setMode = (d) => {
    D.mode = MODE_IDS[cyc(MODE_IDS.length, MODE_IDS.indexOf(D.mode), d)];
    save.write();
    g.enterTitle(D.mode);
  };
  const setTrack = (d) => {
    D.track = cyc(TRACKS.length, D.track, d);
    save.write();
    music.start(D.track);
  };
  const setBoard = (d) => {
    bi = cyc(BOARDS.length, bi, d);
    note = '';
    rider.setBoard(BOARDS[bi]);
    if (owned()) {
      D.board = BOARDS[bi].id;
      save.write();
    }
  };
  const buyBoard = () => {
    const b = BOARDS[bi];
    if (owned()) return;
    if (D.cookies < b.price) {
      note = t('poor');
      return sfx('deny');
    }
    D.cookies -= b.price;
    D.boards.push(b.id);
    D.board = b.id;
    save.write();
    sfx('buy');
  };
  const setL = (d) => {
    D.lang = LANGS[cyc(LANGS.length, LANGS.indexOf(D.lang), d)];
    save.write();
    setLang(D.lang);
  };
  const play = () => {
    bi = Math.max(0, BOARDS.findIndex((b) => b.id === D.board));
    rider.setBoard(g.board());
    g.start(D.mode);
  };

  title.set([
    { main: true, label: () => t('play'), enter: play },
    { label: () => t('mode'), value: () => t('m_' + D.mode), left: () => setMode(-1), right: () => setMode(1), enter: play },
    { label: () => t('music'), value: () => TRACKS[D.track].name, left: () => setTrack(-1), right: () => setTrack(1) },
    {
      label: () => t('board'),
      value: () => t('b_' + BOARDS[bi].id) + (owned() ? '' : ' · ' + BOARDS[bi].price),
      icon: () => (owned() ? null : 'i-cookie'),
      left: () => setBoard(-1), right: () => setBoard(1), enter: buyBoard,
      tap: () => (owned() ? setBoard(1) : buyBoard()),
    },
    { label: () => t('records'), enter: () => (showRec = !showRec) },
    { label: () => t('lang'), value: () => LANG_NAME[D.lang], left: () => setL(-1), right: () => setL(1) },
  ]);
  title.onRender = () => {
    $('t-sub').textContent = t('sub');
    $('t-cookies').textContent = fmt(D.cookies);
    const boardRow = title.sel === 3;
    $('t-desc').textContent = boardRow ? note || t('bd_' + BOARDS[bi].id) + (owned() ? '' : ' ' + t('buy') + ': Enter.') : t('d_' + D.mode);
    const rec = $('t-records');
    rec.hidden = !showRec;
    if (showRec) {
      const list = D.scores[D.mode];
      rec.replaceChildren(
        ...(list.length
          ? list.map((s, i) => el('li', '', null, [el('span', '', `${i + 1}. ${s.rank}`), el('span', '', fmt(s.score)), el('span', '', s.date)]))
          : [el('li', '', t('none'))])
      );
    }
  };

  const toTitle = () => {
    rider.setBoard(g.board());
    g.enterTitle(D.mode);
  };
  const pauseItems = () => {
    const items = [
      { main: true, label: () => t('resume'), enter: () => g.togglePause() },
      { label: () => t('restart'), enter: () => g.start(g.modeId) },
      { label: () => t('music'), value: () => TRACKS[D.track].name, left: () => setTrack(-1), right: () => setTrack(1) },
    ];
    if (g.modeId === 'free') {
      items.push({
        label: () => t('endrun'),
        enter: () => {
          g.togglePause();
          g.finishRun('user');
        },
      });
    }
    items.push({ label: () => t('tomenu'), enter: toTitle });
    return items;
  };

  g.onState = (s) => {
    $('title').hidden = s !== 'title';
    $('pause').hidden = s !== 'pause';
    $('result').hidden = s !== 'result';
    title.active = s === 'title';
    pause.active = s === 'pause';
    result.active = s === 'result';
    if (s === 'title') title.render();
    if (s === 'pause') {
      $('p-title').textContent = t('paused');
      pause.set(pauseItems());
    }
    if (s === 'result') {
      result.set([
        { main: true, label: () => t('again'), enter: () => g.start(g.modeId) },
        { label: () => t('next'), enter: toTitle },
      ]);
    }
  };

  $('b-pause').addEventListener('click', () => {
    sfx('ui');
    g.togglePause();
  });
  return { title, nextTrack: () => setTrack(1) };
}
