/* Hình minh họa (SVG) dùng trong bài học và câu hỏi. Số thứ tự bộ phận theo đúng sách. */
(function (root) {
  'use strict';
  const S = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="fig" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const tag = (x, y, n, tx, ty) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2"/>`
    + `<circle cx="${tx}" cy="${ty}" r="11" fill="#ff7a45"/><text x="${tx}" y="${ty + 4.5}" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>`;

  const FIG = {
    // Đèn học: 1 chụp đèn, 2 thân đèn, 3 dây nguồn, 4 bóng đèn, 5 đế đèn, 6 công tắc
    lamp: S(260, 220, `
      <ellipse cx="110" cy="196" rx="62" ry="12" fill="#4e7fd6"/><rect x="48" y="184" width="124" height="12" rx="6" fill="#5b8de0"/>
      <path d="M110 186 L110 120 L160 70" fill="none" stroke="#5b8de0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="110" cy="120" r="7" fill="#3f6fc4"/>
      <path d="M140 52 L206 70 L188 104 Z" fill="#ffd257" stroke="#e0a800" stroke-width="2"/>
      <circle cx="190" cy="98" r="10" fill="#fff6c7" stroke="#e0a800" stroke-width="1.5"/>
      <rect x="132" y="186" width="16" height="7" rx="3" fill="#2f4f8f"/>
      <path d="M60 190 C 30 190, 30 214, 12 214" fill="none" stroke="#555" stroke-width="3"/>
      ${tag(170, 64, 1, 214, 36)}${tag(135, 96, 2, 230, 128)}${tag(24, 210, 3, 14, 176)}${tag(194, 104, 4, 240, 92)}${tag(70, 196, 5, 40, 150)}${tag(140, 189, 6, 160, 160)}
    `, 'Đèn học có đánh số các bộ phận'),

    // Quạt điện: 1 lồng quạt, 2 cánh quạt, 3 các nút điều khiển, 4 đế quạt, 5 tuốc năng, 6 hộp động cơ, 7 thân quạt, 8 dây nguồn
    fan: S(260, 252, `
      <circle cx="110" cy="78" r="58" fill="#eef4ff" stroke="#4e7fd6" stroke-width="3"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="110" y1="78" x2="${110 + 58 * Math.cos(i * Math.PI / 3)}" y2="${78 + 58 * Math.sin(i * Math.PI / 3)}" stroke="#9db8ea" stroke-width="1.2"/>`).join('')}
      <circle cx="110" cy="78" r="38" fill="none" stroke="#9db8ea" stroke-width="1.2"/>
      ${[0, 1, 2].map((i) => `<ellipse cx="110" cy="56" rx="11" ry="22" fill="#7fb0ff" opacity=".9" transform="rotate(${i * 120} 110 78)"/>`).join('')}
      <circle cx="110" cy="78" r="9" fill="#3f6fc4"/>
      <rect x="152" y="66" width="34" height="24" rx="8" fill="#5b8de0"/><rect x="184" y="72" width="10" height="12" rx="3" fill="#3f6fc4"/>
      <rect x="104" y="136" width="12" height="62" fill="#5b8de0"/>
      <path d="M58 220 Q110 196 162 220 Z" fill="#4e7fd6"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${86 + i * 13}" y="208" width="9" height="6" rx="2" fill="#ffd257"/>`).join('')}
      <path d="M160 218 C 190 222, 200 232, 238 232" fill="none" stroke="#555" stroke-width="3"/>
      ${tag(62, 50, 1, 22, 30)}${tag(118, 40, 2, 150, 14)}${tag(110, 211, 3, 70, 236)}${tag(66, 216, 4, 20, 210)}${tag(190, 78, 5, 238, 54)}${tag(168, 70, 6, 206, 26)}${tag(110, 170, 7, 160, 160)}${tag(220, 230, 8, 244, 200)}
    `, 'Quạt điện có đánh số các bộ phận'),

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

  const api = { FIG };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ONTAP_FIG = FIG;
})(typeof window !== 'undefined' ? window : globalThis);
