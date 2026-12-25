/*
 * Câu hỏi "khái niệm" của Tiếng Anh 3: NGHĨA CỦA MẪU CÂU, hỏi theo 2 chiều
 * (câu tiếng Anh → nghĩa tiếng Việt và ngược lại). Gắn k: 1.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const SUBJ = node ? require('./tieng-anh-3.js').SUBJECT : (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tienganh');
  const KN = {};
  if (SUBJ) {
    // Mọi cặp câu (câu hỏi/câu nói và câu đáp) cùng nghĩa
    const ALL = SUBJ.lessons.flatMap((l) => l.pats.flatMap((p) => [[p[0], p[2], l.no]].concat(p[1] ? [[p[1], p[3], l.no]] : [])));
    const count = {}; ALL.forEach(([en]) => { count[en] = (count[en] || 0) + 1; });
    const distract = (key, correct, no, i) => {
      const pool = ALL.filter((x) => x[2] !== no).map((x) => x[key]);
      const out = [];
      for (let k = 0; out.length < 3 && k < pool.length; k++) {
        const v = pool[(i * 7 + no * 5 + k * 3) % pool.length];
        if (v !== correct && !out.includes(v)) out.push(v);
      }
      return [correct].concat(out);
    };
    for (const l of SUBJ.lessons) {
      const c = `u${l.no}-cau`;
      const mine = ALL.filter((x) => x[2] === l.no && count[x[0]] === 1);
      KN[l.id] = [];
      mine.forEach(([en, vi], i) => {
        KN[l.id].push({ c, t: 'mcq', q: `Câu <b>${en}</b> nghĩa là gì?`, o: distract(1, vi, l.no, i), e: `${en} = ${vi}` });
        if (i < 3) KN[l.id].push({ c, t: 'mcq', q: `Nói "<b>${vi}</b>" bằng tiếng Anh là:`, o: distract(0, en, l.no, i + 1), e: `${vi} = ${en}` });
      });
    }
  }

  const api = { KN };
  if (node) module.exports = api;
  else if (SUBJ) SUBJ.lessons.forEach((l) => { (KN[l.id] || []).forEach((q) => l.questions.push({ ...q, k: 1 })); });
})(typeof window !== 'undefined' ? window : globalThis);
