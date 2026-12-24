/* Hình minh họa (SVG) dùng trong bài học và câu hỏi. Số thứ tự bộ phận theo đúng sách. */
(function (root) {
  'use strict';
  const S = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="fig" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const tag = (x, y, n, tx, ty) => `<g pointer-events="none"><line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2"/>`
    + `<circle cx="${tx}" cy="${ty}" r="11" fill="#ff7a45"/><text x="${tx}" y="${ty + 4.5}" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">${n}</text></g>`;

  // ---------- Thiết bị có các bộ phận chọn được ----------
  // Mỗi bộ phận: n tên, fn tác dụng, c mã ý kiến thức, svg hình vẽ, hit vùng chạm (trong suốt), at điểm chỉ, tag vị trí số.
  const T = (d, w = 20) => `<path d="${d}" fill="none" stroke="transparent" stroke-width="${w}" stroke-linecap="round" pointer-events="stroke"/>`;
  const R = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" pointer-events="all"/>`;
  const C = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" pointer-events="all"/>`;
  const DEV = {
    lamp: { name: 'đèn học', w: 260, h: 220, parts: [
      { n: 'Chụp đèn', fn: 'Bảo vệ bóng đèn, tập trung ánh sáng và chống mỏi mắt', c: 'den-chup', at: [168, 66], tag: [214, 36],
        svg: '<path d="M140 52 L206 70 L188 104 Z" fill="#ffd257" stroke="#e0a800" stroke-width="2"/>', hit: '<path d="M134 46 L214 68 L190 110 Z" fill="transparent" pointer-events="all"/>' },
      { n: 'Thân đèn', fn: 'Điều chỉnh hướng chiếu sáng', c: 'den-than', at: [133, 97], tag: [232, 132],
        svg: '<path d="M110 186 L110 120 L162 70" fill="none" stroke="#5b8de0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="110" cy="120" r="7" fill="#3f6fc4"/>', hit: T('M110 182 L110 120 L162 70', 24) },
      { n: 'Dây nguồn', fn: 'Nối đèn học với nguồn điện', c: 'den-day', at: [26, 210], tag: [16, 172],
        svg: '<path d="M60 192 C 30 192, 30 214, 8 214" fill="none" stroke="#555" stroke-width="3"/>', hit: T('M60 192 C 30 192, 30 214, 8 214', 20) },
      { n: 'Bóng đèn', fn: 'Phát ra ánh sáng', c: 'den-bong', at: [194, 100], tag: [242, 98],
        svg: '<circle cx="190" cy="98" r="10" fill="#fff6c7" stroke="#e0a800" stroke-width="1.5"/>', hit: C(190, 98, 14) },
      { n: 'Đế đèn', fn: 'Giữ cho đèn đứng vững', c: 'den-de', at: [72, 196], tag: [40, 150],
        svg: '<ellipse cx="110" cy="198" rx="62" ry="12" fill="#4e7fd6"/><rect x="48" y="184" width="124" height="13" rx="6" fill="#5b8de0"/>', hit: R(46, 182, 128, 30) },
      { n: 'Công tắc', fn: 'Bật và tắt đèn', c: 'den-congtac', at: [140, 189], tag: [166, 158],
        svg: '<rect x="128" y="184" width="24" height="10" rx="3" fill="#2f4f8f"/><rect x="131" y="186" width="9" height="6" rx="2" fill="#9db8ea"/>', hit: R(122, 178, 36, 22) },
    ], order: [4, 1, 0, 3, 5, 2] },
    fan: { name: 'quạt điện', w: 260, h: 252, parts: [
      { n: 'Lồng quạt', fn: 'Bảo vệ cánh quạt, an toàn cho người sử dụng', c: 'quat-long', at: [62, 46], tag: [22, 26],
        svg: `<circle cx="110" cy="78" r="58" fill="#eef4ff" stroke="#4e7fd6" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="110" y1="78" x2="${(110 + 58 * Math.cos(i * Math.PI / 3)).toFixed(1)}" y2="${(78 + 58 * Math.sin(i * Math.PI / 3)).toFixed(1)}" stroke="#9db8ea" stroke-width="1.2"/>`).join('')}<circle cx="110" cy="78" r="44" fill="none" stroke="#9db8ea" stroke-width="1.2"/>`,
        hit: '<circle cx="110" cy="78" r="52" fill="none" stroke="transparent" stroke-width="16" pointer-events="stroke"/>' },
      { n: 'Cánh quạt', fn: 'Tạo ra gió', c: 'quat-canh', at: [112, 50], tag: [150, 12],
        svg: `${[0, 1, 2].map((i) => `<ellipse cx="110" cy="56" rx="11" ry="22" fill="#7fb0ff" transform="rotate(${i * 120} 110 78)"/>`).join('')}<circle cx="110" cy="78" r="9" fill="#3f6fc4"/>`, hit: C(110, 78, 38) },
      { n: 'Các nút điều khiển', fn: 'Bật, tắt và điều chỉnh tốc độ quay của cánh quạt', c: 'quat-nut', at: [112, 211], tag: [76, 242],
        svg: [0, 1, 2, 3].map((i) => `<rect x="${86 + i * 13}" y="207" width="9" height="7" rx="2" fill="#ffd257"/>`).join(''), hit: R(82, 202, 56, 16) },
      { n: 'Đế quạt', fn: 'Giữ cho quạt đứng vững', c: 'quat-de', at: [70, 216], tag: [20, 210],
        svg: '<path d="M58 220 Q110 194 162 220 Z" fill="#4e7fd6"/>', hit: '<path d="M54 222 Q110 190 166 222 Z" fill="transparent" pointer-events="all"/>' },
      { n: 'Tuốc năng', fn: 'Giúp thay đổi hướng gió', c: 'quat-tuocnang', at: [194, 78], tag: [240, 56],
        svg: '<rect x="186" y="71" width="12" height="14" rx="3" fill="#2f4f8f"/>', hit: R(184, 64, 22, 28) },
      { n: 'Hộp động cơ quạt', fn: 'Chứa động cơ của quạt', c: 'quat-dongco', at: [168, 72], tag: [206, 24],
        svg: '<rect x="152" y="66" width="34" height="24" rx="8" fill="#5b8de0"/>', hit: R(150, 62, 34, 32) },
      { n: 'Thân quạt', fn: 'Đỡ động cơ và cánh quạt, có thể điều chỉnh độ cao', c: 'quat-than', at: [110, 170], tag: [160, 162],
        svg: '<rect x="104" y="136" width="12" height="66" fill="#5b8de0"/>', hit: R(96, 136, 28, 64) },
      { n: 'Dây nguồn', fn: 'Nối quạt với nguồn điện', c: 'quat-day', at: [222, 231], tag: [246, 202],
        svg: '<path d="M160 218 C 190 222, 200 232, 250 232" fill="none" stroke="#555" stroke-width="3"/>', hit: T('M162 220 C 190 222, 200 232, 250 232', 18) },
    ], order: [0, 1, 6, 3, 2, 5, 4, 7] },
    radio: { name: 'máy thu thanh', w: 280, h: 214, extra: ['Màn hình', 'Cánh quạt'], deco: '<rect x="20" y="70" width="240" height="112" rx="16" fill="#ffd257" stroke="#e0a800" stroke-width="2"/><rect x="138" y="104" width="108" height="26" rx="5" fill="#fff" stroke="#c98a00"/><text x="146" y="121" font-size="10" fill="#7a5600">AM ▸ 88 · 94 · 100 · 108</text><rect x="196" y="106" width="3" height="22" fill="#e0453a"/>', parts: [
      { n: 'Ăng ten', fn: 'Thu nhận tín hiệu truyền thanh từ đài phát thanh', c: 'tt-bophan', at: [230, 36], tag: [266, 24],
        svg: '<line x1="206" y1="72" x2="250" y2="14" stroke="#555" stroke-width="4" stroke-linecap="round"/><circle cx="250" cy="13" r="4" fill="#555"/>', hit: T('M206 72 L250 14', 20) },
      { n: 'Loa', fn: 'Phát ra âm thanh', c: 'tt-bophan', at: [80, 126], tag: [22, 48],
        svg: '<circle cx="80" cy="126" r="38" fill="#fff6c7" stroke="#e0a800" stroke-width="2"/><circle cx="80" cy="126" r="26" fill="none" stroke="#e0a800" stroke-width="1.5"/><circle cx="80" cy="126" r="12" fill="none" stroke="#e0a800" stroke-width="1.5"/><circle cx="80" cy="126" r="4" fill="#e0a800"/>', hit: C(80, 126, 40) },
      { n: 'Núm điều chỉnh âm lượng', fn: 'Xoay để âm thanh to hoặc nhỏ', c: 'tt-bophan', at: [168, 156], tag: [150, 202],
        svg: '<circle cx="168" cy="156" r="14" fill="#c98a00"/><line x1="168" y1="156" x2="168" y2="144" stroke="#fff" stroke-width="3" stroke-linecap="round"/>', hit: C(168, 156, 20) },
      { n: 'Núm chọn kênh', fn: 'Xoay để chọn kênh phát thanh muốn nghe', c: 'tt-bophan', at: [224, 156], tag: [262, 202],
        svg: '<circle cx="224" cy="156" r="14" fill="#c98a00"/><line x1="224" y1="156" x2="234" y2="148" stroke="#fff" stroke-width="3" stroke-linecap="round"/>', hit: C(224, 156, 20) },
      { n: 'Công tắc nguồn', fn: 'Bật, tắt máy thu thanh', c: 'tt-bophan', at: [160, 90], tag: [150, 40],
        svg: '<rect x="148" y="84" width="24" height="13" rx="4" fill="#e0453a"/><rect x="151" y="87" width="9" height="7" rx="2" fill="#fff"/>', hit: R(142, 78, 36, 24) },
    ], order: [0, 1, 2, 3, 4] },
    remote: { name: 'điều khiển ti vi', w: 170, h: 262, extra: ['Ăng ten', 'Loa'], deco: `<rect x="45" y="10" width="80" height="242" rx="24" fill="#2f3b55"/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<circle cx="${62 + c * 23}" cy="${170 + r * 24}" r="8" fill="#45557a"/><text x="${62 + c * 23}" y="${174 + r * 24}" font-size="10" text-anchor="middle" fill="#cfd8ee">${r * 3 + c + 1}</text>`).join('')).join('')}`, parts: [
      { n: 'Nút nguồn', fn: 'Bật và tắt ti vi', c: 'th-remote', at: [85, 38], tag: [150, 24],
        svg: '<circle cx="85" cy="38" r="12" fill="#e0453a"/><path d="M80 33 A7 7 0 1 0 90 33" fill="none" stroke="#fff" stroke-width="2"/><line x1="85" y1="29" x2="85" y2="38" stroke="#fff" stroke-width="2"/>', hit: C(85, 38, 17) },
      { n: 'Nút điều chỉnh âm lượng', fn: 'Tăng (+) hoặc giảm (−) âm thanh', c: 'th-remote', at: [66, 104], tag: [18, 104],
        svg: '<rect x="55" y="66" width="24" height="76" rx="12" fill="#5b6b8f"/><text x="67" y="86" font-size="16" font-weight="700" text-anchor="middle" fill="#fff">+</text><text x="67" y="109" font-size="9" text-anchor="middle" fill="#cfd8ee">VOL</text><text x="67" y="133" font-size="18" font-weight="700" text-anchor="middle" fill="#fff">−</text>', hit: R(51, 62, 32, 84) },
      { n: 'Nút điều chỉnh kênh', fn: 'Chuyển sang kênh truyền hình khác', c: 'th-remote', at: [104, 104], tag: [152, 104],
        svg: '<rect x="91" y="66" width="24" height="76" rx="12" fill="#5b6b8f"/><text x="103" y="85" font-size="12" text-anchor="middle" fill="#fff">▲</text><text x="103" y="109" font-size="9" text-anchor="middle" fill="#cfd8ee">CH</text><text x="103" y="134" font-size="12" text-anchor="middle" fill="#fff">▼</text>', hit: R(87, 62, 32, 84) },
    ], order: [0, 1, 2] },
  };

  /**
   * Vẽ thiết bị. opt: { tags: hiện số bộ phận, focus: i (chỉ vào bộ phận i), tap: các bộ phận chạm được,
   *   sel: i đang chọn, ok: i đúng, no: i sai }
   */
  function devSvg(id, opt = {}) {
    const d = DEV[id]; if (!d) return '';
    const cls = ['fig', 'dev', opt.tap ? 'tap' : '', opt.focus !== undefined || opt.ok !== undefined ? 'dim' : ''].join(' ');
    const parts = d.order.map((i) => {
      const p = d.parts[i];
      const st = [opt.focus === i ? 'on' : '', opt.sel === i ? 'sel' : '', opt.ok === i ? 'ok' : '', opt.no === i ? 'no' : ''].join(' ');
      return `<g class="pt ${st}" data-k="${i}" ${opt.tap ? `role="button" tabindex="0" aria-label="${p.n}"` : ''}>${p.svg}${opt.tap ? p.hit : ''}</g>`;
    }).join('');
    let over = '';
    if (opt.tags) over = d.parts.map((p, i) => tag(p.at[0], p.at[1], i + 1, p.tag[0], p.tag[1])).join('');
    if (opt.focus !== undefined) {
      const p = d.parts[opt.focus];
      over = `<g class="pointer"><line x1="${p.at[0]}" y1="${p.at[1]}" x2="${p.tag[0]}" y2="${p.tag[1]}" stroke="#ff4d2e" stroke-width="2.5"/><circle cx="${p.at[0]}" cy="${p.at[1]}" r="5" fill="#ff4d2e"/>`
        + `<circle cx="${p.tag[0]}" cy="${p.tag[1]}" r="13" fill="#ff4d2e"/><text x="${p.tag[0]}" y="${p.tag[1] + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">?</text></g>`;
    }
    return `<svg viewBox="0 0 ${d.w} ${d.h}" width="${d.w}" height="${d.h}" class="${cls}" role="img" aria-label="Hình ${d.name}" xmlns="http://www.w3.org/2000/svg">${d.deco || ''}${parts}${over}</svg>`;
  }

  const FIG = {
    lamp: devSvg('lamp', { tags: true }),
    fan: devSvg('fan', { tags: true }),
    radio: devSvg('radio', { tags: true }),
    remote: devSvg('remote', { tags: true }),
    'sign-noentry': S(130, 130, `<circle cx="65" cy="65" r="56" fill="#e2231a" stroke="#fff" stroke-width="5"/><rect x="25" y="55" width="80" height="20" rx="2" fill="#fff"/>`, 'Biển hình tròn nền đỏ, giữa có vạch trắng nằm ngang'),
    'sign-warning': S(140, 126, `<path d="M70 8 L134 118 L6 118 Z" fill="#ffd200" stroke="#e2231a" stroke-width="10" stroke-linejoin="round"/><text x="70" y="98" font-size="44" font-weight="800" text-anchor="middle" fill="#222">!</text>`, 'Biển hình tam giác viền đỏ nền vàng'),
    'sign-bus': S(120, 150, `<rect x="6" y="6" width="108" height="138" rx="8" fill="#1f5fbf"/><rect x="18" y="20" width="84" height="110" rx="4" fill="#fff"/>
      <rect x="32" y="46" width="56" height="50" rx="8" fill="#1f5fbf"/><rect x="38" y="54" width="44" height="18" rx="3" fill="#fff"/><circle cx="44" cy="100" r="6" fill="#1f5fbf"/><circle cx="76" cy="100" r="6" fill="#1f5fbf"/>
      <text x="60" y="124" font-size="14" font-weight="800" text-anchor="middle" fill="#1f5fbf">BUS</text>`, 'Biển hình chữ nhật màu xanh có hình xe buýt'),
  };
  // Sơ đồ: đài phát → sóng → ăng ten → máy thu
  const chain = (label1, label2, device) => S(300, 150, `
      <rect x="14" y="62" width="62" height="58" rx="6" fill="#5b8de0"/><rect x="24" y="74" width="12" height="12" fill="#fff"/><rect x="54" y="74" width="12" height="12" fill="#fff"/><rect x="38" y="98" width="14" height="22" fill="#fff"/>
      <path d="M45 62 L45 18" stroke="#3f6fc4" stroke-width="4"/><path d="M35 62 L45 22 L55 62" fill="none" stroke="#3f6fc4" stroke-width="2"/><circle cx="45" cy="16" r="5" fill="#ff7a45"/>
      ${[0, 1, 2].map((i) => `<path d="M${105 + i * 26} 34 q 12 18 0 36" fill="none" stroke="#ff7a45" stroke-width="3" opacity="${1 - i * 0.25}"/>`).join('')}
      ${device}
      <text x="45" y="140" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">${label1}</text>
      <text x="232" y="140" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">${label2}</text>
      <text x="138" y="96" font-size="11" text-anchor="middle" fill="currentColor">tín hiệu</text>`, `${label1} phát tín hiệu, ${label2} thu tín hiệu qua ăng ten`);
  FIG['radio-chain'] = chain('Đài phát thanh', 'Máy thu thanh', `
      <line x1="250" y1="78" x2="270" y2="30" stroke="#555" stroke-width="3"/><circle cx="270" cy="28" r="4" fill="#555"/>
      <rect x="192" y="76" width="82" height="46" rx="10" fill="#ffd257" stroke="#e0a800" stroke-width="2"/>
      <circle cx="216" cy="99" r="14" fill="#fff6c7" stroke="#e0a800" stroke-width="2"/>${[0, 1, 2].map((i) => `<line x1="240" y1="${90 + i * 8}" x2="264" y2="${90 + i * 8}" stroke="#e0a800" stroke-width="2"/>`).join('')}`);
  FIG['tv-chain'] = chain('Đài truyền hình', 'Máy thu hình', `
      <line x1="222" y1="70" x2="206" y2="40" stroke="#555" stroke-width="3"/><line x1="242" y1="70" x2="258" y2="40" stroke="#555" stroke-width="3"/>
      <rect x="186" y="70" width="92" height="54" rx="6" fill="#2f4f8f"/><rect x="193" y="77" width="78" height="40" rx="3" fill="#9fd3ff"/>
      <circle cx="218" cy="92" r="6" fill="#ffd257"/><path d="M196 114 L216 98 L232 110 L248 96 L268 114 Z" fill="#4caf7d"/>`);

  FIG.signs =`<div class="sign-row">${[['sign-noentry', 'Biển cấm<br><small>hình tròn, viền đỏ</small>'], ['sign-warning', 'Biển báo nguy hiểm<br><small>tam giác, viền đỏ, nền vàng</small>'], ['sign-bus', 'Biển chỉ dẫn<br><small>vuông/chữ nhật, màu xanh</small>']].map(([k, t]) => `<figure>${FIG[k]}<figcaption>${t}</figcaption></figure>`).join('')}</div>`;

  /** Lấy hình theo tên; 'lamp@3' = đèn học, chỉ vào bộ phận số 4 (chỉ số 3). */
  const figOf = (name) => { if (!name) return ''; const [id, i] = name.split('@'); return i !== undefined ? devSvg(id, { focus: +i }) : (FIG[name] || ''); };
  const api = { FIG, DEV, devSvg, figOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.ONTAP_FIG = FIG; root.ONTAP_DEV = api; }
})(typeof window !== 'undefined' ? window : globalThis);
