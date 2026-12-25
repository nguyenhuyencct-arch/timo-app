/*
 * Câu hỏi "chỉ vào bộ phận trên hình" — sinh từ mô hình thiết bị trong js/figures.js.
 * Ba kiểu cho mỗi bộ phận:
 *   - hình chỉ vào (dấu ?) → chọn TÊN bộ phận
 *   - hình chỉ vào → chọn TÁC DỤNG của bộ phận
 *   - cho tên → bé CHẠM vào đúng bộ phận trên hình (t: 'tap')
 */
(function (root) {
  'use strict';
  const { partQuestions } = typeof module !== 'undefined' && module.exports ? require('../js/figures.js') : root.ONTAP_DEV;
  const LESSON_OF = { lamp: 'cn3-b2', fan: 'cn3-b3', radio: 'cn3-b4', remote: 'cn3-b5' };
  const HINH = {};
  for (const id of Object.keys(LESSON_OF)) HINH[LESSON_OF[id]] = partQuestions(id);

  const api = { HINH };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'congnghe');
    if (sub) sub.lessons.forEach((l) => { (HINH[l.id] || []).forEach((q) => l.questions.push(q)); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
