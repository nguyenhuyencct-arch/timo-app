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
  // ----- Toán 3 -----
  const ticks = (cx, cy, r) => Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<text x="${(cx + Math.sin(a) * r).toFixed(1)}" y="${(cy - Math.cos(a) * r + 6).toFixed(1)}" font-size="16" font-weight="700" text-anchor="middle" fill="#334">${i || 12}</text>`; }).join('');
  Object.assign(DEV, {
    circle: { name: 'hình tròn', label: 'Phần', w: 260, h: 230, ask: 'có đặc điểm gì', extra: ['Cạnh', 'Đỉnh'], fnExtra: ['Đoạn thẳng nằm ngoài hình tròn'],
      deco: '<circle cx="120" cy="115" r="92" fill="#eaf1ff" stroke="#3d6ae0" stroke-width="3"/>', parts: [
      { n: 'Tâm O', fn: 'Điểm ở chính giữa hình tròn', c: 'ht-tam', at: [120, 115], tag: [28, 36], svg: '<circle cx="120" cy="115" r="5" fill="#1d2540"/><text x="108" y="108" font-size="16" font-weight="700">O</text>', hit: C(120, 115, 14) },
      { n: 'Bán kính OM', fn: 'Đoạn thẳng nối tâm với một điểm trên đường tròn', c: 'ht-bankinh', at: [168, 64], tag: [238, 40], svg: '<line x1="120" y1="115" x2="185" y2="50" stroke="#ff7a45" stroke-width="4"/><circle cx="185" cy="50" r="4" fill="#1d2540"/><text x="190" y="44" font-size="16" font-weight="700">M</text>', hit: T('M126 109 L185 50', 18) },
      { n: 'Đường kính CD', fn: 'Đoạn thẳng đi qua tâm, nối hai điểm trên đường tròn; dài gấp 2 lần bán kính', c: 'ht-duongkinh', at: [76, 127], tag: [238, 196], svg: '<line x1="31" y1="140" x2="209" y2="90" stroke="#3d9a4a" stroke-width="4"/><circle cx="31" cy="140" r="4" fill="#1d2540"/><circle cx="209" cy="90" r="4" fill="#1d2540"/><text x="12" y="150" font-size="16" font-weight="700">C</text><text x="214" y="98" font-size="16" font-weight="700">D</text>', hit: T('M31 140 L112 117 M128 113 L209 90', 18) },
    ], order: [0, 1, 2] },
    box: { name: 'khối hộp chữ nhật', label: 'Phần', w: 280, h: 220, ask: 'có đặc điểm gì', extra: ['Tâm', 'Bán kính'], fnExtra: ['Khối hộp chữ nhật có 1 cái'],
      deco: '<polygon points="40,80 180,80 180,190 40,190" fill="#ffd9a8" stroke="#8a5a2b" stroke-width="2.5"/><polygon points="40,80 90,40 230,40 180,80" fill="#ffe7c7" stroke="#8a5a2b" stroke-width="2.5"/><polygon points="180,80 230,40 230,150 180,190" fill="#f5c58a" stroke="#8a5a2b" stroke-width="2.5"/><path d="M40 190 L90 150 L230 150 M90 150 L90 40" fill="none" stroke="#8a5a2b" stroke-width="1.5" stroke-dasharray="5 4"/>', parts: [
      { n: 'Đỉnh', fn: 'Điểm ở góc khối; khối hộp chữ nhật có 8 đỉnh', c: 'kh-dinh', at: [180, 80], tag: [262, 96], svg: '<circle cx="180" cy="80" r="6" fill="#e0453a"/>', hit: C(180, 80, 14) },
      { n: 'Cạnh', fn: 'Đoạn thẳng nối hai đỉnh; khối hộp chữ nhật có 12 cạnh', c: 'kh-canh', at: [110, 190], tag: [110, 212], svg: '<line x1="46" y1="190" x2="174" y2="190" stroke="#3d6ae0" stroke-width="5"/>', hit: T('M46 190 L174 190', 16) },
      { n: 'Mặt', fn: 'Mỗi mặt là một hình chữ nhật; khối hộp chữ nhật có 6 mặt', c: 'kh-mat', at: [110, 135], tag: [20, 30], svg: '', hit: R(50, 90, 120, 90) },
    ], order: [0, 1, 2] },
    clock: { name: 'đồng hồ', label: 'Bộ phận', w: 260, h: 240, ask: 'có đặc điểm gì', extra: ['Mặt số', 'Dây đeo'], fnExtra: ['Dùng để hẹn giờ báo thức'],
      deco: `<circle cx="120" cy="120" r="104" fill="#fff" stroke="#3d6ae0" stroke-width="6"/>${ticks(120, 120, 84)}<circle cx="120" cy="120" r="6" fill="#1d2540"/>`, parts: [
      { n: 'Kim giờ', fn: 'Kim ngắn, chỉ giờ', c: 'dh-kim', at: [148, 148], tag: [246, 170], svg: '<line x1="120" y1="120" x2="156" y2="156" stroke="#1d2540" stroke-width="8" stroke-linecap="round"/>', hit: T('M120 120 L156 156', 18) },
      { n: 'Kim phút', fn: 'Kim dài, chỉ phút', c: 'dh-kim', at: [120, 56], tag: [246, 40], svg: '<line x1="120" y1="120" x2="120" y2="40" stroke="#3d6ae0" stroke-width="5" stroke-linecap="round"/>', hit: T('M120 112 L120 40', 16) },
      { n: 'Kim giây', fn: 'Kim mảnh nhất, chạy nhanh nhất', c: 'dh-kim', at: [70, 112], tag: [16, 96], svg: '<line x1="120" y1="120" x2="44" y2="104" stroke="#e0453a" stroke-width="2"/>', hit: T('M112 118 L44 104', 14) },
    ], order: [0, 1, 2] },
  });

  // ----- Tiếng Anh 3 -----
  Object.assign(DEV, {
    face: { name: 'khuôn mặt', label: 'Bộ phận', w: 240, h: 250, ask: 'tiếng Việt là gì', extra: ['Hand', 'Face'], fnExtra: ['Tay', 'Chân'],
      deco: '<rect x="96" y="200" width="48" height="40" fill="#f2c39b"/><path d="M50 250 Q120 205 190 250 Z" fill="#5b8de0"/><ellipse cx="120" cy="118" rx="64" ry="80" fill="#f6cfab"/>', parts: [
      { n: 'Hair', fn: 'Tóc', c: 'u4-tu', at: [120, 40], tag: [210, 28], svg: '<path d="M56 116 Q50 22 120 22 Q190 22 184 116 Q176 62 120 58 Q64 62 56 116 Z" fill="#4a3426"/>', hit: R(54, 18, 132, 46) },
      { n: 'Eyes', fn: 'Mắt', c: 'u4-tu', at: [146, 108], tag: [214, 96], svg: '<ellipse cx="96" cy="108" rx="11" ry="8" fill="#fff" stroke="#333" stroke-width="2"/><ellipse cx="144" cy="108" rx="11" ry="8" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="96" cy="108" r="5" fill="#2b2b2b"/><circle cx="144" cy="108" r="5" fill="#2b2b2b"/>', hit: R(80, 96, 80, 24) },
      { n: 'Ears', fn: 'Tai', c: 'u4-tu', at: [56, 124], tag: [22, 150], svg: '<ellipse cx="58" cy="124" rx="11" ry="18" fill="#f2c39b" stroke="#d9a47c" stroke-width="2"/><ellipse cx="182" cy="124" rx="11" ry="18" fill="#f2c39b" stroke="#d9a47c" stroke-width="2"/>', hit: R(44, 104, 26, 42) + R(170, 104, 26, 42) },
      { n: 'Nose', fn: 'Mũi', c: 'u4-tu', at: [120, 136], tag: [214, 150], svg: '<path d="M120 116 L111 142 Q120 148 129 142 Z" fill="#e8ab83"/>', hit: R(106, 114, 28, 36) },
      { n: 'Mouth', fn: 'Miệng', c: 'u4-tu', at: [120, 170], tag: [214, 196], svg: '<path d="M98 164 Q120 186 142 164 Q120 172 98 164 Z" fill="#d9534f"/>', hit: R(94, 158, 52, 26) },
    ], order: [0, 1, 2, 3, 4] },
    house: { name: 'ngôi nhà', label: 'Phòng', w: 320, h: 250, ask: 'tiếng Việt là gì', extra: ['Garden', 'School'], fnExtra: ['Khu vườn', 'Trường học'],
      deco: '<polygon points="20,92 160,14 300,92" fill="#e0453a"/><rect x="30" y="90" width="260" height="150" fill="#fff4e0" stroke="#8a6d4b" stroke-width="3"/><line x1="160" y1="90" x2="160" y2="240" stroke="#8a6d4b" stroke-width="3"/><line x1="30" y1="165" x2="290" y2="165" stroke="#8a6d4b" stroke-width="3"/>', parts: [
      { n: 'Bedroom', fn: 'Phòng ngủ', c: 'u13-tu', at: [96, 140], tag: [14, 104], svg: '<rect x="50" y="122" width="72" height="30" rx="4" fill="#7fa7ef"/><rect x="50" y="114" width="22" height="14" rx="3" fill="#fff" stroke="#7fa7ef"/><rect x="48" y="150" width="78" height="8" fill="#8a6d4b"/>', hit: R(32, 92, 126, 72) },
      { n: 'Bathroom', fn: 'Nhà tắm', c: 'u13-tu', at: [230, 140], tag: [306, 104], svg: '<path d="M190 130 H270 V140 Q270 158 250 158 H210 Q190 158 190 140 Z" fill="#cfe6ff" stroke="#6b9ad6" stroke-width="2"/><rect x="258" y="104" width="6" height="26" fill="#9aa"/><circle cx="214" cy="122" r="4" fill="#bfe3ff"/><circle cx="226" cy="116" r="3" fill="#bfe3ff"/>', hit: R(162, 92, 126, 72) },
      { n: 'Living room', fn: 'Phòng khách', c: 'u13-tu', at: [96, 212], tag: [14, 236], svg: '<rect x="48" y="196" width="80" height="28" rx="8" fill="#f0a35e"/><rect x="44" y="190" width="14" height="36" rx="6" fill="#d98a43"/><rect x="118" y="190" width="14" height="36" rx="6" fill="#d98a43"/><rect x="70" y="174" width="36" height="16" fill="#333"/>', hit: R(32, 167, 126, 72) },
      { n: 'Kitchen', fn: 'Phòng bếp', c: 'u13-tu', at: [230, 212], tag: [306, 236], svg: '<rect x="186" y="196" width="90" height="38" fill="#c8ccd6"/><circle cx="208" cy="196" r="9" fill="#555"/><circle cx="236" cy="196" r="9" fill="#555"/><rect x="226" y="176" width="30" height="16" rx="3" fill="#e0453a"/>', hit: R(162, 167, 126, 72) },
    ], order: [0, 1, 2, 3] },
  });

  // ----- Đạo đức 3 -----
  Object.assign(DEV, {
    light: { name: 'đèn tín hiệu giao thông', label: 'Đèn', w: 220, h: 260, ask: 'báo hiệu điều gì', extra: ['Đèn pha', 'Đèn đường'], fnExtra: ['Được đi nhanh hơn'],
      deco: '<rect x="96" y="214" width="28" height="46" fill="#5b6475"/><rect x="66" y="14" width="88" height="204" rx="18" fill="#2f3542"/>', parts: [
      { n: 'Đèn đỏ', fn: 'Dừng lại', c: 'gt-den', at: [110, 52], tag: [196, 40], svg: '<circle cx="110" cy="52" r="26" fill="#e53935"/>', hit: C(110, 52, 28) },
      { n: 'Đèn vàng', fn: 'Chuẩn bị dừng lại, đi chậm', c: 'gt-den', at: [110, 116], tag: [196, 116], svg: '<circle cx="110" cy="116" r="26" fill="#ffb300"/>', hit: C(110, 116, 28) },
      { n: 'Đèn xanh', fn: 'Được đi', c: 'gt-den', at: [110, 180], tag: [196, 192], svg: '<circle cx="110" cy="180" r="26" fill="#2bb24c"/>', hit: C(110, 180, 28) },
    ], order: [0, 1, 2] },
    street: { name: 'đường phố', label: 'Phần', w: 320, h: 250, ask: 'dùng để làm gì', extra: ['Dải phân cách'], fnExtra: ['Nơi để trẻ em chơi đùa'],
      deco: '<rect x="0" y="0" width="320" height="250" fill="#dfe7d2"/>', parts: [
      { n: 'Vỉa hè', fn: 'Phần đường dành cho người đi bộ', c: 'db-viahe', at: [40, 30], tag: [24, 14],
        svg: '<rect x="0" y="0" width="320" height="58" fill="#e8d6b8"/><rect x="0" y="192" width="320" height="58" fill="#e8d6b8"/><line x1="0" y1="58" x2="320" y2="58" stroke="#a8916b" stroke-width="3"/><line x1="0" y1="192" x2="320" y2="192" stroke="#a8916b" stroke-width="3"/>', hit: R(0, 0, 320, 56) + R(0, 194, 110, 56) },
      { n: 'Lòng đường', fn: 'Phần đường dành cho xe cộ đi lại, không được chơi đùa', c: 'db-longduong', at: [120, 165], tag: [24, 172],
        svg: '<rect x="0" y="60" width="320" height="130" fill="#6b7280"/><line x1="0" y1="125" x2="320" y2="125" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/><rect x="34" y="92" width="44" height="22" rx="6" fill="#3d6ae0"/><circle cx="44" cy="116" r="5" fill="#222"/><circle cx="68" cy="116" r="5" fill="#222"/>', hit: R(0, 60, 150, 130) },
      { n: 'Vạch kẻ đường cho người đi bộ', fn: 'Nơi người đi bộ sang đường an toàn', c: 'db-vachke', at: [220, 150], tag: [296, 132],
        svg: `${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="190" y="${66 + i * 20}" width="60" height="11" fill="#fff"/>`).join('')}`, hit: R(186, 62, 68, 126) },
      { n: 'Đèn tín hiệu cho người đi bộ', fn: 'Đèn hình người màu xanh thì được sang đường, màu đỏ thì đứng chờ', c: 'db-denbo', at: [282, 218], tag: [296, 238],
        svg: '<rect x="276" y="200" width="6" height="44" fill="#444"/><rect x="266" y="180" width="26" height="40" rx="4" fill="#222"/><circle cx="279" cy="190" r="6" fill="#e53935"/><circle cx="279" cy="209" r="6" fill="#2bb24c"/>', hit: R(262, 176, 36, 70) },
    ], order: [0, 1, 2, 3] },
  });

  // ----- Tự nhiên và Xã hội 3 -----
  const BODY = '<circle cx="120" cy="46" r="32" fill="#ffe1c7" stroke="#e8b48f" stroke-width="2"/><rect x="106" y="76" width="28" height="26" fill="#ffe1c7"/>'
    + '<path d="M70 100 Q58 100 56 130 L54 272 Q54 294 80 294 L160 294 Q186 294 186 272 L184 130 Q182 100 170 100 Z" fill="#ffe1c7" stroke="#e8b48f" stroke-width="2"/>';
  Object.assign(DEV, {
    plant: { name: 'cây', w: 250, h: 270, ask: 'có chức năng gì', extra: ['Gân lá', 'Cuống lá'],
      deco: '<rect x="0" y="196" width="250" height="74" fill="#d9b48a" opacity=".55"/><line x1="0" y1="196" x2="250" y2="196" stroke="#a87b4f" stroke-width="2"/>', parts: [
      { n: 'Rễ', fn: 'Hút nước, chất khoáng trong đất và giữ cho cây đứng vững', c: 'tv-re', at: [112, 232], tag: [40, 246],
        svg: '<path d="M120 196 L120 258 M120 214 L96 236 M120 226 L146 250 M120 240 L104 258 M120 206 L144 222" stroke="#8a5a2b" stroke-width="4" fill="none" stroke-linecap="round"/>', hit: R(88, 196, 64, 68) },
      { n: 'Thân', fn: 'Vận chuyển nước, chất dinh dưỡng và nâng đỡ cây', c: 'tv-than', at: [120, 160], tag: [40, 176],
        svg: '<path d="M114 196 L116 70 L124 70 L126 196 Z" fill="#9a6a3a"/><path d="M118 130 L74 96 M122 110 L170 82" stroke="#9a6a3a" stroke-width="6" stroke-linecap="round"/>', hit: R(106, 66, 28, 130) },
      { n: 'Lá', fn: 'Quang hợp, hô hấp và thoát hơi nước', c: 'tv-la', at: [186, 70], tag: [228, 40],
        svg: '<ellipse cx="66" cy="92" rx="22" ry="11" fill="#4caf50" transform="rotate(-30 66 92)"/><ellipse cx="186" cy="74" rx="24" ry="12" fill="#4caf50" transform="rotate(-20 186 74)"/><ellipse cx="96" cy="48" rx="20" ry="10" fill="#66bb6a" transform="rotate(25 96 48)"/><ellipse cx="150" cy="44" rx="20" ry="10" fill="#66bb6a" transform="rotate(-25 150 44)"/>',
        hit: `${C(66, 92, 22)}${C(186, 74, 24)}${C(96, 48, 20)}${C(150, 44, 20)}` },
      { n: 'Hoa', fn: 'Giúp cây tạo quả', c: 'tv-hoa', at: [120, 30], tag: [60, 16],
        svg: `${[0, 1, 2, 3, 4].map((i) => `<circle cx="${(120 + 10 * Math.cos(i * 1.2566)).toFixed(1)}" cy="${(30 + 10 * Math.sin(i * 1.2566)).toFixed(1)}" r="8" fill="#ff8fb1"/>`).join('')}<circle cx="120" cy="30" r="6" fill="#ffd257"/>`, hit: C(120, 30, 20) },
      { n: 'Quả', fn: 'Chứa hạt; hạt gặp điều kiện thích hợp sẽ mọc thành cây mới', c: 'tv-qua', at: [168, 104], tag: [228, 120],
        svg: '<line x1="164" y1="86" x2="166" y2="94" stroke="#6b4a2b" stroke-width="2"/><circle cx="166" cy="106" r="12" fill="#ff9f40"/><circle cx="58" cy="114" r="10" fill="#ff9f40"/><line x1="62" y1="100" x2="60" y2="104" stroke="#6b4a2b" stroke-width="2"/>', hit: `${C(166, 106, 15)}${C(58, 114, 13)}` },
    ], order: [1, 0, 2, 4, 3] },
    leaf: { name: 'lá cây', w: 240, h: 200, ask: 'là phần nào', extra: ['Rễ', 'Hoa'], fnExtra: ['Hút nước trong đất'], parts: [
      { n: 'Phiến lá', fn: 'Phần rộng, dẹt, màu xanh của lá', c: 'la-phien', at: [150, 70], tag: [214, 40],
        svg: '<path d="M40 100 Q110 10 200 70 Q140 170 40 100 Z" fill="#66bb6a" stroke="#388e3c" stroke-width="2"/>', hit: '<path d="M40 100 Q110 10 200 70 Q140 170 40 100 Z" fill="transparent" pointer-events="all"/>' },
      { n: 'Gân lá', fn: 'Những đường nổi trên phiến lá, dẫn nước và chất dinh dưỡng', c: 'la-gan', at: [120, 86], tag: [214, 120],
        svg: '<path d="M40 100 Q120 84 196 72 M80 92 L96 64 M80 92 L102 118 M120 86 L134 52 M120 86 L142 120 M160 78 L170 52 M160 78 L176 104" stroke="#2e7d32" stroke-width="2.5" fill="none"/>', hit: T('M40 100 Q120 84 196 72', 14) },
      { n: 'Cuống lá', fn: 'Phần gắn lá vào cành, thân cây', c: 'la-cuong', at: [26, 116], tag: [20, 170],
        svg: '<path d="M42 100 Q26 112 10 140" stroke="#6d8b3a" stroke-width="5" fill="none" stroke-linecap="round"/>', hit: T('M42 100 Q26 112 10 140', 18) },
    ], order: [0, 1, 2] },
    digest: { name: 'cơ quan tiêu hoá', w: 240, h: 300, ask: 'có chức năng gì', extra: ['Tim', 'Phổi'], deco: BODY, parts: [
      { n: 'Miệng', fn: 'Răng nhai, lưỡi đảo, nước bọt làm mềm thức ăn', c: 'th-mieng', at: [124, 62], tag: [206, 30],
        svg: '<ellipse cx="120" cy="62" rx="10" ry="5" fill="#e0574f"/>', hit: C(120, 62, 12) },
      { n: 'Thực quản', fn: 'Đưa thức ăn từ miệng xuống dạ dày', c: 'th-thucquan', at: [120, 104], tag: [214, 88],
        svg: '<path d="M120 68 L120 116 Q120 140 132 150" stroke="#e88b8b" stroke-width="8" fill="none" stroke-linecap="round"/>', hit: T('M120 70 L120 116 Q120 140 132 150', 16) },
      { n: 'Dạ dày', fn: 'Co bóp, nhào trộn và làm nhuyễn thức ăn', c: 'th-daday', at: [160, 166], tag: [216, 146],
        svg: '<path d="M128 146 Q162 132 170 160 Q172 190 140 190 Q120 190 124 174 Q140 176 142 166 Q138 156 128 156 Z" fill="#f2a3a3" stroke="#d46a6a" stroke-width="1.5"/>', hit: R(122, 136, 52, 56) },
      { n: 'Ruột non', fn: 'Tiêu hoá tiếp thức ăn và hấp thụ chất dinh dưỡng vào máu', c: 'th-ruotnon', at: [142, 236], tag: [216, 240],
        svg: '<path d="M104 214 h36 q8 0 8 8 t-8 8 h-36 q-8 0 -8 8 t8 8 h36 q8 0 8 8 t-8 8 h-30" stroke="#f6c28b" stroke-width="7" fill="none" stroke-linecap="round"/>', hit: R(94, 208, 58, 56) },
      { n: 'Ruột già', fn: 'Hấp thụ nước, tạo thành phân (chất bã)', c: 'th-ruotgia', at: [158, 210], tag: [216, 194],
        svg: '<path d="M84 262 L84 206 Q84 196 96 196 L148 196 Q160 196 160 206 L160 256 Q158 272 124 274 L120 280" stroke="#d98c5f" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', hit: T('M84 262 L84 206 Q84 196 96 196 L148 196 Q160 196 160 206 L160 256 Q158 272 124 274', 14) },
      { n: 'Hậu môn', fn: 'Thải phân ra ngoài cơ thể', c: 'th-haumon', at: [120, 286], tag: [216, 286],
        svg: '<circle cx="120" cy="286" r="5" fill="#8b4a2b"/>', hit: C(120, 286, 10) },
      { n: 'Gan', fn: 'Tiết ra dịch mật giúp tiêu hoá thức ăn', c: 'th-gan', at: [84, 160], tag: [24, 140],
        svg: '<path d="M64 150 Q96 134 130 146 L126 160 Q100 180 70 176 Q58 166 64 150 Z" fill="#b5651d"/>', hit: R(58, 138, 62, 40) },
    ], order: [6, 2, 4, 3, 1, 0, 5] },
    circ: { name: 'cơ quan tuần hoàn', w: 240, h: 300, ask: 'có chức năng gì', extra: ['Dạ dày', 'Não'], deco: BODY, parts: [
      { n: 'Tim', fn: 'Co bóp, đẩy máu đi khắp cơ thể', c: 'tu-tim', at: [128, 146], tag: [214, 136],
        svg: '<path d="M128 166 C 104 150, 106 128, 120 128 C 126 128, 128 134, 128 136 C 128 134, 130 128, 136 128 C 150 128, 152 150, 128 166 Z" fill="#e53935"/>', hit: C(128, 146, 20) },
      { n: 'Động mạch', fn: 'Đưa máu từ tim đến các cơ quan của cơ thể', c: 'tu-dongmach', at: [146, 220], tag: [214, 200],
        svg: '<path d="M132 132 L132 66 M134 160 L150 270 M138 140 L176 200 M130 150 L80 200" stroke="#e53935" stroke-width="4" fill="none" stroke-linecap="round"/>', hit: T('M132 132 L132 66 M134 160 L150 270 M138 140 L176 200', 12) },
      { n: 'Tĩnh mạch', fn: 'Đưa máu từ các cơ quan của cơ thể về tim', c: 'tu-tinhmach', at: [100, 236], tag: [26, 236],
        svg: '<path d="M122 130 L122 66 M122 160 L100 270 M118 142 L66 196 M126 152 L170 210" stroke="#1e63d6" stroke-width="4" fill="none" stroke-linecap="round"/>', hit: T('M122 130 L122 66 M122 160 L100 270 M118 142 L66 196', 12) },
      { n: 'Mao mạch', fn: 'Mạch máu rất nhỏ, nối động mạch với tĩnh mạch', c: 'tu-maomach', at: [126, 278], tag: [214, 282],
        svg: '<path d="M100 270 Q112 286 126 276 Q138 266 150 270 M100 270 Q118 262 128 280 Q136 290 150 270 M122 66 Q127 54 132 66" stroke="#8e44ad" stroke-width="1.8" fill="none"/>', hit: R(96, 262, 58, 30) },
    ], order: [1, 2, 3, 0] },
    nerve: { name: 'cơ quan thần kinh', w: 240, h: 300, ask: 'có chức năng gì', extra: ['Tim', 'Dạ dày'], deco: BODY, parts: [
      { n: 'Não', fn: 'Điều khiển mọi suy nghĩ, cảm xúc và hoạt động của cơ thể', c: 'tk-nao', at: [130, 36], tag: [206, 26],
        svg: '<ellipse cx="120" cy="38" rx="25" ry="18" fill="#f7a8c4" stroke="#d46a95" stroke-width="1.5"/><path d="M104 34 q6 -8 12 0 t12 0 t12 0 M106 44 q6 -6 12 0 t12 0" stroke="#d46a95" stroke-width="1.5" fill="none"/>', hit: C(120, 38, 26) },
      { n: 'Tuỷ sống', fn: 'Nằm trong cột sống, điều khiển các phản xạ như rụt tay khi chạm vật nóng', c: 'tk-tuy', at: [120, 150], tag: [214, 120],
        svg: '<line x1="120" y1="58" x2="120" y2="226" stroke="#f0b400" stroke-width="7" stroke-linecap="round"/>', hit: T('M120 58 L120 226', 16) },
      { n: 'Dây thần kinh', fn: 'Dẫn truyền thông tin giữa não, tuỷ sống và các bộ phận của cơ thể', c: 'tk-day', at: [80, 172], tag: [24, 160],
        svg: '<path d="M120 110 L64 150 M120 110 L176 150 M120 150 L70 196 M120 150 L170 196 M120 200 L86 280 M120 200 L154 280 M120 226 L110 286 M120 226 L130 286 M64 150 L58 176 M176 150 L182 176" stroke="#f6d36b" stroke-width="2.5" fill="none" stroke-linecap="round"/>', hit: T('M120 110 L64 150 M120 150 L70 196 M120 200 L86 280 M120 110 L176 150 M120 150 L170 196 M120 200 L154 280', 12) },
    ], order: [2, 1, 0] },
  });
  // Quả địa cầu: cực, xích đạo, bán cầu; và các đới khí hậu
  (function () {
    const cx = 110, cy = 120, r = 90;
    const hw = (y) => Math.sqrt(Math.max(0, r * r - (y - cy) * (y - cy)));
    const band = (y1, y2) => `M${(cx - hw(y1)).toFixed(1)} ${y1} L${(cx + hw(y1)).toFixed(1)} ${y1} A${r} ${r} 0 0 1 ${(cx + hw(y2)).toFixed(1)} ${y2} L${(cx - hw(y2)).toFixed(1)} ${y2} A${r} ${r} 0 0 1 ${(cx - hw(y1)).toFixed(1)} ${y1} Z`;
    const capTop = (y) => `M${(cx - hw(y)).toFixed(1)} ${y} A${r} ${r} 0 0 1 ${(cx + hw(y)).toFixed(1)} ${y} Z`;
    const capBot = (y) => `M${(cx + hw(y)).toFixed(1)} ${y} A${r} ${r} 0 0 1 ${(cx - hw(y)).toFixed(1)} ${y} Z`;
    const P = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
    const H = (d) => `<path d="${d}" fill="transparent" pointer-events="all"/>`;
    const ring = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2f4f8f" stroke-width="2"/>`;
    DEV.globe = { name: 'quả địa cầu', label: 'Phần', w: 250, h: 240, ask: 'có đặc điểm gì', extra: ['Đới lạnh', 'Đới nóng'], fnExtra: ['Nơi có nhiều núi lửa nhất'], parts: [
      { n: 'Bán cầu Bắc', fn: 'Nửa Trái Đất phía trên (phía bắc) đường Xích đạo', c: 'td-bancau', at: [70, 80], tag: [16, 40], svg: P(capTop(cy), '#a8d4ff'), hit: H(capTop(cy)) },
      { n: 'Bán cầu Nam', fn: 'Nửa Trái Đất phía dưới (phía nam) đường Xích đạo', c: 'td-bancau', at: [70, 164], tag: [16, 204], svg: P(capBot(cy), '#cfe6ff'), hit: H(capBot(cy)) },
      { n: 'Đường Xích đạo', fn: 'Đường tưởng tượng chia Trái Đất thành bán cầu Bắc và bán cầu Nam', c: 'td-xichdao', at: [180, 120], tag: [236, 120], svg: `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#e53935" stroke-width="3" stroke-dasharray="7 4"/>`, hit: T(`M${cx - r} ${cy} L${cx + r} ${cy}`, 14) },
      { n: 'Cực Bắc', fn: 'Điểm ở đầu phía bắc (trên cùng) của Trái Đất', c: 'td-cuc', at: [110, 30], tag: [190, 22], svg: `<line x1="${cx}" y1="18" x2="${cx}" y2="${cy}" stroke="#2f4f8f" stroke-width="1" stroke-dasharray="2 3"/><circle cx="${cx}" cy="30" r="6" fill="#2f4f8f"/>`, hit: C(cx, 30, 12) },
      { n: 'Cực Nam', fn: 'Điểm ở đầu phía nam (dưới cùng) của Trái Đất', c: 'td-cuc', at: [110, 210], tag: [190, 222], svg: `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="222" stroke="#2f4f8f" stroke-width="1" stroke-dasharray="2 3"/><circle cx="${cx}" cy="210" r="6" fill="#2f4f8f"/>`, hit: C(cx, 210, 12) },
    ], order: [0, 1, 2, 3, 4] };
    DEV.globe.deco = '';
    DEV.globe.after = ring;
    DEV.zones = { name: 'Trái Đất', label: 'Đới khí hậu', w: 250, h: 240, ask: 'có đặc điểm gì', extra: ['Đường Xích đạo', 'Cực Bắc'], fnExtra: ['Chỉ có ban ngày, không có ban đêm'], parts: [
      { n: 'Đới nóng', fn: 'Nóng quanh năm (Việt Nam nằm ở đới này)', c: 'kh-nong', at: [150, 110], tag: [236, 120], svg: P(band(88, 152), '#ffb74d'), hit: H(band(88, 152)) },
      { n: 'Đới ôn hoà', fn: 'Khí hậu ôn hoà, có đủ bốn mùa xuân, hạ, thu, đông', c: 'kh-onhoa', at: [168, 72], tag: [232, 60], svg: P(band(54, 88), '#9ccc65') + P(band(152, 186), '#9ccc65'), hit: H(band(54, 88)) + H(band(152, 186)) },
      { n: 'Đới lạnh', fn: 'Lạnh quanh năm, chủ yếu là băng tuyết', c: 'kh-lanh', at: [110, 40], tag: [180, 16], svg: P(capTop(54), '#e3f2fd') + P(capBot(186), '#e3f2fd'), hit: H(capTop(54)) + H(capBot(186)) },
    ], order: [0, 1, 2] };
    DEV.zones.after = ring + `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#e53935" stroke-width="1.5" stroke-dasharray="5 4" pointer-events="none"/>`;
  })();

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
    return `<svg viewBox="0 0 ${d.w} ${d.h}" width="${d.w}" height="${d.h}" class="${cls}" role="img" aria-label="Hình ${d.name}" xmlns="http://www.w3.org/2000/svg">${d.deco || ''}${parts}${d.after ? `<g pointer-events="none">${d.after}</g>` : ''}${over}</svg>`;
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
      out.push({ c: p.c, t: 'mcq', fig: `${id}@${i}`, q: `${d.label || 'Bộ phận'} của ${d.name} được chỉ bằng dấu <b>?</b> là gì?`, o: [p.n].concat(names), e: `Đó là <b>${lower(p.n)}</b>: ${lower(p.fn)}.` });
      out.push({ c: p.c, t: 'mcq', fig: `${id}@${i}`, q: `${d.label || 'Bộ phận'} của ${d.name} được chỉ bằng dấu <b>?</b> ${d.ask || 'có tác dụng gì'}?`, o: [p.fn].concat(fns), e: `Bộ phận được chỉ là <b>${lower(p.n)}</b>: ${lower(p.fn)}.` });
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
    plant: devSvg('plant', { tags: true }),
    light: devSvg('light', { tags: true }),
    face: devSvg('face', { tags: true }),
    circle: devSvg('circle', { tags: true }),
    box: devSvg('box', { tags: true }),
    clock: devSvg('clock', { tags: true }),
    house: devSvg('house', { tags: true }),
    street: devSvg('street', { tags: true }),
    leaf: devSvg('leaf', { tags: true }),
    digest: devSvg('digest', { tags: true }),
    circ: devSvg('circ', { tags: true }),
    nerve: devSvg('nerve', { tags: true }),
    globe: devSvg('globe', { tags: true }),
    zones: devSvg('zones', { tags: true }),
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

  // Quốc kì (Đạo đức 3, Bài 1)
  FIG.quocki = S(240, 160, '<rect x="0" y="0" width="240" height="160" fill="#da251d"/><polygon points="120,32 132.9,71.6 174.7,71.6 140.9,96.2 153.8,135.8 120,111.3 86.2,135.8 99.1,96.2 65.3,71.6 107.1,71.6" fill="#ffcd00"/>', 'Quốc kì Việt Nam: lá cờ đỏ, ở giữa có ngôi sao vàng năm cánh');
  // La bàn (Bài 26)
  FIG.compass = S(200, 200, `<circle cx="100" cy="100" r="86" fill="#fff8e1" stroke="#8a6d3b" stroke-width="5"/><circle cx="100" cy="100" r="70" fill="none" stroke="#d7c59a"/>
    ${[['B', 100, 40], ['N', 100, 172], ['Đ', 168, 106], ['T', 32, 106]].map(([t, x, y]) => `<text x="${x}" y="${y}" font-size="20" font-weight="800" text-anchor="middle" fill="${t === 'B' ? '#e53935' : '#2f3b55'}">${t}</text>`).join('')}
    <path d="M100 48 L110 100 L90 100 Z" fill="#e53935"/><path d="M100 152 L110 100 L90 100 Z" fill="#5b6b8f"/><circle cx="100" cy="100" r="6" fill="#2f3b55"/>`, 'La bàn: kim màu đỏ chỉ phương Bắc (B); N là Nam, Đ là Đông, T là Tây');
  // Xác định phương bằng Mặt Trời (Bài 26)
  FIG.sunway = S(300, 210, `<circle cx="268" cy="70" r="18" fill="#ffd257"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${(268 + 23 * Math.cos(i * 0.785)).toFixed(1)}" y1="${(70 + 23 * Math.sin(i * 0.785)).toFixed(1)}" x2="${(268 + 30 * Math.cos(i * 0.785)).toFixed(1)}" y2="${(70 + 30 * Math.sin(i * 0.785)).toFixed(1)}" stroke="#ffb300" stroke-width="3"/>`).join('')}
    <circle cx="150" cy="56" r="14" fill="#6b4a2b"/><rect x="138" y="72" width="24" height="54" rx="8" fill="#5b8de0"/><line x1="138" y1="84" x2="82" y2="84" stroke="#5b8de0" stroke-width="8" stroke-linecap="round"/><line x1="162" y1="84" x2="218" y2="84" stroke="#5b8de0" stroke-width="8" stroke-linecap="round"/><line x1="144" y1="126" x2="144" y2="160" stroke="#2f4f8f" stroke-width="7"/><line x1="156" y1="126" x2="156" y2="160" stroke="#2f4f8f" stroke-width="7"/>
    <text x="298" y="116" font-size="12" font-weight="700" text-anchor="end" fill="currentColor">Mặt Trời mọc</text><text x="298" y="131" font-size="12" text-anchor="end" fill="currentColor">(Đông)</text>
    <text x="2" y="116" font-size="12" font-weight="700" text-anchor="start" fill="currentColor">Mặt Trời lặn</text><text x="2" y="131" font-size="12" text-anchor="start" fill="currentColor">(Tây)</text>
    <text x="196" y="72" font-size="11" fill="currentColor">tay phải</text><text x="80" y="72" font-size="11" fill="currentColor">tay trái</text>
    <text x="150" y="16" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">Trước mặt: Bắc</text><text x="150" y="182" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">Sau lưng: Nam</text>
    <text x="150" y="202" font-size="10" text-anchor="middle" fill="currentColor">(bạn nhỏ quay lưng về phía em)</text>`, 'Bạn nhỏ quay lưng về phía em, dang hai tay: tay phải chỉ phương Mặt Trời mọc (Đông), tay trái chỉ phương Mặt Trời lặn (Tây); trước mặt là Bắc, sau lưng là Nam');

  /** Lấy hình theo tên; 'lamp@3' = đèn học, chỉ vào bộ phận số 4 (chỉ số 3). */
  const figOf = (name) => { if (!name) return ''; const [id, i] = name.split('@'); return i !== undefined ? devSvg(id, { focus: +i }) : (FIG[name] || ''); };
  const api = { FIG, DEV, devSvg, figOf, partQuestions };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.ONTAP_FIG = FIG; root.ONTAP_DEV = api; }
})(typeof window !== 'undefined' ? window : globalThis);
