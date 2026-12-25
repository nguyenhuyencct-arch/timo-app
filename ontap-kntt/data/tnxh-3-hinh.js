/*
 * Câu hỏi "chỉ vào bộ phận trên hình" — Tự nhiên và Xã hội 3: cây, lá, cơ quan tiêu hoá, tuần hoàn,
 * thần kinh, quả địa cầu và các đới khí hậu. Sinh tự động từ mô hình trong js/figures.js.
 */
(function (root) {
  'use strict';
  const { partQuestions } = typeof module !== 'undefined' && module.exports ? require('../js/figures.js') : root.ONTAP_DEV;
  const LESSON_OF = { leaf: 'xh3-b13', plant: 'xh3-b14', digest: 'xh3-b18', circ: 'xh3-b20', nerve: 'xh3-b22', globe: 'xh3-b27', zones: 'xh3-b27' };
  const HINH = {};
  for (const id of Object.keys(LESSON_OF)) HINH[LESSON_OF[id]] = (HINH[LESSON_OF[id]] || []).concat(partQuestions(id));

  const api = { HINH };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tnxh');
    if (sub) sub.lessons.forEach((l) => { (HINH[l.id] || []).forEach((q) => l.questions.push(q)); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
