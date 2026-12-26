/*
 * ĐỀ KIỂM TRA ĐỊNH KÌ — Toán 3 (Kết nối tri thức).
 * Phạm vi mỗi đề theo phân phối chương trình thường gặp (trường có thể khác, sửa ở `lessons`).
 * Trắc nghiệm (app chấm) + tự luận (bố mẹ chấm theo gợi ý `g`): đặt tính, giải toán có lời văn.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const SUBJ = node ? require('./toan-3.js').SUBJECT : (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'toan');
  const FORMAT = { mcq: 20, mcqPoint: 0.5, minutes: 35, fixed: 5 }; // toàn trắc nghiệm, app chấm; câu tự luận (ESSAYS) còn lưu nhưng không đưa vào đề
  const ids = (lo, hi) => (SUBJ ? SUBJ.lessons.filter((l) => l.no >= lo && l.no <= hi).map((l) => l.id) : []);

  const EXAMS = [
    { id: 'gk1', name: 'Giữa học kì I', lessons: ids(1, 21) },
    { id: 'ck1', name: 'Cuối học kì I', lessons: ids(1, 39) },
    { id: 'gk2', name: 'Giữa học kì II', lessons: ids(45, 57) },
    { id: 'ck2', name: 'Cuối học kì II', lessons: ids(45, 74) },
  ];
  const ESSAYS = {};
  if (SUBJ) for (const l of SUBJ.lessons) if (l.essays && l.essays.length) ESSAYS[l.id] = l.essays;

  const api = { FORMAT, EXAMS, ESSAYS };
  if (node) module.exports = api;
  else if (SUBJ) { SUBJ.exams = EXAMS; SUBJ.examFormat = FORMAT; SUBJ.lessons.forEach((l) => { l.essays = ESSAYS[l.id] || []; }); }
})(typeof window !== 'undefined' ? window : globalThis);
