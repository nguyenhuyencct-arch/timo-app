/*
 * Ngân hàng câu hỏi ôn tập Toán 3 — theo bộ sách Kết nối tri thức với cuộc sống.
 * Câu hỏi được SINH TỰ ĐỘNG theo từng dạng bài với bộ số ngẫu nhiên có hạt giống cố định
 * (mỗi lần chạy ra cùng một bộ câu). Bỏ qua các bài Luyện tập chung, Thực hành, Ôn tập:
 * dùng chức năng kiểm tra chủ đề / đề định kì để ôn các bài đó.
 * Mỗi bài: tóm tắt (sum), mục học bài (learn), câu hỏi (gen), khái niệm (kn), tự luận (es).
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const FIG = node ? require('../js/figures.js').FIG : root.ONTAP_FIG;

  // ---------- Tiện ích ----------
  const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const fmt = (n) => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : String(n));
  const DS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const read3 = (n, full) => {
    const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10, w = [];
    if (full || h) w.push(DS[h] + ' trăm');
    if (t === 0) { if (u) w.push((full || h ? 'linh ' : '') + DS[u]); }
    else if (t === 1) w.push('mười' + (u === 0 ? '' : u === 5 ? ' lăm' : ' ' + DS[u]));
    else w.push(DS[t] + ' mươi' + (u === 0 ? '' : u === 1 ? ' mốt' : u === 5 ? ' lăm' : ' ' + DS[u]));
    return w.join(' ');
  };
  const docSo = (n) => {
    if (n < 1000) return read3(n, false);
    const k = Math.floor(n / 1000), r = n % 1000;
    return `${read3(k, false)} nghìn${r ? ' ' + read3(r, true) : ''}`;
  };
  const hasTu = (n) => String(n).split('').some((d, i, a) => d === '4' && i > 0 && +a[i - 1] >= 2 && (a.length - i) % 3 === 1);
  const roman = (n) => { const m = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, r] of m) while (n >= v) { s += r; n -= v; } return s; };
  const pairs = (rows) => `<div class="pairs">${rows.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
  const steps = (rows) => `<ol class="steps">${rows.map((r) => `<li>${r}</li>`).join('')}</ol>`;
  const list = (cls, rows) => `<ul class="${cls}">${rows.map((r) => `<li>${r}</li>`).join('')}</ul>`;
  const tip = (s) => `<p class="tip">${s}</p>`;
  const warn = (s) => `<p class="warn">${s}</p>`;

  // ---------- Hình vẽ sinh tự động (ghi vào FIG) ----------
  const SV = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="fig" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const reg = (name, make) => { if (FIG && !FIG[name]) FIG[name] = make(); return name; };
  const TX = (x, y, s, o = '') => `<text x="${x}" y="${y}" font-size="16" font-weight="700" text-anchor="middle" fill="#1d2540" ${o}>${s}</text>`;
  const figFrac = (n, k, shape) => reg(`frac-${shape}-${n}-${k}`, () => {
    let body = '';
    if (shape === 'tron') {
      for (let i = 0; i < n; i++) {
        const a1 = (i / n) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
        const p = (a) => `${(90 + 70 * Math.cos(a)).toFixed(1)} ${(90 + 70 * Math.sin(a)).toFixed(1)}`;
        body += `<path d="M90 90 L${p(a1)} A70 70 0 0 1 ${p(a2)} Z" fill="${i < k ? '#ffb400' : '#fff'}" stroke="#3d6ae0" stroke-width="2.5"/>`;
      }
      return SV(180, 180, body, `Hình tròn chia ${n} phần bằng nhau, tô màu ${k} phần`);
    }
    const w = 240 / n;
    for (let i = 0; i < n; i++) body += `<rect x="${10 + i * w}" y="20" width="${w}" height="80" fill="${i < k ? '#ffb400' : '#fff'}" stroke="#3d6ae0" stroke-width="2.5"/>`;
    return SV(260, 120, body, `Hình chữ nhật chia ${n} phần bằng nhau, tô màu ${k} phần`);
  });
  const figSeg = (am, mb) => reg(`seg-${am}-${mb}`, () => {
    const L = 240, x0 = 20, xm = x0 + (L * am) / (am + mb), x1 = x0 + L;
    return SV(280, 90, `<line x1="${x0}" y1="50" x2="${x1}" y2="50" stroke="#3d6ae0" stroke-width="3"/>${[x0, xm, x1].map((x) => `<circle cx="${x}" cy="50" r="5" fill="#1d2540"/>`).join('')}${TX(x0, 80, 'A')}${TX(xm, 80, 'M')}${TX(x1, 80, 'B')}${TX((x0 + xm) / 2, 38, am + ' cm', 'font-size="14" fill="#ff7a45"')}${TX((xm + x1) / 2, 38, mb + ' cm', 'font-size="14" fill="#ff7a45"')}`, `Đoạn thẳng AB, điểm M ở giữa, AM ${am} cm, MB ${mb} cm`);
  });
  const figGoc = (deg, rot = 0) => reg(`goc-${deg}-${rot}`, () => {
    const a = (rot * Math.PI) / 180, b = ((rot + deg) * Math.PI) / 180, O = [70, 130];
    const P = (t, r) => [(O[0] + r * Math.cos(t)).toFixed(1), (O[1] - r * Math.sin(t)).toFixed(1)];
    const A = P(a, 130), B = P(b, 110);
    const mark = deg === 90 ? `<path d="M${P(a, 18).join(' ')} L${(O[0] + 18 * Math.cos(a) + 18 * Math.cos(b)).toFixed(1)} ${(O[1] - 18 * Math.sin(a) - 18 * Math.sin(b)).toFixed(1)} L${P(b, 18).join(' ')}" fill="none" stroke="#e0453a" stroke-width="2"/>` : '';
    return SV(230, 170, `<line x1="${O[0]}" y1="${O[1]}" x2="${A[0]}" y2="${A[1]}" stroke="#3d6ae0" stroke-width="4"/><line x1="${O[0]}" y1="${O[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#3d6ae0" stroke-width="4"/>${mark}<circle cx="${O[0]}" cy="${O[1]}" r="4" fill="#1d2540"/>${TX(O[0] - 14, O[1] + 18, 'O')}`, `Một góc đỉnh O`);
  });
  const figPoly = (kind, a, b, c, d) => reg(`poly-${kind}-${[a, b, c, d].filter((x) => x !== undefined).join('-')}`, () => {
    const lab = (x, y, s) => TX(x, y, s, 'font-size="14" fill="#ff7a45"');
    const st = 'fill="#eaf1ff" stroke="#3d6ae0" stroke-width="3"';
    if (kind === 'hcn' || kind === 'hv') {
      const W = kind === 'hv' ? 120 : 190, H = kind === 'hv' ? 120 : 110;
      return SV(260, 170, `<rect x="40" y="20" width="${W}" height="${H}" ${st}/>${lab(40 + W / 2, 14, a + ' cm')}${lab(40 + W + 26, 20 + H / 2 + 5, (kind === 'hv' ? a : b) + ' cm')}`, kind === 'hv' ? `Hình vuông cạnh ${a} cm` : `Hình chữ nhật dài ${a} cm, rộng ${b} cm`);
    }
    if (kind === 'tg') return SV(260, 170, `<polygon points="40,150 220,150 110,20" ${st}/>${lab(130, 168, a + ' cm')}${lab(46, 88, b + ' cm')}${lab(204, 88, c + ' cm')}`, `Hình tam giác có các cạnh ${a} cm, ${b} cm, ${c} cm`);
    return SV(260, 170, `<polygon points="30,150 230,150 200,30 60,50" ${st}/>${lab(130, 168, a + ' cm')}${lab(240, 95, b + ' cm')}${lab(130, 32, c + ' cm')}${lab(28, 100, d + ' cm')}`, `Hình tứ giác có các cạnh ${a} cm, ${b} cm, ${c} cm, ${d} cm`);
  });
  const figOO = (rows) => reg(`oo-${rows.join('_')}`, () => {
    const s = 30; let body = '';
    rows.forEach((r, y) => r.split('').forEach((ch, x) => { if (ch === '1') body += `<rect x="${10 + x * s}" y="${10 + y * s}" width="${s}" height="${s}" fill="#cfe0ff" stroke="#3d6ae0" stroke-width="2"/>`; }));
    return SV(20 + s * Math.max(...rows.map((r) => r.length)), 20 + s * rows.length, body, 'Hình ghép từ các ô vuông 1 cm²');
  });
  const figClock = (h, m) => reg(`dongho-${h}-${m}`, () => {
    const ha = (((h % 12) + m / 60) * 30 * Math.PI) / 180, ma = (m * 6 * Math.PI) / 180;
    const nums = Array.from({ length: 12 }, (_, i) => { const a = ((i + 1) * Math.PI) / 6; return `<text x="${(100 + Math.sin(a) * 70).toFixed(1)}" y="${(100 - Math.cos(a) * 70 + 6).toFixed(1)}" font-size="16" font-weight="700" text-anchor="middle" fill="#334">${i + 1}</text>`; }).join('');
    const ticksM = Array.from({ length: 60 }, (_, i) => { const a = (i * Math.PI) / 30, r1 = i % 5 ? 84 : 80; return `<line x1="${(100 + Math.sin(a) * r1).toFixed(1)}" y1="${(100 - Math.cos(a) * r1).toFixed(1)}" x2="${(100 + Math.sin(a) * 88).toFixed(1)}" y2="${(100 - Math.cos(a) * 88).toFixed(1)}" stroke="#99a" stroke-width="${i % 5 ? 1 : 2}"/>`; }).join('');
    return SV(200, 200, `<circle cx="100" cy="100" r="92" fill="#fff" stroke="#3d6ae0" stroke-width="5"/>${ticksM}${nums}<line x1="100" y1="100" x2="${(100 + Math.sin(ha) * 42).toFixed(1)}" y2="${(100 - Math.cos(ha) * 42).toFixed(1)}" stroke="#1d2540" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="100" x2="${(100 + Math.sin(ma) * 66).toFixed(1)}" y2="${(100 - Math.cos(ma) * 66).toFixed(1)}" stroke="#3d6ae0" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="#1d2540"/>`, 'Mặt đồng hồ có kim giờ và kim phút');
  });
  const figTherm = (t) => reg(`nhiet-${t}`, () => {
    const y = (v) => 200 - v * 3.6;
    const sc = [0, 10, 20, 30, 40, 50].map((v) => `<line x1="92" y1="${y(v)}" x2="104" y2="${y(v)}" stroke="#555" stroke-width="2"/><text x="112" y="${y(v) + 5}" font-size="13" fill="#334">${v}°C</text>`).join('');
    const sm = Array.from({ length: 26 }, (_, i) => `<line x1="96" y1="${y(i * 2)}" x2="100" y2="${y(i * 2)}" stroke="#888"/>`).join('');
    return SV(170, 250, `<rect x="70" y="10" width="20" height="200" rx="10" fill="#fff" stroke="#666" stroke-width="2"/><circle cx="80" cy="222" r="18" fill="#e0453a"/><rect x="75" y="${y(t)}" width="10" height="${212 - y(t)}" fill="#e0453a"/>${sm}${sc}`, 'Nhiệt kế đo nhiệt độ');
  });
  const figTable = (id, head, rowName, vals, unitName) => reg(`bang-${id}`, () => {
    const cw = 64, W = 110 + cw * head.length;
    const cells = head.map((h, i) => `<rect x="${110 + i * cw}" y="10" width="${cw}" height="36" fill="#eaf1ff" stroke="#3d6ae0"/>${TX(110 + i * cw + cw / 2, 34, h, 'font-size="14"')}<rect x="${110 + i * cw}" y="46" width="${cw}" height="36" fill="#fff" stroke="#3d6ae0"/>${TX(110 + i * cw + cw / 2, 70, vals[i], 'font-size="15"')}`).join('');
    return SV(W + 10, 92, `<rect x="10" y="10" width="100" height="36" fill="#eaf1ff" stroke="#3d6ae0"/>${TX(60, 34, rowName, 'font-size="13"')}<rect x="10" y="46" width="100" height="36" fill="#fff" stroke="#3d6ae0"/>${TX(60, 70, unitName, 'font-size="13"')}${cells}`, `Bảng số liệu ${unitName}`);
  });
  const figShape = (kind) => reg(`hinh-${kind}`, () => {
    const st = 'fill="#eaf1ff" stroke="#3d6ae0" stroke-width="3"';
    const b = { tg: `<polygon points="30,140 190,140 80,20" ${st}/>`, tug: `<polygon points="30,140 200,130 170,30 60,50" ${st}/>`, hcn: `<rect x="20" y="40" width="190" height="90" ${st}/>`, hv: `<rect x="55" y="25" width="120" height="120" ${st}/>`, tron: `<circle cx="115" cy="85" r="65" ${st}/>` }[kind];
    return SV(230, 160, b, 'Một hình phẳng');
  });

  // ---------- Bộ tạo câu hỏi ----------
  const SEEN = new Set();
  function maker(no) {
    const rnd = rng(no * 7919 + 13);
    const R = { f: rnd, i: (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick: (arr) => arr[Math.floor(rnd() * arr.length)], shuf: (arr) => arr.map((x) => [rnd(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]) };
    const qs = [];
    const add = (q) => { const k = q.q + '|' + (q.fig || ''); if (SEEN.has(k)) return false; SEEN.add(k); qs.push(q); return true; };
    const near = (ans, extra = []) => {
      const step = ans >= 10000 ? [1000, 100, 10, 1] : ans >= 1000 ? [100, 10, 1, 1000] : ans >= 100 ? [10, 1, 100, 2] : [1, 2, 10, 3];
      const cand = extra.concat(R.shuf([ans + step[0], ans - step[0], ans + step[1], ans - step[1], ans + step[2], ans - step[2], ans + step[3]]));
      const out = [];
      for (const x of cand) if (Number.isInteger(x) && x >= 0 && x !== ans && !out.includes(x) && out.length < 3) out.push(x);
      return out;
    };
    const g = {
      R, qs,
      c: (k) => `t${no}-${k}`,
      num(k, q, ans, e, o = {}) { const u = o.unit || ''; return add({ c: g.c(k), t: 'mcq', q, fig: o.fig, o: [ans].concat(near(ans, o.d || [])).map((x) => fmt(x) + u), e }); },
      mc(k, q, ok, wrongs, e, o = {}) { const ws = []; for (const w of wrongs) if (w !== ok && !ws.includes(w) && ws.length < 3) ws.push(w); return ws.length === 3 && add({ c: g.c(k), t: 'mcq', q, fig: o.fig, o: [ok].concat(ws), e }); },
      tf(k, q, a, e, o = {}) { return add({ c: g.c(k), t: 'tf', q, a, e, fig: o.fig }); },
      rep(n, fn) { let got = 0; for (let t = 0; t < n * 8 && got < n; t++) if (fn() !== false && qs.length > got + (g._base || 0)) got++; },
    };
    // rep đếm theo số câu thực sự được thêm
    g.rep = (n, fn) => { const start = qs.length; for (let t = 0; t < n * 10 && qs.length - start < n; t++) fn(); };
    return g;
  }
  // So sánh hai số: các phương án là cách viết
  const cmpQ = (g, k, a, b) => {
    const s = a < b ? '&lt;' : a > b ? '&gt;' : '=';
    const ok = `${fmt(a)} ${s} ${fmt(b)}`;
    const wr = ['&lt;', '&gt;', '='].filter((x) => x !== s).map((x) => `${fmt(a)} ${x} ${fmt(b)}`);
    wr.push(s === '=' ? `${fmt(a)} &gt; ${fmt(b + 1)}` : `${fmt(b)} ${s} ${fmt(a)}`);
    return g.mc(k, `So sánh ${fmt(a)} và ${fmt(b)}: cách viết nào đúng?`, ok, wr, `${fmt(a)} ${s} ${fmt(b)}.`);
  };
  // Tên thành phần phép tính (khái niệm)
  const TERM = { '+': ['Số hạng', 'Số hạng', 'Tổng'], '−': ['Số bị trừ', 'Số trừ', 'Hiệu'], '×': ['Thừa số', 'Thừa số', 'Tích'], ':': ['Số bị chia', 'Số chia', 'Thương'] };
  const ALLT = ['Số hạng', 'Tổng', 'Số bị trừ', 'Số trừ', 'Hiệu', 'Thừa số', 'Tích', 'Số bị chia', 'Số chia', 'Thương'];
  const terms = (op, a, b) => {
    const r = { '+': a + b, '−': a - b, '×': a * b, ':': a / b }[op], [n1, n2, n3] = TERM[op];
    const others = (x) => ALLT.filter((y) => y !== x && !(op === '+' && y === 'Số hạng') && !(op === '×' && y === 'Thừa số'));
    const pick3 = (x) => { const o = others(x); const pref = o.filter((y) => Object.values(TERM).some((t) => t.includes(y) && t.includes(x))); return pref.concat(o).filter((y, i, arr) => arr.indexOf(y) === i).slice(0, 3); };
    return [
      { c: 'kn-ten', t: 'mcq', q: `Trong phép tính ${fmt(a)} ${op} ${fmt(b)} = ${fmt(r)}, số <b>${fmt(r)}</b> gọi là gì?`, o: [n3].concat(pick3(n3)), e: `${fmt(r)} là ${n3.toLowerCase()}.` },
      { c: 'kn-ten', t: 'mcq', q: `Trong phép tính ${fmt(a)} ${op} ${fmt(b)} = ${fmt(r)}, số <b>${fmt(b)}</b> gọi là gì?`, o: [n2].concat(pick3(n2)), e: `${fmt(b)} là ${n2.toLowerCase()}.` },
    ];
  };
  const two = (c, name, def, badDefs, badNames) => [
    { c, t: 'mcq', q: `<b>${name}</b> là gì?`, o: [def].concat(badDefs), e: `${name}: ${def.charAt(0).toLowerCase() + def.slice(1)}.` },
    { c, t: 'mcq', q: `"${def}" là gì?`, o: [name].concat(badNames), e: `Đó là ${name.charAt(0).toLowerCase() + name.slice(1)}.` },
  ];
  const ITEMS = [['quyển vở', 'quyển', 'chồng'], ['bông hoa', 'bông', 'bó'], ['cái bánh', 'cái', 'hộp'], ['quả cam', 'quả', 'đĩa'], ['bạn', 'bạn', 'hàng'], ['chiếc ghế', 'chiếc', 'dãy'], ['cây bút', 'cây', 'hộp'], ['viên bi', 'viên', 'túi']];

  // ---------- Bài bảng nhân, bảng chia ----------
  const tableHtml = (n, op) => `<div class="pairs">${Array.from({ length: 10 }, (_, i) => i + 1).map((k) => (op === '×' ? `<div><b>${n} × ${k}</b><span>= ${n * k}</span></div>` : `<div><b>${n * k} : ${n}</b><span>= ${k}</span></div>`)).join('')}</div>`;
  const tableLesson = (no, part, ns) => ({
    no, part, title: ns.length > 1 ? `Ôn tập bảng nhân ${ns.join('; ')}, bảng chia ${ns.join('; ')}` : `Bảng nhân ${ns[0]}, bảng chia ${ns[0]}`,
    sum: ns.map((n) => `Bảng nhân ${n}: ${n} × 1 = ${n}; ${n} × 2 = ${n * 2}; … ; ${n} × 10 = ${n * 10}.`).concat([
      `Trong bảng nhân ${ns.join(', ')}, mỗi kết quả hơn kết quả liền trước đúng bằng số đó (đếm thêm ${ns[0]}).`,
      'Từ phép nhân suy ra phép chia: lấy <b>tích chia cho thừa số này được thừa số kia</b>.',
      'Bài toán "mỗi … có …, hỏi … có tất cả" → làm phép <b>nhân</b>; "chia đều", "mỗi … được mấy" → làm phép <b>chia</b>.']),
    learn: ns.map((n) => [`Bảng nhân ${n}`, tableHtml(n, '×') + tip(`Đếm thêm ${n}: ${Array.from({ length: 10 }, (_, i) => n * (i + 1)).join(', ')}.`), 'nhan']).concat(
      ns.map((n) => [`Bảng chia ${n}`, tableHtml(n, ':') + tip(`Vì ${n} × 4 = ${n * 4} nên ${n * 4} : ${n} = 4 và ${n * 4} : 4 = ${n}.`), 'chia']),
      [['Giải toán với bảng nhân, chia', pairs([[`Mỗi hộp có ${ns[0]} cái bánh. 6 hộp có bao nhiêu cái?`, `${ns[0]} × 6 = ${ns[0] * 6} (cái bánh)`], [`Có ${ns[0] * 6} cái bánh chia đều vào ${ns[0]} hộp. Mỗi hộp mấy cái?`, `${ns[0] * 6} : ${ns[0]} = 6 (cái bánh)`]]), 'toan']]),
    gen(g) {
      const { R } = g;
      for (const n of ns) {
        g.rep(Math.ceil(9 / ns.length), () => { const k = R.i(1, 10); g.num('nhan', `${n} × ${k} = ?`, n * k, `${n} × ${k} = ${n * k}.`, { d: [n * (k + 1), n * k + 1].filter((x) => x !== n * k) }); });
        g.rep(Math.ceil(4 / ns.length), () => { const k = R.i(2, 10); g.num('nhan', `${n} × ? = ${n * k}`, k, `Vì ${n} × ${k} = ${n * k}.`); });
        g.rep(Math.ceil(9 / ns.length), () => { const k = R.i(1, 10); g.num('chia', `${n * k} : ${n} = ?`, k, `Vì ${n} × ${k} = ${n * k} nên ${n * k} : ${n} = ${k}.`); });
        g.rep(Math.ceil(4 / ns.length), () => { const k = R.i(2, 10); g.num('toan', ((it) => `Mỗi ${it[2]} có ${n} ${it[0]}. Hỏi ${k} ${it[2]} như thế có bao nhiêu ${it[0]}?`)(R.pick(ITEMS)), n * k, `${n} × ${k} = ${n * k}.`, { d: [n + k] }); });
        g.rep(Math.ceil(4 / ns.length), () => { const k = R.i(2, 10), it = R.pick(ITEMS); g.num('toan', `Có ${n * k} ${it[0]} chia đều vào ${n} ${it[2]}. Hỏi mỗi ${it[2]} có bao nhiêu ${it[0]}?`, k, `${n * k} : ${n} = ${k}.`, { d: [n * k - n] }); });
        g.rep(Math.ceil(3 / ns.length), () => { const k = R.i(2, 9), ok = R.f() < 0.5; g.tf('nhan', `${n} × ${k} = ${ok ? n * k : n * k + n}`, ok, `${n} × ${k} = ${n * k}.`); });
      }
    },
    kn: ns.flatMap((n) => terms('×', n, 7).concat(terms(':', n * (n === 8 ? 6 : 8), n))),
    es: [[`Mỗi bàn có ${ns[0]} bạn ngồi. Lớp em có 9 bàn như thế. Hỏi có bao nhiêu bạn?`, `Số bạn có là: ${ns[0]} × 9 = ${ns[0] * 9} (bạn) (0,75 điểm). Đáp số: ${ns[0] * 9} bạn (0,25 điểm).`],
      [`Có ${ns[ns.length - 1] * 7} quả cam xếp đều vào ${ns[ns.length - 1]} đĩa. Hỏi mỗi đĩa có mấy quả cam?`, `Mỗi đĩa có số quả cam là: ${ns[ns.length - 1] * 7} : ${ns[ns.length - 1]} = 7 (quả) (0,75 điểm). Đáp số: 7 quả cam (0,25 điểm).`]],
  });

  // ---------- Bài tính (cộng, trừ, nhân, chia) ----------
  const calcLesson = (o) => ({
    no: o.no, part: o.part, title: o.title, sum: o.sum, learn: o.learn,
    gen(g) {
      const { R } = g;
      g.rep(o.n1 || 8, () => { const [a, b] = o.pair(R); const r = o.f(a, b); if (r === null) return; g.num('tinh', `${fmt(a)} ${o.op} ${fmt(b)} = ?`, r.q !== undefined ? r.q : r, o.expl(a, b, r), { d: o.dist ? o.dist(a, b, r) : [] }); });
      if (o.extra) o.extra(g, R);
      g.rep(o.n3 || 4, () => { const [a, b] = o.pair(R); const r = o.f(a, b); if (r === null) return; const ok = R.f() < 0.5; const v = r.q !== undefined ? r.q : r; g.tf('tinh', `${fmt(a)} ${o.op} ${fmt(b)} = ${fmt(ok ? v : v + (o.wrongStep || 10))}${r.r ? ` (dư ${r.r})` : ''}`, ok, o.expl(a, b, r)); });
      g.rep(o.n2 || 4, () => { const p = o.word(R); if (p) g.num('toan', p[0], p[1], p[2], { d: p[3] || [] }); });
    },
    kn: o.kn, es: o.es,
  });
  const exDiv = (a, b) => (a % b ? `${fmt(a)} : ${b} = ${fmt(Math.floor(a / b))} (dư ${a % b}).` : `${fmt(a)} : ${b} = ${fmt(a / b)}.`);

  // ---------- Danh sách bài ----------
  const PARTS = [
    { id: 1, short: 'chủ đề 1', name: 'Chủ đề 1. Ôn tập và bổ sung' },
    { id: 2, short: 'chủ đề 2', name: 'Chủ đề 2. Bảng nhân, bảng chia' },
    { id: 3, short: 'chủ đề 3', name: 'Chủ đề 3. Làm quen với hình phẳng, hình khối' },
    { id: 4, short: 'chủ đề 4', name: 'Chủ đề 4. Phép nhân, phép chia trong phạm vi 100' },
    { id: 5, short: 'chủ đề 5', name: 'Chủ đề 5. Đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ' },
    { id: 6, short: 'chủ đề 6', name: 'Chủ đề 6. Phép nhân, phép chia trong phạm vi 1000' },
    { id: 8, short: 'chủ đề 8', name: 'Chủ đề 8. Các số đến 10 000' },
    { id: 9, short: 'chủ đề 9', name: 'Chủ đề 9. Chu vi, diện tích một số hình phẳng' },
    { id: 10, short: 'chủ đề 10', name: 'Chủ đề 10. Cộng, trừ, nhân, chia trong phạm vi 10 000' },
    { id: 11, short: 'chủ đề 11', name: 'Chủ đề 11. Các số đến 100 000' },
    { id: 12, short: 'chủ đề 12', name: 'Chủ đề 12. Cộng, trừ trong phạm vi 100 000' },
    { id: 13, short: 'chủ đề 13', name: 'Chủ đề 13. Xem đồng hồ. Tháng – năm. Tiền Việt Nam' },
    { id: 14, short: 'chủ đề 14', name: 'Chủ đề 14. Nhân, chia trong phạm vi 100 000' },
    { id: 15, short: 'chủ đề 15', name: 'Chủ đề 15. Làm quen với yếu tố thống kê, xác suất' },
  ];

  // Các dạng đọc, viết, cấu tạo số dùng chung cho Bài 1, 45, 59
  const numberLesson = (g, lo, hi, places) => {
    const { R } = g;
    const gen = () => { let n; do { n = R.i(lo, hi); } while (hasTu(n) || n % 10 === 4); return n; };
    g.rep(5, () => { const n = gen(); const w = [n + (n % 100 >= 10 ? 9 : 1), n + 1000 <= hi ? n + 1000 : n - 100, Math.floor(n / 10) * 10 + ((n % 10) + 3) % 10].filter((x) => x !== n && !hasTu(x) && x % 10 !== 4); g.mc('doc', `Số <b>${fmt(n)}</b> đọc là:`, docSo(n), w.map(docSo).concat([docSo(gen())]), `${fmt(n)}: ${docSo(n)}.`); });
    g.rep(4, () => { const n = gen(); g.num('doc', `Số "<i>${docSo(n)}</i>" viết là:`, n, `Viết là ${fmt(n)}.`, { d: [Number(String(n).split('').reverse().join('')) || n + 2] }); });
    g.rep(5, () => {
      const n = gen(), ds = String(n).split('').map(Number), L = ds.length;
      const ten = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn'];
      const parts = ds.map((d, i) => (d ? `${d} ${ten[L - 1 - i]}` : '')).filter(Boolean).join(', ');
      g.num('cautao', `Số gồm ${parts} là:`, n, `Viết là ${fmt(n)}.`);
    });
    g.rep(3, () => { const n = gen(), ds = String(n).split('').map(Number), L = ds.length; const expd = ds.map((d, i) => d * 10 ** (L - 1 - i)).filter(Boolean); g.num('cautao', `${expd.map(fmt).join(' + ')} = ?`, n, `Gộp lại được ${fmt(n)}.`); });
    g.rep(3, () => { const n = gen(); const p = R.i(0, places - 1); const nm = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn'][p]; const d = Math.floor(n / 10 ** p) % 10; g.num('cautao', `Trong số ${fmt(n)}, chữ số hàng <b>${nm}</b> là chữ số nào?`, d, `${fmt(n)}: hàng ${nm} là ${d}.`, { d: [(d + 1) % 10, (d + 2) % 10, (d + 5) % 10] }); });
    g.rep(3, () => { const n = gen(); const sau = R.f() < 0.5; g.num('lien', `Số liền ${sau ? 'sau' : 'trước'} của ${fmt(n)} là:`, sau ? n + 1 : n - 1, `Số liền ${sau ? 'sau' : 'trước'} ${sau ? 'hơn' : 'kém'} ${fmt(n)} một đơn vị: ${fmt(sau ? n + 1 : n - 1)}.`, { d: [sau ? n - 1 : n + 1, sau ? n + 10 : n - 10] }); });
  };

  const L = [];
  // ===== CHỦ ĐỀ 1 =====
  L.push({ no: 1, part: 1, title: 'Ôn tập các số đến 1000',
    sum: ['Số có ba chữ số gồm hàng <b>trăm</b>, hàng <b>chục</b>, hàng <b>đơn vị</b>. Ví dụ 572 gồm 5 trăm, 7 chục, 2 đơn vị: 572 = 500 + 70 + 2.', 'Đọc số: 405 đọc là "bốn trăm linh năm"; 315 đọc là "ba trăm mười lăm"; 721 đọc là "bảy trăm hai mươi mốt".', 'So sánh: số nào có hàng trăm lớn hơn thì lớn hơn; nếu bằng nhau thì so sánh hàng chục, rồi hàng đơn vị.', 'Số liền sau hơn số đã cho 1 đơn vị; số liền trước kém 1 đơn vị.'],
    learn: [['Đọc, viết số có ba chữ số', pairs([['405', 'bốn trăm linh năm (chục là 0 → đọc "linh")'], ['315', 'ba trăm mười lăm (5 sau "mười" đọc "lăm")'], ['721', 'bảy trăm hai mươi mốt (1 sau "mươi" đọc "mốt")'], ['850', 'tám trăm năm mươi']]), 'doc'],
      ['Cấu tạo số', pairs([['572', '5 trăm, 7 chục, 2 đơn vị'], ['572 =', '500 + 70 + 2'], ['608', '6 trăm, 0 chục, 8 đơn vị = 600 + 8']]), 'cautao'],
      ['So sánh, số liền trước, liền sau', steps(['So sánh chữ số hàng <b>trăm</b>.', 'Nếu bằng nhau, so sánh hàng <b>chục</b>.', 'Nếu vẫn bằng, so sánh hàng <b>đơn vị</b>.']) + pairs([['Ví dụ', '568 < 586 (cùng 5 trăm, 6 chục < 8 chục)'], ['Liền sau của 399', '400'], ['Liền trước của 500', '499']]), 'sosanh']],
    gen(g) { numberLesson(g, 101, 999, 3); g.rep(5, () => { const a = g.R.i(100, 999), b = g.R.f() < 0.2 ? a : Math.floor(a / 100) * 100 + g.R.i(0, 99); cmpQ(g, 'sosanh', a, b); }); g.rep(3, () => { const xs = g.R.shuf([g.R.i(100, 999), g.R.i(100, 999), g.R.i(100, 999), g.R.i(100, 999)]); if (new Set(xs).size < 4) return; const mx = Math.max(...xs); g.mc('sosanh', `Số lớn nhất trong các số ${xs.join('; ')} là:`, String(mx), xs.filter((x) => x !== mx).map(String), `${mx} có giá trị lớn nhất.`); }); },
    kn: two('kn-hang', 'Hàng trăm', 'Chữ số thứ nhất (từ trái sang) của số có ba chữ số', ['Chữ số cuối cùng của số', 'Chữ số ở giữa của số có ba chữ số', 'Tổng các chữ số'], ['Hàng chục', 'Hàng đơn vị', 'Hàng nghìn']).concat(two('kn-lien', 'Số liền sau', 'Số hơn số đã cho 1 đơn vị', ['Số kém số đã cho 1 đơn vị', 'Số gấp đôi số đã cho', 'Số tròn chục gần nhất'], ['Số liền trước', 'Số tròn chục', 'Số chẵn'])),
    es: [['Viết các số 572, 527, 725, 257 theo thứ tự từ bé đến lớn.', '257; 527; 572; 725. <br><i>Đúng hoàn toàn: 1 điểm; sai một vị trí: 0,5 điểm.</i>']] });

  L.push(calcLesson({ no: 2, part: 1, title: 'Ôn tập phép cộng, phép trừ trong phạm vi 1000', op: '+',
    sum: ['Đặt tính thẳng cột: hàng đơn vị thẳng hàng đơn vị, chục thẳng chục, trăm thẳng trăm.', 'Tính từ <b>phải sang trái</b>; cộng quá 10 thì <b>nhớ 1</b> sang hàng bên trái.', 'Trừ mà chữ số trên bé hơn thì <b>mượn 1</b> ở hàng bên trái (nhớ 1 vào số trừ ở hàng đó).', 'Thử lại: lấy hiệu cộng số trừ được số bị trừ.'],
    learn: [['Phép cộng có nhớ', steps(['Đặt tính: 358 + 126, các hàng thẳng cột.', 'Đơn vị: 8 + 6 = 14, viết 4 nhớ 1.', 'Chục: 5 + 2 = 7, thêm 1 bằng 8, viết 8.', 'Trăm: 3 + 1 = 4, viết 4. Kết quả 484.']), 'tinh'],
      ['Phép trừ có nhớ', steps(['Đặt tính: 542 − 318.', 'Đơn vị: 2 không trừ được 8, lấy 12 − 8 = 4, viết 4 nhớ 1.', 'Chục: 1 thêm 1 bằng 2; 4 − 2 = 2, viết 2.', 'Trăm: 5 − 3 = 2. Kết quả 224.']) + tip('Thử lại: 224 + 318 = 542 ✓.'), 'tinh'],
      ['Giải toán', pairs([['"nhiều hơn", "thêm", "tất cả"', 'thường làm phép cộng'], ['"ít hơn", "bớt", "còn lại"', 'thường làm phép trừ']]), 'toan']],
    pair: (R) => [R.i(120, 600), R.i(100, 380)], f: (a, b) => a + b, expl: (a, b) => `${a} + ${b} = ${a + b}.`, dist: (a, b, r) => [r - 10],
    extra(g, R) { g.rep(7, () => { const a = R.i(300, 999), b = R.i(100, a - 50); g.num('tinh', `${a} − ${b} = ?`, a - b, `${a} − ${b} = ${a - b}.`, { d: [a - b + 10] }); }); },
    word(R) { return R.f() < 0.5 ? ((a, b) => [`Khối lớp 3 có ${a} học sinh, khối lớp 4 nhiều hơn khối lớp 3 là ${b} học sinh. Hỏi khối lớp 4 có bao nhiêu học sinh?`, a + b, `${a} + ${b} = ${a + b} (học sinh).`, [a - b]])(R.i(150, 300), R.i(12, 60)) : ((a, b) => [`Một cửa hàng có ${a} kg gạo, đã bán ${b} kg. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?`, a - b, `${a} − ${b} = ${a - b} (kg).`, [a + b]])(R.i(400, 900), R.i(120, 380)); },
    kn: terms('+', 256, 132).concat(terms('−', 485, 213)),
    es: [['Đặt tính rồi tính: 358 + 126; 542 − 318.', '358 + 126 = 484 (0,5 điểm); 542 − 318 = 224 (0,5 điểm). Đặt tính sai hàng: trừ 0,25 điểm mỗi phép.'], ['Bao gạo thứ nhất nặng 135 kg, bao thứ hai nhẹ hơn bao thứ nhất 28 kg. Hỏi bao thứ hai nặng bao nhiêu ki-lô-gam?', 'Bao thứ hai nặng: 135 − 28 = 107 (kg) (0,75 điểm). Đáp số: 107 kg (0,25 điểm).']] }));

  L.push({ no: 3, part: 1, title: 'Tìm thành phần trong phép cộng, phép trừ',
    sum: ['Muốn tìm <b>số hạng</b> chưa biết, ta lấy <b>tổng trừ đi số hạng kia</b>.', 'Muốn tìm <b>số bị trừ</b>, ta lấy <b>hiệu cộng với số trừ</b>.', 'Muốn tìm <b>số trừ</b>, ta lấy <b>số bị trừ trừ đi hiệu</b>.'],
    learn: [['Tìm số hạng', pairs([['? + 25 = 60', '60 − 25 = 35'], ['48 + ? = 90', '90 − 48 = 42']]) + tip('Số hạng = Tổng − Số hạng kia.'), 'sohang'],
      ['Tìm số bị trừ', pairs([['? − 18 = 40', '40 + 18 = 58']]) + tip('Số bị trừ = Hiệu + Số trừ.'), 'sobitru'],
      ['Tìm số trừ', pairs([['70 − ? = 25', '70 − 25 = 45']]) + tip('Số trừ = Số bị trừ − Hiệu.') + warn('Đừng nhầm: tìm số bị trừ thì <b>cộng</b>, tìm số trừ thì <b>trừ</b>.'), 'sotru']],
    gen(g) {
      const { R } = g;
      g.rep(5, () => { const x = R.i(15, 400), b = R.i(10, 300); R.f() < 0.5 ? g.num('sohang', `? + ${b} = ${x + b}`, x, `Lấy tổng trừ số hạng kia: ${x + b} − ${b} = ${x}.`, { d: [x + 2 * b] }) : g.num('sohang', `${b} + ? = ${x + b}`, x, `${x + b} − ${b} = ${x}.`, { d: [x + 2 * b] }); });
      g.rep(5, () => { const x = R.i(50, 600), b = R.i(10, x - 5); g.num('sobitru', `? − ${b} = ${x - b}`, x, `Lấy hiệu cộng số trừ: ${x - b} + ${b} = ${x}.`, { d: [x - 2 * b > 0 ? x - 2 * b : x + 3] }); });
      g.rep(5, () => { const a = R.i(60, 700), x = R.i(10, a - 10); g.num('sotru', `${a} − ? = ${a - x}`, x, `Lấy số bị trừ trừ hiệu: ${a} − ${a - x} = ${x}.`, { d: [a + (a - x)] }); });
      g.mc('sohang', 'Muốn tìm số hạng chưa biết, ta làm thế nào?', 'Lấy tổng trừ đi số hạng kia', ['Lấy tổng cộng với số hạng kia', 'Lấy số hạng kia trừ đi tổng', 'Lấy tổng nhân với số hạng kia'], 'Số hạng = Tổng − Số hạng kia.');
      g.mc('sobitru', 'Muốn tìm số bị trừ, ta làm thế nào?', 'Lấy hiệu cộng với số trừ', ['Lấy hiệu trừ đi số trừ', 'Lấy số trừ trừ đi hiệu', 'Lấy hiệu nhân với số trừ'], 'Số bị trừ = Hiệu + Số trừ.');
      g.mc('sotru', 'Muốn tìm số trừ, ta làm thế nào?', 'Lấy số bị trừ trừ đi hiệu', ['Lấy số bị trừ cộng với hiệu', 'Lấy hiệu trừ đi số bị trừ', 'Lấy hiệu cộng với số trừ'], 'Số trừ = Số bị trừ − Hiệu.');
      g.num('sohang', 'Hai thùng có tất cả 120 lít nước, thùng thứ nhất có 45 lít. Hỏi thùng thứ hai có bao nhiêu lít?', 75, '120 − 45 = 75 (lít).', { d: [165] });
    },
    kn: terms('+', 37, 25).concat(terms('−', 90, 34)),
    es: [['Tìm số thích hợp thay cho dấu ?: a) ? + 37 = 92; b) ? − 45 = 28; c) 84 − ? = 36.', 'a) 92 − 37 = 55; b) 28 + 45 = 73; c) 84 − 36 = 48. <br><i>a, b: 0,25 điểm mỗi câu; c: 0,5 điểm.</i>']] });

  L.push(tableLesson(4, 1, [2, 5]));
  L.push(tableLesson(5, 1, [3]));
  L.push(tableLesson(6, 1, [4]));

  L.push({ no: 7, part: 1, title: 'Ôn tập hình học và đo lường',
    sum: ['Đổi đơn vị độ dài: <b>1 m = 10 dm = 100 cm</b>; <b>1 dm = 10 cm</b>; <b>1 km = 1000 m</b>.', 'Độ dài <b>đường gấp khúc</b> bằng tổng độ dài các đoạn thẳng của nó.', 'Đơn vị đo khối lượng: <b>ki-lô-gam (kg)</b>; dung tích: <b>lít (l)</b>.', 'Tính với số đo: làm như với số rồi viết tên đơn vị ở kết quả.'],
    learn: [['Đơn vị đo độ dài', pairs([['1 km', '= 1000 m'], ['1 m', '= 10 dm = 100 cm'], ['1 dm', '= 10 cm']]), 'doi'],
      ['Đường gấp khúc', `<p>Đường gấp khúc ABCD gồm 3 đoạn AB, BC, CD.</p>${tip('Độ dài đường gấp khúc = tổng độ dài các đoạn. Ví dụ 3 cm + 4 cm + 5 cm = 12 cm.')}`, 'gapkhuc'],
      ['Ki-lô-gam, lít', pairs([['kg', 'đo cân nặng: bao gạo 5 kg, quả dưa 2 kg'], ['l (lít)', 'đo lượng nước, sữa: can 10 l, chai 1 l']]) + tip('15 kg + 7 kg = 22 kg; 20 l − 8 l = 12 l.'), 'donvi']],
    gen(g) {
      const { R } = g;
      [[1, 'm', 'cm', 100], [1, 'm', 'dm', 10], [1, 'dm', 'cm', 10], [1, 'km', 'm', 1000]].forEach(([a, u1, u2, k]) => g.num('doi', `${a} ${u1} = ? ${u2}`, a * k, `${a} ${u1} = ${a * k} ${u2}.`, { d: [k === 10 ? 100 : 10, k === 1000 ? 100 : 1000] }));
      g.rep(4, () => { const a = R.i(2, 9), u = R.pick([['m', 'cm', 100], ['dm', 'cm', 10], ['m', 'dm', 10]]); g.num('doi', `${a} ${u[0]} = ? ${u[1]}`, a * u[2], `1 ${u[0]} = ${u[2]} ${u[1]} nên ${a} ${u[0]} = ${a * u[2]} ${u[1]}.`); });
      g.rep(4, () => { const s = [R.i(2, 9), R.i(2, 9), R.i(2, 9)]; g.num('gapkhuc', `Đường gấp khúc gồm 3 đoạn dài ${s.join(' cm, ')} cm. Độ dài đường gấp khúc là:`, s[0] + s[1] + s[2], `${s.join(' + ')} = ${s[0] + s[1] + s[2]} (cm).`, { unit: ' cm' }); });
      g.rep(3, () => { const a = R.i(12, 60), b = R.i(5, 30); g.num('donvi', `${a} kg + ${b} kg = ?`, a + b, `${a} + ${b} = ${a + b} (kg).`, { unit: ' kg' }); });
      g.rep(3, () => { const a = R.i(20, 80), b = R.i(5, a - 2); g.num('donvi', `${a} l − ${b} l = ?`, a - b, `${a} − ${b} = ${a - b} (l).`, { unit: ' l' }); });
      g.mc('donvi', 'Đơn vị thích hợp để đo cân nặng của một bao gạo là:', 'ki-lô-gam (kg)', ['lít (l)', 'xăng-ti-mét (cm)', 'mét (m)'], 'Cân nặng đo bằng kg.');
      g.mc('donvi', 'Đơn vị thích hợp để đo lượng nước trong can là:', 'lít (l)', ['ki-lô-gam (kg)', 'mét (m)', 'đề-xi-mét (dm)'], 'Lượng nước đo bằng lít.');
    },
    kn: two('kn-gk', 'Đường gấp khúc', 'Đường gồm nhiều đoạn thẳng nối tiếp nhau, không cùng nằm trên một đường thẳng', ['Một đoạn thẳng rất dài', 'Đường cong khép kín', 'Hai đoạn thẳng song song'], ['Đoạn thẳng', 'Hình tròn', 'Đường thẳng']).concat(two('kn-dodai', 'Độ dài đường gấp khúc', 'Tổng độ dài các đoạn thẳng của đường gấp khúc', ['Độ dài đoạn dài nhất', 'Số đoạn thẳng của nó', 'Hiệu độ dài các đoạn'], ['Chu vi hình tròn', 'Diện tích', 'Số đoạn thẳng'])),
    es: [['Đường gấp khúc ABCD có AB = 12 cm, BC = 15 cm, CD = 9 cm. Tính độ dài đường gấp khúc ABCD.', 'Độ dài đường gấp khúc ABCD là: 12 + 15 + 9 = 36 (cm) (0,75 điểm). Đáp số: 36 cm (0,25 điểm).']] });

  // ===== CHỦ ĐỀ 2 =====
  L.push(tableLesson(9, 2, [6]));
  L.push(tableLesson(10, 2, [7]));
  L.push(tableLesson(11, 2, [8]));
  L.push(tableLesson(12, 2, [9]));

  L.push({ no: 13, part: 2, title: 'Tìm thành phần trong phép nhân, phép chia',
    sum: ['Muốn tìm <b>thừa số</b> chưa biết, ta lấy <b>tích chia cho thừa số kia</b>.', 'Muốn tìm <b>số bị chia</b>, ta lấy <b>thương nhân với số chia</b>.', 'Muốn tìm <b>số chia</b>, ta lấy <b>số bị chia chia cho thương</b>.'],
    learn: [['Tìm thừa số', pairs([['? × 4 = 28', '28 : 4 = 7'], ['6 × ? = 54', '54 : 6 = 9']]) + tip('Thừa số = Tích : Thừa số kia.'), 'thuaso'],
      ['Tìm số bị chia', pairs([['? : 3 = 6', '6 × 3 = 18']]) + tip('Số bị chia = Thương × Số chia.'), 'sobichia'],
      ['Tìm số chia', pairs([['42 : ? = 7', '42 : 7 = 6']]) + tip('Số chia = Số bị chia : Thương.'), 'sochia']],
    gen(g) {
      const { R } = g;
      g.rep(5, () => { const a = R.i(2, 9), x = R.i(2, 10); R.f() < 0.5 ? g.num('thuaso', `? × ${a} = ${a * x}`, x, `${a * x} : ${a} = ${x}.`, { d: [a * x - a] }) : g.num('thuaso', `${a} × ? = ${a * x}`, x, `${a * x} : ${a} = ${x}.`, { d: [a * x - a] }); });
      g.rep(5, () => { const b = R.i(2, 9), q = R.i(2, 10); g.num('sobichia', `? : ${b} = ${q}`, b * q, `${q} × ${b} = ${b * q}.`, { d: [b + q] }); });
      g.rep(5, () => { const b = R.i(2, 9), q = R.i(2, 10); if (b === q) return; g.num('sochia', `${b * q} : ? = ${q}`, b, `${b * q} : ${q} = ${b}.`, { d: [b * q * q > 100 ? b + 2 : b * q * q] }); });
      g.mc('thuaso', 'Muốn tìm thừa số chưa biết, ta làm thế nào?', 'Lấy tích chia cho thừa số kia', ['Lấy tích nhân với thừa số kia', 'Lấy thừa số kia chia cho tích', 'Lấy tích trừ thừa số kia'], 'Thừa số = Tích : Thừa số kia.');
      g.mc('sobichia', 'Muốn tìm số bị chia, ta làm thế nào?', 'Lấy thương nhân với số chia', ['Lấy thương chia cho số chia', 'Lấy số chia chia cho thương', 'Lấy thương cộng số chia'], 'Số bị chia = Thương × Số chia.');
      g.mc('sochia', 'Muốn tìm số chia, ta làm thế nào?', 'Lấy số bị chia chia cho thương', ['Lấy số bị chia nhân với thương', 'Lấy thương chia cho số bị chia', 'Lấy thương nhân với số chia'], 'Số chia = Số bị chia : Thương.');
    },
    kn: terms('×', 6, 9).concat(terms(':', 63, 7)),
    es: [['Tìm số thích hợp thay cho dấu ?: a) ? × 7 = 56; b) ? : 6 = 8; c) 45 : ? = 9.', 'a) 56 : 7 = 8; b) 8 × 6 = 48; c) 45 : 9 = 5. <br><i>a, b: 0,25 điểm mỗi câu; c: 0,5 điểm.</i>']] });

  L.push({ no: 14, part: 2, title: 'Một phần mấy',
    sum: ['Chia một hình thành <b>2, 3, 4, …</b> phần <b>bằng nhau</b>, lấy 1 phần được <b>một phần hai (1/2), một phần ba (1/3), một phần tư (1/4)</b>, …', 'Các phần phải <b>bằng nhau</b> thì mới gọi là một phần mấy.', 'Muốn tìm 1/n của một số, ta lấy số đó <b>chia cho n</b>. Ví dụ 1/4 của 20 là 20 : 4 = 5.'],
    learn: [['Một phần mấy của một hình', `${pairs([['1/2', 'một phần hai'], ['1/3', 'một phần ba'], ['1/4', 'một phần tư'], ['1/5', 'một phần năm']])}${warn('Hình phải được chia thành các phần <b>bằng nhau</b>.')}`, 'hinh', { fig: figFrac(4, 1, 'tron') }],
      ['Tìm một phần mấy của một số', pairs([['1/2 của 10', '10 : 2 = 5'], ['1/3 của 18', '18 : 3 = 6'], ['1/5 của 35', '35 : 5 = 7']]), 'tinh'],
      ['Giải toán', `<p>Lớp có 32 bạn, 1/4 số bạn là bạn nam. Số bạn nam là: 32 : 4 = 8 (bạn).</p>`, 'toan']],
    gen(g) {
      const { R } = g;
      const NM = { 2: 'hai', 3: 'ba', 4: 'tư', 5: 'năm', 6: 'sáu', 7: 'bảy', 8: 'tám', 9: 'chín' };
      [[2, 'tron'], [3, 'tron'], [4, 'tron'], [5, 'tron'], [6, 'tron'], [8, 'tron'], [3, 'hcn'], [4, 'hcn'], [5, 'hcn'], [6, 'hcn'], [2, 'hcn']].forEach(([n, sh]) => g.mc('hinh', 'Đã tô màu một phần mấy hình?', `1/${n}`, [`1/${n + 1}`, `1/${n - 1 > 1 ? n - 1 : n + 2}`, `${n}/1`, `1/${n + 3}`], `Hình chia ${n} phần bằng nhau, tô 1 phần: 1/${n} (một phần ${NM[n]}).`, { fig: figFrac(n, 1, sh) }));
      g.rep(7, () => { const n = R.i(2, 9), k = R.i(2, 9); g.num('tinh', `1/${n} của ${n * k} là:`, k, `${n * k} : ${n} = ${k}.`, { d: [n * k * n > 200 ? k + n : n * k * n, n * k - n] }); });
      g.rep(4, () => { const n = R.pick([2, 3, 4, 5]), k = R.i(3, 9); g.num('toan', `Một sợi dây dài ${n * k} m, cắt đi 1/${n} sợi dây. Hỏi đã cắt đi bao nhiêu mét?`, k, `${n * k} : ${n} = ${k} (m).`, { d: [n * k - k], unit: ' m' }); });
      g.tf('hinh', 'Một cái bánh cắt thành 4 phần to nhỏ khác nhau, lấy 1 phần là được 1/4 cái bánh.', false, 'Sai: các phần phải bằng nhau.');
      g.tf('hinh', '1/2 còn gọi là "một nửa".', true, 'Đúng.');
    },
    kn: two('kn-phan', 'Một phần tư (1/4)', 'Một phần khi chia một hình hay một số thành 4 phần bằng nhau', ['Chia thành 4 phần to nhỏ khác nhau', 'Lấy 4 phần của hình', 'Nhân số đó với 4'], ['Một phần hai', 'Một phần ba', 'Bốn phần một']).concat(two('kn-nua', 'Một nửa', 'Một phần hai (1/2): một trong hai phần bằng nhau', ['Một phần ba', 'Hai phần bằng nhau gộp lại', 'Gấp đôi'], ['Một phần tư', 'Một phần năm', 'Gấp đôi'])),
    es: [['Một cửa hàng có 45 kg đường, đã bán 1/5 số đường đó. Hỏi cửa hàng đã bán bao nhiêu ki-lô-gam đường?', 'Số đường đã bán là: 45 : 5 = 9 (kg) (0,75 điểm). Đáp số: 9 kg (0,25 điểm).']] });

  // ===== CHỦ ĐỀ 3 =====
  L.push({ no: 16, part: 3, title: 'Điểm ở giữa, trung điểm của đoạn thẳng',
    sum: ['Ba điểm A, M, B thẳng hàng, M nằm giữa A và B: M là <b>điểm ở giữa</b> hai điểm A và B.', 'M là <b>trung điểm</b> của đoạn AB khi M ở giữa A, B và <b>AM = MB</b>.', 'Độ dài AM (hoặc MB) bằng <b>một nửa</b> độ dài AB: AM = AB : 2.'],
    learn: [['Điểm ở giữa', `<p>M nằm trên đoạn thẳng AB, giữa A và B → M là điểm ở giữa hai điểm A và B.</p>`, 'ogiua', { fig: figSeg(3, 5) }],
      ['Trung điểm của đoạn thẳng', pairs([['Điều kiện 1', 'M nằm giữa A và B'], ['Điều kiện 2', 'AM = MB']]) + tip('Trung điểm chia đoạn thẳng thành hai phần bằng nhau.'), 'trungdiem', { fig: figSeg(4, 4) }],
      ['Tính độ dài', pairs([['AB = 10 cm, M là trung điểm', 'AM = 10 : 2 = 5 cm'], ['AM = 6 cm, M là trung điểm', 'AB = 6 × 2 = 12 cm']]), 'tinh']],
    gen(g) {
      const { R } = g;
      [[3, 5], [4, 4], [2, 6], [5, 5], [3, 3], [6, 2]].forEach(([a, b]) => g.mc(a === b ? 'trungdiem' : 'ogiua', `Trên hình, AM = ${a} cm, MB = ${b} cm. M có phải là trung điểm của đoạn AB không?`, a === b ? 'Có, vì M ở giữa A, B và AM = MB' : 'Không, vì AM khác MB', [a === b ? 'Không, vì AM khác MB' : 'Có, vì M ở giữa A, B và AM = MB', 'Không, vì M không nằm giữa A và B', 'Có, vì M nằm trên đoạn thẳng'], a === b ? 'M là trung điểm.' : 'M chỉ là điểm ở giữa A và B.', { fig: figSeg(a, b) }));
      g.rep(4, () => { const ab = 2 * R.i(2, 15); g.num('tinh', `M là trung điểm của đoạn thẳng AB dài ${ab} cm. Độ dài đoạn AM là:`, ab / 2, `AM = ${ab} : 2 = ${ab / 2} (cm).`, { unit: ' cm', d: [ab * 2, ab - 2] }); });
      g.rep(4, () => { const am = R.i(2, 20); g.num('tinh', `M là trung điểm của đoạn thẳng AB, AM = ${am} cm. Độ dài đoạn AB là:`, am * 2, `AB = ${am} × 2 = ${am * 2} (cm).`, { unit: ' cm' }); });
      g.tf('ogiua', 'Trung điểm của đoạn thẳng là một điểm ở giữa hai đầu đoạn thẳng đó.', true, 'Đúng.');
      g.tf('ogiua', 'Mọi điểm ở giữa A và B đều là trung điểm của AB.', false, 'Sai: chỉ khi AM = MB.');
    },
    kn: two('kn-trung', 'Trung điểm của đoạn thẳng AB', 'Điểm M nằm giữa A và B sao cho AM = MB', ['Điểm bất kì trên đoạn thẳng AB', 'Điểm nằm ngoài đoạn AB', 'Điểm A hoặc điểm B'], ['Điểm ở giữa', 'Đầu mút', 'Tâm hình tròn']).concat(two('kn-ogiua', 'Điểm ở giữa hai điểm A và B', 'Điểm nằm trên đoạn thẳng AB, giữa A và B (A, M, B thẳng hàng)', ['Điểm nằm ngoài đoạn thẳng AB', 'Điểm cách đều A và B nhưng không thẳng hàng', 'Điểm trùng với A'], ['Trung điểm', 'Đỉnh', 'Tâm'])),
    es: [['Đoạn thẳng AB dài 18 cm, M là trung điểm của AB. Tính độ dài đoạn thẳng AM.', 'AM = 18 : 2 = 9 (cm) (0,75 điểm). Đáp số: 9 cm (0,25 điểm).']] });

  L.push({ no: 17, part: 3, title: 'Hình tròn. Tâm, bán kính, đường kính của hình tròn', figure: 'circle',
    sum: ['Hình tròn có <b>tâm</b> O; đoạn nối tâm với một điểm trên đường tròn là <b>bán kính</b>.', '<b>Đường kính</b> đi qua tâm, nối hai điểm trên đường tròn.', 'Trong một hình tròn: các bán kính dài bằng nhau; <b>đường kính dài gấp 2 lần bán kính</b>.', 'Dùng <b>com-pa</b> để vẽ đường tròn.'],
    learn: [['Tâm, bán kính, đường kính', '<p>Chạm vào từng phần của hình tròn để xem tên.</p>', 'ht-bankinh', { explore: 'circle' }],
      ['Bán kính và đường kính', pairs([['Bán kính 3 cm', 'Đường kính 3 × 2 = 6 cm'], ['Đường kính 10 cm', 'Bán kính 10 : 2 = 5 cm']]) + tip('Đường kính = Bán kính × 2.'), 'tinh'],
      ['Vẽ hình tròn bằng com-pa', steps(['Mở com-pa bằng độ dài bán kính.', 'Đặt đầu kim vào tâm O.', 'Quay đầu bút chì một vòng.']), 'compa']],
    gen(g) {
      const { R } = g;
      g.rep(5, () => { const r = R.i(2, 20); g.num('tinh', `Hình tròn có bán kính ${r} cm. Đường kính của hình tròn là:`, r * 2, `${r} × 2 = ${r * 2} (cm).`, { unit: ' cm', d: [r + 2] }); });
      g.rep(5, () => { const r = R.i(2, 20); g.num('tinh', `Hình tròn có đường kính ${r * 2} cm. Bán kính của hình tròn là:`, r, `${r * 2} : 2 = ${r} (cm).`, { unit: ' cm', d: [r * 4] }); });
      g.mc('compa', 'Dụng cụ dùng để vẽ hình tròn là:', 'Com-pa', ['Ê ke', 'Thước đo độ', 'Thước dây'], 'Vẽ hình tròn bằng com-pa.');
      g.mc('compa', 'Khi vẽ hình tròn bán kính 3 cm, ta mở com-pa một khoảng bằng:', '3 cm', ['6 cm', '1 cm', '9 cm'], 'Mở com-pa bằng bán kính.');
      g.tf('ht-bankinh', 'Trong một hình tròn, các bán kính dài bằng nhau.', true, 'Đúng.');
      g.tf('ht-bankinh', 'Đường kính dài bằng bán kính.', false, 'Sai: đường kính gấp 2 lần bán kính.');
      g.mc('ht-bankinh', 'Đoạn thẳng nối tâm O với một điểm trên đường tròn gọi là:', 'Bán kính', ['Đường kính', 'Tâm', 'Cạnh'], 'Đó là bán kính.');
    },
    kn: two('kn-bk', 'Bán kính', 'Đoạn thẳng nối tâm với một điểm nằm trên đường tròn', ['Đoạn thẳng đi qua tâm, nối hai điểm trên đường tròn', 'Điểm chính giữa hình tròn', 'Đường bao quanh hình tròn'], ['Đường kính', 'Tâm', 'Cạnh']).concat(two('kn-dk', 'Đường kính', 'Đoạn thẳng đi qua tâm, nối hai điểm nằm trên đường tròn', ['Đoạn thẳng nối tâm với một điểm trên đường tròn', 'Điểm ở giữa hình tròn', 'Độ dài đường bao hình tròn'], ['Bán kính', 'Tâm', 'Chu vi'])),
    es: [['Hình tròn tâm O có bán kính 7 cm. Tính độ dài đường kính của hình tròn đó.', 'Đường kính dài: 7 × 2 = 14 (cm) (0,75 điểm). Đáp số: 14 cm (0,25 điểm).']] });

  L.push({ no: 18, part: 3, title: 'Góc, góc vuông, góc không vuông',
    sum: ['<b>Góc</b> gồm một <b>đỉnh</b> và hai <b>cạnh</b> xuất phát từ đỉnh đó.', 'Dùng <b>ê ke</b> để kiểm tra góc vuông hoặc vẽ góc vuông.', 'Góc vuông: hai cạnh "thẳng góc" như góc bàn, góc vở. Góc không vuông: nhọn hơn hoặc rộng hơn góc vuông.'],
    learn: [['Góc', `<p>Góc đỉnh O, có hai cạnh xuất phát từ O.</p>`, 'goc', { fig: figGoc(60, 10) }],
      ['Góc vuông', `<p>Góc vuông có dấu ∟ ở đỉnh. Góc bàn, góc quyển vở là góc vuông.</p>${tip('Áp ê ke vào góc: nếu hai cạnh của góc trùng hai cạnh góc vuông của ê ke thì đó là góc vuông.')}`, 'vuong', { fig: figGoc(90, 0) }],
      ['Góc không vuông', `<p>Góc nhọn hơn hoặc rộng hơn góc vuông là góc không vuông.</p>`, 'vuong', { fig: figGoc(130, 0) }]],
    gen(g) {
      [[90, 0], [90, 30], [90, 60], [45, 0], [60, 20], [120, 0], [150, 10], [30, 40], [100, 15], [90, 15], [75, 5]].forEach(([d, r]) => g.mc('vuong', 'Góc trong hình là góc gì?', d === 90 ? 'Góc vuông' : 'Góc không vuông', [d === 90 ? 'Góc không vuông' : 'Góc vuông', 'Không phải là góc', 'Đường thẳng'], d === 90 ? 'Hai cạnh vuông góc: góc vuông.' : 'Góc này không vuông.', { fig: figGoc(d, r) }));
      g.mc('goc', 'Dụng cụ để kiểm tra góc vuông là:', 'Ê ke', ['Com-pa', 'Thước dây', 'Cân'], 'Dùng ê ke.');
      g.mc('goc', 'Một góc có mấy cạnh?', '2 cạnh', ['1 cạnh', '3 cạnh', '4 cạnh'], 'Góc có 1 đỉnh và 2 cạnh.');
      g.mc('goc', 'Góc nào sau đây là góc vuông?', 'Góc của mặt bàn hình chữ nhật', ['Góc mở của cây kéo đang mở hé', 'Góc của chiếc quạt giấy xoè rộng', 'Góc của mái nhà nhọn'], 'Góc mặt bàn hình chữ nhật là góc vuông.');
      g.tf('goc', 'Góc có một đỉnh và hai cạnh.', true, 'Đúng.');
    },
    kn: two('kn-goc', 'Góc', 'Hình gồm một đỉnh và hai cạnh xuất phát từ đỉnh đó', ['Một đoạn thẳng', 'Một đường cong', 'Ba điểm thẳng hàng'], ['Đoạn thẳng', 'Hình tròn', 'Đường gấp khúc']).concat(two('kn-eke', 'Ê ke', 'Dụng cụ dùng để kiểm tra và vẽ góc vuông', ['Dụng cụ để vẽ hình tròn', 'Dụng cụ để cân', 'Dụng cụ để đo nhiệt độ'], ['Com-pa', 'Cân đĩa', 'Nhiệt kế'])),
    es: [['Kể tên 3 đồ vật quanh em có góc vuông.', 'Ví dụ: góc bàn, góc quyển vở, góc bảng, góc cửa sổ. <br><i>Mỗi đồ vật đúng: 0,25 điểm; đủ 3: 1 điểm.</i>']] });

  L.push({ no: 19, part: 3, title: 'Hình tam giác, hình tứ giác. Hình chữ nhật, hình vuông',
    sum: ['<b>Hình tam giác</b> có 3 cạnh, 3 đỉnh, 3 góc. <b>Hình tứ giác</b> có 4 cạnh, 4 đỉnh, 4 góc.', '<b>Hình chữ nhật</b> có 4 góc vuông, 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau.', '<b>Hình vuông</b> có 4 góc vuông và 4 cạnh bằng nhau.'],
    learn: [['Hình tam giác, hình tứ giác', pairs([['Tam giác', '3 cạnh, 3 đỉnh, 3 góc'], ['Tứ giác', '4 cạnh, 4 đỉnh, 4 góc']]), 'canh', { fig: figShape('tg') }],
      ['Hình chữ nhật', list('pts', ['4 góc vuông.', '2 cạnh dài bằng nhau (chiều dài).', '2 cạnh ngắn bằng nhau (chiều rộng).']), 'hcn', { fig: figShape('hcn') }],
      ['Hình vuông', list('pts', ['4 góc vuông.', '4 cạnh bằng nhau.']) + tip('Hình vuông cũng là một hình tứ giác.'), 'hv', { fig: figShape('hv') }]],
    gen(g) {
      const NAME = { tg: 'Hình tam giác', tug: 'Hình tứ giác', hcn: 'Hình chữ nhật', hv: 'Hình vuông', tron: 'Hình tròn' };
      Object.keys(NAME).forEach((k) => g.mc(k === 'hcn' ? 'hcn' : k === 'hv' ? 'hv' : 'canh', 'Hình bên là hình gì?', NAME[k], Object.values(NAME).filter((x) => x !== NAME[k]), `Đó là ${NAME[k].toLowerCase()}.`, { fig: figShape(k) }));
      g.mc('canh', 'Hình tam giác có mấy cạnh?', '3 cạnh', ['4 cạnh', '2 cạnh', '5 cạnh'], 'Tam giác có 3 cạnh.');
      g.mc('canh', 'Hình tứ giác có mấy đỉnh?', '4 đỉnh', ['3 đỉnh', '5 đỉnh', '6 đỉnh'], 'Tứ giác có 4 đỉnh.');
      g.mc('hcn', 'Hình chữ nhật có mấy góc vuông?', '4 góc vuông', ['2 góc vuông', '3 góc vuông', '1 góc vuông'], 'Hình chữ nhật có 4 góc vuông.');
      g.mc('hcn', 'Đặc điểm nào là của hình chữ nhật?', '4 góc vuông, 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau', ['4 cạnh bằng nhau và không có góc vuông', 'Có 3 cạnh', 'Không có góc nào'], 'Đó là hình chữ nhật.');
      g.mc('hv', 'Đặc điểm nào là của hình vuông?', '4 góc vuông và 4 cạnh bằng nhau', ['4 góc vuông, 2 cạnh dài 2 cạnh ngắn', '3 cạnh bằng nhau', 'Không có góc vuông'], 'Đó là hình vuông.');
      g.tf('hv', 'Hình vuông có 4 cạnh dài bằng nhau.', true, 'Đúng.');
      g.tf('hcn', 'Hình chữ nhật có 4 cạnh dài bằng nhau.', false, 'Sai: chỉ hai cạnh dài bằng nhau, hai cạnh ngắn bằng nhau.');
      g.num('hv', 'Hình vuông ABCD có cạnh AB = 6 cm. Cạnh BC dài bao nhiêu xăng-ti-mét?', 6, 'Hình vuông có 4 cạnh bằng nhau.', { unit: ' cm', d: [12, 24] });
    },
    kn: two('kn-hcn', 'Hình chữ nhật', 'Hình có 4 góc vuông, 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau', ['Hình có 4 cạnh bằng nhau và 4 góc vuông', 'Hình có 3 cạnh', 'Hình không có góc'], ['Hình vuông', 'Hình tam giác', 'Hình tròn']).concat(two('kn-hv', 'Hình vuông', 'Hình có 4 góc vuông và 4 cạnh bằng nhau', ['Hình có 2 cạnh dài, 2 cạnh ngắn', 'Hình có 3 góc', 'Hình có 5 cạnh'], ['Hình chữ nhật', 'Hình tam giác', 'Hình tứ giác bất kì'])),
    es: [['Nêu đặc điểm giống nhau và khác nhau của hình chữ nhật và hình vuông.', 'Giống: đều có 4 góc vuông, 4 cạnh (0,5 điểm). Khác: hình vuông có 4 cạnh bằng nhau; hình chữ nhật có 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau (0,5 điểm).']] });

  L.push({ no: 21, part: 3, title: 'Khối lập phương, khối hộp chữ nhật', figure: 'box',
    sum: ['<b>Khối hộp chữ nhật</b> có 8 đỉnh, 12 cạnh, 6 mặt; các mặt là hình chữ nhật.', '<b>Khối lập phương</b> có 8 đỉnh, 12 cạnh, 6 mặt; các mặt là <b>hình vuông</b> bằng nhau.', 'Đồ vật: hộp bánh, hộp sữa → khối hộp chữ nhật; con xúc xắc, khối rubik → khối lập phương.'],
    learn: [['Đỉnh, cạnh, mặt', '<p>Chạm vào từng phần của khối hộp chữ nhật.</p>', 'kh-mat', { explore: 'box' }],
      ['So sánh hai khối', pairs([['Khối hộp chữ nhật', '8 đỉnh, 12 cạnh, 6 mặt hình chữ nhật'], ['Khối lập phương', '8 đỉnh, 12 cạnh, 6 mặt hình vuông bằng nhau']]), 'dem'],
      ['Đồ vật quanh em', pairs([['🎲 Xúc xắc, rubik', 'Khối lập phương'], ['📦 Hộp bánh, hộp sữa, viên gạch', 'Khối hộp chữ nhật']]), 'dovat']],
    gen(g) {
      [['khối lập phương', 'mặt', '6'], ['khối lập phương', 'đỉnh', '8'], ['khối lập phương', 'cạnh', '12'], ['khối hộp chữ nhật', 'mặt', '6'], ['khối hộp chữ nhật', 'đỉnh', '8'], ['khối hộp chữ nhật', 'cạnh', '12']].forEach(([k, p, n]) => g.mc('dem', `Một ${k} có bao nhiêu ${p}?`, n, ['4', '6', '8', '12', '10'].filter((x) => x !== n), `${k.charAt(0).toUpperCase() + k.slice(1)} có ${n} ${p}.`));
      g.mc('dem', 'Các mặt của khối lập phương là hình gì?', 'Hình vuông', ['Hình tam giác', 'Hình tròn', 'Hình tứ giác bất kì'], 'Khối lập phương có 6 mặt là hình vuông.');
      g.mc('dem', 'Các mặt của khối hộp chữ nhật là hình gì?', 'Hình chữ nhật', ['Hình tam giác', 'Hình tròn', 'Đường gấp khúc'], 'Các mặt là hình chữ nhật.');
      [['con xúc xắc', 'Khối lập phương'], ['hộp sữa tươi', 'Khối hộp chữ nhật'], ['khối rubik', 'Khối lập phương'], ['viên gạch', 'Khối hộp chữ nhật'], ['hộp bánh quy', 'Khối hộp chữ nhật']].forEach(([o, k]) => g.mc('dovat', `Đồ vật <b>${o}</b> có dạng khối gì?`, k, ['Khối lập phương', 'Khối hộp chữ nhật', 'Khối cầu', 'Khối trụ'].filter((x) => x !== k), `${o.charAt(0).toUpperCase() + o.slice(1)}: ${k.toLowerCase()}.`));
    },
    kn: two('kn-klp', 'Khối lập phương', 'Khối có 6 mặt là hình vuông bằng nhau, 8 đỉnh, 12 cạnh', ['Khối có 6 mặt là hình chữ nhật dài rộng khác nhau', 'Khối tròn như quả bóng', 'Hình phẳng có 4 cạnh'], ['Khối hộp chữ nhật', 'Khối cầu', 'Hình vuông']).concat(two('kn-khcn', 'Khối hộp chữ nhật', 'Khối có 6 mặt là hình chữ nhật, 8 đỉnh, 12 cạnh', ['Khối có 6 mặt là hình vuông bằng nhau', 'Hình phẳng có 4 góc vuông', 'Khối tròn'], ['Khối lập phương', 'Hình chữ nhật', 'Khối cầu'])),
    es: [['Khối lập phương và khối hộp chữ nhật có điểm gì giống nhau, khác nhau?', 'Giống: đều có 8 đỉnh, 12 cạnh, 6 mặt (0,5 điểm). Khác: mặt khối lập phương là hình vuông bằng nhau, mặt khối hộp chữ nhật là hình chữ nhật (0,5 điểm).']] });

  // ===== CHỦ ĐỀ 4 =====
  L.push(calcLesson({ no: 23, part: 4, title: 'Nhân số có hai chữ số với số có một chữ số', op: '×',
    sum: ['Đặt tính: thừa số có hai chữ số ở trên, số có một chữ số ở dưới thẳng hàng đơn vị.', 'Nhân từ <b>phải sang trái</b>: nhân hàng đơn vị trước, rồi hàng chục; có nhớ thì <b>cộng phần nhớ</b> vào kết quả hàng chục.', 'Ví dụ: 26 × 3: 3 × 6 = 18, viết 8 nhớ 1; 3 × 2 = 6, thêm 1 bằng 7. Kết quả 78.'],
    learn: [['Nhân không nhớ', steps(['23 × 3: 3 × 3 = 9, viết 9.', '3 × 2 = 6, viết 6.', 'Kết quả: 69.']), 'tinh'],
      ['Nhân có nhớ', steps(['26 × 3: 3 × 6 = 18, viết 8 nhớ 1.', '3 × 2 = 6, thêm 1 bằng 7, viết 7.', 'Kết quả: 78.']) + warn('Nhớ cộng phần nhớ sau khi nhân hàng chục.'), 'tinh'],
      ['Giải toán', '<p>Mỗi hộp có 24 cái bút. 4 hộp có: 24 × 4 = 96 (cái bút).</p>', 'toan']],
    pair: (R) => { const b = R.i(2, 6); return [R.i(11, Math.floor(99 / b)), b]; }, f: (a, b) => a * b, expl: (a, b) => `${a} × ${b} = ${a * b}.`, dist: (a, b, r) => [r - 10, a + b],
    word(R) { const b = R.i(2, 5), a = R.i(12, Math.floor(99 / b)), it = R.pick(ITEMS); return [`Mỗi ${it[2]} có ${a} ${it[0]}. Hỏi ${b} ${it[2]} như thế có bao nhiêu ${it[0]}?`, a * b, `${a} × ${b} = ${a * b}.`, [a + b]]; },
    kn: terms('×', 23, 3).concat(terms('×', 16, 5)),
    es: [['Đặt tính rồi tính: 34 × 2; 27 × 3.', '34 × 2 = 68 (0,5 điểm); 27 × 3 = 81 (0,5 điểm).'], ['Mỗi chuyến xe chở 18 bao gạo. Hỏi 5 chuyến xe như thế chở bao nhiêu bao gạo?', 'Số bao gạo là: 18 × 5 = 90 (bao) (0,75 điểm). Đáp số: 90 bao gạo (0,25 điểm).']] }));

  L.push({ no: 24, part: 4, title: 'Gấp một số lên một số lần',
    sum: ['Muốn <b>gấp</b> một số lên nhiều lần, ta lấy số đó <b>nhân</b> với số lần.', 'Ví dụ: gấp 6 lên 4 lần được 6 × 4 = 24.', 'Phân biệt: "gấp lên 3 lần" → nhân 3; "thêm 3 đơn vị" → cộng 3.'],
    learn: [['Gấp một số lên nhiều lần', pairs([['Gấp 5 lên 3 lần', '5 × 3 = 15'], ['Gấp 7 lên 2 lần', '7 × 2 = 14']]), 'tinh'],
      ['Gấp lên và thêm', pairs([['8 gấp lên 3 lần', '8 × 3 = 24'], ['8 thêm 3 đơn vị', '8 + 3 = 11']]) + warn('Đừng nhầm "gấp lên" với "thêm".'), 'phanbiet'],
      ['Giải toán', '<p>Lan có 6 bông hoa, Mai có số hoa gấp 3 lần Lan. Mai có: 6 × 3 = 18 (bông hoa).</p>', 'toan']],
    gen(g) {
      const { R } = g;
      g.rep(7, () => { const a = R.i(2, 30), k = R.i(2, 9); if (a * k > 100) return; g.num('tinh', `Gấp ${a} lên ${k} lần được:`, a * k, `${a} × ${k} = ${a * k}.`, { d: [a + k] }); });
      g.rep(4, () => { const a = R.i(3, 12), k = R.i(2, 6); const gap = R.f() < 0.5; g.num('phanbiet', `${a} ${gap ? `gấp lên ${k} lần` : `thêm ${k} đơn vị`} được:`, gap ? a * k : a + k, gap ? `${a} × ${k} = ${a * k}.` : `${a} + ${k} = ${a + k}.`, { d: [gap ? a + k : a * k] }); });
      g.rep(5, () => { const a = R.i(3, 15), k = R.i(2, 6), it = R.pick([['Lan', 'Mai', 'bông hoa'], ['Nam', 'Hùng', 'viên bi'], ['Thùng nhỏ', 'Thùng to', 'lít nước'], ['Em', 'Anh', 'quyển truyện']]); g.num('toan', `${it[0]} có ${a} ${it[2]}, ${it[1]} có số ${it[2]} gấp ${k} lần ${it[0].toLowerCase()}. Hỏi ${it[1]} có bao nhiêu ${it[2]}?`, a * k, `${a} × ${k} = ${a * k}.`, { d: [a + k] }); });
      g.mc('tinh', 'Muốn gấp một số lên nhiều lần, ta làm thế nào?', 'Lấy số đó nhân với số lần', ['Lấy số đó cộng với số lần', 'Lấy số đó chia cho số lần', 'Lấy số đó trừ đi số lần'], 'Gấp lên → nhân.');
    },
    kn: two('kn-gap', 'Gấp một số lên 3 lần', 'Lấy số đó nhân với 3', ['Lấy số đó cộng thêm 3', 'Lấy số đó chia cho 3', 'Lấy số đó trừ đi 3'], ['Giảm đi 3 lần', 'Thêm 3 đơn vị', 'Bớt 3 đơn vị']).concat(two('kn-them', 'Thêm 3 đơn vị', 'Lấy số đó cộng với 3', ['Lấy số đó nhân với 3', 'Lấy số đó chia cho 3', 'Lấy số đó trừ đi 3'], ['Gấp lên 3 lần', 'Giảm đi 3 lần', 'Bớt 3 đơn vị'])),
    es: [['Con hái được 8 quả táo, mẹ hái được số táo gấp 4 lần con. Hỏi mẹ hái được bao nhiêu quả táo?', 'Mẹ hái được: 8 × 4 = 32 (quả) (0,75 điểm). Đáp số: 32 quả táo (0,25 điểm).']] });

  L.push({ no: 25, part: 4, title: 'Phép chia hết, phép chia có dư',
    sum: ['<b>Chia hết</b>: số dư bằng 0. Ví dụ 12 : 4 = 3.', '<b>Chia có dư</b>: còn thừa ra. Ví dụ 13 : 4 = 3 (dư 1).', 'Trong phép chia có dư, <b>số dư luôn bé hơn số chia</b>.'],
    learn: [['Chia hết', '<p>8 quả cam chia đều cho 2 bạn: mỗi bạn 4 quả, không thừa. 8 : 2 = 4.</p>', 'het'],
      ['Chia có dư', '<p>9 quả cam chia đều cho 2 bạn: mỗi bạn 4 quả, thừa 1 quả. 9 : 2 = 4 (dư 1).</p>', 'du'],
      ['Số dư bé hơn số chia', warn('Số dư phải <b>bé hơn số chia</b>. Nếu số dư bằng hoặc lớn hơn số chia thì còn chia tiếp được.') + pairs([['Chia cho 5', 'số dư có thể là 1, 2, 3, 4'], ['Chia cho 3', 'số dư có thể là 1, 2']]), 'sodu']],
    gen(g) {
      const { R } = g;
      g.rep(8, () => { const b = R.i(2, 9), q = R.i(2, 9), r = R.i(1, b - 1); if (b < 3 && r > 1) return; const a = b * q + r; g.mc('du', `${a} : ${b} = ?`, `${q} (dư ${r})`, [`${q} (dư ${r + b})`, `${q + 1} (dư ${r})`, `${q - 1} (dư ${r + b})`, `${q}`], exDiv(a, b)); });
      g.rep(4, () => { const b = R.i(2, 9), q = R.i(2, 9); g.mc('het', `Phép chia ${b * q} : ${b} là phép chia gì?`, 'Chia hết', ['Chia có dư 1', 'Chia có dư 2', 'Không chia được'], `${b * q} : ${b} = ${q}, số dư 0.`); });
      g.rep(3, () => { const b = R.i(3, 9), q = R.i(2, 9), r = R.i(1, b - 1); g.mc('du', `Phép chia ${b * q + r} : ${b} là phép chia gì?`, `Chia có dư ${r}`, ['Chia hết', `Chia có dư ${r + 1 < b ? r + 1 : r - 1 || b}`, `Chia có dư ${b}`], exDiv(b * q + r, b)); });
      g.rep(3, () => { const b = R.i(3, 9); g.num('sodu', `Trong phép chia cho ${b}, số dư lớn nhất có thể là:`, b - 1, `Số dư bé hơn số chia nên lớn nhất là ${b - 1}.`, { d: [b, b + 1] }); });
      g.tf('sodu', 'Trong phép chia có dư, số dư luôn bé hơn số chia.', true, 'Đúng.');
      g.tf('sodu', 'Phép chia 17 : 5 = 2 (dư 7) là đúng.', false, 'Sai: số dư 7 > 5. Đúng là 17 : 5 = 3 (dư 2).');
      g.num('du', 'Có 23 quyển vở chia đều cho 4 bạn. Mỗi bạn được nhiều nhất bao nhiêu quyển vở?', 5, '23 : 4 = 5 (dư 3).', { d: [6, 3] });
    },
    kn: two('kn-chiahet', 'Phép chia hết', 'Phép chia có số dư bằng 0', ['Phép chia còn thừa ra', 'Phép chia có số dư lớn hơn số chia', 'Phép nhân hai số'], ['Phép chia có dư', 'Phép nhân', 'Phép trừ']).concat(two('kn-sodu', 'Số dư', 'Phần còn thừa ra trong phép chia, luôn bé hơn số chia', ['Kết quả của phép chia', 'Số đem chia', 'Số luôn lớn hơn số chia'], ['Thương', 'Số bị chia', 'Tích'])),
    es: [['Có 30 cái bánh xếp vào các hộp, mỗi hộp 4 cái. Hỏi xếp được nhiều nhất bao nhiêu hộp và còn thừa mấy cái bánh?', '30 : 4 = 7 (dư 2) (0,5 điểm). Xếp được nhiều nhất 7 hộp, còn thừa 2 cái bánh (0,5 điểm).']] });

  L.push(calcLesson({ no: 26, part: 4, title: 'Chia số có hai chữ số cho số có một chữ số', op: ':',
    sum: ['Đặt tính chia, chia từ <b>trái sang phải</b>: chia hàng chục trước, rồi hạ hàng đơn vị xuống chia tiếp.', 'Mỗi lần chia: <b>chia – nhân – trừ</b>, rồi hạ chữ số tiếp theo.', 'Ví dụ: 84 : 4 = 21; 65 : 3 = 21 (dư 2).'],
    learn: [['Chia hết', steps(['84 : 4: 8 chia 4 được 2, viết 2; 2 nhân 4 bằng 8; 8 trừ 8 bằng 0.', 'Hạ 4; 4 chia 4 được 1, viết 1; 1 nhân 4 bằng 4; 4 trừ 4 bằng 0.', 'Vậy 84 : 4 = 21.']), 'tinh'],
      ['Chia có dư', steps(['65 : 3: 6 chia 3 được 2, viết 2; 2 × 3 = 6; 6 − 6 = 0.', 'Hạ 5; 5 chia 3 được 1, viết 1; 1 × 3 = 3; 5 − 3 = 2.', 'Vậy 65 : 3 = 21 (dư 2).']), 'tinh'],
      ['Giải toán', '<p>Có 96 quyển vở chia đều cho 3 tổ. Mỗi tổ: 96 : 3 = 32 (quyển).</p>', 'toan']],
    pair: (R) => { const b = R.i(2, 9); return [R.i(Math.max(12, b * 2), 99), b]; }, f: (a, b) => (a % b ? { q: Math.floor(a / b), r: a % b } : a / b), expl: (a, b) => exDiv(a, b), dist: (a, b, r) => [(r.q || r) + 1, (r.q || r) - 10 > 0 ? (r.q || r) - 10 : (r.q || r) + 10], wrongStep: 1,
    word(R) { const b = R.i(2, 6), q = R.i(11, Math.floor(99 / b)), it = R.pick(ITEMS); return [`Có ${b * q} ${it[0]} chia đều vào ${b} ${it[2]}. Hỏi mỗi ${it[2]} có bao nhiêu ${it[0]}?`, q, `${b * q} : ${b} = ${q}.`, [b * q - b]]; },
    kn: terms(':', 84, 4).concat(terms(':', 96, 3)),
    es: [['Đặt tính rồi tính: 84 : 4; 75 : 6.', '84 : 4 = 21 (0,5 điểm); 75 : 6 = 12 (dư 3) (0,5 điểm).'], ['Một lớp có 32 bạn xếp đều thành 4 hàng. Hỏi mỗi hàng có bao nhiêu bạn?', 'Mỗi hàng có: 32 : 4 = 8 (bạn) (0,75 điểm). Đáp số: 8 bạn (0,25 điểm).']] }));
  // Phép chia có dư hiển thị "q (dư r)": sửa phương án
  const fixDivOpts = (les) => { les._fixDiv = true; return les; };
  fixDivOpts(L[L.length - 1]);

  L.push({ no: 27, part: 4, title: 'Giảm một số đi một số lần',
    sum: ['Muốn <b>giảm</b> một số đi nhiều lần, ta lấy số đó <b>chia</b> cho số lần.', 'Ví dụ: giảm 24 đi 4 lần được 24 : 4 = 6.', 'Phân biệt: "giảm đi 4 lần" → chia 4; "bớt (giảm) đi 4 đơn vị" → trừ 4.'],
    learn: [['Giảm một số đi nhiều lần', pairs([['Giảm 18 đi 3 lần', '18 : 3 = 6'], ['Giảm 40 đi 5 lần', '40 : 5 = 8']]), 'tinh'],
      ['Giảm đi … lần và giảm đi … đơn vị', pairs([['24 giảm đi 4 lần', '24 : 4 = 6'], ['24 giảm đi 4 đơn vị', '24 − 4 = 20']]) + warn('Đọc kĩ đề: "lần" thì chia, "đơn vị" thì trừ.'), 'phanbiet'],
      ['Giải toán', '<p>Mẹ có 30 quả cam, sau khi bán số cam giảm đi 5 lần. Còn lại: 30 : 5 = 6 (quả).</p>', 'toan']],
    gen(g) {
      const { R } = g;
      g.rep(7, () => { const k = R.i(2, 9), q = R.i(2, 10); g.num('tinh', `Giảm ${k * q} đi ${k} lần được:`, q, `${k * q} : ${k} = ${q}.`, { d: [k * q - k] }); });
      g.rep(4, () => { const k = R.i(2, 6), q = R.i(3, 9); const lan = R.f() < 0.5; g.num('phanbiet', `${k * q} giảm đi ${k} ${lan ? 'lần' : 'đơn vị'} được:`, lan ? q : k * q - k, lan ? `${k * q} : ${k} = ${q}.` : `${k * q} − ${k} = ${k * q - k}.`, { d: [lan ? k * q - k : q] }); });
      g.rep(5, () => { const k = R.i(2, 6), q = R.i(3, 9), it = R.pick([['quả cam', 'quả'], ['lít dầu', 'lít'], ['cái bánh', 'cái'], ['quyển sách', 'quyển']]); g.num('toan', `Cửa hàng có ${k * q} ${it[0]}. Sau một ngày bán, số ${it[0]} giảm đi ${k} lần. Hỏi cửa hàng còn lại bao nhiêu ${it[0]}?`, q, `${k * q} : ${k} = ${q}.`, { d: [k * q - k] }); });
      g.mc('tinh', 'Muốn giảm một số đi nhiều lần, ta làm thế nào?', 'Lấy số đó chia cho số lần', ['Lấy số đó nhân với số lần', 'Lấy số đó trừ đi số lần', 'Lấy số đó cộng với số lần'], 'Giảm đi nhiều lần → chia.');
    },
    kn: two('kn-giam', 'Giảm một số đi 4 lần', 'Lấy số đó chia cho 4', ['Lấy số đó trừ đi 4', 'Lấy số đó nhân với 4', 'Lấy số đó cộng với 4'], ['Gấp lên 4 lần', 'Bớt đi 4 đơn vị', 'Thêm 4 đơn vị']).concat(two('kn-bot', 'Giảm một số đi 4 đơn vị', 'Lấy số đó trừ đi 4', ['Lấy số đó chia cho 4', 'Lấy số đó nhân với 4', 'Lấy số đó cộng với 4'], ['Giảm đi 4 lần', 'Gấp lên 4 lần', 'Thêm 4 đơn vị'])),
    es: [['Một sợi dây dài 36 m. Sau khi cắt, sợi dây giảm đi 4 lần. Hỏi sợi dây còn lại dài bao nhiêu mét?', 'Sợi dây còn lại: 36 : 4 = 9 (m) (0,75 điểm). Đáp số: 9 m (0,25 điểm).']] });

  L.push({ no: 28, part: 4, title: 'Bài toán giải bằng hai bước tính',
    sum: ['Bài toán hai bước: phải tính <b>bước 1</b> (tìm số trung gian) rồi mới tính <b>bước 2</b> (trả lời câu hỏi).', 'Đọc kĩ đề: tóm tắt cái đã biết, cái phải tìm, rồi chọn phép tính cho từng bước.', 'Trình bày: hai câu lời giải, hai phép tính, và đáp số.'],
    learn: [['Ví dụ 1', `<p>Thùng thứ nhất có 24 l dầu, thùng thứ hai nhiều hơn thùng thứ nhất 6 l. Hỏi cả hai thùng có bao nhiêu lít?</p>${steps(['Thùng thứ hai: 24 + 6 = 30 (l).', 'Cả hai thùng: 24 + 30 = 54 (l).'])}`, 'cong'],
      ['Ví dụ 2', `<p>Mỗi hộp có 6 cái bánh. Mẹ mua 4 hộp, đã ăn 5 cái. Hỏi còn bao nhiêu cái?</p>${steps(['4 hộp có: 6 × 4 = 24 (cái).', 'Còn lại: 24 − 5 = 19 (cái).'])}`, 'nhan'],
      ['Cách làm', steps(['Đọc kĩ đề, gạch chân số liệu và câu hỏi.', 'Tìm điều chưa biết cần tính trước (bước 1).', 'Dùng kết quả bước 1 để trả lời câu hỏi (bước 2).', 'Viết đáp số.']), 'cach']],
    gen(g) {
      const { R } = g;
      g.rep(5, () => { const a = R.i(15, 60), d = R.i(3, 15); g.num('cong', `Thùng thứ nhất có ${a} l nước, thùng thứ hai nhiều hơn thùng thứ nhất ${d} l. Hỏi cả hai thùng có bao nhiêu lít nước?`, 2 * a + d, `Thùng hai: ${a} + ${d} = ${a + d} (l). Cả hai: ${a} + ${a + d} = ${2 * a + d} (l).`, { d: [a + d, a + a] }); });
      g.rep(4, () => { const a = R.i(20, 60), d = R.i(3, 15); g.num('cong', `Lớp 3A có ${a} bạn, lớp 3B ít hơn lớp 3A ${d} bạn. Hỏi cả hai lớp có bao nhiêu bạn?`, 2 * a - d, `Lớp 3B: ${a} − ${d} = ${a - d} (bạn). Cả hai: ${a} + ${a - d} = ${2 * a - d} (bạn).`, { d: [a - d, 2 * a + d] }); });
      g.rep(4, () => { const n = R.i(3, 9), k = R.i(3, 9), b = R.i(2, n * k - 2); g.num('nhan', `Mỗi hộp có ${n} cái bánh. Mẹ mua ${k} hộp, cả nhà đã ăn ${b} cái. Hỏi còn lại bao nhiêu cái bánh?`, n * k - b, `${k} hộp: ${n} × ${k} = ${n * k} (cái). Còn: ${n * k} − ${b} = ${n * k - b} (cái).`, { d: [n * k, n + k - b > 0 ? n + k - b : n * k + b] }); });
      g.rep(3, () => { const a = R.i(4, 12), k = R.i(2, 5); g.num('nhan', `Nam có ${a} viên bi, Hùng có số bi gấp ${k} lần Nam. Hỏi cả hai bạn có bao nhiêu viên bi?`, a + a * k, `Hùng: ${a} × ${k} = ${a * k} (viên). Cả hai: ${a} + ${a * k} = ${a + a * k} (viên).`, { d: [a * k, a + k] }); });
      g.mc('cach', 'Khi giải bài toán hai bước tính, ta cần làm gì trước?', 'Tìm số chưa biết ở bước 1 để dùng cho bước 2', ['Viết ngay đáp số', 'Cộng tất cả các số trong đề', 'Chỉ làm một phép tính'], 'Tính bước 1 trước, rồi bước 2.');
    },
    kn: two('kn-haibuoc', 'Bài toán giải bằng hai bước tính', 'Bài toán phải làm hai phép tính nối tiếp: tìm số trung gian rồi mới tìm kết quả', ['Bài toán chỉ cần một phép tính', 'Bài toán không có lời giải', 'Bài toán chỉ có phép cộng'], ['Bài toán một bước tính', 'Bài toán tìm số hạng', 'Bài toán so sánh']).concat(two('kn-dapso', 'Đáp số', 'Kết quả cuối cùng của bài toán, viết kèm đơn vị', ['Phép tính đầu tiên', 'Câu hỏi của bài toán', 'Phần tóm tắt'], ['Lời giải', 'Tóm tắt', 'Phép tính'])),
    es: [['Bao thứ nhất có 35 kg gạo, bao thứ hai nặng hơn bao thứ nhất 8 kg. Hỏi cả hai bao có bao nhiêu ki-lô-gam gạo?', 'Bao thứ hai: 35 + 8 = 43 (kg) (0,5 điểm). Cả hai bao: 35 + 43 = 78 (kg) (0,25 điểm). Đáp số: 78 kg (0,25 điểm).'], ['Mỗi túi có 8 quả cam. Mẹ mua 5 túi, biếu bà 12 quả. Hỏi mẹ còn bao nhiêu quả cam?', '5 túi có: 8 × 5 = 40 (quả) (0,5 điểm). Còn lại: 40 − 12 = 28 (quả) (0,25 điểm). Đáp số: 28 quả cam (0,25 điểm).']] });

  // ===== CHỦ ĐỀ 5 =====
  const unitLesson = (no, title, sum, learn, conv, pick, extra, kn, es) => ({ no, part: 5, title, sum, learn,
    gen(g) {
      const { R } = g;
      conv.forEach(([a, u1, u2, v]) => g.num('doi', `${a} ${u1} = ? ${u2}`, v, `${a} ${u1} = ${fmt(v)} ${u2}.`, { d: [v / 10, v * 10].filter(Number.isInteger) }));
      pick.forEach(([q, ok, w, e]) => g.mc('chon', q, ok, w, e));
      extra(g, R);
    }, kn, es });
  L.push(unitLesson(30, 'Mi-li-mét',
    ['<b>Mi-li-mét</b> (mm) là đơn vị đo độ dài rất nhỏ.', '<b>1 cm = 10 mm</b>; <b>1 m = 1000 mm</b>.', 'Đo bề dày đồng xu, độ dài con kiến → dùng mm.'],
    [['Mi-li-mét', '<p>Trên thước kẻ, khoảng giữa hai vạch nhỏ liền nhau dài 1 mm.</p>' + pairs([['1 cm', '= 10 mm'], ['1 m', '= 1000 mm']]), 'doi'], ['Chọn đơn vị phù hợp', pairs([['Bề dày cuốn sách', 'khoảng 15 mm'], ['Chiều dài bút chì', 'khoảng 15 cm'], ['Chiều dài lớp học', 'khoảng 8 m']]), 'chon'], ['Tính với mm', pairs([['25 mm + 17 mm', '= 42 mm'], ['50 mm − 18 mm', '= 32 mm']]), 'tinh']],
    [[1, 'cm', 'mm', 10], [3, 'cm', 'mm', 30], [7, 'cm', 'mm', 70], [1, 'm', 'mm', 1000], [2, 'm', 'mm', 2000]],
    [['Bề dày của một đồng xu khoảng:', '2 mm', ['2 cm', '2 m', '2 km'], 'Đồng xu rất mỏng: khoảng 2 mm.'], ['Chiều dài một con kiến khoảng:', '5 mm', ['5 cm', '5 dm', '5 m'], 'Con kiến rất nhỏ.'], ['Chiều dài chiếc bút chì khoảng:', '15 cm', ['15 mm', '15 m', '15 km'], 'Bút chì dài khoảng 15 cm.']],
    (g, R) => { g.rep(4, () => { const a = R.i(10, 90), b = R.i(5, 60); g.num('tinh', `${a} mm + ${b} mm = ?`, a + b, `${a} + ${b} = ${a + b} (mm).`, { unit: ' mm' }); }); g.rep(3, () => { const a = R.i(2, 9); g.num('doi', `${a * 10} mm = ? cm`, a, `10 mm = 1 cm nên ${a * 10} mm = ${a} cm.`, { d: [a * 100] }); }); g.tf('doi', '1 cm = 100 mm.', false, 'Sai: 1 cm = 10 mm.'); },
    two('kn-mm', 'Mi-li-mét', 'Đơn vị đo độ dài, 10 mm bằng 1 cm', ['Đơn vị đo khối lượng', 'Đơn vị đo dung tích', 'Đơn vị đo nhiệt độ'], ['Gam', 'Mi-li-lít', 'Độ C']).concat(two('kn-mmcm', '1 xăng-ti-mét', 'Độ dài bằng 10 mi-li-mét', ['Độ dài bằng 100 mi-li-mét', 'Độ dài bằng 1000 mi-li-mét', 'Độ dài bằng 1 mi-li-mét'], ['1 mét', '1 đề-xi-mét', '1 ki-lô-mét'])),
    [['Đoạn thẳng AB dài 5 cm 4 mm. Hỏi đoạn AB dài bao nhiêu mi-li-mét?', '5 cm = 50 mm (0,5 điểm). 50 mm + 4 mm = 54 mm (0,5 điểm).']]));
  L.push(unitLesson(31, 'Gam',
    ['<b>Gam</b> (g) là đơn vị đo khối lượng nhỏ hơn ki-lô-gam.', '<b>1 kg = 1000 g</b>.', 'Dùng cân đĩa hoặc cân đồng hồ để cân.'],
    [['Gam và ki-lô-gam', pairs([['1 kg', '= 1000 g'], ['Gói mì', 'khoảng 75 g'], ['Quả trứng gà', 'khoảng 50 g']]), 'doi'], ['Chọn đơn vị phù hợp', pairs([['Bao gạo', 'tính bằng kg'], ['Gói kẹo nhỏ', 'tính bằng g']]), 'chon'], ['Tính với gam', pairs([['200 g + 350 g', '= 550 g'], ['1 kg − 300 g', '= 1000 g − 300 g = 700 g']]), 'tinh']],
    [[1, 'kg', 'g', 1000], [2, 'kg', 'g', 2000], [5, 'kg', 'g', 5000]],
    [['Khối lượng một quả trứng gà khoảng:', '50 g', ['50 kg', '5 kg', '500 kg'], 'Quả trứng nhẹ: khoảng 50 g.'], ['Khối lượng một bao gạo khoảng:', '25 kg', ['25 g', '2 g', '250 g'], 'Bao gạo nặng: tính bằng kg.'], ['Đơn vị thích hợp để đo khối lượng gói bánh nhỏ là:', 'gam (g)', ['mét (m)', 'lít (l)', 'mi-li-mét (mm)'], 'Đồ vật nhẹ đo bằng gam.']],
    (g, R) => { g.rep(4, () => { const a = R.i(1, 8) * 50, b = R.i(1, 8) * 25; g.num('tinh', `${a} g + ${b} g = ?`, a + b, `${a} + ${b} = ${a + b} (g).`, { unit: ' g' }); }); g.rep(3, () => { const b = R.i(1, 9) * 100; g.num('tinh', `1 kg − ${b} g = ?`, 1000 - b, `1 kg = 1000 g; 1000 − ${b} = ${1000 - b} (g).`, { unit: ' g', d: [b - 1 > 0 ? 100 - b / 10 : 9] }); }); g.tf('doi', '1 kg = 100 g.', false, 'Sai: 1 kg = 1000 g.'); g.num('tinh', 'Mẹ mua 3 gói kẹo, mỗi gói nặng 200 g. Hỏi cả ba gói nặng bao nhiêu gam?', 600, '200 × 3 = 600 (g).', { unit: ' g', d: [203] }); },
    two('kn-g', 'Gam', 'Đơn vị đo khối lượng, 1000 g bằng 1 kg', ['Đơn vị đo độ dài', 'Đơn vị đo dung tích', 'Đơn vị đo nhiệt độ'], ['Mi-li-mét', 'Mi-li-lít', 'Độ C']).concat(two('kn-kg', '1 ki-lô-gam', 'Khối lượng bằng 1000 gam', ['Khối lượng bằng 100 gam', 'Khối lượng bằng 10 gam', 'Dung tích bằng 1000 ml'], ['1 gam', '1 lít', '1 mét'])),
    [['Một gói bánh nặng 250 g, một gói kẹo nặng 150 g. Hỏi cả hai gói nặng bao nhiêu gam?', 'Cả hai gói nặng: 250 + 150 = 400 (g) (0,75 điểm). Đáp số: 400 g (0,25 điểm).']]));
  L.push(unitLesson(32, 'Mi-li-lít',
    ['<b>Mi-li-lít</b> (ml) là đơn vị đo dung tích nhỏ hơn lít.', '<b>1 l = 1000 ml</b>.', 'Thìa thuốc khoảng 5 ml; hộp sữa nhỏ 180 ml; chai nước 500 ml.'],
    [['Mi-li-lít và lít', pairs([['1 l', '= 1000 ml'], ['Hộp sữa nhỏ', '180 ml'], ['Chai nước', '500 ml']]), 'doi'], ['Chọn đơn vị phù hợp', pairs([['Nước trong xô', 'tính bằng l'], ['Thuốc trong thìa', 'tính bằng ml']]), 'chon'], ['Tính với ml', pairs([['300 ml + 200 ml', '= 500 ml'], ['1 l − 250 ml', '= 750 ml']]), 'tinh']],
    [[1, 'l', 'ml', 1000], [2, 'l', 'ml', 2000], [4, 'l', 'ml', 4000]],
    [['Lượng thuốc trong một thìa nhỏ khoảng:', '5 ml', ['5 l', '50 l', '500 l'], 'Thìa thuốc rất nhỏ.'], ['Lượng nước trong một xô khoảng:', '10 l', ['10 ml', '1 ml', '100 ml'], 'Xô nước đo bằng lít.'], ['Đơn vị thích hợp để đo lượng sữa trong hộp sữa nhỏ là:', 'mi-li-lít (ml)', ['ki-lô-gam (kg)', 'mét (m)', 'gam (g)'], 'Dung tích nhỏ đo bằng ml.']],
    (g, R) => { g.rep(4, () => { const a = R.i(1, 9) * 50, b = R.i(1, 9) * 20; g.num('tinh', `${a} ml + ${b} ml = ?`, a + b, `${a} + ${b} = ${a + b} (ml).`, { unit: ' ml' }); }); g.rep(3, () => { const b = R.i(1, 9) * 100; g.num('tinh', `1 l − ${b} ml = ?`, 1000 - b, `1 l = 1000 ml; 1000 − ${b} = ${1000 - b} (ml).`, { unit: ' ml' }); }); g.tf('doi', '1 l = 1000 ml.', true, 'Đúng.'); g.num('tinh', 'Mỗi cốc chứa 250 ml nước. Hỏi 4 cốc như thế chứa bao nhiêu mi-li-lít nước?', 1000, '250 × 4 = 1000 (ml) = 1 l.', { unit: ' ml', d: [254] }); },
    two('kn-ml', 'Mi-li-lít', 'Đơn vị đo dung tích, 1000 ml bằng 1 lít', ['Đơn vị đo khối lượng', 'Đơn vị đo độ dài', 'Đơn vị đo nhiệt độ'], ['Gam', 'Mi-li-mét', 'Độ C']).concat(two('kn-lit', '1 lít', 'Dung tích bằng 1000 mi-li-lít', ['Dung tích bằng 100 mi-li-lít', 'Khối lượng bằng 1000 gam', 'Độ dài bằng 1000 mm'], ['1 mi-li-lít', '1 ki-lô-gam', '1 mét'])),
    [['Một can có 2 l nước. Người ta rót ra 3 cốc, mỗi cốc 200 ml. Hỏi trong can còn lại bao nhiêu mi-li-lít nước?', '2 l = 2000 ml; đã rót: 200 × 3 = 600 (ml) (0,5 điểm). Còn lại: 2000 − 600 = 1400 (ml) (0,25 điểm). Đáp số: 1400 ml (0,25 điểm).']]));
  L.push({ no: 33, part: 5, title: 'Nhiệt độ. Đơn vị đo nhiệt độ',
    sum: ['Đơn vị đo nhiệt độ là <b>độ C</b> (viết °C). Dụng cụ đo nhiệt độ là <b>nhiệt kế</b>.', 'Nhiệt độ cơ thể người khoẻ mạnh khoảng <b>37 °C</b>.', 'Nước đá đang tan khoảng <b>0 °C</b>; nước đang sôi <b>100 °C</b>.'],
    learn: [['Nhiệt kế, độ C', '<p>Đọc nhiệt kế: xem mực chất lỏng màu đỏ lên tới vạch số nào.</p>', 'doc', { fig: figTherm(30) }],
      ['Các mốc nhiệt độ', pairs([['🧊 Nước đá đang tan', '0 °C'], ['🙂 Cơ thể người khoẻ', 'khoảng 37 °C'], ['🤒 Bị sốt', 'trên 37,5 °C'], ['♨️ Nước đang sôi', '100 °C']]), 'moc'],
      ['So sánh nhiệt độ', pairs([['Hà Nội 18 °C, TP Hồ Chí Minh 32 °C', 'TP Hồ Chí Minh nóng hơn 14 °C']]), 'tinh']],
    gen(g) {
      const { R } = g;
      [10, 16, 20, 24, 28, 32, 36, 40, 44].forEach((t) => g.num('doc', 'Nhiệt kế chỉ bao nhiêu độ C?', t, `Mực đỏ lên tới vạch ${t} °C.`, { fig: figTherm(t), unit: ' °C', d: [t + 10, t - 2 > 0 ? t - 2 : t + 4] }));
      g.mc('moc', 'Nhiệt độ cơ thể người khoẻ mạnh khoảng:', '37 °C', ['17 °C', '57 °C', '100 °C'], 'Khoảng 37 °C.');
      g.mc('moc', 'Nước đang sôi có nhiệt độ khoảng:', '100 °C', ['37 °C', '0 °C', '50 °C'], 'Nước sôi ở 100 °C.');
      g.mc('moc', 'Dụng cụ để đo nhiệt độ là:', 'Nhiệt kế', ['Cân', 'Thước kẻ', 'Đồng hồ'], 'Dùng nhiệt kế.');
      g.rep(3, () => { const a = R.i(15, 25), b = a + R.i(4, 12); g.num('tinh', `Buổi sáng nhiệt độ là ${a} °C, buổi trưa là ${b} °C. Buổi trưa nóng hơn buổi sáng bao nhiêu độ C?`, b - a, `${b} − ${a} = ${b - a} (°C).`, { unit: ' °C' }); });
      g.tf('moc', 'Nước đá đang tan có nhiệt độ khoảng 0 °C.', true, 'Đúng.');
    },
    kn: two('kn-nk', 'Nhiệt kế', 'Dụng cụ dùng để đo nhiệt độ', ['Dụng cụ để đo độ dài', 'Dụng cụ để cân', 'Dụng cụ để xem giờ'], ['Thước kẻ', 'Cân đĩa', 'Đồng hồ']).concat(two('kn-doC', 'Độ C (°C)', 'Đơn vị đo nhiệt độ', ['Đơn vị đo độ dài', 'Đơn vị đo khối lượng', 'Đơn vị đo dung tích'], ['Mi-li-mét', 'Gam', 'Mi-li-lít'])),
    es: [['Bạn Nam bị sốt, đo nhiệt độ được 39 °C. Thân nhiệt bình thường khoảng 37 °C. Hỏi Nam đang cao hơn bình thường bao nhiêu độ C? Khi bị sốt em cần làm gì?', '39 − 37 = 2 (°C) (0,5 điểm). Báo bố mẹ, nghỉ ngơi, uống nhiều nước, đi khám nếu sốt cao (0,5 điểm).']] });

  // ===== CHỦ ĐỀ 6 =====
  L.push(calcLesson({ no: 36, part: 6, title: 'Nhân số có ba chữ số với số có một chữ số', op: '×',
    sum: ['Đặt tính thẳng cột, nhân lần lượt từ <b>phải sang trái</b>: đơn vị → chục → trăm.', 'Có nhớ thì cộng phần nhớ vào kết quả của hàng bên trái.', 'Ví dụ: 213 × 3 = 639; 125 × 4 = 500.'],
    learn: [['Nhân không nhớ', steps(['213 × 3: 3 × 3 = 9, viết 9.', '3 × 1 = 3, viết 3.', '3 × 2 = 6, viết 6. Kết quả 639.']), 'tinh'], ['Nhân có nhớ', steps(['125 × 4: 4 × 5 = 20, viết 0 nhớ 2.', '4 × 2 = 8, thêm 2 bằng 10, viết 0 nhớ 1.', '4 × 1 = 4, thêm 1 bằng 5. Kết quả 500.']), 'tinh'], ['Giải toán', '<p>Mỗi thùng có 120 quyển vở. 4 thùng: 120 × 4 = 480 (quyển).</p>', 'toan']],
    pair: (R) => { const b = R.i(2, 8); return [R.i(101, Math.floor(999 / b)), b]; }, f: (a, b) => a * b, expl: (a, b) => `${a} × ${b} = ${a * b}.`, dist: (a, b, r) => [r - 100, r + 10],
    word(R) { const b = R.i(2, 6), a = R.i(105, Math.floor(999 / b)); return [`Mỗi xe chở ${a} kg hàng. Hỏi ${b} xe như thế chở bao nhiêu ki-lô-gam hàng?`, a * b, `${a} × ${b} = ${a * b} (kg).`, [a + b]]; },
    kn: terms('×', 213, 3).concat(terms('×', 125, 4)),
    es: [['Đặt tính rồi tính: 213 × 3; 108 × 5.', '213 × 3 = 639 (0,5 điểm); 108 × 5 = 540 (0,5 điểm).'], ['Mỗi bao xi măng nặng 150 kg. Hỏi 6 bao như thế nặng bao nhiêu ki-lô-gam?', '150 × 6 = 900 (kg) (0,75 điểm). Đáp số: 900 kg (0,25 điểm).']] }));
  L.push(calcLesson({ no: 37, part: 6, title: 'Chia số có ba chữ số cho số có một chữ số', op: ':',
    sum: ['Chia từ <b>trái sang phải</b>; mỗi lượt: chia – nhân – trừ – hạ.', 'Nếu chữ số đầu bé hơn số chia thì lấy hai chữ số đầu để chia.', 'Ví dụ: 846 : 2 = 423; 125 : 3 = 41 (dư 2); 236 : 4 = 59.'],
    learn: [['Chia hết', steps(['846 : 2: 8 : 2 = 4.', 'Hạ 4: 4 : 2 = 2.', 'Hạ 6: 6 : 2 = 3. Kết quả 423.']), 'tinh'], ['Lấy hai chữ số đầu', steps(['236 : 4: 2 bé hơn 4, lấy 23 : 4 = 5, 23 − 20 = 3.', 'Hạ 6 được 36: 36 : 4 = 9. Kết quả 59.']) + warn('Thương chỉ có hai chữ số khi chữ số đầu bé hơn số chia.'), 'tinh'], ['Giải toán', '<p>Có 456 quyển sách chia đều vào 4 tủ. Mỗi tủ: 456 : 4 = 114 (quyển).</p>', 'toan']],
    pair: (R) => { const b = R.i(2, 9); return [R.i(100, 999), b]; }, f: (a, b) => (a % b ? { q: Math.floor(a / b), r: a % b } : a / b), expl: (a, b) => exDiv(a, b), dist: (a, b, r) => [(r.q || r) + 10, (r.q || r) - 1], wrongStep: 10,
    word(R) { const b = R.i(2, 8), q = R.i(Math.ceil(100 / b), Math.floor(999 / b)); return [`Có ${b * q} kg gạo chia đều vào ${b} bao. Hỏi mỗi bao có bao nhiêu ki-lô-gam gạo?`, q, `${b * q} : ${b} = ${q} (kg).`, [q + 10]]; },
    kn: terms(':', 846, 2).concat(terms(':', 236, 4)),
    es: [['Đặt tính rồi tính: 846 : 2; 125 : 3.', '846 : 2 = 423 (0,5 điểm); 125 : 3 = 41 (dư 2) (0,5 điểm).'], ['Một trường có 234 học sinh xếp đều thành 6 hàng. Hỏi mỗi hàng có bao nhiêu học sinh?', '234 : 6 = 39 (học sinh) (0,75 điểm). Đáp số: 39 học sinh (0,25 điểm).']] }));
  fixDivOpts(L[L.length - 1]);

  L.push({ no: 38, part: 6, title: 'Biểu thức số. Tính giá trị của biểu thức số',
    sum: ['Biểu thức chỉ có <b>cộng, trừ</b> (hoặc chỉ có <b>nhân, chia</b>): tính từ <b>trái sang phải</b>.', 'Biểu thức có cả cộng, trừ và nhân, chia: thực hiện <b>nhân, chia trước</b>, cộng, trừ sau.', 'Biểu thức có <b>dấu ngoặc ( )</b>: tính <b>trong ngoặc trước</b>.'],
    learn: [['Chỉ có cộng, trừ', pairs([['60 + 25 − 15', '= 85 − 15 = 70']]) + tip('Tính lần lượt từ trái sang phải.'), 'trai'],
      ['Có nhân, chia và cộng, trừ', pairs([['40 + 5 × 4', '= 40 + 20 = 60'], ['50 − 24 : 6', '= 50 − 4 = 46']]) + warn('Nhân, chia trước; cộng, trừ sau.'), 'nhanchia'],
      ['Có dấu ngoặc', pairs([['(40 + 5) × 4', '= 45 × 4 = 180'], ['(50 − 24) : 2', '= 26 : 2 = 13']]), 'ngoac']],
    gen(g) {
      const { R } = g;
      g.rep(5, () => { const a = R.i(20, 90), b = R.i(10, 60), c = R.i(5, 40); if (a + b - c < 0) return; g.num('trai', `Giá trị của biểu thức ${a} + ${b} − ${c} là:`, a + b - c, `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.`, { d: [a - b - c > 0 ? a - b - c : a + b + c, a + b + c] }); });
      g.rep(2, () => { const a = R.i(2, 9), b = R.i(2, 9), c = R.i(2, 5); if ((a * b) % c) return; g.num('trai', `Giá trị của biểu thức ${a} × ${b} : ${c} là:`, (a * b) / c, `${a} × ${b} = ${a * b}; ${a * b} : ${c} = ${(a * b) / c}.`); });
      g.rep(5, () => { const a = R.i(10, 80), b = R.i(2, 9), c = R.i(2, 9); g.num('nhanchia', `Giá trị của biểu thức ${a} + ${b} × ${c} là:`, a + b * c, `Nhân trước: ${b} × ${c} = ${b * c}; ${a} + ${b * c} = ${a + b * c}.`, { d: [(a + b) * c] }); });
      g.rep(3, () => { const c = R.i(2, 9), q = R.i(2, 9), a = R.i(q + 5, 90); g.num('nhanchia', `Giá trị của biểu thức ${a} − ${c * q} : ${c} là:`, a - q, `Chia trước: ${c * q} : ${c} = ${q}; ${a} − ${q} = ${a - q}.`, { d: [((a - c * q) / c) > 0 && Number.isInteger((a - c * q) / c) ? (a - c * q) / c : a + q] }); });
      g.rep(5, () => { const a = R.i(5, 40), b = R.i(2, 30), c = R.i(2, 6); g.num('ngoac', `Giá trị của biểu thức (${a} + ${b}) × ${c} là:`, (a + b) * c, `Trong ngoặc trước: ${a} + ${b} = ${a + b}; ${a + b} × ${c} = ${(a + b) * c}.`, { d: [a + b * c] }); });
      g.mc('nhanchia', 'Trong biểu thức có cả cộng, trừ, nhân, chia (không có ngoặc), ta thực hiện:', 'Nhân, chia trước; cộng, trừ sau', ['Cộng, trừ trước; nhân, chia sau', 'Luôn từ trái sang phải', 'Từ phải sang trái'], 'Nhân, chia trước.');
      g.mc('ngoac', 'Biểu thức có dấu ngoặc thì ta tính:', 'Trong ngoặc trước', ['Ngoài ngoặc trước', 'Từ phải sang trái', 'Phép nhân trước tiên'], 'Trong ngoặc trước.');
    },
    kn: two('kn-bt', 'Biểu thức số', 'Các số được nối với nhau bởi dấu phép tính, ví dụ 60 + 25 − 15', ['Một số có ba chữ số', 'Một bài toán có lời văn', 'Đáp số của bài toán'], ['Đáp số', 'Số liền sau', 'Phép so sánh']).concat(two('kn-gtbt', 'Giá trị của biểu thức', 'Kết quả nhận được sau khi thực hiện các phép tính trong biểu thức', ['Số đầu tiên của biểu thức', 'Số phép tính trong biểu thức', 'Số lớn nhất trong biểu thức'], ['Số hạng', 'Thừa số', 'Số dư'])),
    es: [['Tính giá trị của biểu thức: a) 45 + 5 × 6; b) (45 + 5) × 6.', 'a) 45 + 30 = 75 (0,5 điểm); b) 50 × 6 = 300 (0,5 điểm).']] });

  L.push({ no: 39, part: 6, title: 'So sánh số lớn gấp mấy lần số bé',
    sum: ['Muốn biết số lớn gấp mấy lần số bé, ta lấy <b>số lớn chia cho số bé</b>.', 'Ví dụ: 24 gấp 6 số lần là 24 : 6 = 4 (lần).', 'Phân biệt: "gấp mấy lần" → chia; "hơn bao nhiêu" → trừ.'],
    learn: [['Số lớn gấp mấy lần số bé', pairs([['12 gấp mấy lần 3?', '12 : 3 = 4 (lần)'], ['35 gấp mấy lần 5?', '35 : 5 = 7 (lần)']]), 'tinh'],
      ['Gấp mấy lần và hơn bao nhiêu', pairs([['20 gấp mấy lần 4', '20 : 4 = 5 (lần)'], ['20 hơn 4 bao nhiêu', '20 − 4 = 16']]) + warn('"Gấp mấy lần" thì chia, "hơn bao nhiêu" thì trừ.'), 'phanbiet'],
      ['Giải toán', '<p>Đoạn AB dài 18 cm, đoạn CD dài 6 cm. AB dài gấp CD: 18 : 6 = 3 (lần).</p>', 'toan']],
    gen(g) {
      const { R } = g;
      g.rep(7, () => { const b = R.i(2, 9), k = R.i(2, 9); g.num('tinh', `${b * k} gấp mấy lần ${b}?`, k, `${b * k} : ${b} = ${k} (lần).`, { d: [b * k - b], unit: ' lần' }); });
      g.rep(4, () => { const b = R.i(2, 9), k = R.i(2, 6); const lan = R.f() < 0.5; g.num('phanbiet', lan ? `${b * k} gấp mấy lần ${b}?` : `${b * k} hơn ${b} bao nhiêu đơn vị?`, lan ? k : b * k - b, lan ? `${b * k} : ${b} = ${k}.` : `${b * k} − ${b} = ${b * k - b}.`, { d: [lan ? b * k - b : k] }); });
      g.rep(5, () => { const b = R.i(2, 9), k = R.i(2, 6), it = R.pick([['Con gà', 'con ngỗng', 'kg', 'nặng'], ['Đoạn thẳng CD', 'đoạn thẳng AB', 'cm', 'dài'], ['Thùng nhỏ', 'thùng to', 'l', 'chứa']]); g.num('toan', `${it[0]} ${it[3]} ${b} ${it[2]}, ${it[1]} ${it[3]} ${b * k} ${it[2]}. Hỏi ${it[1]} ${it[3]} gấp mấy lần ${it[0].toLowerCase()}?`, k, `${b * k} : ${b} = ${k} (lần).`, { d: [b * k - b], unit: ' lần' }); });
      g.mc('tinh', 'Muốn biết số lớn gấp mấy lần số bé, ta làm thế nào?', 'Lấy số lớn chia cho số bé', ['Lấy số lớn trừ số bé', 'Lấy số lớn nhân số bé', 'Lấy số bé chia cho số lớn'], 'Số lớn : số bé.');
    },
    kn: two('kn-gapmay', 'Số lớn gấp mấy lần số bé', 'Thương của số lớn chia cho số bé', ['Hiệu của số lớn và số bé', 'Tích của số lớn và số bé', 'Tổng của hai số'], ['Số lớn hơn số bé bao nhiêu', 'Tổng hai số', 'Số dư']).concat(two('kn-hon', 'Số lớn hơn số bé bao nhiêu', 'Hiệu của số lớn trừ số bé', ['Thương của số lớn chia số bé', 'Tích hai số', 'Tổng hai số'], ['Số lớn gấp mấy lần số bé', 'Tích hai số', 'Số dư'])),
    es: [['Mẹ 36 tuổi, con 9 tuổi. Hỏi tuổi mẹ gấp mấy lần tuổi con?', 'Tuổi mẹ gấp tuổi con: 36 : 9 = 4 (lần) (0,75 điểm). Đáp số: 4 lần (0,25 điểm).']] });

  // ===== CHỦ ĐỀ 8 =====
  L.push({ no: 45, part: 8, title: 'Các số có bốn chữ số. Số 10 000',
    sum: ['Số có bốn chữ số gồm hàng <b>nghìn</b>, trăm, chục, đơn vị. Ví dụ 4205 gồm 4 nghìn, 2 trăm, 0 chục, 5 đơn vị.', 'Đọc: 2050 là "hai nghìn không trăm năm mươi"; 3007 là "ba nghìn không trăm linh bảy".', '<b>10 000</b> đọc là "mười nghìn" — số nhỏ nhất có năm chữ số.', '4205 = 4000 + 200 + 5.'],
    learn: [['Đọc, viết số có bốn chữ số', pairs([['4205', 'bốn nghìn hai trăm linh năm'], ['2050', 'hai nghìn không trăm năm mươi'], ['3007', 'ba nghìn không trăm linh bảy'], ['10 000', 'mười nghìn']]), 'doc'],
      ['Cấu tạo số', pairs([['4205', '4 nghìn, 2 trăm, 0 chục, 5 đơn vị'], ['4205 =', '4000 + 200 + 5']]), 'cautao'],
      ['Số liền trước, liền sau; số tròn nghìn', pairs([['Liền sau 2999', '3000'], ['Liền trước 10 000', '9999'], ['Số tròn nghìn', '1000, 2000, …, 9000, 10 000']]), 'lien']],
    gen(g) { numberLesson(g, 1001, 9999, 4); g.num('lien', 'Số liền sau của 9999 là:', 10000, 'Số liền sau 9999 là 10 000.', { d: [9998, 1000] }); g.mc('doc', 'Số 10 000 đọc là:', 'mười nghìn', ['một nghìn', 'một trăm nghìn', 'mười trăm'], '10 000: mười nghìn.'); },
    kn: two('kn-nghin', 'Hàng nghìn', 'Chữ số đầu tiên (từ trái sang) của số có bốn chữ số', ['Chữ số cuối cùng của số', 'Chữ số thứ hai từ trái sang', 'Tổng các chữ số'], ['Hàng trăm', 'Hàng chục', 'Hàng đơn vị']).concat(two('kn-tronnghin', 'Số tròn nghìn', 'Số có ba chữ số tận cùng là 0, ví dụ 3000, 7000', ['Số có chữ số tận cùng là 1', 'Số có bốn chữ số giống nhau', 'Số bé hơn 1000'], ['Số tròn chục', 'Số lẻ', 'Số tròn trăm có hai chữ số'])),
    es: [['Viết số gồm: a) 5 nghìn, 3 trăm, 2 chục, 7 đơn vị; b) 6 nghìn, 4 đơn vị. Đọc số ở câu b.', 'a) 5327 (0,25 điểm); b) 6004 (0,25 điểm); đọc: sáu nghìn không trăm linh bốn (0,5 điểm).']] });

  L.push({ no: 46, part: 8, title: 'So sánh các số trong phạm vi 10 000',
    sum: ['Số nào có <b>nhiều chữ số hơn</b> thì lớn hơn.', 'Hai số có cùng số chữ số: so sánh từng cặp chữ số <b>từ trái sang phải</b> (nghìn → trăm → chục → đơn vị).', 'Ví dụ: 999 < 1000; 4 589 < 4 598.'],
    learn: [['Số chữ số khác nhau', pairs([['999 và 1000', '999 < 1000 (3 chữ số ít hơn 4 chữ số)']]), 'sosanh'], ['Cùng số chữ số', steps(['So sánh hàng nghìn.', 'Bằng nhau thì so sánh hàng trăm.', 'Rồi đến hàng chục, hàng đơn vị.']) + pairs([['4589 và 4598', '4589 < 4598 (8 chục < 9 chục)']]), 'sosanh'], ['Lớn nhất, bé nhất, sắp xếp', pairs([['Số lớn nhất có 4 chữ số', '9999'], ['Số bé nhất có 4 chữ số', '1000']]), 'xep']],
    gen(g) {
      const { R } = g;
      g.rep(9, () => { const a = R.i(1000, 9999); const t = R.i(0, 3); const b = t === 0 ? R.i(100, 999) : t === 1 ? a : Math.floor(a / 100) * 100 + R.i(0, 99); cmpQ(g, 'sosanh', a, b); });
      g.rep(4, () => { const xs = [R.i(1000, 9999), R.i(1000, 9999), R.i(1000, 9999), R.i(1000, 9999)]; if (new Set(xs).size < 4) return; const mx = R.f() < 0.5; const v = mx ? Math.max(...xs) : Math.min(...xs); g.mc('xep', `Số ${mx ? 'lớn' : 'bé'} nhất trong các số ${xs.join('; ')} là:`, String(v), xs.filter((x) => x !== v).map(String), `${v} là số ${mx ? 'lớn' : 'bé'} nhất.`); });
      g.num('xep', 'Số lớn nhất có bốn chữ số là:', 9999, 'Số lớn nhất có bốn chữ số là 9999.', { d: [1000, 9000, 10000] });
      g.num('xep', 'Số bé nhất có bốn chữ số là:', 1000, 'Số bé nhất có bốn chữ số là 1000.', { d: [1111, 9999, 999] });
      g.num('xep', 'Số tròn nghìn lớn nhất có bốn chữ số là:', 9000, '9000.', { d: [9999, 10000, 1000] });
    },
    kn: two('kn-ss1', 'So sánh hai số có số chữ số khác nhau', 'Số nào có nhiều chữ số hơn thì lớn hơn', ['Số nào có chữ số đầu lớn hơn thì lớn hơn', 'Hai số luôn bằng nhau', 'Số có ít chữ số hơn thì lớn hơn'], ['So sánh từ phải sang trái', 'Làm tròn số', 'Cộng hai số']).concat(two('kn-ss2', 'So sánh hai số có cùng số chữ số', 'So sánh từng cặp chữ số cùng hàng, từ trái sang phải', ['So sánh từ phải sang trái', 'Đếm số chữ số', 'Cộng các chữ số lại'], ['Làm tròn số', 'Đọc số', 'Viết số La Mã'])),
    es: [['Sắp xếp các số 4589, 4598, 4859, 4958 theo thứ tự từ lớn đến bé.', '4958; 4859; 4598; 4589. <br><i>Đúng hoàn toàn: 1 điểm; sai một vị trí: 0,5 điểm.</i>']] });

  L.push({ no: 47, part: 8, title: 'Làm quen với chữ số La Mã',
    sum: ['Ba chữ số La Mã cơ bản: <b>I</b> (một), <b>V</b> (năm), <b>X</b> (mười).', 'Chữ số ghi <b>bên phải</b> chữ số lớn hơn thì <b>cộng</b> thêm: VI = 6, XII = 12.', 'Chữ số I ghi <b>bên trái</b> V hoặc X thì <b>bớt</b> đi: IV = 4, IX = 9.'],
    learn: [['I, V, X', pairs([['I', '1'], ['V', '5'], ['X', '10']]), 'doc'],
      ['Số từ 1 đến 20', pairs([['I II III IV V', '1 2 3 4 5'], ['VI VII VIII IX X', '6 7 8 9 10'], ['XI XII … XIX XX', '11 12 … 19 20']]), 'doc'],
      ['Ghi nhớ', list('pts', ['Bên phải → cộng: VI = 5 + 1 = 6.', 'I bên trái → bớt: IV = 5 − 1 = 4; IX = 10 − 1 = 9.', 'Không viết 4 chữ I liền nhau: 4 là IV, không phải IIII.']) + tip('Mặt đồng hồ cổ thường dùng số La Mã.'), 'viet']],
    gen(g) {
      const { R } = g;
      g.rep(9, () => { const n = R.i(1, 20); g.mc('doc', `Số La Mã <b>${roman(n)}</b> đọc là:`, String(n), [n + 1, n - 1, n + 2, n + 5, n === 4 ? 6 : n === 9 ? 11 : n + 10].filter((x) => x > 0 && x !== n && x <= 30).map(String), `${roman(n)} = ${n}.`); });
      g.rep(8, () => { const n = R.i(1, 20); const w = [n + 1, n - 1, n + 5, n === 4 ? 6 : n === 9 ? 11 : n + 2].filter((x) => x > 0 && x <= 30 && x !== n).map(roman).concat(n === 4 ? ['IIII'] : n === 9 ? ['VIIII'] : []); g.mc('viet', `Số ${n} viết bằng chữ số La Mã là:`, roman(n), w.reverse(), `${n} = ${roman(n)}.`); });
      g.tf('viet', 'Số 4 viết bằng chữ số La Mã là IIII.', false, 'Sai: 4 là IV.');
      g.tf('doc', 'Chữ số La Mã X có giá trị là 10.', true, 'Đúng.');
    },
    kn: two('kn-lm', 'Chữ số La Mã V', 'Chữ số La Mã có giá trị năm', ['Chữ số La Mã có giá trị một', 'Chữ số La Mã có giá trị mười', 'Chữ số La Mã có giá trị bốn'], ['Chữ số La Mã I', 'Chữ số La Mã X', 'Chữ số La Mã IV']).concat(two('kn-lm2', 'Chữ số La Mã X', 'Chữ số La Mã có giá trị mười', ['Chữ số La Mã có giá trị năm', 'Chữ số La Mã có giá trị một', 'Chữ số La Mã có giá trị chín'], ['Chữ số La Mã V', 'Chữ số La Mã I', 'Chữ số La Mã IX'])),
    es: [['Viết các số 4, 9, 14, 19 bằng chữ số La Mã.', 'IV, IX, XIV, XIX. <br><i>Mỗi số đúng: 0,25 điểm.</i>']] });

  L.push({ no: 48, part: 8, title: 'Làm tròn số đến hàng chục, hàng trăm',
    sum: ['Làm tròn đến hàng <b>chục</b>: nhìn chữ số hàng <b>đơn vị</b>.', 'Nếu chữ số đó <b>bé hơn 5</b> thì làm tròn <b>xuống</b>; nếu <b>lớn hơn hoặc bằng 5</b> thì làm tròn <b>lên</b>.', 'Làm tròn đến hàng <b>trăm</b>: nhìn chữ số hàng <b>chục</b>. Ví dụ 3 462 → 3 500; 3 438 → 3 400.'],
    learn: [['Làm tròn đến hàng chục', pairs([['72', '→ 70 (2 < 5, làm tròn xuống)'], ['76', '→ 80 (6 ≥ 5, làm tròn lên)'], ['75', '→ 80 (5 thì làm tròn lên)']]), 'chuc'],
      ['Làm tròn đến hàng trăm', pairs([['3438', '→ 3400 (chục là 3 < 5)'], ['3462', '→ 3500 (chục là 6 ≥ 5)']]), 'tram'],
      ['Ghi nhớ', steps(['Xác định hàng cần làm tròn.', 'Nhìn chữ số ngay bên phải hàng đó.', 'Bé hơn 5 → giữ nguyên, các chữ số sau thành 0; từ 5 trở lên → cộng thêm 1, các chữ số sau thành 0.']), 'chuc']],
    gen(g) {
      const { R } = g;
      g.rep(8, () => { const n = R.i(11, 9999); if (n % 10 === 0) return; const r = Math.round(n / 10) * 10; g.num('chuc', `Làm tròn số ${n} đến hàng chục ta được:`, r, `Chữ số hàng đơn vị là ${n % 10} ${n % 10 < 5 ? '< 5 nên làm tròn xuống' : '≥ 5 nên làm tròn lên'}: ${r}.`, { d: [r === Math.floor(n / 10) * 10 ? r + 10 : r - 10, Math.round(n / 100) * 100] }); });
      g.rep(8, () => { const n = R.i(110, 9999); if (n % 100 === 0) return; const r = Math.round(n / 100) * 100; g.num('tram', `Làm tròn số ${n} đến hàng trăm ta được:`, r, `Chữ số hàng chục là ${Math.floor(n / 10) % 10} ${Math.floor(n / 10) % 10 < 5 ? '< 5 nên làm tròn xuống' : '≥ 5 nên làm tròn lên'}: ${r}.`, { d: [r === Math.floor(n / 100) * 100 ? r + 100 : r - 100, Math.round(n / 10) * 10] }); });
      g.tf('chuc', 'Làm tròn số 45 đến hàng chục được 50.', true, 'Đúng: 5 thì làm tròn lên.');
      g.tf('tram', 'Làm tròn số 1 249 đến hàng trăm được 1 300.', false, 'Sai: chữ số hàng chục là 4 < 5 nên được 1 200.');
    },
    kn: two('kn-lt1', 'Làm tròn xuống', 'Giữ nguyên chữ số hàng cần làm tròn khi chữ số bên phải nó bé hơn 5', ['Cộng thêm 1 vào hàng cần làm tròn', 'Xoá hết các chữ số', 'Nhân số đó với 10'], ['Làm tròn lên', 'So sánh số', 'Đọc số']).concat(two('kn-lt2', 'Làm tròn lên', 'Cộng thêm 1 vào hàng cần làm tròn khi chữ số bên phải nó từ 5 trở lên', ['Giữ nguyên hàng cần làm tròn', 'Bỏ đi chữ số đầu tiên', 'Chia số đó cho 10'], ['Làm tròn xuống', 'Số liền trước', 'Số La Mã'])),
    es: [['Làm tròn các số 4 562 và 4 538 đến hàng trăm. Giải thích cách làm.', '4 562 → 4 600 vì chữ số hàng chục là 6 ≥ 5 (0,5 điểm). 4 538 → 4 500 vì chữ số hàng chục là 3 < 5 (0,5 điểm).']] });

  // ===== CHỦ ĐỀ 9 =====
  L.push({ no: 50, part: 9, title: 'Chu vi hình tam giác, hình tứ giác, hình chữ nhật, hình vuông',
    sum: ['<b>Chu vi</b> của một hình là <b>tổng độ dài các cạnh</b> của hình đó.', 'Chu vi <b>hình chữ nhật</b> = (chiều dài + chiều rộng) × 2.', 'Chu vi <b>hình vuông</b> = độ dài một cạnh × 4.'],
    learn: [['Chu vi tam giác, tứ giác', `<p>Chu vi = tổng độ dài các cạnh. Tam giác cạnh 3 cm, 4 cm, 5 cm: chu vi 3 + 4 + 5 = 12 (cm).</p>`, 'tg', { fig: figPoly('tg', 5, 3, 4) }],
      ['Chu vi hình chữ nhật', `<p>(Chiều dài + chiều rộng) × 2. Ví dụ (6 + 4) × 2 = 20 (cm).</p>${warn('Hai số đo phải cùng đơn vị.')}`, 'hcn', { fig: figPoly('hcn', 6, 4) }],
      ['Chu vi hình vuông', `<p>Cạnh × 4. Ví dụ 5 × 4 = 20 (cm).</p>`, 'hv', { fig: figPoly('hv', 5) }]],
    gen(g) {
      const { R } = g;
      g.rep(4, () => { const a = R.i(4, 12), b = R.i(3, 10), c = R.i(3, 10); if (b + c <= a || a + b <= c || a + c <= b) return; g.num('tg', 'Chu vi của hình tam giác trong hình là:', a + b + c, `${a} + ${b} + ${c} = ${a + b + c} (cm).`, { fig: figPoly('tg', a, b, c), unit: ' cm', d: [a * b * c > 200 ? a + b : a * b * c] }); });
      g.rep(3, () => { const s = [R.i(5, 15), R.i(3, 10), R.i(4, 12), R.i(3, 10)]; g.num('tg', 'Chu vi của hình tứ giác trong hình là:', s[0] + s[1] + s[2] + s[3], `${s.join(' + ')} = ${s[0] + s[1] + s[2] + s[3]} (cm).`, { fig: figPoly('tug', ...s), unit: ' cm' }); });
      g.rep(5, () => { const a = R.i(5, 20), b = R.i(2, a - 1); g.num('hcn', 'Chu vi của hình chữ nhật trong hình là:', (a + b) * 2, `(${a} + ${b}) × 2 = ${(a + b) * 2} (cm).`, { fig: figPoly('hcn', a, b), unit: ' cm', d: [a + b, a * b] }); });
      g.rep(4, () => { const a = R.i(2, 25); g.num('hv', `Hình vuông có cạnh ${a} cm. Chu vi hình vuông là:`, a * 4, `${a} × 4 = ${a * 4} (cm).`, { unit: ' cm', d: [a * a !== a * 4 ? a * a : a * 2, a + 4] }); });
      g.rep(2, () => { const a = R.i(3, 15); g.num('hv', `Hình vuông có chu vi ${a * 4} cm. Cạnh của hình vuông là:`, a, `${a * 4} : 4 = ${a} (cm).`, { unit: ' cm', d: [a * 2] }); });
      g.mc('hcn', 'Muốn tính chu vi hình chữ nhật, ta làm thế nào?', 'Lấy chiều dài cộng chiều rộng rồi nhân với 2', ['Lấy chiều dài nhân chiều rộng', 'Lấy chiều dài cộng chiều rộng', 'Lấy chiều dài nhân với 4'], 'Chu vi HCN = (dài + rộng) × 2.');
    },
    kn: two('kn-cv', 'Chu vi của một hình', 'Tổng độ dài các cạnh của hình đó', ['Số ô vuông nằm bên trong hình', 'Độ dài cạnh dài nhất', 'Số cạnh của hình'], ['Diện tích', 'Bán kính', 'Đường kính']).concat(two('kn-cvhv', 'Chu vi hình vuông', 'Độ dài một cạnh nhân với 4', ['Độ dài một cạnh nhân với chính nó', 'Độ dài một cạnh cộng 4', 'Độ dài một cạnh nhân với 2'], ['Diện tích hình vuông', 'Chu vi hình chữ nhật', 'Diện tích hình chữ nhật'])),
    es: [['Một mảnh vườn hình chữ nhật có chiều dài 25 m, chiều rộng 15 m. Tính chu vi mảnh vườn.', 'Chu vi mảnh vườn là: (25 + 15) × 2 = 80 (m) (0,75 điểm). Đáp số: 80 m (0,25 điểm).'], ['Một hình vuông có cạnh 9 cm. Tính chu vi hình vuông.', 'Chu vi hình vuông là: 9 × 4 = 36 (cm) (0,75 điểm). Đáp số: 36 cm (0,25 điểm).']] });

  L.push({ no: 51, part: 9, title: 'Diện tích của một hình. Xăng-ti-mét vuông',
    sum: ['<b>Diện tích</b> của một hình là phần mặt phẳng bên trong hình đó.', '<b>Xăng-ti-mét vuông</b> (cm²) là diện tích hình vuông cạnh 1 cm.', 'Hình gồm bao nhiêu ô vuông 1 cm² thì có diện tích bấy nhiêu cm².'],
    learn: [['Diện tích', `<p>Hình A nằm trọn trong hình B thì diện tích hình A bé hơn diện tích hình B.</p>`, 'dt'],
      ['Xăng-ti-mét vuông', `<p>Hình vuông cạnh 1 cm có diện tích <b>1 cm²</b> (đọc là "một xăng-ti-mét vuông").</p>`, 'cm2', { fig: figOO(['1']) }],
      ['Đếm ô vuông', `<p>Hình gồm 6 ô vuông 1 cm² có diện tích 6 cm².</p>`, 'dem', { fig: figOO(['111', '111']) }]],
    gen(g) {
      const { R } = g;
      [['11', '11'], ['111', '111'], ['1111', '0110'], ['111', '101', '111'], ['11100', '00111'], ['1111'], ['110', '111', '011'], ['1', '1', '1', '11'], ['11111', '11111']].forEach((rows) => { const n = rows.join('').split('').filter((c) => c === '1').length; g.num('dem', 'Hình bên gồm các ô vuông 1 cm². Diện tích của hình là:', n, `Đếm được ${n} ô vuông: ${n} cm².`, { fig: figOO(rows), unit: ' cm²' }); });
      g.rep(4, () => { const a = R.i(5, 60), b = R.i(3, 40); g.num('cm2', `${a} cm² + ${b} cm² = ?`, a + b, `${a} + ${b} = ${a + b} (cm²).`, { unit: ' cm²' }); });
      g.mc('cm2', 'Kí hiệu xăng-ti-mét vuông là:', 'cm²', ['cm', 'm', 'cm2'], 'Viết cm².');
      g.mc('cm2', 'Diện tích hình vuông cạnh 1 cm là:', '1 cm²', ['1 cm', '4 cm', '4 cm²'], '1 cm².');
      g.tf('dt', 'Hình A nằm trọn trong hình B thì diện tích hình A bé hơn diện tích hình B.', true, 'Đúng.');
    },
    kn: two('kn-dt', 'Diện tích của một hình', 'Phần mặt phẳng nằm bên trong hình đó', ['Tổng độ dài các cạnh của hình', 'Số cạnh của hình', 'Độ dài cạnh lớn nhất'], ['Chu vi', 'Bán kính', 'Độ dài đường gấp khúc']).concat(two('kn-cm2', 'Xăng-ti-mét vuông', 'Diện tích của hình vuông có cạnh dài 1 cm', ['Độ dài đoạn thẳng 1 cm', 'Chu vi hình vuông cạnh 1 cm', 'Khối lượng 1 gam'], ['Xăng-ti-mét', 'Mi-li-mét', 'Chu vi'])),
    es: [['Tính: 25 cm² + 17 cm²; 50 cm² − 18 cm²; 6 cm² × 4.', '42 cm² (0,25 điểm); 32 cm² (0,25 điểm); 24 cm² (0,5 điểm).']] });

  L.push({ no: 52, part: 9, title: 'Diện tích hình chữ nhật, diện tích hình vuông',
    sum: ['Diện tích <b>hình chữ nhật</b> = chiều dài × chiều rộng (cùng đơn vị đo).', 'Diện tích <b>hình vuông</b> = cạnh × cạnh.', 'Không nhầm với chu vi: chu vi là <b>cộng</b> các cạnh, diện tích là <b>nhân</b>.'],
    learn: [['Diện tích hình chữ nhật', `<p>Dài 6 cm, rộng 4 cm: diện tích 6 × 4 = 24 (cm²).</p>`, 'hcn', { fig: figPoly('hcn', 6, 4) }],
      ['Diện tích hình vuông', `<p>Cạnh 5 cm: diện tích 5 × 5 = 25 (cm²).</p>`, 'hv', { fig: figPoly('hv', 5) }],
      ['Chu vi hay diện tích?', pairs([['Chu vi HCN 6 cm × 4 cm', '(6 + 4) × 2 = 20 cm'], ['Diện tích HCN đó', '6 × 4 = 24 cm²']]) + warn('Chu vi đơn vị cm, diện tích đơn vị cm².'), 'phanbiet']],
    gen(g) {
      const { R } = g;
      g.rep(6, () => { const a = R.i(4, 15), b = R.i(2, a - 1); g.num('hcn', 'Diện tích của hình chữ nhật trong hình là:', a * b, `${a} × ${b} = ${a * b} (cm²).`, { fig: figPoly('hcn', a, b), unit: ' cm²', d: [(a + b) * 2, a + b] }); });
      g.rep(5, () => { const a = R.i(2, 12); g.num('hv', `Hình vuông có cạnh ${a} cm. Diện tích hình vuông là:`, a * a, `${a} × ${a} = ${a * a} (cm²).`, { unit: ' cm²', d: [a * 4 !== a * a ? a * 4 : a + 4, a * 2] }); });
      g.rep(3, () => { const a = R.i(4, 12), b = R.i(2, a - 1); const dt = R.f() < 0.5; g.mc('phanbiet', `Hình chữ nhật dài ${a} cm, rộng ${b} cm. ${dt ? 'Diện tích' : 'Chu vi'} của hình là:`, dt ? `${a * b} cm²` : `${(a + b) * 2} cm`, dt ? [`${(a + b) * 2} cm²`, `${a * b} cm`, `${a + b} cm²`] : [`${a * b} cm`, `${(a + b) * 2} cm²`, `${a + b} cm`], dt ? `${a} × ${b} = ${a * b} (cm²).` : `(${a} + ${b}) × 2 = ${(a + b) * 2} (cm).`); });
      g.mc('hcn', 'Muốn tính diện tích hình chữ nhật, ta làm thế nào?', 'Lấy chiều dài nhân với chiều rộng', ['Lấy chiều dài cộng chiều rộng rồi nhân 2', 'Lấy chiều dài cộng chiều rộng', 'Lấy chiều dài nhân 4'], 'Diện tích HCN = dài × rộng.');
    },
    kn: two('kn-dthcn', 'Diện tích hình chữ nhật', 'Chiều dài nhân với chiều rộng (cùng đơn vị đo)', ['Chiều dài cộng chiều rộng rồi nhân với 2', 'Chiều dài cộng chiều rộng', 'Chiều dài nhân với 4'], ['Chu vi hình chữ nhật', 'Chu vi hình vuông', 'Diện tích hình vuông']).concat(two('kn-dthv', 'Diện tích hình vuông', 'Độ dài cạnh nhân với chính nó', ['Độ dài cạnh nhân với 4', 'Độ dài cạnh cộng với 4', 'Độ dài cạnh nhân với 2'], ['Chu vi hình vuông', 'Chu vi hình chữ nhật', 'Diện tích hình chữ nhật'])),
    es: [['Một tấm bìa hình chữ nhật dài 12 cm, rộng 8 cm. Tính diện tích và chu vi tấm bìa.', 'Diện tích: 12 × 8 = 96 (cm²) (0,5 điểm). Chu vi: (12 + 8) × 2 = 40 (cm) (0,5 điểm).'], ['Một viên gạch hình vuông cạnh 30 cm. Tính diện tích viên gạch.', 'Diện tích: 30 × 30 = 900 (cm²) (0,75 điểm). Đáp số: 900 cm² (0,25 điểm).']] });

  // ===== CHỦ ĐỀ 10, 12, 14: các phép tính số lớn =====
  const bigAdd = (no, part, hi) => calcLesson({ no, part, op: '+', title: `Phép cộng trong phạm vi ${fmt(hi)}`,
    sum: ['Đặt tính: viết các chữ số <b>cùng hàng thẳng cột</b> với nhau.', 'Cộng từ <b>phải sang trái</b>, cộng được từ 10 trở lên thì <b>nhớ 1</b> sang hàng bên trái.', `Ví dụ: ${hi > 10000 ? '35 246 + 41 528 = 76 774' : '2 658 + 3 427 = 6 085'}.`],
    learn: [['Đặt tính và tính', steps(hi > 10000 ? ['35 246 + 41 528: 6 + 8 = 14, viết 4 nhớ 1.', '4 + 2 = 6, thêm 1 bằng 7, viết 7.', '2 + 5 = 7, viết 7.', '5 + 1 = 6; 3 + 4 = 7. Kết quả 76 774.'] : ['2658 + 3427: 8 + 7 = 15, viết 5 nhớ 1.', '5 + 2 = 7, thêm 1 bằng 8, viết 8.', '6 + 4 = 10, viết 0 nhớ 1.', '2 + 3 = 5, thêm 1 bằng 6. Kết quả 6085.']), 'tinh'],
      ['Cộng nhẩm số tròn', pairs(hi > 10000 ? [['20 000 + 30 000', '2 chục nghìn + 3 chục nghìn = 5 chục nghìn = 50 000']] : [['3000 + 4000', '3 nghìn + 4 nghìn = 7 nghìn = 7000'], ['2500 + 300', '= 2800']]), 'nham'],
      ['Giải toán', `<p>${hi > 10000 ? 'Xã A có 12 500 người, xã B có 13 700 người. Cả hai xã: 12 500 + 13 700 = 26 200 (người).' : 'Đội Một trồng 1 250 cây, đội Hai trồng 1 380 cây. Cả hai đội: 1 250 + 1 380 = 2 630 (cây).'}</p>`, 'toan']],
    pair: (R) => (hi > 10000 ? [R.i(10000, 60000), R.i(1000, 39000)] : [R.i(1000, 6000), R.i(100, 3900)]), f: (a, b) => a + b, expl: (a, b) => `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.`, dist: (a, b, r) => [r - (hi > 10000 ? 1000 : 100)], wrongStep: hi > 10000 ? 1000 : 100,
    extra(g, R) { g.rep(3, () => { const u = hi > 10000 ? 10000 : 1000, a = R.i(1, 5), b = R.i(1, 4); g.num('nham', `Tính nhẩm: ${fmt(a * u)} + ${fmt(b * u)} = ?`, (a + b) * u, `${a} ${u > 1000 ? 'chục nghìn' : 'nghìn'} + ${b} ${u > 1000 ? 'chục nghìn' : 'nghìn'} = ${fmt((a + b) * u)}.`, { d: [(a + b) * u / 10] }); }); },
    word(R) { const a = hi > 10000 ? R.i(10000, 40000) : R.i(1000, 4000), b = hi > 10000 ? R.i(5000, 30000) : R.i(500, 3000); return [`Nhà máy tháng thứ nhất sản xuất được ${fmt(a)} sản phẩm, tháng thứ hai sản xuất được ${fmt(b)} sản phẩm. Hỏi cả hai tháng nhà máy sản xuất được bao nhiêu sản phẩm?`, a + b, `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)} (sản phẩm).`, [Math.abs(a - b)]]; },
    kn: hi > 10000 ? terms('+', 35246, 41528).concat(terms('+', 12500, 13700)) : terms('+', 2658, 3427).concat(terms('+', 1250, 1380)),
    es: hi > 10000 ? [['Đặt tính rồi tính: 35 246 + 41 528; 27 395 + 8 607.', '76 774 (0,5 điểm); 36 002 (0,5 điểm).'], ['Một kho có 25 850 kg thóc, người ta chở thêm vào 12 500 kg thóc. Hỏi trong kho có bao nhiêu ki-lô-gam thóc?', '25 850 + 12 500 = 38 350 (kg) (0,75 điểm). Đáp số: 38 350 kg (0,25 điểm).']] : [['Đặt tính rồi tính: 2658 + 3427; 4705 + 1896.', '6085 (0,5 điểm); 6601 (0,5 điểm).'], ['Thư viện có 2 350 quyển sách, mua thêm 1 275 quyển. Hỏi thư viện có tất cả bao nhiêu quyển sách?', '2350 + 1275 = 3625 (quyển) (0,75 điểm). Đáp số: 3625 quyển sách (0,25 điểm).']] });
  const bigSub = (no, part, hi) => calcLesson({ no, part, op: '−', title: `Phép trừ trong phạm vi ${fmt(hi)}`,
    sum: ['Đặt tính: các chữ số <b>cùng hàng thẳng cột</b>.', 'Trừ từ <b>phải sang trái</b>; chữ số trên bé hơn chữ số dưới thì <b>lấy thêm 10</b> rồi trừ, nhớ 1 sang hàng bên trái của số trừ.', 'Thử lại: hiệu + số trừ = số bị trừ.'],
    learn: [['Đặt tính và tính', steps(hi > 10000 ? ['65 432 − 27 518: 2 không trừ được 8, lấy 12 − 8 = 4, viết 4 nhớ 1.', '1 thêm 1 bằng 2; 3 − 2 = 1.', '4 − 5 không được, 14 − 5 = 9, nhớ 1.', '7 thêm 1 bằng 8; 15 − 8 = 7, nhớ 1; 2 thêm 1 bằng 3; 6 − 3 = 3. Kết quả 37 914.'] : ['6385 − 2749: 5 không trừ được 9, 15 − 9 = 6, nhớ 1.', '4 thêm 1 bằng 5; 8 − 5 = 3.', '3 − 7 không được, 13 − 7 = 6, nhớ 1.', '2 thêm 1 bằng 3; 6 − 3 = 3. Kết quả 3636.']), 'tinh'],
      ['Trừ nhẩm số tròn', pairs(hi > 10000 ? [['80 000 − 30 000', '8 chục nghìn − 3 chục nghìn = 50 000']] : [['7000 − 4000', '= 3000'], ['5800 − 300', '= 5500']]), 'nham'],
      ['Giải toán', `<p>${hi > 10000 ? 'Có 45 000 quyển vở, đã bán 18 500 quyển. Còn: 45 000 − 18 500 = 26 500 (quyển).' : 'Có 5 000 m vải, đã bán 1 850 m. Còn: 5 000 − 1 850 = 3 150 (m).'}</p>`, 'toan']],
    pair: (R) => { const a = hi > 10000 ? R.i(20000, 99999) : R.i(2000, 9999); return [a, R.i(Math.floor(a / 10), a - 1)]; }, f: (a, b) => a - b, expl: (a, b) => `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}.`, dist: (a, b, r) => [r + (hi > 10000 ? 1000 : 100)], wrongStep: hi > 10000 ? 1000 : 100,
    extra(g, R) { g.rep(3, () => { const u = hi > 10000 ? 10000 : 1000, a = R.i(5, 9), b = R.i(1, 4); g.num('nham', `Tính nhẩm: ${fmt(a * u)} − ${fmt(b * u)} = ?`, (a - b) * u, `${fmt(a * u)} − ${fmt(b * u)} = ${fmt((a - b) * u)}.`, { d: [(a + b) * u] }); }); },
    word(R) { const a = hi > 10000 ? R.i(30000, 90000) : R.i(3000, 9000), b = hi > 10000 ? R.i(5000, 25000) : R.i(500, 2500); return [`Một kho có ${fmt(a)} kg gạo, đã xuất đi ${fmt(b)} kg. Hỏi kho còn lại bao nhiêu ki-lô-gam gạo?`, a - b, `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)} (kg).`, [a + b]]; },
    kn: hi > 10000 ? terms('−', 65432, 27518).concat(terms('−', 45000, 18500)) : terms('−', 6385, 2749).concat(terms('−', 5000, 1850)),
    es: hi > 10000 ? [['Đặt tính rồi tính: 65 432 − 27 518; 80 000 − 35 670.', '37 914 (0,5 điểm); 44 330 (0,5 điểm).'], ['Một con đường dài 12 500 m, đã trải nhựa 8 750 m. Hỏi còn bao nhiêu mét chưa trải nhựa?', '12 500 − 8 750 = 3 750 (m) (0,75 điểm). Đáp số: 3 750 m (0,25 điểm).']] : [['Đặt tính rồi tính: 6385 − 2749; 8000 − 3575.', '3636 (0,5 điểm); 4425 (0,5 điểm).'], ['Một cửa hàng có 4 250 l dầu, đã bán 1 875 l. Hỏi cửa hàng còn bao nhiêu lít dầu?', '4250 − 1875 = 2375 (l) (0,75 điểm). Đáp số: 2375 l (0,25 điểm).']] });
  const bigMul = (no, part, hi) => calcLesson({ no, part, op: '×', title: hi > 10000 ? 'Nhân số có năm chữ số với số có một chữ số' : 'Nhân số có bốn chữ số với số có một chữ số',
    sum: ['Đặt tính, nhân lần lượt từ <b>phải sang trái</b>.', 'Kết quả mỗi lần nhân, <b>cộng thêm phần nhớ</b> của hàng trước (nếu có).', hi > 10000 ? 'Ví dụ: 12 125 × 3 = 36 375.' : 'Ví dụ: 1 213 × 3 = 3 639; 1 427 × 3 = 4 281.'],
    learn: [['Nhân có nhớ', steps(hi > 10000 ? ['12 125 × 3: 3 × 5 = 15, viết 5 nhớ 1.', '3 × 2 = 6, thêm 1 bằng 7.', '3 × 1 = 3; 3 × 2 = 6; 3 × 1 = 3. Kết quả 36 375.'] : ['1427 × 3: 3 × 7 = 21, viết 1 nhớ 2.', '3 × 2 = 6, thêm 2 bằng 8.', '3 × 4 = 12, viết 2 nhớ 1; 3 × 1 = 3, thêm 1 bằng 4. Kết quả 4281.']), 'tinh'],
      ['Nhân nhẩm số tròn', pairs(hi > 10000 ? [['20 000 × 3', '2 chục nghìn × 3 = 6 chục nghìn = 60 000']] : [['2000 × 3', '2 nghìn × 3 = 6 nghìn = 6000']]), 'nham'],
      ['Giải toán', `<p>${hi > 10000 ? 'Mỗi xe chở 12 500 kg hàng. 4 xe chở: 12 500 × 4 = 50 000 (kg).' : 'Mỗi bao có 1 250 hạt giống. 3 bao có: 1 250 × 3 = 3 750 (hạt).'}</p>`, 'toan']],
    pair: (R) => { const b = R.i(2, 6); return [hi > 10000 ? R.i(10000, Math.floor(99999 / b)) : R.i(1000, Math.floor(9999 / b)), b]; }, f: (a, b) => a * b, expl: (a, b) => `${fmt(a)} × ${b} = ${fmt(a * b)}.`, dist: (a, b, r) => [r - (hi > 10000 ? 10000 : 1000), r + 10], wrongStep: hi > 10000 ? 1000 : 100,
    extra(g, R) { g.rep(3, () => { const u = hi > 10000 ? 10000 : 1000, a = R.i(1, 3), b = R.i(2, 3); g.num('nham', `Tính nhẩm: ${fmt(a * u)} × ${b} = ?`, a * b * u, `${fmt(a * u)} × ${b} = ${fmt(a * b * u)}.`, { d: [a * b * u / 10, (a + b) * u] }); }); },
    word(R) { const b = R.i(2, 5), a = hi > 10000 ? R.i(10000, Math.floor(99999 / b)) : R.i(1000, Math.floor(9999 / b)); return [`Mỗi kho chứa ${fmt(a)} kg thóc. Hỏi ${b} kho như thế chứa bao nhiêu ki-lô-gam thóc?`, a * b, `${fmt(a)} × ${b} = ${fmt(a * b)} (kg).`, [a + b]]; },
    kn: hi > 10000 ? terms('×', 12125, 3).concat(terms('×', 20000, 4)) : terms('×', 1213, 3).concat(terms('×', 1427, 3)),
    es: hi > 10000 ? [['Đặt tính rồi tính: 12 125 × 3; 21 418 × 4.', '36 375 (0,5 điểm); 85 672 (0,5 điểm).'], ['Mỗi chuyến tàu chở 15 250 kg hàng. Hỏi 4 chuyến như thế chở bao nhiêu ki-lô-gam hàng?', '15 250 × 4 = 61 000 (kg) (0,75 điểm). Đáp số: 61 000 kg (0,25 điểm).']] : [['Đặt tính rồi tính: 1213 × 3; 1427 × 4.', '3639 (0,5 điểm); 5708 (0,5 điểm).'], ['Một xe chở 1 250 viên gạch. Hỏi 6 xe như thế chở bao nhiêu viên gạch?', '1250 × 6 = 7500 (viên) (0,75 điểm). Đáp số: 7500 viên gạch (0,25 điểm).']] });
  const bigDiv = (no, part, hi) => fixDivOpts(calcLesson({ no, part, op: ':', title: hi > 10000 ? 'Chia số có năm chữ số cho số có một chữ số' : 'Chia số có bốn chữ số cho số có một chữ số',
    sum: ['Chia từ <b>trái sang phải</b>; mỗi lượt: chia – nhân – trừ – hạ chữ số tiếp theo.', 'Chữ số đầu bé hơn số chia thì lấy hai chữ số đầu để chia.', 'Lượt nào chia không được (bé hơn số chia) thì viết <b>0</b> ở thương rồi hạ tiếp.'],
    learn: [['Chia hết', steps(hi > 10000 ? ['36 963 : 3: 3 : 3 = 1; 6 : 3 = 2; 9 : 3 = 3; 6 : 3 = 2; 3 : 3 = 1.', 'Kết quả 12 321.'] : ['6369 : 3: 6 : 3 = 2; 3 : 3 = 1; 6 : 3 = 2; 9 : 3 = 3.', 'Kết quả 2123.']), 'tinh'],
      ['Có chữ số 0 ở thương', steps(hi > 10000 ? ['24 018 : 6: 24 : 6 = 4; hạ 0, 0 : 6 = 0 viết 0; hạ 1, 1 : 6 = 0 viết 0; hạ 8 được 18 : 6 = 3.', 'Kết quả 4 003.'] : ['2416 : 4: 24 : 4 = 6; hạ 1, 1 < 4 viết 0; hạ 6 được 16 : 4 = 4.', 'Kết quả 604.']) + warn('Đừng quên viết chữ số 0 ở thương.'), 'tinh'],
      ['Giải toán', `<p>${hi > 10000 ? 'Có 12 600 kg gạo chia đều cho 4 kho. Mỗi kho: 12 600 : 4 = 3 150 (kg).' : 'Có 1 648 quyển sách chia đều cho 4 tủ. Mỗi tủ: 1 648 : 4 = 412 (quyển).'}</p>`, 'toan']],
    pair: (R) => { const b = R.i(2, 9); return [hi > 10000 ? R.i(10000, 99999) : R.i(1000, 9999), b]; }, f: (a, b) => (a % b ? { q: Math.floor(a / b), r: a % b } : a / b), expl: (a, b) => exDiv(a, b), dist: (a, b, r) => [(r.q || r) + (hi > 10000 ? 1000 : 100), (r.q || r) - 10], wrongStep: 100,
    word(R) { const b = R.i(2, 8), q = hi > 10000 ? R.i(Math.ceil(10000 / b), Math.floor(99999 / b)) : R.i(Math.ceil(1000 / b), Math.floor(9999 / b)); return [`Có ${fmt(b * q)} cây giống chia đều cho ${b} xã. Hỏi mỗi xã được bao nhiêu cây giống?`, q, `${fmt(b * q)} : ${b} = ${fmt(q)} (cây).`, [q + 100]]; },
    kn: hi > 10000 ? terms(':', 36963, 3).concat(terms(':', 12600, 4)) : terms(':', 6369, 3).concat(terms(':', 1648, 4)),
    es: hi > 10000 ? [['Đặt tính rồi tính: 36 963 : 3; 24 018 : 6.', '12 321 (0,5 điểm); 4 003 (0,5 điểm).'], ['Có 15 000 quyển vở chia đều cho 6 trường. Hỏi mỗi trường được bao nhiêu quyển vở?', '15 000 : 6 = 2 500 (quyển) (0,75 điểm). Đáp số: 2 500 quyển vở (0,25 điểm).']] : [['Đặt tính rồi tính: 6369 : 3; 2416 : 4.', '2123 (0,5 điểm); 604 (0,5 điểm).'], ['Một cửa hàng có 1 236 kg đường chia đều vào 3 kho. Hỏi mỗi kho có bao nhiêu ki-lô-gam đường?', '1236 : 3 = 412 (kg) (0,75 điểm). Đáp số: 412 kg (0,25 điểm).']] }));
  L.push(bigAdd(54, 10, 10000), bigSub(55, 10, 10000), bigMul(56, 10, 10000), bigDiv(57, 10, 10000));

  // ===== CHỦ ĐỀ 11 =====
  L.push({ no: 59, part: 11, title: 'Các số có năm chữ số. Số 100 000',
    sum: ['Số có năm chữ số gồm hàng <b>chục nghìn</b>, nghìn, trăm, chục, đơn vị.', 'Ví dụ 42 316 gồm 4 chục nghìn, 2 nghìn, 3 trăm, 1 chục, 6 đơn vị; đọc là "bốn mươi hai nghìn ba trăm mười sáu".', '<b>100 000</b> đọc là "một trăm nghìn".'],
    learn: [['Đọc, viết số có năm chữ số', pairs([['42 316', 'bốn mươi hai nghìn ba trăm mười sáu'], ['30 005', 'ba mươi nghìn không trăm linh năm'], ['100 000', 'một trăm nghìn']]) + tip('Đọc phần nghìn trước, rồi đọc ba chữ số cuối.'), 'doc'],
      ['Cấu tạo số', pairs([['42 316', '4 chục nghìn, 2 nghìn, 3 trăm, 1 chục, 6 đơn vị'], ['42 316 =', '40 000 + 2 000 + 300 + 10 + 6']]), 'cautao'],
      ['Số tròn chục nghìn; liền trước, liền sau', pairs([['Tròn chục nghìn', '10 000, 20 000, …, 90 000, 100 000'], ['Liền sau 99 999', '100 000']]), 'lien']],
    gen(g) { numberLesson(g, 10001, 99999, 5); g.mc('doc', 'Số 100 000 đọc là:', 'một trăm nghìn', ['mười nghìn', 'một nghìn', 'một triệu'], '100 000: một trăm nghìn.'); g.num('lien', 'Số liền sau của 99 999 là:', 100000, 'Liền sau 99 999 là 100 000.', { d: [99998, 10000] }); },
    kn: two('kn-cnghin', 'Hàng chục nghìn', 'Chữ số đầu tiên (từ trái sang) của số có năm chữ số', ['Chữ số cuối cùng của số', 'Chữ số ở giữa của số', 'Tổng các chữ số'], ['Hàng nghìn', 'Hàng trăm', 'Hàng đơn vị']).concat(two('kn-trnghin', 'Số 100 000', 'Số liền sau của 99 999, đọc là một trăm nghìn', ['Số liền trước của 10 000', 'Số lớn nhất có năm chữ số', 'Số bé nhất có năm chữ số'], ['Số 10 000', 'Số 99 999', 'Số 1000'])),
    es: [['Viết số gồm: 6 chục nghìn, 2 nghìn, 5 chục. Đọc số vừa viết.', '62 050 (0,5 điểm); sáu mươi hai nghìn không trăm năm mươi (0,5 điểm).']] });
  L.push({ no: 60, part: 11, title: 'So sánh các số trong phạm vi 100 000',
    sum: ['Số nào có <b>nhiều chữ số hơn</b> thì lớn hơn.', 'Cùng số chữ số: so sánh từng cặp chữ số <b>từ trái sang phải</b>.', 'Ví dụ: 9 999 < 10 000; 45 678 < 45 687.'],
    learn: [['So sánh', pairs([['9 999 và 10 000', '9 999 < 10 000'], ['45 678 và 45 687', '45 678 < 45 687 (7 chục < 8 chục)']]), 'sosanh'], ['Cách so sánh', steps(['Đếm số chữ số.', 'Cùng số chữ số: so sánh hàng chục nghìn.', 'Bằng nhau thì xét tiếp hàng nghìn, trăm, chục, đơn vị.']), 'sosanh'], ['Lớn nhất, bé nhất', pairs([['Lớn nhất có 5 chữ số', '99 999'], ['Bé nhất có 5 chữ số', '10 000']]), 'xep']],
    gen(g) {
      const { R } = g;
      g.rep(9, () => { const a = R.i(10000, 99999); const t = R.i(0, 3); const b = t === 0 ? R.i(1000, 9999) : t === 1 ? a : Math.floor(a / 1000) * 1000 + R.i(0, 999); cmpQ(g, 'sosanh', a, b); });
      g.rep(4, () => { const xs = [R.i(10000, 99999), R.i(10000, 99999), R.i(10000, 99999), R.i(10000, 99999)]; if (new Set(xs).size < 4) return; const mx = R.f() < 0.5; const v = mx ? Math.max(...xs) : Math.min(...xs); g.mc('xep', `Số ${mx ? 'lớn' : 'bé'} nhất trong các số ${xs.map(fmt).join('; ')} là:`, fmt(v), xs.filter((x) => x !== v).map(fmt), `${fmt(v)} là số ${mx ? 'lớn' : 'bé'} nhất.`); });
      g.num('xep', 'Số lớn nhất có năm chữ số là:', 99999, '99 999.', { d: [10000, 90000, 100000] });
      g.num('xep', 'Số bé nhất có năm chữ số là:', 10000, '10 000.', { d: [11111, 99999, 9999] });
    },
    kn: two('kn-ss5', 'So sánh 9 999 và 10 000', '9 999 bé hơn 10 000 vì có ít chữ số hơn', ['9 999 lớn hơn 10 000 vì có nhiều chữ số 9', 'Hai số bằng nhau', 'Không so sánh được'], ['Làm tròn số', 'Đọc số', 'Số La Mã']).concat(two('kn-lnhat', 'Số lớn nhất có năm chữ số', 'Số 99 999', ['Số 10 000', 'Số 100 000', 'Số 90 000'], ['Số bé nhất có năm chữ số', 'Số tròn chục nghìn', 'Số liền trước 10 000'])),
    es: [['Sắp xếp các số 45 678, 45 687, 46 578, 44 999 theo thứ tự từ bé đến lớn.', '44 999; 45 678; 45 687; 46 578. <br><i>Đúng hoàn toàn: 1 điểm; sai một vị trí: 0,5 điểm.</i>']] });
  L.push({ no: 61, part: 11, title: 'Làm tròn số đến hàng nghìn, hàng chục nghìn',
    sum: ['Làm tròn đến hàng <b>nghìn</b>: nhìn chữ số hàng <b>trăm</b>.', 'Làm tròn đến hàng <b>chục nghìn</b>: nhìn chữ số hàng <b>nghìn</b>.', 'Bé hơn 5 → làm tròn xuống; từ 5 trở lên → làm tròn lên. Ví dụ 34 567 → 35 000 (hàng nghìn); 34 567 → 30 000 (hàng chục nghìn).'],
    learn: [['Làm tròn đến hàng nghìn', pairs([['34 567', '→ 35 000 (trăm là 5)'], ['34 267', '→ 34 000 (trăm là 2)']]), 'nghin'], ['Làm tròn đến hàng chục nghìn', pairs([['34 567', '→ 30 000 (nghìn là 4)'], ['36 120', '→ 40 000 (nghìn là 6)']]), 'cnghin'], ['Ghi nhớ', steps(['Xác định hàng cần làm tròn.', 'Nhìn chữ số ngay bên phải.', 'Bé hơn 5: giữ nguyên; từ 5 trở lên: cộng 1. Các chữ số phía sau thành 0.']), 'nghin']],
    gen(g) {
      const { R } = g;
      g.rep(8, () => { const n = R.i(1100, 99000); if (n % 1000 === 0) return; const r = Math.round(n / 1000) * 1000; g.num('nghin', `Làm tròn số ${fmt(n)} đến hàng nghìn ta được:`, r, `Chữ số hàng trăm là ${Math.floor(n / 100) % 10}: ${fmt(r)}.`, { d: [r === Math.floor(n / 1000) * 1000 ? r + 1000 : r - 1000, Math.round(n / 100) * 100] }); });
      g.rep(8, () => { const n = R.i(11000, 94999); if (n % 10000 === 0) return; const r = Math.round(n / 10000) * 10000; g.num('cnghin', `Làm tròn số ${fmt(n)} đến hàng chục nghìn ta được:`, r, `Chữ số hàng nghìn là ${Math.floor(n / 1000) % 10}: ${fmt(r)}.`, { d: [r === Math.floor(n / 10000) * 10000 ? r + 10000 : r - 10000, Math.round(n / 1000) * 1000] }); });
      g.tf('nghin', 'Làm tròn 8 500 đến hàng nghìn được 9 000.', true, 'Đúng: chữ số hàng trăm là 5.');
    },
    kn: two('kn-ltn', 'Làm tròn số đến hàng nghìn', 'Dựa vào chữ số hàng trăm để làm tròn lên hoặc xuống thành số tròn nghìn', ['Dựa vào chữ số hàng đơn vị', 'Xoá chữ số hàng nghìn', 'Dựa vào chữ số hàng chục nghìn'], ['Làm tròn đến hàng chục', 'So sánh số', 'Đọc số']).concat(two('kn-ltcn', 'Làm tròn số đến hàng chục nghìn', 'Dựa vào chữ số hàng nghìn để làm tròn lên hoặc xuống thành số tròn chục nghìn', ['Dựa vào chữ số hàng đơn vị', 'Dựa vào chữ số hàng trăm', 'Xoá hết các chữ số'], ['Làm tròn đến hàng trăm', 'Số liền sau', 'So sánh số'])),
    es: [['Số dân của một xã là 18 645 người. Làm tròn số dân đó đến hàng nghìn và hàng chục nghìn.', 'Hàng nghìn: 19 000 (chữ số hàng trăm là 6) (0,5 điểm). Hàng chục nghìn: 20 000 (chữ số hàng nghìn là 8) (0,5 điểm).']] });

  L.push(bigAdd(63, 12, 100000), bigSub(64, 12, 100000));

  // ===== CHỦ ĐỀ 13 =====
  const giaGio = (h, m) => `${h} giờ${m ? ` ${m} phút` : ''}`;
  L.push({ no: 66, part: 13, title: 'Xem đồng hồ. Tháng – năm', figure: 'clock',
    sum: ['Kim ngắn chỉ <b>giờ</b>, kim dài chỉ <b>phút</b>. Mỗi số trên mặt đồng hồ ứng với 5 phút của kim phút.', '<b>1 giờ = 60 phút</b>. 8 giờ 45 phút còn gọi là <b>9 giờ kém 15 phút</b>.', 'Một năm có <b>12 tháng</b>. Tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12; tháng có 30 ngày: 4, 6, 9, 11; tháng 2 có 28 hoặc 29 ngày.', 'Một tuần có <b>7 ngày</b>.'],
    learn: [['Kim giờ, kim phút', '<p>Chạm vào từng kim để xem tên.</p>', 'dh-kim', { explore: 'clock' }],
      ['Đọc giờ', pairs([['Kim phút chỉ số 3', '15 phút'], ['Kim phút chỉ số 6', '30 phút (rưỡi)'], ['Kim phút chỉ số 9', '45 phút = kém 15 phút']]) + tip('Đếm thêm 5 theo mỗi số mà kim phút đi qua: 5, 10, 15, …'), 'doc', { fig: figClock(8, 45) }],
      ['Tháng – năm', pairs([['31 ngày', 'tháng 1, 3, 5, 7, 8, 10, 12'], ['30 ngày', 'tháng 4, 6, 9, 11'], ['Tháng 2', '28 hoặc 29 ngày']]) + tip('Nắm tay lại đếm các khớp xương: tháng ở chỗ lồi có 31 ngày.'), 'thang']],
    gen(g) {
      const { R } = g;
      g.rep(10, () => { const h = R.i(1, 12), m = R.pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]); const sw = (m / 5) || 12; g.mc('doc', 'Đồng hồ chỉ mấy giờ?', giaGio(h, m), [giaGio(sw, h === 12 ? 0 : h * 5), giaGio(h === 12 ? 1 : h + 1, m), giaGio(h, (m + 30) % 60), giaGio(h === 1 ? 12 : h - 1, m)], `Kim ngắn ${m ? `ở giữa số ${h} và số ${h === 12 ? 1 : h + 1}` : `chỉ đúng số ${h}`}, kim dài chỉ số ${sw}: ${giaGio(h, m)}.`, { fig: figClock(h, m) }); });
      g.rep(3, () => { const h = R.i(2, 11), k = R.pick([5, 10, 15, 20]); g.mc('doc', `${h} giờ ${60 - k} phút còn gọi là:`, `${h + 1} giờ kém ${k} phút`, [`${h} giờ kém ${k} phút`, `${h + 1} giờ ${k} phút`, `${h - 1} giờ kém ${k} phút`], `${h} giờ ${60 - k} phút = ${h + 1} giờ kém ${k} phút.`); });
      [[1, 31], [2, 28], [4, 30], [6, 30], [7, 31], [8, 31], [9, 30], [11, 30], [12, 31]].forEach(([t, d]) => g.mc('thang', `Tháng ${t} có bao nhiêu ngày${t === 2 ? ' (năm thường)' : ''}?`, `${d} ngày`, ['28 ngày', '29 ngày', '30 ngày', '31 ngày', '32 ngày'].filter((x) => x !== `${d} ngày`), `Tháng ${t} có ${d} ngày.`));
      g.num('thang', 'Một năm có bao nhiêu tháng?', 12, '1 năm có 12 tháng.', { d: [10, 7, 30] });
      g.num('doc', '1 giờ bằng bao nhiêu phút?', 60, '1 giờ = 60 phút.', { d: [100, 30, 12] });
      g.rep(2, () => { const d = R.i(1, 20); g.num('thang', `Thứ Hai tuần này là ngày ${d}. Thứ Hai tuần sau là ngày bao nhiêu?`, d + 7, `Một tuần có 7 ngày: ${d} + 7 = ${d + 7}.`, { d: [d + 1, d + 6] }); });
    },
    kn: two('kn-kimgio', 'Kim giờ', 'Kim ngắn trên mặt đồng hồ, chỉ giờ', ['Kim dài trên mặt đồng hồ, chỉ phút', 'Kim mảnh nhất, chạy nhanh nhất', 'Con số trên mặt đồng hồ'], ['Kim phút', 'Kim giây', 'Mặt số']).concat(two('kn-nam', 'Một năm', 'Khoảng thời gian gồm 12 tháng', ['Khoảng thời gian gồm 7 ngày', 'Khoảng thời gian gồm 30 ngày', 'Khoảng thời gian gồm 60 phút'], ['Một tuần', 'Một tháng', 'Một giờ'])),
    es: [['Em vào học lúc 7 giờ 30 phút, tiết học thứ nhất kéo dài 35 phút. Hỏi tiết học thứ nhất kết thúc lúc mấy giờ?', '7 giờ 30 phút + 35 phút = 8 giờ 5 phút (1 điểm). Ghi kết quả đúng nhưng không giải thích: 0,5 điểm.']] });

  L.push({ no: 68, part: 13, title: 'Tiền Việt Nam',
    sum: ['Đơn vị tiền Việt Nam là <b>đồng</b>.', 'Một số tờ tiền: 1 000, 2 000, 5 000, 10 000, 20 000, 50 000, 100 000 đồng.', 'Tính tiền: cộng giá các món; tiền trả lại = tiền đưa − tiền hàng.'],
    learn: [['Các tờ tiền', pairs([['1 000 đồng', 'một nghìn đồng'], ['10 000 đồng', 'mười nghìn đồng'], ['50 000 đồng', 'năm mươi nghìn đồng'], ['100 000 đồng', 'một trăm nghìn đồng']]), 'nhan'],
      ['Đổi tiền', pairs([['10 000 đồng', '= 2 tờ 5 000 đồng = 5 tờ 2 000 đồng'], ['20 000 đồng', '= 2 tờ 10 000 đồng']]), 'doi'],
      ['Mua bán, trả lại tiền', pairs([['Mua bút 8 000 đồng, vở 5 000 đồng', 'Hết 13 000 đồng'], ['Đưa 20 000 đồng', 'Trả lại 20 000 − 13 000 = 7 000 đồng']]), 'mua']],
    gen(g) {
      const { R } = g;
      g.mc('nhan', 'Đơn vị tiền Việt Nam là:', 'đồng', ['đô la', 'yên', 'xu'], 'Tiền Việt Nam tính bằng đồng.');
      [[10000, 5000], [10000, 2000], [20000, 10000], [50000, 10000], [100000, 20000], [5000, 1000], [20000, 5000]].forEach(([a, b]) => g.num('doi', `${fmt(a)} đồng đổi được bao nhiêu tờ ${fmt(b)} đồng?`, a / b, `${fmt(a)} : ${fmt(b)} = ${a / b} (tờ).`, { unit: ' tờ', d: [a / b + 1, a / b * 2] }));
      g.rep(5, () => { const a = R.i(2, 15) * 1000, b = R.i(2, 15) * 1000; g.num('mua', `Mua một quyển truyện giá ${fmt(a)} đồng và một hộp bút giá ${fmt(b)} đồng. Hết tất cả bao nhiêu tiền?`, a + b, `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)} (đồng).`, { unit: ' đồng', d: [Math.abs(a - b) || 1000] }); });
      g.rep(5, () => { const pay = R.pick([20000, 50000, 100000]), c = R.i(3, pay / 1000 - 2) * 1000; g.num('mua', `Mẹ đưa cô bán hàng ${fmt(pay)} đồng để trả ${fmt(c)} đồng. Cô phải trả lại mẹ bao nhiêu tiền?`, pay - c, `${fmt(pay)} − ${fmt(c)} = ${fmt(pay - c)} (đồng).`, { unit: ' đồng', d: [pay + c] }); });
      g.rep(3, () => { const p = R.i(2, 9) * 1000, k = R.i(2, 5); g.num('mua', `Mỗi quyển vở giá ${fmt(p)} đồng. Mua ${k} quyển hết bao nhiêu tiền?`, p * k, `${fmt(p)} × ${k} = ${fmt(p * k)} (đồng).`, { unit: ' đồng', d: [p + k * 1000] }); });
    },
    kn: two('kn-dong', 'Đồng', 'Đơn vị tiền của Việt Nam', ['Đơn vị đo khối lượng', 'Đơn vị đo độ dài', 'Tên một tờ tiền nước ngoài'], ['Gam', 'Mét', 'Lít']).concat(two('kn-tralai', 'Tiền trả lại', 'Số tiền đưa cho người bán trừ đi số tiền phải trả', ['Số tiền đưa cộng với tiền hàng', 'Giá của một món hàng', 'Tổng số tiền mua hàng'], ['Tiền hàng', 'Tổng tiền', 'Giá tiền'])),
    es: [['Lan mua 2 quyển vở, mỗi quyển 6 000 đồng và 1 cây bút giá 5 000 đồng. Lan đưa cô bán hàng 20 000 đồng. Hỏi cô trả lại Lan bao nhiêu tiền?', 'Tiền vở: 6 000 × 2 = 12 000 (đồng); tổng: 12 000 + 5 000 = 17 000 (đồng) (0,5 điểm). Trả lại: 20 000 − 17 000 = 3 000 (đồng) (0,25 điểm). Đáp số: 3 000 đồng (0,25 điểm).']] });

  // ===== CHỦ ĐỀ 14 =====
  L.push(bigMul(70, 14, 100000), bigDiv(71, 14, 100000));

  // ===== CHỦ ĐỀ 15 =====
  const TB1 = { head: ['3A', '3B', '3C', '3D'], vals: [25, 30, 18, 27], row: 'Lớp', unit: 'Số cây' };
  const TB2 = { head: ['Đỏ', 'Xanh', 'Vàng', 'Tím'], vals: [12, 8, 15, 5], row: 'Màu', unit: 'Số bạn' };
  const TB3 = { head: ['T2', 'T3', 'T4', 'T5', 'T6'], vals: [40, 35, 50, 45, 30], row: 'Thứ', unit: 'Số sách' };
  L.push({ no: 73, part: 15, title: 'Thu thập, phân loại, ghi chép số liệu. Bảng số liệu',
    sum: ['Thu thập số liệu: đếm, hỏi, quan sát rồi <b>ghi chép</b> (có thể dùng dấu gạch).', '<b>Bảng số liệu</b> gồm hàng (cột) tên và hàng số liệu tương ứng.', 'Đọc bảng: tìm số lớn nhất, bé nhất, so sánh hơn kém, tính tổng.'],
    learn: [['Thu thập, ghi chép', '<p>Hỏi các bạn thích màu gì, mỗi câu trả lời ghi một vạch, cuối cùng đếm số vạch.</p>', 'ghi'],
      ['Bảng số liệu', `<p>Bảng số cây mỗi lớp trồng được:</p>`, 'doc', { fig: figTable('cay', TB1.head, TB1.row, TB1.vals, TB1.unit) }],
      ['Đọc và trả lời', pairs([['Lớp trồng nhiều nhất', '3B (30 cây)'], ['3B hơn 3C', '30 − 18 = 12 cây'], ['Cả 4 lớp', '25 + 30 + 18 + 27 = 100 cây']]), 'tinh']],
    gen(g) {
      const tbs = [['cay', TB1, 'lớp', 'cây'], ['mau', TB2, 'màu', 'bạn thích'], ['sach', TB3, 'ngày', 'quyển sách thư viện cho mượn']];
      tbs.forEach(([id, t, what, unitTxt]) => {
        const fig = figTable(id, t.head, t.row, t.vals, t.unit);
        const mx = t.vals.indexOf(Math.max(...t.vals)), mn = t.vals.indexOf(Math.min(...t.vals));
        g.mc('doc', `Theo bảng số liệu, ${what} nào có số ${unitTxt.split(' ')[0]} nhiều nhất?`, t.head[mx], t.head.filter((x, i) => i !== mx), `${t.head[mx]}: ${t.vals[mx]}.`, { fig });
        g.mc('doc', `Theo bảng số liệu, ${what} nào có số ${unitTxt.split(' ')[0]} ít nhất?`, t.head[mn], t.head.filter((x, i) => i !== mn), `${t.head[mn]}: ${t.vals[mn]}.`, { fig });
        g.num('doc', `Theo bảng số liệu, ${what} ${t.head[1]} có bao nhiêu ${unitTxt.split(' ')[0]}?`, t.vals[1], `Đọc ở cột ${t.head[1]}: ${t.vals[1]}.`, { fig });
        g.num('tinh', `Theo bảng, ${t.head[mx]} nhiều hơn ${t.head[mn]} bao nhiêu?`, t.vals[mx] - t.vals[mn], `${t.vals[mx]} − ${t.vals[mn]} = ${t.vals[mx] - t.vals[mn]}.`, { fig });
        const sum = t.vals.reduce((a, b) => a + b, 0);
        g.num('tinh', `Theo bảng, tổng cộng có bao nhiêu ${unitTxt}?`, sum, `${t.vals.join(' + ')} = ${sum}.`, { fig, d: [sum - 10, sum + 5] });
      });
      g.mc('ghi', 'Để biết mỗi bạn trong lớp thích môn thể thao nào, em nên làm gì?', 'Hỏi từng bạn rồi ghi chép, đếm số bạn', ['Tự đoán', 'Chỉ hỏi một bạn', 'Không cần làm gì'], 'Thu thập bằng cách hỏi và ghi chép.');
      g.tf('ghi', 'Bảng số liệu giúp ta dễ đọc và so sánh các số liệu.', true, 'Đúng.');
    },
    kn: two('kn-bsl', 'Bảng số liệu', 'Bảng ghi các số liệu đã thu thập theo từng hàng, từng cột', ['Một bài toán có lời văn', 'Một biểu thức số', 'Một hình vẽ trang trí'], ['Biểu thức', 'Đáp số', 'Phép tính']).concat(two('kn-thuthap', 'Thu thập số liệu', 'Đếm, hỏi, quan sát để có các số liệu cần biết', ['Vẽ tranh trang trí', 'Làm tròn số', 'Viết số La Mã'], ['Làm tròn số', 'So sánh số', 'Đọc số'])),
    es: [['Bảng ghi số cây các lớp trồng được: 3A: 25 cây, 3B: 30 cây, 3C: 18 cây, 3D: 27 cây. a) Lớp nào trồng nhiều cây nhất? b) Cả bốn lớp trồng được bao nhiêu cây?', 'a) Lớp 3B (0,25 điểm). b) 25 + 30 + 18 + 27 = 100 (cây) (0,75 điểm).']] });

  L.push({ no: 74, part: 15, title: 'Khả năng xảy ra của một sự kiện',
    sum: ['Một sự kiện có thể: <b>chắc chắn</b> xảy ra, <b>có thể</b> xảy ra, hoặc <b>không thể</b> xảy ra.', 'Ví dụ: hộp chỉ có bi xanh → lấy được bi xanh là <b>chắc chắn</b>, lấy được bi đỏ là <b>không thể</b>.', 'Hộp có cả bi xanh và bi đỏ → lấy được bi đỏ là <b>có thể</b>.'],
    learn: [['Chắc chắn', '<p>Hộp có 5 bi xanh. Lấy 1 viên: <b>chắc chắn</b> được bi xanh.</p>', 'chacchan'],
      ['Có thể', '<p>Hộp có 3 bi xanh, 2 bi đỏ. Lấy 1 viên: <b>có thể</b> được bi đỏ, <b>có thể</b> được bi xanh.</p>', 'cothe'],
      ['Không thể', '<p>Hộp có 5 bi xanh. Lấy 1 viên: <b>không thể</b> được bi đỏ.</p>' + tip('Mặt trời mọc ở đằng Tây là sự kiện không thể xảy ra.'), 'khongthe']],
    gen(g) {
      const KQ = ['chắc chắn', 'có thể', 'không thể'];
      const cases = [['Hộp có 5 quả bóng xanh. Lấy ra 1 quả, lấy được quả bóng xanh', 0, 'chacchan'], ['Hộp có 5 quả bóng xanh. Lấy ra 1 quả, lấy được quả bóng đỏ', 2, 'khongthe'], ['Hộp có 3 bi xanh và 2 bi đỏ. Lấy ra 1 viên, lấy được bi đỏ', 1, 'cothe'], ['Tung đồng xu, đồng xu xuất hiện mặt sấp', 1, 'cothe'], ['Gieo con xúc xắc, xuất hiện mặt 7 chấm', 2, 'khongthe'], ['Gieo con xúc xắc, xuất hiện mặt có số chấm bé hơn 7', 0, 'chacchan'], ['Ngày mai trời mưa', 1, 'cothe'], ['Sau thứ Hai là thứ Ba', 0, 'chacchan'], ['Túi có 4 thẻ số 1, 2, 3, 4. Rút 1 thẻ được thẻ số 5', 2, 'khongthe'], ['Túi có 4 thẻ số 1, 2, 3, 4. Rút 1 thẻ được thẻ số 3', 1, 'cothe']];
      cases.forEach(([s, k, c]) => { g.tf(c, `Sự kiện "${s}" là <b>${KQ[k]}</b> xảy ra.`, true, `Đúng: ${KQ[k]}.`); g.tf(c, `Sự kiện "${s}" là <b>${KQ[(k + 1) % 3]}</b> xảy ra.`, false, `Sai: sự kiện này ${KQ[k]} xảy ra.`); });
      g.mc('chacchan', 'Hộp có 6 viên bi đỏ. Sự kiện nào <b>chắc chắn</b> xảy ra khi lấy 1 viên?', 'Lấy được bi đỏ', ['Lấy được bi xanh', 'Lấy được bi vàng', 'Lấy được bi trắng'], 'Hộp chỉ có bi đỏ.');
      g.mc('khongthe', 'Sự kiện nào <b>không thể</b> xảy ra?', 'Mặt trời mọc ở đằng Tây', ['Hôm nay trời nắng', 'Em được điểm 10', 'Tung đồng xu được mặt ngửa'], 'Mặt trời luôn mọc ở đằng Đông.');
    },
    kn: two('kn-cc', 'Sự kiện chắc chắn xảy ra', 'Sự kiện luôn luôn xảy ra', ['Sự kiện không bao giờ xảy ra', 'Sự kiện lúc xảy ra lúc không', 'Sự kiện chỉ xảy ra một lần'], ['Sự kiện có thể xảy ra', 'Sự kiện không thể xảy ra', 'Bảng số liệu']).concat(two('kn-kt', 'Sự kiện không thể xảy ra', 'Sự kiện không bao giờ xảy ra', ['Sự kiện luôn luôn xảy ra', 'Sự kiện có lúc xảy ra', 'Sự kiện đã xảy ra hôm qua'], ['Sự kiện chắc chắn xảy ra', 'Sự kiện có thể xảy ra', 'Thu thập số liệu'])),
    es: [['Trong hộp có 4 quả bóng đỏ và 1 quả bóng xanh. Lấy ra 1 quả. Hãy dùng các từ "chắc chắn", "có thể", "không thể" để nói về khả năng: a) lấy được bóng đỏ; b) lấy được bóng vàng.', 'a) Có thể (0,5 điểm). b) Không thể (0,5 điểm).']] });

  // ---------- Dựng bài học ----------
  const LESSONS = L.sort((a, b) => a.no - b.no).map((d) => {
    const g = maker(d.no);
    d.gen(g);
    let qs = g.qs;
    if (d._fixDiv) qs = qs.map((q) => {
      // Câu chia có dư: thay phương án số bằng "q (dư r)"
      const m = q.q.match(/^([\d\u00a0]+) : (\d) = \?$/);
      if (!m || q.t !== 'mcq') return q;
      const a = +m[1].replace(/\u00a0/g, ''), b = +m[2], r = a % b;
      if (!r) return q;
      const Q = Math.floor(a / b);
      return { ...q, o: [`${fmt(Q)} (dư ${r})`, `${fmt(Q + (Q >= 1000 ? 100 : 1))} (dư ${r})`, `${fmt(Q)} (dư ${r + b})`, `${fmt(Q >= 20 ? Q - 10 : Q + 10)} (dư ${r})`] };
    });
    const learn = d.learn.map(([t, html, ask, ex = {}]) => ({ t, html, ask: /^[a-z]+-[a-z]+$/.test(ask) && !/^t\d/.test(ask) && ask.includes('-') ? ask : `t${d.no}-${ask}`, ...ex }));
    return { id: `toan3-b${d.no}`, part: d.part, no: d.no, title: d.title, figure: d.figure, summary: d.sum, questions: qs, learn, kn: d.kn, essays: (d.es || []).map(([q, gg]) => ({ q, g: gg })) };
  });

  const SUBJECT = { id: 'toan', grade: 3, name: 'Toán', book: 'Kết nối tri thức', icon: '➗', parts: PARTS, lessons: LESSONS };
  const api = { SUBJECT, docSo, roman };
  if (node) module.exports = api;
  else (root.ONTAP_SUBJECTS = root.ONTAP_SUBJECTS || []).push(SUBJECT);
})(typeof window !== 'undefined' ? window : globalThis);
