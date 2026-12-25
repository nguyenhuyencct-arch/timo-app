/*
 * Phần HỌC BÀI của Tiếng Việt 3 (Kết nối tri thức): Bài đọc – Từ ngữ – Viết/Chính tả – Luyện từ và câu.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const SUBJ = node ? require('./tieng-viet-3.js').SUBJECT : (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tiengviet');
  const pairs = (rows) => `<div class="pairs">${rows.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
  const LEARN = {};
  if (SUBJ) for (const l of SUBJ.lessons) {
    const d = l.raw, c = (k) => `${l.id}-${k}`;
    const secs = [
      { t: `Bài đọc: ${d.title}`, ask: c('doc'),
        html: `<p><span class="chip">${d.kind}</span>${d.author ? ` <i>${d.author}</i>` : ''}</p><p>${d.story}</p>` },
      { t: 'Từ ngữ trong bài', ask: c('tu'), html: pairs(d.words) },
    ];
    if (d.viet) secs.push({ t: `Viết: ${d.viet.t}`, ask: c('viet'), html: `<p class="tip">${d.viet.rule}</p>` });
    if (d.ltvc) secs.push({ t: `Luyện từ và câu: ${d.ltvc.t}`, ask: c('ltvc'), html: `<p class="tip">${d.ltvc.rule}</p>` });
    if (secs.length < 3) secs.splice(1, 0, { t: 'Hiểu bài', ask: c('doc'), html: `<ul class="pts">${d.sum.map((x) => `<li>${x}</li>`).join('')}</ul>` });
    LEARN[l.id] = secs;
  }
  const api = { LEARN };
  if (node) module.exports = api;
  else if (SUBJ) SUBJ.lessons.forEach((l) => { l.learn = LEARN[l.id] || []; });
})(typeof window !== 'undefined' ? window : globalThis);
