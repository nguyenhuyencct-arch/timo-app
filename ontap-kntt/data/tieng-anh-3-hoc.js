/*
 * Phần HỌC BÀI của Tiếng Anh 3 (Global Success): mỗi unit gồm Từ vựng – Mẫu câu – Ghi nhớ.
 * Từ và câu tiếng Anh là nút 🔊: bấm để nghe đọc (giọng đọc có sẵn của trình duyệt).
 * Nội dung lấy từ dữ liệu unit trong data/tieng-anh-3.js.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const SUBJ = node ? require('./tieng-anh-3.js').SUBJECT : (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tienganh');
  const esc = (s) => s.replace(/"/g, '&quot;');
  const say = (s) => `<button class="say" data-say="${esc(s)}">${s}</button>`;
  const pairs = (rows) => `<div class="pairs">${rows.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
  const list = (cls, rows) => `<ul class="${cls}">${rows.map((r) => `<li>${r}</li>`).join('')}</ul>`;
  const EXPLORE = { 4: 'face', 13: 'house' };

  const LEARN = {};
  if (SUBJ) for (const l of SUBJ.lessons) {
    const c = (x) => `u${l.no}-${x}`;
    const qa = l.pats.filter((p) => p[1]);
    const st = l.pats.filter((p) => !p[1]);
    LEARN[l.id] = [
      { t: 'Từ vựng', ask: c('tu'), explore: EXPLORE[l.no],
        html: `<p class="tip">Bấm vào từ tiếng Anh để nghe đọc, rồi đọc to theo nhé!</p>${pairs(l.vocab.map(([en, vi]) => [say(en), vi]))}` },
      { t: 'Mẫu câu', ask: qa.length ? c('cau') : c('np'),
        html: `${qa.length ? `<div class="pairs">${qa.map(([q, a, vq, va]) => `<div><b>${say(q)}</b><span>${vq}</span></div><div><b>${say(a)}</b><span>${va}</span></div>`).join('')}</div>` : ''}
          ${st.length ? pairs(st.map(([s, , v]) => [say(s), v])) : ''}` },
      { t: 'Ghi nhớ', ask: c('np'), html: list('pts', l.note) },
    ];
  }

  const api = { LEARN };
  if (node) module.exports = api;
  else if (SUBJ) SUBJ.lessons.forEach((l) => { l.learn = LEARN[l.id] || []; });
})(typeof window !== 'undefined' ? window : globalThis);
