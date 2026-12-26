/*
 * Góc trò chơi: Lật thẻ, Ô sáng, Sudoku. Phần đầu là luật chơi (kiểm thử được), phần sau là giao diện.
 * Mở khoá khi bé làm đủ số câu trong ngày; giới hạn thời gian và điểm Vika ở RULES trong js/points.js.
 */
(function (root) {
  'use strict';
  const mix = (a, rnd = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const range = (n) => Array.from({ length: n }, (_, i) => i);

  // ---------- Lật thẻ ----------
  /** Chọn n cặp [mặt A, mặt B] không trùng nhau ở cả hai mặt, để mỗi thẻ chỉ có đúng một bạn. */
  function pickPairs(all, n, rnd) {
    const a = new Set(), b = new Set(), out = [];
    for (const [x, y] of mix(all, rnd)) { if (out.length === n) break; if (a.has(x) || b.has(y) || a.has(y) || b.has(x)) continue; a.add(x); b.add(y); out.push([x, y]); }
    return out;
  }
  const deckOf = (pairs, rnd) => mix(pairs.flatMap(([x, y], p) => [{ p, t: x, side: 0 }, { p, t: y, side: 1 }]), rnd);
  /** Phép nhân, chia trong bảng 2–9 (chương trình lớp 3). */
  const mathPairs = () => { const o = []; for (let a = 2; a <= 9; a++) for (let b = 2; b <= 9; b++) o.push([`${a} × ${b}`, String(a * b)], [`${a * b} : ${a}`, String(b)]); return o; };

  // ---------- Ô sáng ----------
  const gridFor = (lv) => (lv <= 3 ? 3 : lv <= 7 ? 4 : 5);
  function lightCells(lv, rnd) { const g = gridFor(lv); return { g, on: mix(range(g * g), rnd).slice(0, Math.min(lv + 2, Math.floor((g * g) / 2) + 1)) }; }

  // ---------- Sudoku ----------
  const SHAPE = { 4: { r: 2, c: 2, holes: 8 }, 6: { r: 2, c: 3, holes: 18 } };
  const boxOf = (n, i) => { const { r, c } = SHAPE[n], y = Math.floor(i / n), x = i % n; return Math.floor(y / r) * (n / c) + Math.floor(x / c); };
  const peers = (n, i) => range(n * n).filter((j) => j !== i && (Math.floor(j / n) === Math.floor(i / n) || j % n === i % n || boxOf(n, j) === boxOf(n, i)));
  const PEERS = { 4: range(16).map((i) => peers(4, i)), 6: range(36).map((i) => peers(6, i)) };
  const fits = (n, b, i, v) => PEERS[n][i].every((j) => b[j] !== v);
  /** Đếm số lời giải (dừng khi tới max); gặp lời giải đầu tiên thì chép vào out. */
  function solve(n, b, max, out, rnd) {
    let best = -1, opts = null;
    for (let i = 0; i < n * n; i++) if (!b[i]) { const o = range(n).map((k) => k + 1).filter((v) => fits(n, b, i, v)); if (!opts || o.length < opts.length) { best = i; opts = o; if (o.length < 2) break; } }
    if (best < 0) { if (out && !out.length) out.push(...b); return 1; }
    let cnt = 0;
    for (const v of rnd ? mix(opts, rnd) : opts) { b[best] = v; cnt += solve(n, b, max - cnt, out, rnd); if (cnt >= max) break; }
    b[best] = 0; return cnt;
  }
  function sudoku(n, rnd = Math.random) {
    const sol = []; solve(n, Array(n * n).fill(0), 1, sol, rnd);
    const puz = sol.slice(); let left = SHAPE[n].holes;
    for (const i of mix(range(n * n), rnd)) { if (!left) break; const v = puz[i]; puz[i] = 0; if (solve(n, puz.slice(), 2) === 1) left--; else puz[i] = v; }
    return { n, puz, sol, cur: puz.slice() };
  }
  const clashes = (n, b) => new Set(range(n * n).filter((i) => b[i] && !fits(n, b, i, b[i])));
  const solved = (n, b) => b.every(Boolean) && !clashes(n, b).size;

  // ---------- Giao diện ----------
  function mount({ $app, head, store, points, award, PT, speak, english }) {
    const R = PT.RULES, GAMES = [['pairs', '🃏', 'Lật thẻ tìm cặp', 'Nhớ vị trí, ghép hai thẻ cùng cặp'], ['lights', '💡', 'Nhớ ô sáng', 'Nhìn ô sáng rồi chạm lại đúng chỗ'], ['sudoku', '🔢', 'Sudoku', 'Điền số, không trùng hàng, cột, khung']];
    const NAME = Object.fromEntries(GAMES.map((g) => [g[0], g[2]]));
    const open = () => points().day.n >= R.dailyGoal;
    const left = () => PT.gameLeft(points());
    const best = (k, v, less) => { const b = store.get('gbest', {}); if (v !== undefined && (b[k] === undefined || (less ? v < b[k] : v > b[k]))) { b[k] = v; store.set('gbest', b); } return b[k]; };
    const mmss = (ms) => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
    const give = (n) => award((s) => PT.game(s, n), 'chơi giỏi');
    const pay = (n) => `<p class="gain">💎 ${n ? `+${n} điểm Vika` : '0 điểm Vika <small>Hôm nay em đã nhận đủ điểm từ trò chơi.</small>'}</p>`;
    let run = 0, clock = 0, flush = () => {}; // flush: ghi phần thời gian chơi chưa lưu
    // run: mã lượt chơi, để hẹn giờ của lượt cũ không chen vào lượt mới

    /** Đồng hồ chỉ chạy khi đang ở màn hình chơi và trang đang hiện. */
    function tick() {
      clearInterval(clock); let ms = left(), pend = 0, last = Date.now();
      const save = () => { if (pend) { const p = pend; pend = 0; award((s) => { PT.gameSpend(s, p); return 0; }); } };
      flush = save;
      clock = setInterval(() => {
        const now = Date.now(), d = Math.min(now - last, 2000), el = document.getElementById('gclock'); last = now;
        if (!el) { clearInterval(clock); save(); return; }
        if (document.hidden) { save(); return; }
        ms -= d; pend += d; el.textContent = '⏱ ' + mmss(Math.max(0, ms));
        if (pend >= 15000) save();
        if (ms <= 0) { clearInterval(clock); save(); run++; timeUp(); }
      }, 1000);
    }
    function frame(title, body) {
      $app.innerHTML = `${head(title, ['games'])}<main class="wrap"><div class="bar"><span id="ginfo"></span><span id="gclock" class="clock">⏱ ${mmss(left())}</span></div>${body}</main>`;
      window.scrollTo(0, 0); tick(); return ++run;
    }
    const info = (t) => { const e = document.getElementById('ginfo'); if (e) e.innerHTML = t; };
    const acts = (...b) => `<div class="acts">${b.map(([a, t], k) => `<button class="btn ${k ? 'ghost' : 'main'}" data-go="play" data-args="${a}">${t}</button>`).join('')}<button class="btn ghost" data-go="games">Trò khác</button></div>`;
    function timeUp() {
      $app.innerHTML = `${head('Góc trò chơi', ['home'])}<main class="wrap"><section class="card center"><div class="big">🌙</div><h1>Hết giờ chơi hôm nay rồi!</h1><p>Em đã chơi đủ ${R.gameMin} phút. Cho mắt nghỉ ngơi nhé, mai mình chơi tiếp. Bàn sudoku đang làm dở được giữ lại.</p><div class="acts"><button class="btn main" data-go="home">Về trang chủ</button></div></section></main>`;
    }
    function lockedView() {
      const n = points().day.n;
      $app.innerHTML = `${head('Góc trò chơi', ['home'])}<main class="wrap"><section class="card center"><div class="big">🔒</div><h1>Học trước, chơi sau nhé!</h1><p>Làm thêm <b>${R.dailyGoal - n}</b> câu nữa để mở trò chơi hôm nay.</p><div class="prog"><div style="width:${(100 * n) / R.dailyGoal}%"></div></div><div class="acts"><button class="btn main" data-go="home">Chọn môn để học</button></div></section></main>`;
    }
    function games() {
      flush();
      if (!open()) return lockedView(); if (left() <= 0) return timeUp();
      const s = points(), b = store.get('gbest', {}), sd = store.get('sdk', null);
      const btn = (a, t) => `<button class="btn ghost" data-go="play" data-args="${a}">${t}</button>`;
      const more = { pairs: btn('pairs|en', '🇬🇧 Tiếng Anh') + btn('pairs|math', '✖️ Nhân chia'), lights: btn('lights|', 'Chơi'), sudoku: btn('sudoku|4', 'Dễ 4×4') + btn('sudoku|6', 'Vừa 6×6') };
      const rec = { pairs: b.pairs && `Kỉ lục: ${b.pairs} lượt lật`, lights: b.lights && `Kỉ lục: màn ${b.lights}`, sudoku: sd ? `Có bàn ${sd.n}×${sd.n} đang làm dở` : b.sudoku && `Đã giải ${b.sudoku} bàn` };
      $app.innerHTML = `${head('Góc trò chơi', ['home'])}<main class="wrap"><p class="note">Hôm nay còn <b>${mmss(left())}</b> phút chơi · đã nhận <b>${s.day.gp || 0}/${R.gamePts}</b> điểm Vika từ trò chơi.</p>
        ${GAMES.map(([id, ic, name, sub]) => `<section class="card gcard"><span class="lvi" aria-hidden="true">${ic}</span><div class="lvb"><h2>${name}</h2><small>${sub}${rec[id] ? ` · ${rec[id]}` : ''}</small><div class="row">${more[id]}</div></div></section>`).join('')}</main>`;
    }
    function play(id, arg) {
      flush();
      if (!open()) return lockedView(); if (left() <= 0) return timeUp();
      if (!NAME[id]) return games();
      ({ pairs, lights, sudoku: sudokuGame })[id](arg);
    }

    function pairs(kind) {
      const en = kind !== 'math', cards = deckOf(pickPairs(en ? english() : mathPairs(), 6));
      const id = frame(NAME.pairs, `<div class="pgrid">${cards.map((_, i) => `<button class="pc" data-i="${i}" aria-label="Thẻ ${i + 1}, đang úp"></button>`).join('')}</div><div id="gend"></div>`);
      const els = [...$app.querySelectorAll('.pc')]; let up = [], turns = 0, done = 0, busy = false;
      const show = (i, on) => { const c = cards[i], e = els[i]; e.classList.toggle('up', on); e.classList.toggle('pic', on && en && c.side === 1); e.textContent = on ? c.t : ''; e.setAttribute('aria-label', on ? c.t : `Thẻ ${i + 1}, đang úp`); };
      const stat = () => info(`Đã ghép <b>${done}/6</b> · ${turns} lượt`); stat();
      els.forEach((e, i) => e.addEventListener('click', () => {
        if (busy || up.includes(i) || e.classList.contains('ok')) return;
        show(i, true); up.push(i); if (en && cards[i].side === 0) speak(cards[i].t);
        if (up.length < 2) return;
        turns++; const [a, b] = up;
        if (cards[a].p === cards[b].p) {
          els[a].classList.add('ok'); els[b].classList.add('ok'); up = []; done++; stat();
          if (done === 6) { best('pairs', turns, true); const g = give(R.gamePairs); document.getElementById('gend').innerHTML = `<section class="card center"><div class="big">🎉</div><h1>Em ghép xong sau ${turns} lượt!</h1>${pay(g)}${acts(['pairs|' + (en ? 'en' : 'math'), 'Ván mới'])}</section>`; document.getElementById('gend').scrollIntoView({ block: 'nearest' }); }
        } else { busy = true; stat(); setTimeout(() => { if (id !== run) return; show(a, false); show(b, false); up = []; busy = false; }, 1100); }
      }));
    }

    function lights() {
      const id = frame(NAME.lights, '<div id="lbox"></div><p class="center note" id="lmsg" role="status"></p><div id="gend"></div>'); let lv = 1, lives = 3, got = 0;
      const alive = () => id === run, later = (fn, ms) => setTimeout(() => { if (alive()) fn(); }, ms);
      function round() {
        const { g, on } = lightCells(lv), set = new Set(on), hit = new Set(); let ready = false;
        info(`Màn <b>${lv}</b> · ${'❤️'.repeat(lives)}${'🤍'.repeat(3 - lives)}`);
        document.getElementById('lbox').innerHTML = `<div class="lgrid" style="--g:${g}">${range(g * g).map((i) => `<button class="lc" data-i="${i}" aria-label="Ô hàng ${Math.floor(i / g) + 1} cột ${(i % g) + 1}"></button>`).join('')}</div>`;
        const els = [...$app.querySelectorAll('.lc')], msg = document.getElementById('lmsg');
        msg.textContent = `Nhìn kĩ ${on.length} ô sáng…`;
        later(() => { on.forEach((i) => els[i].classList.add('on')); later(() => { on.forEach((i) => els[i].classList.remove('on')); ready = true; msg.textContent = `Chạm lại ${on.length} ô vừa sáng`; }, 1000 + on.length * 200); }, 500);
        els.forEach((e, i) => e.addEventListener('click', () => {
          if (!ready || hit.has(i)) return;
          if (set.has(i)) {
            hit.add(i); e.classList.add('on'); if (hit.size < set.size) return;
            ready = false; got += give(R.gameLight); best('lights', lv); msg.textContent = '🎉 Đúng rồi!'; lv++; later(round, 900);
          } else {
            ready = false; e.classList.add('no'); on.forEach((j) => els[j].classList.add('on')); lives--;
            if (lives) { msg.textContent = '😅 Chưa đúng, thử lại màn này nhé!'; info(`Màn <b>${lv}</b> · ${'❤️'.repeat(lives)}${'🤍'.repeat(3 - lives)}`); later(round, 1600); } else {
              msg.textContent = '';
              document.getElementById('gend').innerHTML = `<section class="card center"><div class="big">💡</div><h1>${lv > 1 ? `Em qua được ${lv - 1} màn!` : 'Thử lại lần nữa nhé!'}</h1>${lv > 1 ? pay(got) : ''}${acts(['lights|', 'Chơi lại'])}</section>`;
            }
          }
        }));
      }
      round();
    }

    function sudokuGame(size) {
      const n = +size === 6 ? 6 : 4, old = store.get('sdk', null), G = old && old.n === n ? old : sudoku(n), { r, c } = SHAPE[n];
      let sel = G.cur.findIndex((v) => !v), over = false;
      frame(`${NAME.sudoku} ${n}×${n}`, `<div id="sbox"></div><div class="spad">${range(n).map((k) => `<button class="btn ghost" data-v="${k + 1}">${k + 1}</button>`).join('')}<button class="btn ghost" data-v="0" aria-label="Xoá ô">⌫</button></div><p class="note center">Mỗi hàng, mỗi cột và mỗi khung ${r}×${c} có đủ các số từ 1 đến ${n}, không lặp lại. Số trùng nhau sẽ hiện màu đỏ.</p><div id="gend"></div>`);
      function paint() {
        const bad = clashes(n, G.cur); info(`Còn <b>${G.cur.filter((v) => !v).length}</b> ô trống`);
        document.getElementById('sbox').innerHTML = `<div class="sgrid" style="--g:${n}">${G.cur.map((v, i) => `<button class="sc${G.puz[i] ? ' fix' : ''}${i === sel ? ' sel' : ''}${bad.has(i) ? ' bad' : ''}${(i % n) % c === 0 && i % n ? ' bl' : ''}${Math.floor(i / n) % r === 0 && i >= n ? ' bt' : ''}" data-i="${i}" aria-label="Hàng ${Math.floor(i / n) + 1} cột ${(i % n) + 1}: ${v || 'trống'}">${v || ''}</button>`).join('')}</div>`;
        $app.querySelectorAll('.sc').forEach((e) => e.addEventListener('click', () => { if (!over) { sel = +e.dataset.i; paint(); } }));
      }
      function put(v) {
        if (over || sel < 0 || G.puz[sel]) return;
        G.cur[sel] = v;
        if (!solved(n, G.cur)) { store.set('sdk', G); return paint(); }
        over = true; sel = -1; store.set('sdk', null); best('sudoku', (best('sudoku') || 0) + 1); paint();
        const g = give(n === 6 ? R.gameSudoku6 : R.gameSudoku4);
        document.getElementById('gend').innerHTML = `<section class="card center"><div class="big">🏆</div><h1>Em giải xong rồi!</h1>${pay(g)}${acts([`sudoku|${n}`, 'Bàn mới'], n === 4 ? ['sudoku|6', 'Thử 6×6'] : ['sudoku|4', 'Chơi 4×4'])}</section>`;
        document.getElementById('gend').scrollIntoView({ block: 'nearest' });
      }
      $app.querySelectorAll('.spad [data-v]').forEach((e) => e.addEventListener('click', () => put(+e.dataset.v)));
      paint();
      // Bàn phím rời (iPad, máy tính): số để điền, Backspace để xoá, mũi tên để đổi ô
      const pad = $app.querySelector('.spad');
      document.addEventListener('keydown', function onKey(e) {
        if (!pad.isConnected) return document.removeEventListener('keydown', onKey);
        if (over || e.ctrlKey || e.metaKey || e.altKey) return;
        const mv = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key], to = sel + mv;
        if (/^[0-9]$/.test(e.key) && +e.key <= n) put(+e.key);
        else if (e.key === 'Backspace' || e.key === 'Delete') put(0);
        else if (mv && sel >= 0) { if (to >= 0 && to < n * n && (Math.abs(mv) === n || Math.floor(to / n) === Math.floor(sel / n))) { sel = to; paint(); } }
        else return;
        e.preventDefault();
      });
    }
    window.addEventListener('pagehide', () => flush());
    const card = () => { flush(); const ok = open(), t = left(); return `<button class="card ptcard gm${ok ? '' : ' off'}" data-go="games"><span class="lvi" aria-hidden="true">${ok ? '🎮' : '🔒'}</span><span class="lvb"><b>Góc trò chơi</b><small>${!ok ? `Làm thêm ${R.dailyGoal - points().day.n} câu để mở trò chơi hôm nay` : t > 0 ? `Lật thẻ · Nhớ ô sáng · Sudoku · còn ${mmss(t)} phút` : 'Hết giờ chơi hôm nay, mai chơi tiếp nhé'}</small></span></button>`; };
    return { games, play, card };
  }

  const api = { pickPairs, deckOf, mathPairs, gridFor, lightCells, sudoku, solve, clashes, solved, boxOf, mount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ONTAP_GAMES = api;
})(typeof window !== 'undefined' ? window : globalThis);
