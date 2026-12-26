/* SaoÔn — ôn tập theo sách Kết nối tri thức. Giao diện một trang, dữ liệu lưu trên trình duyệt. */
(function () {
  'use strict';
  const SUBJECTS = window.ONTAP_SUBJECTS || [];
  const FIG = window.ONTAP_FIG || {};
  const DV = window.ONTAP_DEV || { devSvg: () => '', figOf: () => '' };
  const $app = document.getElementById('app');
  const LESSON_LEN = 10;   // số câu mỗi lượt luyện bài
  const TEST_LEN = 20;     // số câu mỗi bài kiểm tra
  const MASTER = 2;        // làm đúng 2 câu liên tiếp của một ý thì ý đó hết "cần ôn"
  const L = ['A', 'B', 'C', 'D'];

  // Các môn sẽ có sau (chưa có dữ liệu)
  const COMING = [
  ];

  // ---------- Lưu trữ ----------
  const store = {
    get(k, f) { try { const v = localStorage.getItem('saoon:' + k); return v ? JSON.parse(v) : f; } catch (e) { return f; } },
    set(k, v) { try { localStorage.setItem('saoon:' + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } sync.later(); },
  };

  // ---------- Đồng bộ với máy chủ (khi chạy trên VPS có đăng nhập VNSKILLS ID) ----------
  const SRV = window.SAOON_SERVER || null;
  const sync = {
    t: 0,
    keys() { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('saoon:') && k !== 'saoon:__uid') o[k.slice(6)] = localStorage.getItem(k); } return o; },
    later() { if (!SRV) return; clearTimeout(sync.t); sync.t = setTimeout(sync.push, 1500); },
    push() {
      if (!SRV) return;
      fetch('/api/progress', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ progress: sync.keys() }), keepalive: true, credentials: 'same-origin' })
        .then((r) => { if (r.status === 401) location.href = '/'; }).catch(() => { /* mất mạng: lần lưu sau sẽ gửi lại */ });
    },
    /** Tải tiến độ của tài khoản về máy; đổi tài khoản trên cùng máy thì xoá dữ liệu cũ. */
    async pull() {
      if (!SRV) return;
      try {
        const prev = localStorage.getItem('saoon:__uid');
        if (prev !== SRV.uid) {
          // Máy đang giữ dữ liệu của tài khoản khác → xoá; máy chưa từng đăng nhập → giữ để đưa lên tài khoản
          if (prev) Object.keys(sync.keys()).forEach((k) => localStorage.removeItem('saoon:' + k));
          localStorage.setItem('saoon:__uid', SRV.uid);
        }
        const r = await fetch('/api/progress', { credentials: 'same-origin' });
        if (r.status === 401) { location.href = '/'; return; }
        const { progress } = await r.json();
        const local = sync.keys();
        if (Object.keys(progress || {}).length) Object.entries(progress).forEach(([k, v]) => localStorage.setItem('saoon:' + k, v));
        else if (Object.keys(local).length) sync.push(); // lần đầu: đưa dữ liệu sẵn có trên máy lên tài khoản
      } catch (e) { /* không kết nối được: vẫn dùng dữ liệu trên máy */ }
    },
  };
  window.addEventListener('pagehide', () => { if (SRV && sync.t) { clearTimeout(sync.t); sync.push(); } });

  // ---------- Tiện ích ----------
  const shuffle = (a, rnd = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  /** Bộ sinh số ngẫu nhiên có hạt giống: cùng số đề thì ra cùng một đề. */
  const seeded = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const byId = (sid) => SUBJECTS.find((s) => s.id === sid);
  const lessonOf = (sub, lid) => sub.lessons.find((l) => l.id === lid);
  const starStr = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  const starsFor = (r, t) => { const p = r / t; return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.5 ? 1 : 0; };
  const score10 = (r, t) => Math.round((r / t) * 20) / 2; // làm tròn 0,5 điểm
  const fmt10 = (x) => String(x).replace('.', ',');

  /** Tạo câu hỏi để hiển thị: trộn thứ tự đáp án; câu Đúng/Sai có 2 lựa chọn. */
  function build(q, lessonId, rnd) {
    if (q.t === 'tf') return { ...q, lessonId, opts: ['Đúng', 'Sai'], ans: q.a ? 'Đúng' : 'Sai' };
    if (q.t === 'tap') { const names = DV.DEV[q.dev].parts.map((p) => p.n); return { ...q, lessonId, opts: names, ans: names[q.part] }; }
    // Vị trí đáp án luôn trộn ngẫu nhiên mỗi lần hiện câu (kể cả đề số cố định) để bé không nhớ "câu này chọn B".
    // Vẫn gọi shuffle với rnd để bộ câu của đề số cố định không đổi.
    if (rnd !== Math.random) shuffle(q.o, rnd);
    return { ...q, lessonId, opts: shuffle(q.o), ans: q.o[0] };
  }
  /** Mã nhận diện câu hỏi (cùng đề nhưng khác hình vẫn là câu khác). */
  const qid = (q) => q.q + '|' + (q.fig || q.pic || '') + '|' + (q.part !== undefined ? q.part : '');
  /** Hình kèm đề (không dùng cho câu chạm). */
  const figBox = (q, skip) => (q.fig && q.fig !== skip && DV.figOf(q.fig) ? `<div class="fig-box">${DV.figOf(q.fig)}</div>` : q.pic ? `<div class="pic-box" aria-hidden="true">${q.pic}</div>` : '');
  /** Vùng trả lời: các lựa chọn, hoặc hình để chạm. st: { sel, ok, no } */
  function answerHTML(q, st = {}) {
    if (q.t === 'tap') {
      const o = { tap: !st.lock, sel: st.sel };
      if (st.ok !== undefined) { o.ok = st.ok; if (st.no !== st.ok) o.no = st.no; }
      return `<div class="fig-box tapbox">${DV.devSvg(q.dev, o)}</div>${st.lock ? '' : '<p class="taphint">👆 Chạm vào bộ phận trên hình</p>'}`;
    }
    return `<div class="opts${q.t === 'tf' ? ' two' : ''}${q.picOpts ? ' pics' : ''}">${q.opts.map((o, k) => `<button class="opt${st.sel === k ? ' sel' : ''}${st.ok === k ? ' ok' : ''}${st.no === k && st.no !== st.ok ? ' no' : ''}" data-k="${k}" ${st.lock ? 'disabled' : ''}><i>${q.t === 'tf' ? (k ? '✗' : '✓') : L[k]}</i><span>${o}</span></button>`).join('')}</div>`;
  }
  /** Gắn sự kiện chọn đáp án trong vùng box. */
  function bindAnswer(box, fn) {
    box.querySelectorAll('.opt[data-k], .tap .pt[data-k]').forEach((el) => {
      el.addEventListener('click', () => fn(+el.dataset.k));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(+el.dataset.k); } });
    });
  }
  /** Sau khi trả lời: khóa và tô đúng/sai. */
  function lockAnswer(box, q, k) {
    const area = box.querySelector('.ans');
    area.innerHTML = answerHTML(q, { lock: true, ok: q.opts.indexOf(q.ans), no: k });
  }
  /** Chọn câu: mỗi ý kiến thức một câu trước, đủ rồi mới lấy thêm câu thứ hai của các ý. */
  function pickQuestions(pool, n, rnd = Math.random, keepOrder = false) {
    const byC = {};
    for (const it of pool) (byC[it.q.c] = byC[it.q.c] || []).push(it);
    const groups = shuffle(Object.values(byC).map((g) => shuffle(g, rnd)), rnd);
    const out = [];
    for (let round = 0; out.length < n; round++) {
      let added = false;
      for (const g of groups) { if (g[round] && out.length < n) { out.push(g[round]); added = true; } }
      if (!added) break;
    }
    let res = keepOrder ? out : shuffle(out, rnd);
    if (!keepOrder && rnd !== Math.random) res = shuffle(res); // đề số cố định: giữ bộ câu, trộn lại thứ tự câu
    return res.map((it) => build(it.q, it.lessonId, rnd));
  }
  /** Một câu khác cùng ý kiến thức (nếu có), tránh câu vừa hỏi. */
  function similar(sub, q) {
    const les = lessonOf(sub, q.lessonId);
    const alts = les.questions.filter((x) => x.c === q.c && qid(x) !== qid(q));
    return build(alts.length ? pick(alts) : les.questions.find((x) => qid(x) === qid(q)), q.lessonId);
  }

  // ---------- Tiến độ, câu sai ----------
  function record(sub, q, ok) {
    const st = store.get('stats', {});
    const k = sub.id + ':' + q.lessonId;
    st[k] = st[k] || { right: 0, total: 0 };
    st[k].total++; if (ok) st[k].right++;
    store.set('stats', st);
    const weak = store.get('weak', {});
    const key = sub.id + ':' + q.c;
    let cleared = false;
    if (!ok) weak[key] = { s: sub.id, l: q.lessonId, c: q.c, need: MASTER, last: qid(q), n: ((weak[key] && weak[key].n) || 0) + 1 };
    else if (weak[key]) { weak[key].need--; weak[key].last = qid(q); if (weak[key].need <= 0) { delete weak[key]; cleared = true; } }
    store.set('weak', weak);
    return cleared;
  }
  const weakOf = (sid) => Object.values(store.get('weak', {})).filter((w) => w.s === sid);
  const progOf = (sid) => store.get('prog', {})[sid] || {};
  function setStars(sid, lid, stars) {
    const all = store.get('prog', {}); const p = all[sid] || {};
    p[lid] = Math.max(p[lid] || 0, stars); all[sid] = p; store.set('prog', all);
  }

  const word = (sub) => (sub && sub.lessonWord) || 'Bài';

  // ---------- Điểm Vika (cách tính ở js/points.js) ----------
  const PT = window.ONTAP_POINTS, R = PT.RULES;
  const points = () => PT.open(store.get('pts', null), PT.dayNo());
  /** Đọc điểm, thay đổi bằng fn (trả về số điểm cộng/trừ), lưu lại và báo cho bé. */
  function award(fn, why) {
    const s = points(), n = fn(s) || 0, r = n ? PT.add(s, n) : { n: 0 };
    store.set('pts', s);
    const el = document.getElementById('ptn'); if (el) el.textContent = s.total;
    if (r.up) toast(`${r.up.icon} Lên cấp <b>${r.up.name}</b>!`, 'up');
    else if (r.n && why) toast(`${r.n > 0 ? '+' : '−'}${Math.abs(r.n)} điểm Vika · ${why}`, r.n > 0 ? '' : 'minus');
    return r.n;
  }
  /** Ghi nhận n câu vừa trả lời; đủ chỉ tiêu ngày thì thưởng. */
  const countAnswers = (n) => (n ? award((s) => PT.answered(s, n), `đủ ${R.dailyGoal} câu hôm nay 🔥`) : 0);
  let toastBox = null;
  function toast(html, cls) {
    if (!toastBox) { toastBox = document.createElement('div'); toastBox.className = 'toasts'; toastBox.setAttribute('role', 'status'); document.body.appendChild(toastBox); }
    const t = document.createElement('div'); t.className = 'toast ' + (cls || ''); t.innerHTML = html; toastBox.appendChild(t);
    setTimeout(() => t.remove(), cls === 'up' ? 4500 : 2400);
  }
  const gainLine = (n, key) => `<p class="gain">💎 ${n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'} điểm Vika${n === 0 && key && points().day.plays[key] > 2 ? ' <small>Hôm nay em đã làm phần này rồi, thử phần khác để có thêm điểm nhé.</small>' : ''}</p>`;
  function pointsCard() {
    const s = points(), lv = PT.levelOf(s), st = PT.streakNow(s), n = Math.min(s.day.n, R.dailyGoal);
    return `<button class="card ptcard" data-go="pointsInfo">
      <span class="lvi" aria-hidden="true">${lv.icon}</span>
      <span class="lvb"><b>${lv.name}</b> · 💎 ${s.total} điểm
        <span class="lvp"><i style="width:${lv.pct}%"></i></span>
        <small>${lv.next ? `Còn ${lv.next.left} điểm nữa lên ${lv.next.name}` : 'Em đã đạt cấp cao nhất!'}</small></span>
      <span class="lvs">🔥 <b>${st}</b> ngày<small>${n >= R.dailyGoal ? 'Hôm nay: xong ✓' : `Hôm nay: ${n}/${R.dailyGoal} câu`}</small></span></button>`;
  }
  function pointsInfo() {
    const s = points(), lv = PT.levelOf(s), row = (a, b) => `<li><span>${a}</span><b>${b}</b></li>`;
    $app.innerHTML = `${head('Điểm Vika', ['home'])}
      <main class="wrap">${pointsCard()}
        <section class="card"><h2>⭐ Em được thưởng khi</h2><ul class="rules">
          ${row('Trả lời đúng một câu luyện tập', '+' + R.right)}${row('Làm sai, rồi làm đúng câu khác cùng ý', '+' + R.redo)}
          ${row('Ôn xong một ý từng làm sai', '+' + R.clear)}${row('Đọc và học xong một bài lần đầu', '+' + R.learn)}
          ${row('Đạt 3 sao một bài lần đầu', '+' + R.star3)}${row('Bài kiểm tra ' + TEST_LEN + ' câu', 'điểm × ' + R.testX)}
          ${row('Đề định kì (phần trắc nghiệm)', 'điểm × ' + R.examX)}${row('Làm đủ ' + R.dailyGoal + ' câu trong ngày', '+' + R.daily)}${row('Chơi trò chơi (mở sau khi đủ ' + R.dailyGoal + ' câu)', 'tối đa ' + R.gamePts)}</ul></section>
        <section class="card"><h2>🧭 Em cần nhớ</h2><ul class="sum">
          <li>Trả lời sai <b>không bị trừ điểm</b>. Đọc giải thích rồi thử câu khác nhé.</li>
          <li>Bấm bừa sai ${R.rushRun} câu liền thì bị trừ ${R.rushFine} điểm và nghỉ ${R.rushWait} giây.</li>
          <li>Làm lại cùng một bài trong ngày: lần 2 được nửa điểm, từ lần 3 không có điểm.</li>
          <li>Chuỗi 🔥 tăng mỗi ngày em làm đủ ${R.dailyGoal} câu. Mỗi tuần được nghỉ 1 ngày mà không mất chuỗi.</li>
          <li>Điểm Vika không ảnh hưởng tới điểm 10 và sao của bài.</li></ul></section>
        <section class="card"><h2>🏅 Các cấp</h2><ul class="rules">${PT.LEVELS.map(([at, name, ic], k) => `<li class="${k === lv.i ? 'cur' : ''}"><span>${ic} ${name}${k === lv.i ? ' · em đang ở đây' : ''}</span><b>${at.toLocaleString('vi-VN')}</b></li>`).join('')}</ul>
          <p class="note">Chuỗi dài nhất của em: ${s.streak.best} ngày.</p></section>
      </main>`;
  }

  // ---------- Góc trò chơi (js/games.js) ----------
  const GM = window.ONTAP_GAMES.mount({ $app, head: (...a) => head(...a), store, points, award, PT, speak: (t) => speak(t),
    // Thẻ tiếng Anh: từ có hình trong môn Tiếng Anh
    english: () => SUBJECTS.flatMap((s) => s.lessons).flatMap((l) => l.vocab || []).filter((v) => v[2]).map((v) => [v[0], v[2]]) });

  // ---------- Luyện như sách (js/book.js) ----------
  const BK = window.ONTAP_BOOK.mount({ $app, head: (...a) => head(...a), store, award, countAnswers, PT, shuffle, passage: (l) => passage(l), go: (...a) => go(...a) });

  // ---------- Điều hướng ----------
  function go(screen, ...args) { window.scrollTo(0, 0); ({ home, subject, lesson, learn, review, testIntro, concepts, examIntro, pointsInfo, games: GM.games, play: GM.play, book: BK.book })[screen](...args); }
  // Nút 🔊 đọc tiếng Anh bằng giọng đọc có sẵn của trình duyệt (không cần mạng)
  function speak(text) {
    const ss = window.speechSynthesis; if (!ss || !window.SpeechSynthesisUtterance) return false;
    ss.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.8;
    const v = ss.getVoices().find((x) => /^en[-_]US/i.test(x.lang)) || ss.getVoices().find((x) => /^en/i.test(x.lang));
    if (v) u.voice = v;
    ss.speak(u); return true;
  }
  document.addEventListener('click', (e) => {
    const sayEl = e.target.closest('.say');
    if (sayEl) { if (!speak(sayEl.dataset.say || sayEl.textContent)) sayEl.classList.add('mute'); return; }
    const el = e.target.closest('[data-go]');
    if (!el || el.disabled) return;
    go(el.dataset.go, ...(el.dataset.args ? el.dataset.args.split('|') : []));
  });
  const head = (title, back) => `<div class="topbar"><div class="tb-in">${back ? `<button class="back" data-go="${back[0]}" data-args="${back[1] || ''}" aria-label="Quay lại">←</button>` : '<span class="logo" aria-hidden="true">★</span>'}<b>${title}</b><button class="grade pt" data-go="pointsInfo" aria-label="Xem điểm Vika">💎 <span id="ptn">${points().total}</span></button><span class="grade">Lớp 3</span></div></div>`;

  // ---------- Bài đọc ghim phía trên câu hỏi (Tiếng Việt) ----------
  let passOpen = true;
  /** Hộp tóm tắt bài đọc của bài chứa câu hỏi; gập/mở được, nhớ trạng thái giữa các câu. */
  function passage(lessonId) {
    let les = null;
    for (const s of SUBJECTS) { les = s.lessons.find((l) => l.id === lessonId && l.raw && l.raw.story); if (les) break; }
    if (!les) return '';
    const d = les.raw;
    return `<details class="passage"${passOpen ? ' open' : ''}><summary>📖 Bài đọc: <b>${d.title}</b></summary>
      <p class="pmeta">${d.kind}${d.author ? ` · <i>${d.author}</i>` : ''} · Tóm tắt</p><p>${d.story}</p>
      ${d.words && d.words.length ? `<p class="pwords">${d.words.map(([w, m]) => `<b>${w}</b>: ${m}`).join(' · ')}</p>` : ''}</details>`;
  }
  document.addEventListener('toggle', (ev) => { if (ev.target.classList && ev.target.classList.contains('passage')) passOpen = ev.target.open; }, true);

  // ---------- Trang chủ: chọn môn ----------
  function home() {
    $app.innerHTML = `${head('VIKA Edu')}
      <main class="wrap">
        <section class="hello">
          <h1>Ôn bài lớp 3 theo sách Kết nối tri thức</h1>
          <p>Chọn môn học. Mỗi bài có phần kiến thức cần nhớ và câu hỏi ôn tập kèm lời giải.</p>
          ${SRV ? `<p class="who">👋 Chào <b>${String(SRV.name).replace(/[<>&"]/g, '')}</b> · kết quả được lưu vào tài khoản ${SRV.provider} · <a href="/logout">Đăng xuất</a></p>` : ''}
        </section>
        ${pointsCard()}
        ${GM.card()}
        <div class="subjects">
          ${SUBJECTS.map((s) => {
            const p = progOf(s.id), done = s.lessons.filter((l) => p[l.id] > 0).length;
            return `<button class="subj on" data-go="subject" data-args="${s.id}"><span class="si">${s.icon}</span><span class="sn">${s.name}</span><span class="ss">${done}/${s.lessons.length} bài đã ôn</span></button>`;
          }).join('')}
          ${COMING.map((s) => `<div class="subj off" aria-disabled="true"><span class="si">${s.icon}</span><span class="sn">${s.name}</span><span class="ss">Sắp có</span></div>`).join('')}
        </div>
      </main>`;
  }

  // ---------- Môn học: danh sách bài ----------
  function subject(sid) {
    const sub = byId(sid); if (!sub) return home();
    const p = progOf(sid), st = store.get('stats', {}), weak = weakOf(sid);
    const done = sub.lessons.filter((l) => p[l.id] > 0).length;
    $app.innerHTML = `${head(sub.name + ' 3', ['home'])}
      <main class="wrap">
        <section class="sub-hero">
          <div><h1>${sub.icon} ${sub.name} 3</h1><p>Sách ${sub.book} · ${sub.lessons.length} bài · ${sub.lessons.reduce((a, l) => a + l.questions.length, 0)} câu hỏi</p></div>
          <div class="ring" style="--p:${(100 * done) / sub.lessons.length}"><b>${done}/${sub.lessons.length}</b><small>bài</small></div>
        </section>
        <div class="quick">
          <button class="qk" data-go="review" data-args="${sid}" ${weak.length ? '' : 'disabled'}><b>❌ Ôn câu sai</b><span>${weak.length ? `${weak.length} ý cần ôn lại` : 'Chưa có câu sai'}</span></button>
          <button class="qk" data-go="testIntro" data-args="${sid}|all"><b>📝 Kiểm tra cả năm</b><span>${TEST_LEN} câu, chấm điểm 10</span></button>
          <button class="qk" data-go="concepts" data-args="${sid}|all"><b>📘 Ôn khái niệm</b><span>${sub.lessons.reduce((a, l) => a + l.questions.filter((q) => q.k).length, 0)} câu định nghĩa, khái niệm</span></button>
        </div>
        ${(sub.exams || []).length ? `<section class="exams"><h2>🏫 Đề kiểm tra định kì</h2><div class="exgrid">${sub.exams.map((ex) => {
          const hs = store.get('exams', {})[sid + ':' + ex.id] || [], h = hs[0], F = sub.examFormat;
          const dn = Array.from({ length: F.fixed }, (_, i) => HS.summary(hs, i + 1)), full = dn.filter((s) => s.state === 'full').length;
          return `<button class="exc" data-go="examIntro" data-args="${sid}|${ex.id}"><b>${ex.name}</b><span>${word(sub)} ${lessonOf(sub, ex.lessons[0]).no}–${lessonOf(sub, ex.lessons[ex.lessons.length - 1]).no}</span><small>${h ? `Đã làm ${dn.filter((s) => s.times).length}/${F.fixed} đề${full ? ` · 🏆 ${full}` : ''}<br>Gần nhất: ${h.de ? `Đề ${h.de}, ` : ''}${fmt10(h.total)} điểm` : 'Chưa làm'}</small></button>`;
        }).join('')}</div></section>` : ''}
        ${sub.parts.map((pt) => `
          <section class="part">
            <div class="part-h"><h2>${pt.name}</h2><button class="mini" data-go="testIntro" data-args="${sid}|${pt.id}">Kiểm tra ${pt.short || 'phần ' + pt.id}</button></div>
            ${sub.lessons.filter((l) => l.part === pt.id).map((l) => {
              const s = st[sid + ':' + l.id], pct = s && s.total ? Math.round((100 * s.right) / s.total) : null;
              return `<button class="les${p[l.id] ? ' done' : ''}" data-go="lesson" data-args="${sid}|${l.id}">
                <span class="no">${l.no}</span><span class="lt">${word(sub)} ${l.no}. ${l.title}<small>${(() => { const g = learnedOf(sid, l.id).length, n = (l.learn || []).length; return `${g >= n && n ? '📖 Đã học' : g ? `📖 Học ${g}/${n} mục` : '📖 Chưa học'} · ${pct === null ? 'chưa luyện' : `đúng ${pct}%`}`; })()}</small></span><span class="st">${starStr(p[l.id] || 0)}</span></button>`;
            }).join('')}
          </section>`).join('')}
        <p class="note">Câu hỏi do VIKA Edu soạn theo nội dung từng bài trong sách, không phải tài liệu chính thức của Nhà xuất bản.</p>
      </main>`;
  }

  // ---------- Bài học: kiến thức cần nhớ ----------
  // ---------- Đã học mục nào ----------
  const learnedOf = (sid, lid) => ((store.get('learned', {})[sid] || {})[lid]) || [];
  function markLearned(sid, lid, k) {
    const all = store.get('learned', {}); const m = all[sid] || {}; const arr = m[lid] || [];
    if (!arr.includes(k)) arr.push(k);
    m[lid] = arr; all[sid] = m; store.set('learned', all);
  }

  // ---------- Bài học: trang tổng quan ----------
  function lesson(sid, lid) {
    const sub = byId(sid), les = sub && lessonOf(sub, lid); if (!les) return home();
    const idx = sub.lessons.indexOf(les), nextL = sub.lessons[idx + 1];
    const secs = les.learn || [], got = learnedOf(sid, lid), stars = progOf(sid)[lid] || 0;
    const allLearned = secs.length && secs.every((_, k) => got.includes(k));
    $app.innerHTML = `${head(`${word(sub)} ${les.no}`, ['subject', sid])}
      <main class="wrap">
        <section class="les-hero">
          <span class="chip">${sub.parts.find((p) => p.id === les.part).name}</span>
          <h1>${word(sub)} ${les.no}. ${les.title}</h1>
        </section>
        <section class="card stepcard${allLearned ? ' fin' : ' now'}">
          <div class="sc-h"><span class="sc-n">1</span><div><h2>📖 Học bài</h2><small>${got.length}/${secs.length} mục đã học</small></div></div>
          <ol class="toc">${secs.map((x, k) => `<li><button data-go="learn" data-args="${sid}|${lid}|${k}"><span class="tk">${got.includes(k) ? '✓' : k + 1}</span>${x.t}</button></li>`).join('')}</ol>
          <button class="btn ${allLearned ? 'ghost' : 'main'} wide" data-go="learn" data-args="${sid}|${lid}|${allLearned ? 0 : Math.max(0, secs.findIndex((_, k) => !got.includes(k)))}">${allLearned ? 'Học lại từ đầu' : got.length ? 'Học tiếp →' : 'Bắt đầu học →'}</button>
        </section>
        <section class="card stepcard${allLearned ? ' now' : ''}">
          <div class="sc-h"><span class="sc-n">2</span><div><h2>✏️ Luyện tập</h2><small>${Math.min(LESSON_LEN, les.questions.length)} câu có giải thích · ${stars ? `đã đạt <span class="st">${starStr(stars)}</span>` : 'chưa làm'}</small></div></div>
          <button class="btn ${allLearned ? 'main' : 'ghost'} wide" id="start">Luyện tập →</button>
          ${les.questions.some((q) => q.k) ? `<button class="btn ghost wide" data-go="concepts" data-args="${sid}|${lid}">📘 Ôn khái niệm bài này (${les.questions.filter((q) => q.k).length} câu)</button>` : ''}
        </section>
        ${BK.card(sid, lid)}
        <details class="card sumbox"><summary>💡 Kiến thức cần nhớ (tóm tắt cả bài)</summary>
          <ul class="sum">${les.summary.map((x) => `<li>${x}</li>`).join('')}</ul>
        </details>
        ${nextL ? `<button class="btn ghost wide" data-go="lesson" data-args="${sid}|${nextL.id}">Bài tiếp: ${nextL.title} →</button>` : ''}
      </main>`;
    document.getElementById('start').addEventListener('click', () => practice(sub, les));
  }

  function practice(sub, les) {
    const sid = sub.id, nextL = sub.lessons[sub.lessons.indexOf(les) + 1];
    const qs = pickQuestions(les.questions.map((q) => ({ q, lessonId: les.id })), LESSON_LEN);
    quiz(sub, `${word(sub)} ${les.no}`, qs, (right, total, gained) => {
      const stars = starsFor(right, total), had = progOf(sid)[les.id] || 0;
      setStars(sid, les.id, stars);
      if (stars === 3 && had < 3) gained += award((s) => PT.once(s, `star:${sid}:${les.id}`, R.star3), 'đạt 3 sao ★★★');
      done(sub, right, total, `<p class="stars-big">${starStr(stars)}</p>${gainLine(gained, `${sid}:${les.id}`)}`, [
        ['lesson', `${sid}|${les.id}`, 'Về bài học'],
        ...(nextL ? [['lesson', `${sid}|${nextL.id}`, `Bài tiếp: ${nextL.title}`]] : []),
        ['subject', sid, 'Về danh sách bài'],
      ], ['lesson', `${sid}|${les.id}`]);
    }, ['lesson', `${sid}|${les.id}`], { key: `${sid}:${les.id}` });
  }

  // ---------- Học từng mục ----------
  let reading = { id: '', t: 0, seen: new Set() }; // đo thời gian đọc để không thưởng khi chỉ lướt qua
  function learn(sid, lid, k) {
    const sub = byId(sid), les = sub && lessonOf(sub, lid); if (!les) return home();
    const secs = les.learn || []; k = +k;
    if (k >= secs.length) return learnEnd(sub, les);
    const sec = secs[k];
    markLearned(sid, lid, k);
    if (reading.id !== `${sid}:${lid}`) reading = { id: `${sid}:${lid}`, t: Date.now(), seen: new Set() };
    reading.seen.add(k);
    const pool = sec.ask ? les.questions.filter((q) => q.c === sec.ask) : [];
    const q = pool.length ? build(pick(pool), les.id) : null;
    $app.innerHTML = `${head(`${word(sub)} ${les.no} · Học bài`, ['lesson', `${sid}|${lid}`])}
      <main class="wrap">
        <div class="dots">${secs.map((_, j) => `<button class="dot${j === k ? ' cur' : j < k ? ' dn' : ''}" data-go="learn" data-args="${sid}|${lid}|${j}" aria-label="Mục ${j + 1}"></button>`).join('')}<span>Mục ${k + 1}/${secs.length}</span></div>
        <article class="card learn">
          <h1><span class="mn">${k + 1}</span>${sec.t}</h1>
          ${sec.fig && FIG[sec.fig] ? `<div class="fig-box">${FIG[sec.fig]}</div>` : ''}
          ${sec.explore ? `<div class="fig-box explore">${DV.devSvg(sec.explore, { tap: true, tags: true })}</div><div class="exinfo" id="exinfo">👆 Chạm vào từng bộ phận trên hình để xem tên và tác dụng.</div>` : ''}
          <div class="lbody">${sec.html}</div>
          ${sec.photos ? `<div class="photos">${sec.photos.map((ph) => `<figure class="photo"><img src="${ph.src}" alt="${ph.cap}" loading="lazy"><figcaption><b>📷 ${ph.cap}</b><small>${ph.by}</small></figcaption></figure>`).join('')}</div>` : ''}
        </article>
        ${q ? `<article class="card q check"><span class="chip">⚡ Kiểm tra nhanh</span>
          <div class="qt">${q.q}</div>
          ${figBox(q, sec.fig)}
          <div class="ans">${answerHTML(q)}</div>
          <div id="fb"></div></article>` : ''}
        <div class="acts">
          ${k ? `<button class="btn ghost" data-go="learn" data-args="${sid}|${lid}|${k - 1}">← Mục trước</button>` : ''}
          <button class="btn main" id="nextsec" data-go="learn" data-args="${sid}|${lid}|${k + 1}">${k + 1 < secs.length ? 'Mục tiếp →' : 'Hoàn thành ✓'}</button>
        </div>
      </main>`;
    if (sec.explore) {
      const box = $app.querySelector('.explore'), d = DV.DEV[sec.explore];
      bindAnswer(box, (j) => {
        box.querySelectorAll('.pt').forEach((g) => g.classList.toggle('sel', +g.dataset.k === j));
        document.getElementById('exinfo').innerHTML = `<b>${j + 1}. ${d.parts[j].n}</b><br>${d.parts[j].fn}`;
      });
    }
    if (q) {
      const card = $app.querySelector('.check');
      bindAnswer(card, (j) => {
        const ok = q.opts[j] === q.ans;
        record(sub, q, ok);
        lockAnswer(card, q, j);
        document.getElementById('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><h3>${ok ? '🎉 Đúng rồi!' : `😅 Chưa đúng. Đáp án: <b>${q.ans}</b>`}</h3><p>${q.e}</p></div>`;
      });
    }
  }

  function learnEnd(sub, les) {
    const sid = sub.id, key = `learn:${sid}:${les.id}`;
    const all = (les.learn || []).every((_, k) => learnedOf(sid, les.id).includes(k)), had = points().once[key];
    const read = reading.id === `${sid}:${les.id}` && Date.now() - reading.t >= R.readMs * reading.seen.size;
    const gained = all && read ? award((s) => PT.once(s, key, R.learn), 'học xong bài') : 0;
    reading = { id: '', t: 0, seen: new Set() };
    const learnNote = gained ? gainLine(gained) : had ? '' : `<p class="gain"><small>${all ? 'Em đọc hơi nhanh. Đọc kĩ lại các mục' : 'Em học đủ tất cả các mục'} để nhận ${R.learn} điểm Vika nhé.</small></p>`;
    $app.innerHTML = `${head(`${word(sub)} ${les.no} · Học bài`, ['lesson', `${sid}|${les.id}`])}
      <main class="wrap">
        <section class="card center"><div class="big">🎓</div><h1>Em đã học xong ${word(sub)} ${les.no}!</h1><p>Đọc lại phần tóm tắt rồi luyện tập để nhận sao nhé.</p>${learnNote}</section>
        <section class="card"><h2 class="kh">💡 Kiến thức cần nhớ</h2><ul class="sum">${les.summary.map((x) => `<li>${x}</li>`).join('')}</ul></section>
        <button class="btn main wide" id="start">✏️ Luyện tập ${Math.min(LESSON_LEN, les.questions.length)} câu →</button>
        <button class="btn ghost wide" data-go="lesson" data-args="${sid}|${les.id}">Về trang bài học</button>
      </main>`;
    document.getElementById('start').addEventListener('click', () => practice(sub, les));
  }

  // ---------- Ôn khái niệm (câu hỏi định nghĩa) ----------
  function concepts(sid, lid) {
    const sub = byId(sid); if (!sub) return home();
    const lessons = lid === 'all' ? sub.lessons : [lessonOf(sub, lid)];
    const pool = lessons.flatMap((l) => l.questions.filter((q) => q.k).map((q) => ({ q, lessonId: l.id })));
    const back = lid === 'all' ? ['subject', sid] : ['lesson', `${sid}|${lid}`];
    const qs = pickQuestions(pool, lid === 'all' ? 15 : pool.length);
    quiz(sub, '📘 Ôn khái niệm', qs, (right, total, gained) => done(sub, right, total, gainLine(gained, `kn:${sid}:${lid}`), [
      ['concepts', `${sid}|${lid}`, 'Ôn lượt khác'], [back[0], back[1], lid === 'all' ? 'Về danh sách bài' : 'Về bài học']], back), back, { key: `kn:${sid}:${lid}` });
  }

  // ---------- Bộ chạy câu hỏi ----------
  /** o.key: mã lượt làm (tính làm lại trong ngày); o.review: chỉ thưởng khi ôn xong một ý. */
  function quiz(sub, title, qs, onDone, back, o = {}) {
    qs = qs.slice();
    const base = qs.length;
    let i = 0, right = 0, gained = 0, rate = null, shown = 0, rush = 0;
    const mainNo = (k) => qs.slice(0, k + 1).filter((x) => !x.bonus).length;
    function render() {
      if (i >= qs.length) return onDone(right, base, gained);
      const q = qs[i], no = mainNo(i);
      $app.innerHTML = `${head(title, back || ['subject', sub.id])}
        <main class="wrap">
          <div class="bar"><span>${q.bonus ? '🔁 Câu khác cùng ý' : `Câu ${no}/${base}`}</span><span>Đúng ${right}</span></div>
          <div class="prog"><div style="width:${(100 * (no - (q.bonus ? 0 : 1))) / base}%"></div></div>
          ${q.bonus ? '<p class="bonus">Câu hỏi khác về cùng ý em vừa làm sai. Câu này không tính điểm.</p>' : ''}
          ${passage(q.lessonId)}
          <article class="card q">
            ${q.t === 'tf' ? '<span class="chip">Đúng hay sai?</span>' : ''}
            <div class="qt">${q.q}</div>
            ${figBox(q)}
            <div class="ans">${answerHTML(q)}</div>
          </article>
          <div id="fb"></div>
        </main>`;
      bindAnswer($app.querySelector('.card.q'), check);
      shown = Date.now();
    }
    /** Cộng/trừ điểm cho câu vừa trả lời. Trả về true nếu vừa bị phạt vì bấm bừa. */
    function score(q, ok, cleared) {
      if (rate === null) { rate = 1; if (o.key) award((s) => { rate = PT.play(s, o.key); return 0; }); }
      if (o.review) { if (cleared) gained += award((s) => PT.clear(s, sub.id + ':' + q.c), 'ôn xong một ý'); }
      else if (ok) gained += award(() => PT.scaled(q.bonus ? R.redo : R.right, rate), q.bonus ? 'sửa được câu sai' : 'trả lời đúng');
      gained += countAnswers(1);
      rush = !ok && Date.now() - shown < R.rushMs ? rush + 1 : 0;
      if (rush < R.rushRun) return false;
      rush = 0; gained += award(() => -R.rushFine, 'bấm quá nhanh');
      return true;
    }
    function check(k) {
      const q = qs[i], val = q.opts[k], ok = val === q.ans;
      if (ok && !q.bonus) right++;
      const fined = score(q, ok, record(sub, q, ok));
      lockAnswer($app.querySelector('.card.q'), q, k);
      const last = i + 1 >= qs.length;
      document.getElementById('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">
          <h3>${ok ? '🎉 Chính xác!' : `😅 Chưa đúng. Đáp án: <b>${q.ans}</b>`}</h3>
          <p><b>Giải thích:</b> ${q.e}</p>
          ${fined ? `<p class="slow">🐢 Em trả lời hơi vội nên bị trừ ${R.rushFine} điểm. Đọc giải thích nhé, làm tiếp sau <b id="wait">${R.rushWait}</b> giây.</p>` : ''}
          <div class="row">${ok ? '' : '<button class="btn main" id="sim">🔁 Làm câu khác cùng ý</button>'}<button class="btn ${ok ? 'main' : 'ghost'}" id="next">${last ? 'Xem kết quả' : 'Câu tiếp theo →'}</button></div>
        </div>`;
      document.getElementById(ok ? 'next' : 'sim').focus();
      document.getElementById('next').addEventListener('click', () => { i++; render(); });
      const sim = document.getElementById('sim');
      if (sim) sim.addEventListener('click', () => { const nq = similar(sub, q); nq.bonus = true; qs.splice(i + 1, 0, nq); i++; render(); });
      if (fined) {
        const w = document.getElementById('wait'), btns = [...document.querySelectorAll('#fb .btn')]; let left = R.rushWait;
        btns.forEach((b) => { b.disabled = true; });
        const t = setInterval(() => { left--; w.textContent = left; if (left <= 0 || !w.isConnected) { clearInterval(t); btns.forEach((b) => { b.disabled = false; }); } }, 1000);
      }
    }
    render();
  }

  function done(sub, right, total, extra, actions, back, scoreLine) {
    const p = right / total;
    $app.innerHTML = `${head('Kết quả', back)}
      <main class="wrap"><section class="card center">
        <div class="big">${p >= 0.9 ? '🏆' : p >= 0.7 ? '👍' : '💪'}</div>
        <h1>${scoreLine || `Em đúng ${right}/${total} câu`}</h1>
        ${extra || ''}
        <p>${p >= 0.9 ? 'Xuất sắc! Em nắm bài rất chắc.' : p >= 0.7 ? 'Khá tốt! Xem lại các câu sai nhé.' : 'Em đọc lại phần kiến thức cần nhớ rồi luyện thêm nhé!'}</p>
        <div class="acts">${actions.map(([s, a, t], k) => `<button class="btn ${k ? 'ghost' : 'main'}" data-go="${s}" data-args="${a}">${t}</button>`).join('')}</div>
      </section></main>`;
  }

  // ---------- Ôn câu sai ----------
  function review(sid) {
    const sub = byId(sid); const weak = weakOf(sid);
    if (!weak.length) return subject(sid);
    const qs = [];
    for (const w of shuffle(weak)) {
      const les = lessonOf(sub, w.l); if (!les) continue;
      const alts = les.questions.filter((x) => x.c === w.c);
      const fresh = alts.filter((x) => qid(x) !== w.last);
      for (let k = 0; k < w.need && qs.length < 10; k++) qs.push(build(pick(fresh.length ? fresh : alts), les.id));
    }
    quiz(sub, 'Ôn câu sai', qs, (right, total, gained) => done(sub, right, total, `<p>Còn <b>${weakOf(sid).length}</b> ý cần ôn.</p>${gained ? gainLine(gained) : ''}`, [
      ...(weakOf(sid).length ? [['review', sid, 'Ôn tiếp']] : []), ['subject', sid, 'Về danh sách bài']], ['subject', sid]), null, { review: true });
  }

  // ---------- Kiểm tra ----------
  function testIntro(sid, part) {
    const sub = byId(sid);
    const lessons = sub.lessons.filter((l) => part === 'all' || String(l.part) === String(part));
    const label = part === 'all' ? 'Kiểm tra cả năm' : `Kiểm tra ${sub.parts.find((p) => String(p.id) === String(part)).name}`;
    const hist = (store.get('tests', {})[sid + ':' + part] || []).slice(0, 3);
    $app.innerHTML = `${head('Kiểm tra', ['subject', sid])}
      <main class="wrap"><section class="card">
        <h1>📝 ${label}</h1>
        <ul class="sum">
          <li><b>${TEST_LEN} câu</b> lấy ngẫu nhiên từ ${lessons.length} bài: ${lessons.map((l) => `${word(sub)} ${l.no}`).join(', ')}.</li>
          <li>Chấm theo <b>thang điểm 10</b>. Mỗi lần làm là một đề khác.</li>
          <li>Làm xong mới xem đáp án và giải thích.</li>
        </ul>
        ${hist.length ? `<p class="note">Các lần gần đây: ${hist.map((h) => `<b>${fmt10(h.score)}</b> điểm (${new Date(h.at).toLocaleDateString('vi-VN')})`).join(' · ')}</p>` : ''}
        <button class="btn main wide" id="go">Bắt đầu làm bài</button>
      </section></main>`;
    document.getElementById('go').addEventListener('click', () => test(sub, part, label, lessons));
  }

  /** Điểm Vika khi nộp bài kiểm tra/đề. Làm quá nhanh mà dưới trung bình thì coi là bấm bừa: không thưởng và bị phạt. */
  function paperPoints(key, pts, n, low, began) {
    const rate = (() => { let r = 0; award((s) => { r = PT.play(s, key); return 0; }); return r; })();
    const rushed = low && n >= R.rushRun && Date.now() - began < R.rushMs * n;
    return (rushed ? award(() => -R.rushFine, 'làm bài quá vội') : award(() => PT.scaled(pts, rate), 'nộp bài')) + countAnswers(n);
  }

  function test(sub, part, label, lessons) {
    const pool = lessons.flatMap((l) => l.questions.map((q) => ({ q, lessonId: l.id })));
    const qs = pickQuestions(pool, TEST_LEN);
    const answers = {}, began = Date.now();
    let cur = 0;
    function render() {
      const q = qs[cur];
      $app.innerHTML = `${head(label, ['subject', sub.id])}
        <main class="wrap">
          <div class="bar"><span>Câu ${cur + 1}/${qs.length}</span><span>Đã làm ${Object.keys(answers).length}/${qs.length}</span></div>
          <div class="navq">${qs.map((x, k) => `<button class="nq${k === cur ? ' cur' : ''}${answers[k] !== undefined ? ' dn' : ''}" data-q="${k}">${k + 1}</button>`).join('')}</div>
          ${passage(q.lessonId)}
          <article class="card q">
            ${q.t === 'tf' ? '<span class="chip">Đúng hay sai?</span>' : ''}
            <div class="qt">${q.q}</div>
            ${figBox(q)}
            <div class="ans">${answerHTML(q, { sel: answers[cur] })}</div>
          </article>
          <div class="acts"><button class="btn ghost" id="pv" ${cur ? '' : 'disabled'}>← Câu trước</button>${cur < qs.length - 1 ? '<button class="btn ghost" id="nx">Câu sau →</button>' : ''}<button class="btn main" id="sb">Nộp bài</button></div>
          <div id="confirm"></div>
        </main>`;
      bindAnswer($app.querySelector('.card.q'), (k) => {
        answers[cur] = k;
        if (q.t === 'tap') { render(); return; } // câu chạm: hiện chỗ đã chọn, bấm "Câu sau" để đi tiếp
        if (cur < qs.length - 1) cur++; render();
      });
      $app.querySelectorAll('.nq').forEach((b) => b.addEventListener('click', () => { cur = +b.dataset.q; render(); }));
      document.getElementById('pv').addEventListener('click', () => { cur--; render(); });
      const nx = document.getElementById('nx'); if (nx) nx.addEventListener('click', () => { cur++; render(); });
      document.getElementById('sb').addEventListener('click', () => {
        const left = qs.length - Object.keys(answers).length;
        if (!left) return finish();
        document.getElementById('confirm').innerHTML = `<div class="fb no"><p>Em còn <b>${left}</b> câu chưa làm. Nộp bài luôn chứ?</p><div class="row"><button class="btn main" id="yes">Nộp bài</button><button class="btn ghost" id="no">Làm tiếp</button></div></div>`;
        document.getElementById('yes').addEventListener('click', finish);
        document.getElementById('no').addEventListener('click', () => { document.getElementById('confirm').innerHTML = ''; });
      });
    }
    function finish() {
      let right = 0;
      qs.forEach((q, k) => { const ok = answers[k] !== undefined && q.opts[answers[k]] === q.ans; if (ok) right++; record(sub, q, ok); });
      const sc = score10(right, qs.length);
      const tests = store.get('tests', {}); const key = sub.id + ':' + part;
      tests[key] = [{ score: sc, at: Date.now() }, ...(tests[key] || [])].slice(0, 20); store.set('tests', tests);
      const gained = paperPoints(`test:${key}`, sc * R.testX, Object.keys(answers).length, sc < 5, began);
      window.scrollTo(0, 0);
      $app.innerHTML = `${head('Kết quả', ['subject', sub.id])}
        <main class="wrap">
          <section class="card center"><div class="big">${sc >= 9 ? '🏆' : sc >= 7 ? '👍' : '💪'}</div><h1>${fmt10(sc)} điểm</h1><p>Đúng ${right}/${qs.length} câu · ${label}</p>${gainLine(gained, `test:${key}`)}
            <div class="acts"><button class="btn main" data-go="testIntro" data-args="${sub.id}|${part}">Làm đề khác</button>${weakOf(sub.id).length ? `<button class="btn ghost" data-go="review" data-args="${sub.id}">Ôn câu sai</button>` : ''}<button class="btn ghost" data-go="subject" data-args="${sub.id}">Về danh sách bài</button></div></section>
          <h2 class="sec">Xem lại bài làm</h2>
          ${qs.map((q, k) => {
            const a = answers[k], ok = a !== undefined && q.opts[a] === q.ans;
            const les = lessonOf(sub, q.lessonId);
            return `<details class="card rv ${ok ? 'ok' : 'no'}"><summary>${ok ? '✅' : a === undefined ? '⬜' : '❌'} Câu ${k + 1} <small>· ${word(sub)} ${les.no}</small></summary>
              <div class="qt">${q.q}</div>${figBox(q)}${q.t === 'tap' ? answerHTML(q, { lock: true, ok: q.opts.indexOf(q.ans), no: a }) : ''}
              <p>Em chọn: <b>${a === undefined ? 'bỏ trống' : q.opts[a]}</b>${ok ? '' : ` · Đáp án: <b>${q.ans}</b>`}</p><p class="ex"><b>Giải thích:</b> ${q.e}</p></details>`;
          }).join('')}
        </main>`;
    }
    render();
  }

  // ---------- Đề kiểm tra định kì ----------
  const HS = window.ONTAP_HISTORY;
  const deName = (de) => (de ? `Đề ${de}` : 'Đề ngẫu nhiên');
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  /** Ghép đề: chia đều số câu trắc nghiệm cho các bài, giữ thứ tự bài như đề thật; chọn câu tự luận. */
  function makeExam(sub, ex, de) {
    const F = sub.examFormat, rnd = seeded(de ? 1000 * (sub.exams.indexOf(ex) + 1) + de : (Date.now() & 0xffffff));
    const lessons = ex.lessons.map((id) => lessonOf(sub, id));
    const quota = lessons.map(() => Math.floor(F.mcq / lessons.length));
    let left = F.mcq - quota.reduce((a, b) => a + b, 0);
    const bySize = lessons.map((l, i) => i).sort((a, b) => lessons[b].questions.length - lessons[a].questions.length);
    if (lessons.length > F.mcq) {
      // Nhiều bài hơn số câu (Toán): rải đều câu hỏi theo thứ tự bài để đề phủ mọi chủ đề
      const step = lessons.length / F.mcq, off = rnd() * step;
      for (let k = 0; k < F.mcq; k++) quota[Math.min(lessons.length - 1, Math.floor(off + k * step))]++;
      left = 0;
    }
    for (let k = 0; left > 0; k++, left--) quota[bySize[k % bySize.length]]++;
    const qs = lessons.flatMap((l, i) => pickQuestions(l.questions.map((q) => ({ q, lessonId: l.id })), quota[i], rnd, false));
    const epool = lessons.flatMap((l) => (l.essays || []).map((e) => ({ ...e, lessonId: l.id })));
    const essays = [];
    for (const e of shuffle(epool, rnd)) { if (essays.length < F.essays && !essays.some((x) => x.lessonId === e.lessonId)) essays.push(e); }
    for (const e of shuffle(epool, rnd)) { if (essays.length < F.essays && !essays.includes(e)) essays.push(e); }
    essays.sort((a, b) => ex.lessons.indexOf(a.lessonId) - ex.lessons.indexOf(b.lessonId));
    return { qs, essays };
  }

  function examIntro(sid, exId) {
    const sub = byId(sid), ex = sub && (sub.exams || []).find((e) => e.id === exId); if (!ex) return home();
    const F = sub.examFormat, hist = store.get('exams', {})[sid + ':' + exId] || [];
    const des = Array.from({ length: F.fixed }, (_, i) => i + 1), sums = des.map((de) => HS.summary(hist, de));
    const log = (de) => {
      const a = HS.attempts(hist, de); if (!a.length) return '';
      const s = HS.summary(hist, de);
      return `<details class="card dlog ${de ? s.state : ''}"><summary><b>${deName(de)}</b> · ${s.times} lần <small>${a.slice(-5).map((x) => fmt10(x.total)).join(' → ')}</small></summary>
        <div class="hist">${a.slice().reverse().map((h, k) => `<div><span>${de ? `Lần ${h.n}` : 'Đề ngẫu nhiên'} · ${new Date(h.at).toLocaleDateString('vi-VN')}${k === 0 ? ' · gần nhất' : ''}</span><b>${h.total >= HS.FULL ? '🏆 ' : ''}${fmt10(h.total)} điểm</b><small>Trắc nghiệm ${fmt10(h.mcq)}/${fmt10(F.mcq * F.mcqPoint)}${h.graded ? ` + tự luận ${fmt10(h.essay)}/${fmt10(F.essays * F.essayPoint)}` : ' · tự luận chưa chấm'}</small></div>`).join('')}</div></details>`;
    };
    $app.innerHTML = `${head(ex.name, ['subject', sid])}
      <main class="wrap">
        <section class="card">
          <span class="chip">Đề kiểm tra định kì</span>
          <h1>📝 Đề kiểm tra ${ex.name}</h1>
          <p>Môn ${sub.name} 3 · Thời gian <b>${F.minutes} phút</b> · Phạm vi: ${ex.lessons.map((id) => `${word(sub)} ${lessonOf(sub, id).no}`).join(', ')}.</p>
          <div class="pairs">
            <div><b>Phần I. Trắc nghiệm (${fmt10(F.mcq * F.mcqPoint)} điểm)</b><span>${F.mcq} câu, mỗi câu ${fmt10(F.mcqPoint)} điểm. App tự chấm.</span></div>
            <div><b>Phần II. Tự luận (${fmt10(F.essays * F.essayPoint)} điểm)</b><span>${F.essays} câu, mỗi câu ${fmt10(F.essayPoint)} điểm. Bé viết câu trả lời; <b>bố mẹ chấm</b> theo đáp án gợi ý.</span></div>
          </div>
          <p class="note">Hết giờ, bài tự động nộp. Mỗi đề số 1–${F.fixed} luôn cùng một bộ câu hỏi để làm lại và so sánh điểm, nhưng thứ tự câu và vị trí đáp án được trộn lại mỗi lần làm; "Đề ngẫu nhiên" mỗi lần một bộ câu khác.</p>
        </section>
        <h2 class="sec">Chọn đề <small class="mut">· đã làm ${sums.filter((s) => s.times).length}/${F.fixed}, đạt tối đa ${sums.filter((s) => s.state === 'full').length}/${F.fixed}</small></h2>
        <p class="legend"><span class="lg">Chưa làm</span><span class="lg did">Đã làm</span><span class="lg full">🏆 Đạt 10 điểm</span></p>
        <div class="degrid">
          ${des.map((de, i) => { const s = sums[i]; return `<button class="dec ${s.state}" data-de="${de}"><b>${s.state === 'full' ? '🏆 ' : s.times ? '✓ ' : ''}Đề ${de}</b>${s.times ? `<span>Lần ${s.times}: <b>${fmt10(s.last.total)}</b> điểm</span><small>Cao nhất: ${fmt10(s.best)} · ${s.state === 'full' ? 'Đã đạt tối đa' : 'Làm lại để lên 10'}</small>` : '<small>Chưa làm</small>'}</button>`; }).join('')}
          <button class="dec rnd" data-de="0"><b>🎲 Đề ngẫu nhiên</b><small>Mỗi lần một đề mới</small></button>
        </div>
        ${hist.length ? `<h2 class="sec">Lịch sử từng đề</h2>${[...des, 0].map(log).join('')}` : ''}
      </main>`;
    $app.querySelectorAll('.dec').forEach((b) => b.addEventListener('click', () => exam(sub, ex, +b.dataset.de)));
  }

  /** Dòng so sánh với lần làm trước của cùng đề. */
  function versus(c, sc) {
    if (sc >= HS.FULL) return '<p class="versus up">🏆 Em đã đạt điểm tối đa đề này!</p>';
    if (!c) return '<p class="versus">Đây là lần đầu em làm đề này. Xem lại câu sai rồi làm lại để lên 10 nhé.</p>';
    const what = c.whole ? 'Lần trước' : 'Trắc nghiệm lần trước', d = fmt10(Math.abs(c.diff));
    return `<p class="versus${c.diff > 0 ? ' up' : ''}">${what} <b>${fmt10(c.from)}</b> → lần này <b>${fmt10(c.to)}</b> ${c.diff > 0 ? `· tăng ${d} điểm 🎉` : c.diff < 0 ? `· giảm ${d} điểm, em xem lại câu sai nhé` : '· bằng lần trước'}</p>`;
  }

  function exam(sub, ex, de) {
    const F = sub.examFormat, { qs, essays } = makeExam(sub, ex, de);
    const label = `${ex.name} · ${de ? 'Đề ' + de : 'Đề ngẫu nhiên'}`;
    const answers = {}, written = essays.map(() => ''), began = Date.now();
    const total = qs.length + essays.length;
    let cur = 0, remain = F.minutes * 60, finished = false;
    const timer = setInterval(() => {
      if (finished || !document.getElementById('clock')) { clearInterval(timer); return; }
      remain--;
      const c = document.getElementById('clock');
      c.textContent = '⏱ ' + fmtTime(Math.max(0, remain)); c.classList.toggle('low', remain <= 300);
      if (remain <= 0) { clearInterval(timer); finish(true); }
    }, 1000);
    const doneCount = () => Object.keys(answers).length + written.filter((w) => w.trim()).length;
    function render() {
      const isEssay = cur >= qs.length, q = qs[cur], e = essays[cur - qs.length];
      $app.innerHTML = `${head(label, ['examIntro', `${sub.id}|${ex.id}`])}
        <main class="wrap">
          <div class="bar"><span>${isEssay ? 'Phần II. Tự luận' : 'Phần I. Trắc nghiệm'} · Câu ${cur + 1}/${total}</span><span id="clock" class="clock${remain <= 300 ? ' low' : ''}">⏱ ${fmtTime(remain)}</span></div>
          <div class="navq">${Array.from({ length: total }, (_, k) => `<button class="nq${k === cur ? ' cur' : ''}${(k < qs.length ? answers[k] !== undefined : written[k - qs.length].trim()) ? ' dn' : ''}${k >= qs.length ? ' es' : ''}" data-q="${k}">${k + 1}</button>`).join('')}</div>
          ${passage(isEssay ? e.lessonId : q.lessonId)}
          ${isEssay ? `<article class="card q">
              <span class="chip">Tự luận · ${fmt10(F.essayPoint)} điểm</span>
              <div class="qt">${e.q}</div>
              <textarea id="essay" rows="6" placeholder="Em viết câu trả lời vào đây (bố mẹ có thể viết giúp nếu em đọc to câu trả lời)">${written[cur - qs.length].replace(/</g, '&lt;')}</textarea>
            </article>` : `<article class="card q">
              ${q.t === 'tf' ? '<span class="chip">Đúng hay sai?</span>' : ''}
              <div class="qt">${q.q}</div>
              ${figBox(q)}
              <div class="ans">${answerHTML(q, { sel: answers[cur] })}</div>
            </article>`}
          <div class="acts"><button class="btn ghost" id="pv" ${cur ? '' : 'disabled'}>← Câu trước</button>${cur < total - 1 ? '<button class="btn ghost" id="nx">Câu sau →</button>' : ''}<button class="btn main" id="sb">Nộp bài</button></div>
          <div id="confirm"></div>
        </main>`;
      if (isEssay) document.getElementById('essay').addEventListener('input', (ev) => { written[cur - qs.length] = ev.target.value; });
      else bindAnswer($app.querySelector('.card.q'), (k) => { answers[cur] = k; if (q.t !== 'tap' && cur < total - 1) cur++; render(); });
      $app.querySelectorAll('.nq').forEach((b) => b.addEventListener('click', () => { cur = +b.dataset.q; render(); }));
      document.getElementById('pv').addEventListener('click', () => { cur--; render(); });
      const nx = document.getElementById('nx'); if (nx) nx.addEventListener('click', () => { cur++; render(); });
      document.getElementById('sb').addEventListener('click', () => {
        const left = total - doneCount();
        if (!left) return finish(false);
        document.getElementById('confirm').innerHTML = `<div class="fb no"><p>Em còn <b>${left}</b> câu chưa làm. Nộp bài luôn chứ?</p><div class="row"><button class="btn main" id="yes">Nộp bài</button><button class="btn ghost" id="no">Làm tiếp</button></div></div>`;
        document.getElementById('yes').addEventListener('click', () => finish(false));
        document.getElementById('no').addEventListener('click', () => { document.getElementById('confirm').innerHTML = ''; });
      });
    }
    function finish(timeUp) {
      if (finished) return; finished = true; clearInterval(timer);
      let right = 0;
      qs.forEach((q, k) => { const ok = answers[k] !== undefined && q.opts[answers[k]] === q.ans; if (ok) right++; record(sub, q, ok); });
      const mcq = right * F.mcqPoint;
      const all = store.get('exams', {}), key = sub.id + ':' + ex.id;
      const rec = { de, mcq, essay: 0, total: mcq, graded: false, at: Date.now() };
      const prev = HS.attempts(all[key], de).pop(); all[key] = HS.add(all[key], rec); store.set('exams', all);
      const times = all[key][0].n;
      const gained = paperPoints(`exam:${key}`, mcq * R.examX, Object.keys(answers).length, right * 2 < qs.length, began);
      const marks = essays.map(() => null);
      const save = () => {
        const a = store.get('exams', {}), list = a[key] || [], r = list.find((x) => x.at === rec.at); if (!r) return;
        r.essay = marks.reduce((s, m) => s + (m || 0), 0); r.graded = marks.every((m) => m !== null); r.total = r.mcq + r.essay; store.set('exams', a);
      };
      window.scrollTo(0, 0);
      const paint = () => {
        const essay = marks.reduce((s, m) => s + (m || 0), 0), graded = marks.every((m) => m !== null), sc = mcq + essay;
        $app.innerHTML = `${head('Kết quả', ['examIntro', `${sub.id}|${ex.id}`])}
          <main class="wrap">
            ${timeUp ? '<p class="fb no">⏰ Hết giờ! Bài đã được nộp tự động.</p>' : ''}
            <section class="card center"><div class="big">${sc >= 9 ? '🏆' : sc >= 7 ? '👍' : '💪'}</div>
              <h1>${fmt10(sc)} điểm${graded ? '' : ' <small class="mut">(chưa chấm xong tự luận)</small>'}</h1>
              <p>${label}${de ? ` · Lần ${times}` : ''}</p>${gainLine(gained, `exam:${key}`)}
              ${de ? versus(HS.compare(prev, { mcq, total: sc, graded }), sc) : ''}
              <div class="scorebar"><div><span>Trắc nghiệm</span><b>${fmt10(mcq)}/${fmt10(F.mcq * F.mcqPoint)}</b><small>Đúng ${right}/${qs.length} câu</small></div><div><span>Tự luận</span><b>${graded ? fmt10(essay) : '…'}/${fmt10(F.essays * F.essayPoint)}</b><small>${graded ? 'Bố mẹ đã chấm' : 'Bố mẹ chấm bên dưới'}</small></div></div>
              <div class="acts">${de && sc < HS.FULL ? `<button class="btn main" id="again">Làm lại đề ${de}</button>` : ''}<button class="btn ${de && sc < HS.FULL ? 'ghost' : 'main'}" data-go="examIntro" data-args="${sub.id}|${ex.id}">Chọn đề khác</button>${weakOf(sub.id).length ? `<button class="btn ghost" data-go="review" data-args="${sub.id}">Ôn câu sai</button>` : ''}</div></section>
            <h2 class="sec">Phần II. Tự luận — bố mẹ chấm</h2>
            ${essays.map((e, k) => `<article class="card essay-g">
              <div class="qt">Câu ${qs.length + k + 1}. ${e.q} <small class="mut">(${word(sub)} ${lessonOf(sub, e.lessonId).no})</small></div>
              <p class="mine"><b>Bài làm của em:</b> ${written[k].trim() ? written[k].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>') : '<i>(bỏ trống — bé có thể trả lời miệng)</i>'}</p>
              <p class="key"><b>Đáp án gợi ý:</b> ${e.g}</p>
              <div class="marks">Cho điểm: ${[0, 0.25, 0.5, 0.75, 1].map((m) => `<button class="mk${marks[k] === m ? ' on' : ''}" data-e="${k}" data-m="${m}">${fmt10(m)}</button>`).join('')}</div>
            </article>`).join('')}
            <h2 class="sec">Phần I. Trắc nghiệm — xem lại</h2>
            ${qs.map((q, k) => {
              const a = answers[k], ok = a !== undefined && q.opts[a] === q.ans;
              return `<details class="card rv ${ok ? 'ok' : 'no'}"><summary>${ok ? '✅' : a === undefined ? '⬜' : '❌'} Câu ${k + 1} <small>· ${word(sub)} ${lessonOf(sub, q.lessonId).no}</small></summary>
                <div class="qt">${q.q}</div>${figBox(q)}${q.t === 'tap' ? answerHTML(q, { lock: true, ok: q.opts.indexOf(q.ans), no: a }) : ''}
                <p>Em chọn: <b>${a === undefined ? 'bỏ trống' : q.opts[a]}</b>${ok ? '' : ` · Đáp án: <b>${q.ans}</b>`}</p><p class="ex"><b>Giải thích:</b> ${q.e}</p></details>`;
            }).join('')}
          </main>`;
        const ag = document.getElementById('again'); if (ag) ag.addEventListener('click', () => { window.scrollTo(0, 0); exam(sub, ex, de); });
        $app.querySelectorAll('.mk').forEach((b) => b.addEventListener('click', () => { marks[+b.dataset.e] = +b.dataset.m; save(); const y = window.scrollY; paint(); window.scrollTo(0, y); }));
      };
      paint();
    }
    render();
  }

  sync.pull().then(home);
})();
