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

    // ----- Tin học 3 -----
    pc: { name: 'máy tính để bàn', w: 300, h: 230, extra: ['Loa', 'Máy in'], fnExtra: ['In tài liệu ra giấy', 'Phát ra âm thanh'], parts: [
      { n: 'Màn hình', fn: 'Hiển thị kết quả làm việc của máy tính', c: 'pc-manhinh', at: [214, 48], tag: [284, 20],
        svg: '<rect x="150" y="128" width="40" height="10" fill="#8a96ad"/><rect x="134" y="136" width="72" height="8" rx="3" fill="#6f7c96"/><rect x="92" y="12" width="156" height="118" rx="8" fill="#2f3b55"/><rect x="100" y="20" width="140" height="100" rx="3" fill="#9fd3ff"/><circle cx="130" cy="48" r="10" fill="#ffd257"/><path d="M104 116 L144 74 L170 98 L196 68 L236 116 Z" fill="#4caf7d"/>',
        hit: R(88, 8, 164, 140) },
      { n: 'Thân máy', fn: 'Chứa bộ xử lí, điều khiển mọi hoạt động của máy tính', c: 'pc-than', at: [46, 64], tag: [16, 18],
        svg: '<rect x="18" y="34" width="56" height="150" rx="6" fill="#4e5d7e"/><rect x="26" y="46" width="40" height="8" rx="2" fill="#2f3b55"/><rect x="26" y="60" width="40" height="8" rx="2" fill="#2f3b55"/><circle cx="46" cy="160" r="7" fill="#9fd3ff" stroke="#2f3b55" stroke-width="2"/>',
        hit: R(14, 30, 64, 158) },
      { n: 'Bàn phím', fn: 'Gõ phím để nhập thông tin (chữ, số) vào máy tính', c: 'pc-banphim', at: [164, 178], tag: [150, 216],
        svg: `<rect x="92" y="156" width="144" height="32" rx="5" fill="#5b6b8f"/>${[0, 1, 2].map((r) => Array.from({ length: 11 }, (_, k) => `<rect x="${98 + k * 12.3}" y="${160 + r * 8.5}" width="9.5" height="6" rx="1.5" fill="#dfe6f5"/>`).join('')).join('')}`,
        hit: R(88, 152, 152, 40) },
      { n: 'Chuột', fn: 'Giúp điều khiển máy tính thuận tiện hơn', c: 'pc-chuot', at: [264, 176], tag: [288, 214],
        svg: '<path d="M248 152 C 248 136, 252 132, 260 130" fill="none" stroke="#555" stroke-width="2"/><rect x="250" y="156" width="28" height="40" rx="14" fill="#5b6b8f"/><line x1="264" y1="156" x2="264" y2="172" stroke="#dfe6f5" stroke-width="1.5"/>',
        hit: R(244, 150, 40, 52) },
    ], order: [1, 0, 2, 3] },
    mouse: { name: 'chuột máy tính', w: 210, h: 236, extra: ['Bàn phím', 'Màn hình'], fnExtra: ['Hiển thị kết quả làm việc của máy tính'],
      deco: '<path d="M105 34 C 105 18, 120 14, 120 2" fill="none" stroke="#555" stroke-width="3"/><path d="M58 104 L152 104 L152 160 Q152 214 105 214 Q58 214 58 160 Z" fill="#4e5d7e"/>', parts: [
      { n: 'Nút trái', fn: 'Nháy để chọn, nháy đúp để mở, giữ và di chuyển để kéo thả', c: 'chuot-trai', at: [76, 76], tag: [22, 40],
        svg: '<path d="M104 34 L104 104 L58 104 L58 80 Q58 34 104 34 Z" fill="#7f8fb5" stroke="#2f3b55" stroke-width="2"/>', hit: '<path d="M104 30 L104 106 L54 106 L54 80 Q54 30 104 30 Z" fill="transparent" pointer-events="all"/>' },
      { n: 'Nút phải', fn: 'Nháy nút phải chuột để mở bảng chọn', c: 'chuot-phai', at: [134, 76], tag: [188, 40],
        svg: '<path d="M106 34 Q152 34 152 80 L152 104 L106 104 Z" fill="#7f8fb5" stroke="#2f3b55" stroke-width="2"/>', hit: '<path d="M106 30 Q156 30 156 80 L156 106 L106 106 Z" fill="transparent" pointer-events="all"/>' },
      { n: 'Nút cuộn', fn: 'Lăn để cuộn trang lên, xuống hoặc chuyển trang', c: 'chuot-cuon', at: [105, 70], tag: [186, 140],
        svg: `<rect x="96" y="50" width="18" height="38" rx="9" fill="#2f3b55"/>${[0, 1, 2, 3].map((i) => `<line x1="100" y1="${58 + i * 7}" x2="110" y2="${58 + i * 7}" stroke="#9db8ea" stroke-width="1.5"/>`).join('')}`, hit: R(92, 46, 26, 46) },
    ], order: [0, 1, 2] },
    kb: { name: 'bàn phím', w: 346, h: 186, extra: ['Hàng phím chức năng', 'Hàng phím mũi tên'], deco: '<rect x="4" y="6" width="306" height="174" rx="10" fill="#4e5d7e"/>', parts: [] },
  };
  // Bàn phím: 5 hàng của khu vực chính
  (function () {
    const rows = [
      ['Hàng phím số', 'Chứa các phím số từ 1 đến 0', 'kb-so', '1234567890', 16],
      ['Hàng phím trên', 'Hàng phím nằm ngay trên hàng phím cơ sở (Q, W, E, R, T, Y…)', 'kb-tren', 'QWERTYUIOP', 26],
      ['Hàng phím cơ sở', 'Nơi đặt các ngón tay ở vị trí xuất phát, có hai phím có gờ F và J', 'kb-coso', 'ASDFGHJKL', 32],
      ['Hàng phím dưới', 'Hàng phím nằm ngay dưới hàng phím cơ sở (Z, X, C, V, B, N, M…)', 'kb-duoi', 'ZXCVBNM', 44],
      ['Hàng phím chứa dấu cách', 'Có phím cách dài, nơi đặt hai ngón cái', 'kb-cach', ' ', 0],
    ];
    rows.forEach(([n, fn, c, keys, x0], r) => {
      const y = 14 + r * 33, yc = y + 13;
      let svg = '', end;
      if (keys === ' ') { svg = `<rect x="80" y="${y}" width="150" height="26" rx="4" fill="#dfe6f5"/><text x="155" y="${y + 17}" font-size="10" text-anchor="middle" fill="#2f3b55">phím cách</text>`; end = 230; }
      else {
        svg = [...keys].map((ch, k) => `<rect x="${x0 + k * 27}" y="${y}" width="23" height="26" rx="4" fill="${r === 2 ? '#ffe9a8' : '#dfe6f5'}"/><text x="${x0 + k * 27 + 11.5}" y="${y + 17}" font-size="12" font-weight="700" text-anchor="middle" fill="#2f3b55">${ch}</text>${ch === 'F' || ch === 'J' ? `<line x1="${x0 + k * 27 + 7}" y1="${y + 22}" x2="${x0 + k * 27 + 16}" y2="${y + 22}" stroke="#c0392b" stroke-width="2"/>` : ''}`).join('');
        end = x0 + keys.length * 27 - 4;
      }
      DEV.kb.parts.push({ n, fn, c, svg, hit: R(keys === ' ' ? 76 : x0 - 3, y - 3, (keys === ' ' ? 158 : end - x0 + 6), 32), at: [end + 2, yc], tag: [330, yc] });
    });
    DEV.kb.order = [0, 1, 2, 3, 4];
  })();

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

  /** Ba câu hỏi cho mỗi bộ phận: chỉ vào → tên, chỉ vào → tác dụng, cho tên → chạm. */
  function partQuestions(id) {
    const d = DEV[id], out = [];
    const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
    d.parts.forEach((p, i) => {
      const others = d.parts.filter((_, j) => j !== i);
      const rot = others.slice(i % others.length).concat(others.slice(0, i % others.length));
      const names = rot.map((x) => x.n).concat(d.extra || []).slice(0, 3);
      const fns = rot.map((x) => x.fn).concat(d.fnExtra || []).slice(0, 3);
      while (fns.length < 3) fns.push(['Làm mát căn phòng', 'Chiếu sáng khi học bài', 'Bảo quản thực phẩm'][fns.length]);
      out.push({ c: p.c, t: 'mcq', fig: `${id}@${i}`, q: `Bộ phận của ${d.name} được chỉ bằng dấu <b>?</b> là gì?`, o: [p.n].concat(names), e: `Đó là <b>${lower(p.n)}</b>: ${lower(p.fn)}.` });
      out.push({ c: p.c, t: 'mcq', fig: `${id}@${i}`, q: `Bộ phận của ${d.name} được chỉ bằng dấu <b>?</b> có tác dụng gì?`, o: [p.fn].concat(fns), e: `Bộ phận được chỉ là <b>${lower(p.n)}</b>: ${lower(p.fn)}.` });
      out.push({ c: p.c, t: 'tap', dev: id, part: i, q: `Chạm vào <b>${lower(p.n)}</b> của ${d.name} trên hình.`, e: `${p.n}: ${lower(p.fn)}.` });
    });
    return out;
  }

  const FIG = {
    lamp: devSvg('lamp', { tags: true }),
    fan: devSvg('fan', { tags: true }),
    radio: devSvg('radio', { tags: true }),
    remote: devSvg('remote', { tags: true }),
    pc: devSvg('pc', { tags: true }),
    mouse: devSvg('mouse', { tags: true }),
    kb: devSvg('kb', { tags: true }),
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

  // Cây thư mục (Tin học 3, Bài 8)
  (function () {
    const folder = (x, y) => `<path d="M${x} ${y + 3} h7 l3 3 h12 v13 h-22 Z" fill="#ffc533" stroke="#d99a00" stroke-width="1.2"/>`;
    const file = (x, y) => `<path d="M${x + 3} ${y} h11 l5 5 v16 h-16 Z" fill="#fff" stroke="#5b6b8f" stroke-width="1.2"/><path d="M${x + 14} ${y} v5 h5" fill="none" stroke="#5b6b8f" stroke-width="1.2"/>`;
    const drive = (x, y) => `<rect x="${x}" y="${y + 4}" width="24" height="15" rx="3" fill="#8a96ad"/><circle cx="${x + 19}" cy="${y + 14}" r="2" fill="#4caf7d"/>`;
    const rows = [[0, drive, 'D:'], [1, folder, 'Truyen co tich'], [1, folder, 'Truyen tranh'], [2, folder, 'Co-nan'], [2, folder, 'Do-re-mon'], [2, folder, 'Trang Quynh'], [2, file, 'Anh.jpg']];
    let body = '';
    rows.forEach(([lv, ic, name], i) => {
      const x = 14 + lv * 34, y = 10 + i * 30;
      if (lv) body += `<path d="M${x - 22} ${y - 8} V${y + 11} H${x - 4}" fill="none" stroke="#9db8ea" stroke-width="1.6"/>`;
      body += ic(x, y) + `<text x="${x + 30}" y="${y + 16}" font-size="14" fill="currentColor">${name}</text>`;
    });
    // nối dọc cho các nhánh cùng cấp
    body = `<path d="M26 34 V${10 + 2 * 30 + 11}" stroke="#9db8ea" stroke-width="1.6"/><path d="M60 94 V${10 + 6 * 30 + 11}" stroke="#9db8ea" stroke-width="1.6"/>` + body;
    FIG['folder-tree'] = S(250, 222, body, 'Cây thư mục: ổ D: chứa thư mục Truyen co tich và Truyen tranh; Truyen tranh chứa thư mục Co-nan, Do-re-mon, Trang Quynh và tệp Anh.jpg');
  })();

  /** Lấy hình theo tên; 'lamp@3' = đèn học, chỉ vào bộ phận số 4 (chỉ số 3). */
  const figOf = (name) => { if (!name) return ''; const [id, i] = name.split('@'); return i !== undefined ? devSvg(id, { focus: +i }) : (FIG[name] || ''); };
  const api = { FIG, DEV, devSvg, figOf, partQuestions };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.ONTAP_FIG = FIG; root.ONTAP_DEV = api; }
})(typeof window !== 'undefined' ? window : globalThis);
