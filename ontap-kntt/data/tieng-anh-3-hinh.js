/*
 * Câu hỏi "chỉ vào hình" — Tiếng Anh 3: các bộ phận trên khuôn mặt (Unit 4), các phòng trong nhà (Unit 13).
 * Sinh tự động từ mô hình trong js/figures.js.
 */
(function (root) {
  'use strict';
  const { partQuestions } = typeof module !== 'undefined' && module.exports ? require('../js/figures.js') : root.ONTAP_DEV;
  const LESSON_OF = { face: 'ta3-u4', house: 'ta3-u13' };
  const HINH = {};
  for (const id of Object.keys(LESSON_OF)) HINH[LESSON_OF[id]] = (HINH[LESSON_OF[id]] || []).concat(partQuestions(id));

  const api = { HINH };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tienganh');
    if (sub) sub.lessons.forEach((l) => { (HINH[l.id] || []).forEach((q) => l.questions.push(q)); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
