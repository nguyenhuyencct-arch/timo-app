/*
 * Câu hỏi "chỉ vào bộ phận trên hình" — Toán 3: hình tròn, khối hộp chữ nhật, đồng hồ.
 * Sinh tự động từ mô hình trong js/figures.js.
 */
(function (root) {
  'use strict';
  const { partQuestions } = typeof module !== 'undefined' && module.exports ? require('../js/figures.js') : root.ONTAP_DEV;
  const LESSON_OF = { circle: 'toan3-b17', box: 'toan3-b21', clock: 'toan3-b66' };
  const HINH = {};
  for (const id of Object.keys(LESSON_OF)) HINH[LESSON_OF[id]] = (HINH[LESSON_OF[id]] || []).concat(partQuestions(id));

  const api = { HINH };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'toan');
    if (sub) sub.lessons.forEach((l) => { (HINH[l.id] || []).forEach((q) => l.questions.push(q)); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
