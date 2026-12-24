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
    { name: 'Toán', icon: '➗' }, { name: 'Tiếng Việt', icon: '📖' }, { name: 'Tự nhiên và Xã hội', icon: '🌿' },
    { name: 'Tin học', icon: '💻' }, { name: 'Đạo đức', icon: '🤝' }, { name: 'Tiếng Anh', icon: '🔤' },
  ];

  // ---------- Lưu trữ ----------
  const store = {
    get(k, f) { try { const v = localStorage.getItem('saoon:' + k); return v ? JSON.parse(v) : f; } catch (e) { return f; } },
    set(k, v) { try { localStorage.setItem('saoon:' + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } },
  };

  // ---------- Tiện ích ----------
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const byId = (sid) => SUBJECTS.find((s) => s.id === sid);
  const lessonOf = (sub, lid) => sub.lessons.find((l) => l.id === lid);
  const starStr = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  const starsFor = (r, t) => { const p = r / t; return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.5 ? 1 : 0; };
  const score10 = (r, t) => Math.round((r / t) * 20) / 2; // làm tròn 0,5 điểm
  const fmt10 = (x) => String(x).replace('.', ',');

  /** Tạo câu hỏi để hiển thị: trộn thứ tự đáp án; câu Đúng/Sai có 2 lựa chọn. */
  function build(q, lessonId) {
    if (q.t === 'tf') return { ...q, lessonId, opts: ['Đúng', 'Sai'], ans: q.a ? 'Đúng' : 'Sai' };
    if (q.t === 'tap') { const names = DV.DEV[q.dev].parts.map((p) => p.n); return { ...q, lessonId, opts: names, ans: names[q.part] }; }
    return { ...q, lessonId, opts: shuffle(q.o), ans: q.o[0] };
  }
  /** Mã nhận diện câu hỏi (cùng đề nhưng khác hình vẫn là câu khác). */
  const qid = (q) => q.q + '|' + (q.fig || '') + '|' + (q.part !== undefined ? q.part : '');
  /** Hình kèm đề (không dùng cho câu chạm). */
  const figBox = (q, skip) => (q.fig && q.fig !== skip && DV.figOf(q.fig) ? `<div class="fig-box">${DV.figOf(q.fig)}</div>` : '');
  /** Vùng trả lời: các lựa chọn, hoặc hình để chạm. st: { sel, ok, no } */
  function answerHTML(q, st = {}) {
    if (q.t === 'tap') {
      const o = { tap: !st.lock, sel: st.sel };
      if (st.ok !== undefined) { o.ok = st.ok; if (st.no !== st.ok) o.no = st.no; }
      return `<div class="fig-box tapbox">${DV.devSvg(q.dev, o)}</div>${st.lock ? '' : '<p class="taphint">👆 Chạm vào bộ phận trên hình</p>'}`;
    }
    return `<div class="opts${q.t === 'tf' ? ' two' : ''}">${q.opts.map((o, k) => `<button class="opt${st.sel === k ? ' sel' : ''}${st.ok === k ? ' ok' : ''}${st.no === k && st.no !== st.ok ? ' no' : ''}" data-k="${k}" ${st.lock ? 'disabled' : ''}><i>${q.t === 'tf' ? (k ? '✗' : '✓') : L[k]}</i><span>${o}</span></button>`).join('')}</div>`;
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
  function pickQuestions(pool, n) {
    const byC = {};
    for (const it of pool) (byC[it.q.c] = byC[it.q.c] || []).push(it);
    const groups = shuffle(Object.values(byC).map((g) => shuffle(g)));
    const out = [];
    for (let round = 0; out.length < n; round++) {
      let added = false;
      for (const g of groups) { if (g[round] && out.length < n) { out.push(g[round]); added = true; } }
      if (!added) break;
    }
    return shuffle(out).map((it) => build(it.q, it.lessonId));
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
    if (!ok) weak[key] = { s: sub.id, l: q.lessonId, c: q.c, need: MASTER, last: qid(q), n: ((weak[key] && weak[key].n) || 0) + 1 };
    else if (weak[key]) { weak[key].need--; weak[key].last = qid(q); if (weak[key].need <= 0) delete weak[key]; }
    store.set('weak', weak);
  }
  const weakOf = (sid) => Object.values(store.get('weak', {})).filter((w) => w.s === sid);
  const progOf = (sid) => store.get('prog', {})[sid] || {};
  function setStars(sid, lid, stars) {
    const all = store.get('prog', {}); const p = all[sid] || {};
    p[lid] = Math.max(p[lid] || 0, stars); all[sid] = p; store.set('prog', all);
  }

  // ---------- Điều hướng ----------
  function go(screen, ...args) { window.scrollTo(0, 0); ({ home, subject, lesson, learn, review, testIntro, concepts })[screen](...args); }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-go]');
    if (!el || el.disabled) return;
    go(el.dataset.go, ...(el.dataset.args ? el.dataset.args.split('|') : []));
  });
  const head = (title, back) => `<div class="topbar"><div class="tb-in">${back ? `<button class="back" data-go="${back[0]}" data-args="${back[1] || ''}" aria-label="Quay lại">←</button>` : '<span class="logo" aria-hidden="true">★</span>'}<b>${title}</b><span class="grade">Lớp 3</span></div></div>`;

  // ---------- Trang chủ: chọn môn ----------
  function home() {
    $app.innerHTML = `${head('SaoÔn')}
      <main class="wrap">
        <section class="hello">
          <h1>Ôn bài lớp 3 theo sách Kết nối tri thức</h1>
          <p>Chọn môn học. Mỗi bài có phần kiến thức cần nhớ và câu hỏi ôn tập kèm lời giải.</p>
        </section>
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
        ${sub.parts.map((pt) => `
          <section class="part">
            <div class="part-h"><h2>${pt.name}</h2><button class="mini" data-go="testIntro" data-args="${sid}|${pt.id}">Kiểm tra phần ${pt.id}</button></div>
            ${sub.lessons.filter((l) => l.part === pt.id).map((l) => {
              const s = st[sid + ':' + l.id], pct = s && s.total ? Math.round((100 * s.right) / s.total) : null;
              return `<button class="les${p[l.id] ? ' done' : ''}" data-go="lesson" data-args="${sid}|${l.id}">
                <span class="no">${l.no}</span><span class="lt">Bài ${l.no}. ${l.title}<small>${(() => { const g = learnedOf(sid, l.id).length, n = (l.learn || []).length; return `${g >= n && n ? '📖 Đã học' : g ? `📖 Học ${g}/${n} mục` : '📖 Chưa học'} · ${pct === null ? 'chưa luyện' : `đúng ${pct}%`}`; })()}</small></span><span class="st">${starStr(p[l.id] || 0)}</span></button>`;
            }).join('')}
          </section>`).join('')}
        <p class="note">Câu hỏi do SaoÔn soạn theo nội dung từng bài trong sách, không phải tài liệu chính thức của Nhà xuất bản.</p>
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
    $app.innerHTML = `${head(`Bài ${les.no}`, ['subject', sid])}
      <main class="wrap">
        <section class="les-hero">
          <span class="chip">${sub.parts.find((p) => p.id === les.part).name}</span>
          <h1>Bài ${les.no}. ${les.title}</h1>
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
    quiz(sub, `Bài ${les.no}`, qs, (right, total) => {
      const stars = starsFor(right, total);
      setStars(sid, les.id, stars);
      done(sub, right, total, `<p class="stars-big">${starStr(stars)}</p>`, [
        ['lesson', `${sid}|${les.id}`, 'Về bài học'],
        ...(nextL ? [['lesson', `${sid}|${nextL.id}`, `Bài tiếp: ${nextL.title}`]] : []),
        ['subject', sid, 'Về danh sách bài'],
      ], ['lesson', `${sid}|${les.id}`]);
    }, ['lesson', `${sid}|${les.id}`]);
  }

  // ---------- Học từng mục ----------
  function learn(sid, lid, k) {
    const sub = byId(sid), les = sub && lessonOf(sub, lid); if (!les) return home();
    const secs = les.learn || []; k = +k;
    if (k >= secs.length) return learnEnd(sub, les);
    const sec = secs[k];
    markLearned(sid, lid, k);
    const pool = sec.ask ? les.questions.filter((q) => q.c === sec.ask) : [];
    const q = pool.length ? build(pick(pool), les.id) : null;
    $app.innerHTML = `${head(`Bài ${les.no} · Học bài`, ['lesson', `${sid}|${lid}`])}
      <main class="wrap">
        <div class="dots">${secs.map((_, j) => `<button class="dot${j === k ? ' cur' : j < k ? ' dn' : ''}" data-go="learn" data-args="${sid}|${lid}|${j}" aria-label="Mục ${j + 1}"></button>`).join('')}<span>Mục ${k + 1}/${secs.length}</span></div>
        <article class="card learn">
          <h1><span class="mn">${k + 1}</span>${sec.t}</h1>
          ${sec.fig && FIG[sec.fig] ? `<div class="fig-box">${FIG[sec.fig]}</div>` : ''}
          ${sec.explore ? `<div class="fig-box explore">${DV.devSvg(sec.explore, { tap: true, tags: true })}</div><div class="exinfo" id="exinfo">👆 Chạm vào từng bộ phận trên hình để xem tên và tác dụng.</div>` : ''}
          <div class="lbody">${sec.html}</div>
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
    const sid = sub.id;
    $app.innerHTML = `${head(`Bài ${les.no} · Học bài`, ['lesson', `${sid}|${les.id}`])}
      <main class="wrap">
        <section class="card center"><div class="big">🎓</div><h1>Em đã học xong Bài ${les.no}!</h1><p>Đọc lại phần tóm tắt rồi luyện tập để nhận sao nhé.</p></section>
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
    quiz(sub, '📘 Ôn khái niệm', qs, (right, total) => done(sub, right, total, '', [
      ['concepts', `${sid}|${lid}`, 'Ôn lượt khác'], [back[0], back[1], lid === 'all' ? 'Về danh sách bài' : 'Về bài học']], back), back);
  }

  // ---------- Bộ chạy câu hỏi ----------
  function quiz(sub, title, qs, onDone, back) {
    qs = qs.slice();
    const base = qs.length;
    let i = 0, right = 0;
    const mainNo = (k) => qs.slice(0, k + 1).filter((x) => !x.bonus).length;
    function render() {
      if (i >= qs.length) return onDone(right, base);
      const q = qs[i], no = mainNo(i);
      $app.innerHTML = `${head(title, back || ['subject', sub.id])}
        <main class="wrap">
          <div class="bar"><span>${q.bonus ? '🔁 Câu khác cùng ý' : `Câu ${no}/${base}`}</span><span>Đúng ${right}</span></div>
          <div class="prog"><div style="width:${(100 * (no - (q.bonus ? 0 : 1))) / base}%"></div></div>
          ${q.bonus ? '<p class="bonus">Câu hỏi khác về cùng ý em vừa làm sai. Câu này không tính điểm.</p>' : ''}
          <article class="card q">
            ${q.t === 'tf' ? '<span class="chip">Đúng hay sai?</span>' : ''}
            <div class="qt">${q.q}</div>
            ${figBox(q)}
            <div class="ans">${answerHTML(q)}</div>
          </article>
          <div id="fb"></div>
        </main>`;
      bindAnswer($app.querySelector('.card.q'), check);
    }
    function check(k) {
      const q = qs[i], val = q.opts[k], ok = val === q.ans;
      if (ok && !q.bonus) right++;
      record(sub, q, ok);
      lockAnswer($app.querySelector('.card.q'), q, k);
      const last = i + 1 >= qs.length;
      document.getElementById('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">
          <h3>${ok ? '🎉 Chính xác!' : `😅 Chưa đúng. Đáp án: <b>${q.ans}</b>`}</h3>
          <p><b>Giải thích:</b> ${q.e}</p>
          <div class="row">${ok ? '' : '<button class="btn main" id="sim">🔁 Làm câu khác cùng ý</button>'}<button class="btn ${ok ? 'main' : 'ghost'}" id="next">${last ? 'Xem kết quả' : 'Câu tiếp theo →'}</button></div>
        </div>`;
      document.getElementById(ok ? 'next' : 'sim').focus();
      document.getElementById('next').addEventListener('click', () => { i++; render(); });
      const sim = document.getElementById('sim');
      if (sim) sim.addEventListener('click', () => { const nq = similar(sub, q); nq.bonus = true; qs.splice(i + 1, 0, nq); i++; render(); });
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
    quiz(sub, 'Ôn câu sai', qs, (right, total) => done(sub, right, total, `<p>Còn <b>${weakOf(sid).length}</b> ý cần ôn.</p>`, [
      ...(weakOf(sid).length ? [['review', sid, 'Ôn tiếp']] : []), ['subject', sid, 'Về danh sách bài']], ['subject', sid]));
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
          <li><b>${TEST_LEN} câu</b> lấy ngẫu nhiên từ ${lessons.length} bài: ${lessons.map((l) => `Bài ${l.no}`).join(', ')}.</li>
          <li>Chấm theo <b>thang điểm 10</b>. Mỗi lần làm là một đề khác.</li>
          <li>Làm xong mới xem đáp án và giải thích.</li>
        </ul>
        ${hist.length ? `<p class="note">Các lần gần đây: ${hist.map((h) => `<b>${fmt10(h.score)}</b> điểm (${new Date(h.at).toLocaleDateString('vi-VN')})`).join(' · ')}</p>` : ''}
        <button class="btn main wide" id="go">Bắt đầu làm bài</button>
      </section></main>`;
    document.getElementById('go').addEventListener('click', () => test(sub, part, label, lessons));
  }

  function test(sub, part, label, lessons) {
    const pool = lessons.flatMap((l) => l.questions.map((q) => ({ q, lessonId: l.id })));
    const qs = pickQuestions(pool, TEST_LEN);
    const answers = {};
    let cur = 0;
    function render() {
      const q = qs[cur];
      $app.innerHTML = `${head(label, ['subject', sub.id])}
        <main class="wrap">
          <div class="bar"><span>Câu ${cur + 1}/${qs.length}</span><span>Đã làm ${Object.keys(answers).length}/${qs.length}</span></div>
          <div class="navq">${qs.map((x, k) => `<button class="nq${k === cur ? ' cur' : ''}${answers[k] !== undefined ? ' dn' : ''}" data-q="${k}">${k + 1}</button>`).join('')}</div>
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
      window.scrollTo(0, 0);
      $app.innerHTML = `${head('Kết quả', ['subject', sub.id])}
        <main class="wrap">
          <section class="card center"><div class="big">${sc >= 9 ? '🏆' : sc >= 7 ? '👍' : '💪'}</div><h1>${fmt10(sc)} điểm</h1><p>Đúng ${right}/${qs.length} câu · ${label}</p>
            <div class="acts"><button class="btn main" data-go="testIntro" data-args="${sub.id}|${part}">Làm đề khác</button>${weakOf(sub.id).length ? `<button class="btn ghost" data-go="review" data-args="${sub.id}">Ôn câu sai</button>` : ''}<button class="btn ghost" data-go="subject" data-args="${sub.id}">Về danh sách bài</button></div></section>
          <h2 class="sec">Xem lại bài làm</h2>
          ${qs.map((q, k) => {
            const a = answers[k], ok = a !== undefined && q.opts[a] === q.ans;
            const les = lessonOf(sub, q.lessonId);
            return `<details class="card rv ${ok ? 'ok' : 'no'}"><summary>${ok ? '✅' : a === undefined ? '⬜' : '❌'} Câu ${k + 1} <small>· Bài ${les.no}</small></summary>
              <div class="qt">${q.q}</div>${figBox(q)}${q.t === 'tap' ? answerHTML(q, { lock: true, ok: q.opts.indexOf(q.ans), no: a }) : ''}
              <p>Em chọn: <b>${a === undefined ? 'bỏ trống' : q.opts[a]}</b>${ok ? '' : ` · Đáp án: <b>${q.ans}</b>`}</p><p class="ex"><b>Giải thích:</b> ${q.e}</p></details>`;
          }).join('')}
        </main>`;
    }
    render();
  }

  home();
})();
