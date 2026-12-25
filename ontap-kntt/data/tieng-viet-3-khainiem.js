/*
 * Câu hỏi về NGHĨA CỦA TỪ NGỮ trong từng bài đọc — Tiếng Việt 3 (Kết nối tri thức).
 * Mỗi từ hỏi theo 2 chiều: "Từ X nghĩa là gì?" và "Từ nào có nghĩa là …?". Gắn k: 1 khi gộp vào bài.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const SUBJ = node ? require('./tieng-viet-3.js').SUBJECT : (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tiengviet');
  const KN = {};
  if (SUBJ) {
    const all = SUBJ.lessons.flatMap((l) => l.raw.words.map(([w, m]) => ({ w, m, id: l.id })));
    const rot = (arr, k) => arr.slice(k % arr.length).concat(arr.slice(0, k % arr.length));
    all.forEach((x, i) => {
      const own = SUBJ.lessons.find((l) => l.id === x.id).raw.words.filter(([w]) => w !== x.w);
      const pool = own.concat(rot(all.filter((y) => y.id !== x.id), i * 7).map((y) => [y.w, y.m]));
      const uniq = (k) => pool.map((p) => p[k]).filter((v, j, a) => v !== (k ? x.m : x.w) && a.indexOf(v) === j).slice(0, 3);
      const l = SUBJ.lessons.find((y) => y.id === x.id);
      const has = new Set(l.questions.map((q) => q.q));
      (KN[x.id] = KN[x.id] || []).push(...[
        { c: `${x.id}-tu`, t: 'mcq', q: `Trong bài <i>${l.title}</i>, từ <b>${x.w}</b> có nghĩa là gì?`, o: [x.m].concat(uniq(1)), e: `${x.w}: ${x.m}.` },
        { c: `${x.id}-tu`, t: 'mcq', q: `Trong bài <i>${l.title}</i>, từ nào có nghĩa là "${x.m}"?`, o: [x.w].concat(uniq(0)), e: `Đó là từ <b>${x.w}</b>.` }].filter((q) => !has.has(q.q)));
    });
  }
  const api = { KN };
  if (node) module.exports = api;
  else if (SUBJ) SUBJ.lessons.forEach((l) => { (KN[l.id] || []).forEach((q) => l.questions.push({ ...q, k: 1 })); });
})(typeof window !== 'undefined' ? window : globalThis);
