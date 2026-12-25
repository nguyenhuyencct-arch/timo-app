/*
 * Câu hỏi "chỉ vào bộ phận trên hình" — Tin học 3: máy tính để bàn, chuột, bàn phím.
 * Sinh tự động từ mô hình thiết bị trong js/figures.js (xem partQuestions).
 */
(function (root) {
  'use strict';
  const { partQuestions } = typeof module !== 'undefined' && module.exports ? require('../js/figures.js') : root.ONTAP_DEV;
  const LESSON_OF = { pc: 'th3-b3', mouse: 'th3-b4', kb: 'th3-b5' };
  const HINH = {};
  for (const id of Object.keys(LESSON_OF)) HINH[LESSON_OF[id]] = partQuestions(id);

  const api = { HINH };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tinhoc');
    if (sub) sub.lessons.forEach((l) => { (HINH[l.id] || []).forEach((q) => l.questions.push(q)); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
