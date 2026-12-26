/*
 * Luyện như sách: các bước chọn / xếp cột / sắp thứ tự, app chấm hết (dữ liệu ở data/*-sach.js).
 * Làm đúng ngay được điểm như câu luyện tập, sửa lại mới đúng được ít hơn; sai 2 lần thì hiện đáp án.
 */
(function (root) {
  'use strict';
  const TRIES = 2;
  /** Đáp án của một bước, cùng dạng với bài làm của bé. */
  const keyOf = (s) => (s.t === 'one' ? 0 : s.t === 'order' ? s.o.map((_, i) => i) : s.o.map((x) => (s.t === 'many' ? !!x[1] : x[1])));
  const blank = (s) => (s.t === 'one' ? null : s.t === 'order' ? [] : s.o.map(() => (s.t === 'many' ? false : null)));
  /** Bé đã trả lời đủ để chấm chưa. */
  const ready = (s, a) => (s.t === 'one' ? a !== null : s.t === 'order' ? a.length === s.o.length : s.t === 'many' ? a.some(Boolean) : a.every((x) => x !== null));
  const right = (s, a) => JSON.stringify(a) === JSON.stringify(keyOf(s));

  function mount(ctx) {
    const { $app, head, store, award, countAnswers, PT, shuffle, passage } = ctx, R = PT.RULES, DATA = root.ONTAP_BOOK_DATA || {};
    const doneOf = (lid) => store.get('book', {})[lid] || {};
    const count = (lid, sec) => sec.steps.filter((s) => doneOf(lid)[`${sec.id}.${s.id}`]).length;

    /** Thẻ trên trang bài học; bài chưa có nội dung thì không hiện. */
    function card(sid, lid) {
      const secs = DATA[lid]; if (!secs) return '';
      const n = secs.reduce((a, s) => a + count(lid, s), 0), all = secs.reduce((a, s) => a + s.steps.length, 0);
      return `<section class="card stepcard${n === all ? ' fin' : ''}">
        <div class="sc-h"><span class="sc-n">3</span><div><h2>📚 Luyện như sách</h2><small>${n}/${all} hoạt động đã làm đúng</small></div></div>
        <div class="bkgrid">${secs.map((s) => { const c = count(lid, s); return `<button class="bk${c === s.steps.length ? ' dn' : ''}" data-go="book" data-args="${sid}|${lid}|${s.id}"><b>${s.icon} ${s.name}</b><small>${c === s.steps.length ? '✓ Đã xong' : `${c}/${s.steps.length}`}</small></button>`; }).join('')}</div>
        ${secs.some((s) => s.steps.some((x) => x.au)) ? '<p class="note">Giọng đọc tạo bằng Piper từ dữ liệu <a href="https://ieee-dataport.org/documents/vais-1000-vietnamese-speech-synthesis-corpus" target="_blank" rel="noopener">VAIS-1000</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>).</p>' : ''}</section>`;
    }

    // File đọc sẵn (img/doc). Tải trước khi hiện bước để bấm là phát ngay; dùng blob vì máy chủ không trả từng đoạn (Range) mà Safari cần.
    const clips = {}; let playing = null;
    const clip = (src) => (clips[src] = clips[src] || fetch(src).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((b) => (clips[src].au = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' }))))));
    const quiet = () => { if (playing) { playing.pause(); playing = null; } };
    async function hear(src, msg) {
      msg.textContent = '';
      try { const p = clip(src), au = p.au || await p; quiet(); au.currentTime = 0; playing = au; await au.play(); }
      catch (e) { if (e.name === 'AbortError') return; if (clips[src] && !clips[src].au) delete clips[src]; msg.textContent = 'Chưa phát được tiếng. Em kiểm tra mạng rồi bấm lại nhé.'; }
    }

    function book(sid, lid, secId) {
      const secs = DATA[lid], sec = secs && secs.find((s) => s.id === secId); if (!sec) return ctx.go('home');
      const back = ['lesson', `${sid}|${lid}`], next = secs[secs.indexOf(sec) + 1];
      let i = 0, gained = 0, good = 0, a, tries, state, view, bad;
      const start = () => {
        const s = sec.steps[i]; quiet(); if (s.au) clip(s.au).catch(() => { delete clips[s.au]; }); a = blank(s); tries = 0; state = 'do'; bad = null;
        view = shuffle(s.o.map((_, k) => k));
        if (s.t === 'order' && view.every((k, j) => k === j)) view.reverse(); // không để sẵn thứ tự đúng
        paint(); root.scrollTo(0, 0);
      };
      const lock = () => state !== 'do';
      /** Lớp tô màu sau khi chấm: chỉ lộ đáp án khi đã đúng hoặc hết lượt. */
      const mark = (s, k) => {
        const key = keyOf(s);
        if (state === 'do') return bad && bad[k] ? ' no' : '';
        if (s.t === 'one') return k === key ? ' ok' : k === a ? ' no' : '';
        if (s.t === 'many') return key[k] ? ' ok' : a[k] ? ' no' : '';
        return ' ok';
      };
      function body(s) {
        const dis = lock() ? 'disabled' : '';
        if (s.t === 'one' || s.t === 'many') return `<div class="opts">${view.map((k) => {
          const sel = s.t === 'one' ? a === k : a[k];
          return `<button class="opt${sel && !lock() ? ' sel' : ''}${mark(s, k)}" data-k="${k}" aria-pressed="${!!sel}" ${dis}><i>${s.t === 'many' ? (sel ? '✓' : '') : sel ? '●' : ''}</i><span>${s.t === 'many' ? s.o[k][0] : s.o[k]}</span></button>`; }).join('')}</div>`;
        const shown = state === 'show' ? keyOf(s) : a;
        if (s.t === 'sort') return `<div class="srt${s.pic ? ' pics' : ''}">${view.map((k) => `<div class="srow${mark(s, k)}"><span>${s.o[k][0]}${s.pic && lock() ? `<small>${s.o[k][2]}</small>` : ''}</span><div role="group" aria-label="Chọn cột">${s.cols.map((c, j) => `<button class="sbtn${shown[k] === j ? ' on' : ''}" data-k="${k}" data-j="${j}" aria-pressed="${shown[k] === j}" ${dis}>${c}</button>`).join('')}</div></div>`).join('')}</div>`;
        return `<div class="opts">${(lock() ? s.o.map((_, k) => k) : view).map((k) => { const p = shown.indexOf(k); return `<button class="opt${p >= 0 && !lock() ? ' sel' : ''}${mark(s, k)}" data-k="${k}" ${dis}><i>${p >= 0 ? p + 1 : ''}</i><span>${s.o[k]}</span></button>`; }).join('')}</div>${lock() ? '' : '<p class="taphint">Chạm lại vào câu đã chọn để bỏ chọn</p>'}`;
      }
      function paint(focus) {
        const s = sec.steps[i], old = $app.querySelector('.passage'), open = !!(old && old.open); // bài đọc gập sẵn, bé mở thì giữ mở
        $app.innerHTML = `${head(`${sec.icon} ${sec.name}`, back)}<main class="wrap">
          <div class="bar"><span>Luyện như sách · ${sec.name}</span><span>${i + 1}/${sec.steps.length}</span></div>
          <div class="prog"><div style="width:${(100 * i) / sec.steps.length}%"></div></div>
          ${secId === 'doc' ? passage(lid).replace(/<details class="passage"( open)?>/, `<details class="passage"${open ? ' open' : ''}>`) : ''}
          <article class="card q"><div class="qt">${s.q}</div>
            ${s.au ? '<p><button class="btn ghost" id="hear">🔊 Nghe đọc</button> <small class="mut" id="novoice"></small></p>' : ''}
            ${body(s)}</article>
          <div id="fb" role="status">${state === 'do' ? (tries ? `<div class="fb no"><h3>😅 Chưa đúng hết</h3><p>${s.t === 'many' ? 'Có ý còn thiếu hoặc chọn nhầm.' : s.t === 'one' ? 'Em đọc kĩ câu hỏi rồi chọn lại nhé.' : 'Chỗ màu đỏ chưa đúng.'} Em còn 1 lần thử.</p></div>` : '')
            : `<div class="fb ${state === 'ok' ? 'ok' : 'no'}"><h3>${state === 'ok' ? '🎉 Đúng rồi!' : 'Đáp án đúng ở trên, em xem lại nhé'}</h3><p>${s.e}</p></div>`}</div>
          <div class="acts">${lock() ? `<button class="btn main" id="nx">${i + 1 < sec.steps.length ? 'Tiếp →' : 'Hoàn thành ✓'}</button>` : `<button class="btn main" id="ck" ${ready(s, a) ? '' : 'disabled'}>Kiểm tra</button>`}</div></main>`;
        $app.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => {
          const k = +b.dataset.k, sel = b.dataset.j === undefined ? `[data-k="${k}"]` : `[data-k="${k}"][data-j="${b.dataset.j}"]`;
          if (s.t === 'one') a = k; else if (s.t === 'many') a[k] = !a[k]; else if (s.t === 'sort') a[k] = +b.dataset.j;
          else if (a.includes(k)) a = a.filter((x) => x !== k); else a.push(k);
          if (bad) { if (s.t === 'order') bad = null; else delete bad[k]; }
          paint(sel);
        }));
        const h = document.getElementById('hear');
        if (h) h.addEventListener('click', () => hear(s.au, document.getElementById('novoice')));
        const ck = document.getElementById('ck'); if (ck) ck.addEventListener('click', check);
        const nx = document.getElementById('nx'); if (nx) nx.addEventListener('click', () => { i++; if (i < sec.steps.length) start(); else end(); });
        const f = focus && $app.querySelector(focus); if (f) f.focus({ preventScroll: true });
      }
      function check() {
        const s = sec.steps[i], ok = right(s, a); tries++;
        if (!ok && tries < TRIES) {
          const key = keyOf(s); bad = {};
          if (s.t === 'one') { bad[a] = 1; a = null; }
          else if (s.t === 'sort') a.forEach((v, k) => { if (v !== key[k]) bad[k] = 1; });
          else if (s.t === 'order') a.forEach((v, p) => { if (v !== p) bad[v] = 1; });
        } else {
          state = ok ? 'ok' : 'show';
          if (ok) {
            const id = `${sec.id}.${s.id}`, all = store.get('book', {}); (all[lid] = all[lid] || {})[id] = 1; store.set('book', all);
            if (tries === 1) good++;
            gained += award((p) => PT.once(p, `book:${lid}:${id}`, tries === 1 ? R.right : R.redo), tries === 1 ? 'đúng ngay lần đầu' : 'sửa được câu sai');
          }
          gained += countAnswers(1);
        }
        paint(); document.getElementById('fb').scrollIntoView({ block: 'nearest' });
      }
      function end() {
        const n = sec.steps.length;
        $app.innerHTML = `${head(`${sec.icon} ${sec.name}`, back)}<main class="wrap"><section class="card center"><div class="big">${good === n ? '🏆' : '👏'}</div>
          <h1>Em đã làm xong phần ${sec.name}!</h1><p>Đúng ngay lần đầu <b>${good}/${n}</b> hoạt động.</p>${gained ? `<p class="gain">💎 +${gained} điểm Vika</p>` : ''}
          <div class="acts">${next ? `<button class="btn main" data-go="book" data-args="${sid}|${lid}|${next.id}">Tiếp: ${next.icon} ${next.name} →</button>` : ''}
          <button class="btn ghost" data-go="book" data-args="${sid}|${lid}|${sec.id}">Làm lại</button><button class="btn ghost" data-go="lesson" data-args="${sid}|${lid}">Về bài học</button></div></section></main>`;
        root.scrollTo(0, 0);
      }
      start();
    }
    return { book, card };
  }
  const api = { keyOf, blank, ready, right, mount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ONTAP_BOOK = api;
})(typeof window !== 'undefined' ? window : globalThis);
