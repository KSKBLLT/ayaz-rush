import { t } from './i18n.js';
import { fmt } from './util.js';

const $ = (id) => document.getElementById(id);

// DOM is built node by node; no markup strings anywhere.
export function el(tag, cls, text, kids) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  if (kids) e.append(...kids);
  return e;
}
export function icon(id) {
  const NS = 'http://www.w3.org/2000/svg';
  const s = document.createElementNS(NS, 'svg');
  const u = document.createElementNS(NS, 'use');
  u.setAttribute('href', '#' + id);
  s.appendChild(u);
  return s;
}

// A list menu in the PS2 manner: up and down pick a row, left and right
// change its value, Enter runs it. Rows are also plain click targets.
export class Menu {
  constructor(root, sfx) {
    this.root = root;
    this.sfx = sfx;
    this.items = [];
    this.sel = 0;
    this.active = false;
    root.addEventListener('click', (e) => {
      const row = e.target.closest('[data-i]');
      if (!row || !this.active) return;
      this.sel = +row.dataset.i;
      const it = this.items[this.sel];
      const arrow = e.target.closest('[data-a]');
      if (arrow) (arrow.dataset.a === 'l' ? it.left : it.right)?.();
      else if (it.value) (it.tap || it.right)?.(); // a tap on a value row changes the value
      else it.enter?.();
      this.sfx('ui');
      this.render();
    });
    addEventListener('keydown', (e) => {
      if (!this.active || !this.items.length) return;
      const it = this.items[this.sel];
      const n = this.items.length;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') this.sel = (this.sel + n - 1) % n;
      else if (e.code === 'ArrowDown' || e.code === 'KeyS') this.sel = (this.sel + 1) % n;
      else if (e.code === 'ArrowLeft' || e.code === 'KeyA') it.left?.();
      else if (e.code === 'ArrowRight' || e.code === 'KeyD') it.right?.();
      else if (e.code === 'Enter' || e.code === 'Space') (it.enter || it.right)?.();
      else return;
      e.preventDefault();
      this.sfx(e.code === 'Enter' || e.code === 'Space' ? 'ui' : 'uiMove');
      this.render();
    });
  }
  set(items, sel = 0) {
    this.items = items;
    this.sel = sel;
    this.render();
  }
  render() {
    const rows = this.items.map((it, i) => {
      const row = el('div', 'row' + (i === this.sel ? ' on' : '') + (it.main ? ' main' : ''), null, [el('span', '', it.label())]);
      row.dataset.i = i;
      if (it.value) {
        const l = el('i');
        l.dataset.a = 'l';
        const r = el('i');
        r.dataset.a = 'r';
        const b = el('b', '', it.value());
        if (it.icon?.()) b.append(' ', icon(it.icon()));
        row.append(el('span', 'v', null, [l, b, r]));
      }
      return row;
    });
    this.root.replaceChildren(...rows);
    this.onRender?.();
  }
}

export class Hud {
  constructor() {
    this.el = $('hud');
    this.pops = $('h-pops');
    this.popSlot = 0;
    this.last = {};
  }
  set(id, v) {
    if (this.last[id] === v) return;
    this.last[id] = v;
    $(id).textContent = v;
  }
  show(on) {
    this.el.hidden = !on;
  }
  reset(mode) {
    this.last = {};
    this.pops.replaceChildren();
    $('h-swag-l').textContent = t('swag');
    $('h-clock').hidden = mode === 'free';
    $('h-clock').classList.remove('warn');
    $('h-giftbox').classList.remove('done');
    $('h-combo').classList.remove('on');
    $('h-items').replaceChildren();
    this.hint(null);
    this.cue(0, false);
    this.swag(0, false);
  }
  setScore(n) {
    this.set('h-score', fmt(n));
  }
  setMand(n) {
    this.set('h-mand', String(n));
  }
  setGifts(n, quota) {
    this.set('h-gifts', String(n));
    this.set('h-quota', quota ? '/ ' + quota : '');
    $('h-giftbox').classList.toggle('done', quota > 0 && n >= quota);
  }
  setClock(text, warn) {
    this.set('h-clock', text);
    $('h-clock').classList.toggle('warn', warn);
  }
  swag(frac, on) {
    $('h-swag').style.width = Math.round(frac * 100) + '%';
    $('h-swag').parentElement.parentElement.classList.toggle('on', on);
  }
  combo(pot, mult, frac, bump) {
    const c = $('h-combo');
    if (pot <= 0) return c.classList.remove('on');
    c.classList.add('on');
    this.set('h-mult', '×' + mult);
    this.set('h-pot', fmt(pot));
    $('h-ctime').style.width = Math.round(frac * 100) + '%';
    if (bump) {
      c.classList.remove('bump');
      void c.offsetWidth;
      c.classList.add('bump');
    }
  }
  pop(text, cls = '', sub = '') {
    const d = el('div', 'pop ' + cls, text);
    if (sub) d.appendChild(el('small', '', sub));
    // stagger rows so two pops in the same moment stay readable
    d.style.top = (this.popSlot++ % 4) * 2.1 + 'em';
    this.pops.appendChild(d);
    setTimeout(() => d.remove(), 1300);
    if (this.pops.children.length > 6) this.pops.firstChild.remove();
  }
  zone(small, big) {
    const z = $('h-zone');
    z.children[0].textContent = small;
    z.children[1].textContent = big;
    z.classList.remove('on');
    void z.offsetWidth;
    z.classList.add('on');
  }
  hint(text) {
    const h = $('h-hint');
    if (this.last.hint === text) return;
    this.last.hint = text;
    if (text) h.textContent = text;
    h.classList.toggle('on', !!text);
  }
  cue(side, gold) {
    const key = side + (gold ? 'g' : '');
    if (this.last.cue === key) return;
    this.last.cue = key;
    $('h-cue-l').className = 'cue' + (side < 0 ? ' on' : '') + (gold ? ' gold' : '');
    $('h-cue-r').className = 'cue' + (side > 0 ? ' on' : '') + (gold ? ' gold' : '');
  }
  items(list) {
    const key = list.join('|');
    if (this.last.items === key) return;
    this.last.items = key;
    $('h-items').replaceChildren(...list.map((s) => el('div', '', s)));
  }
  count(text, word = false) {
    const c = $('count');
    c.textContent = text ?? '';
    c.classList.remove('tick');
    c.classList.toggle('word', word);
    if (text == null) return;
    void c.offsetWidth;
    c.classList.add('tick');
  }
  lines(v) {
    $('lines').style.opacity = v.toFixed(2);
  }

  result(r) {
    $('result').hidden = false;
    const rank = $('r-rank');
    rank.textContent = r.rank;
    rank.classList.toggle('fail', r.fail);
    $('r-title').textContent = r.title;
    $('r-desc').textContent = r.desc || '';
    $('r-rows').replaceChildren(...r.rows.map(([k, v]) => el('div', '', null, [el('dt', '', k), el('dd', '', v)])));
    $('r-total-l').textContent = t('r_total');
    $('r-total').textContent = fmt(r.total);
    $('r-new').textContent = r.record ? t('newrec') : '';
  }
}
