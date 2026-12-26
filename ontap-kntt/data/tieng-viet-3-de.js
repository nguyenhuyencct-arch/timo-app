/*
 * ĐỀ KIỂM TRA ĐỊNH KÌ — Tiếng Việt 3 (Kết nối tri thức).
 * Trắc nghiệm đọc hiểu, luyện từ và câu, chính tả (app chấm) + tự luận (bố mẹ chấm theo gợi ý `g`):
 * trả lời câu hỏi về bài đọc và viết đoạn văn theo chủ điểm.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const SUBJ = node ? require('./tieng-viet-3.js').SUBJECT : (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tiengviet');
  const FORMAT = { mcq: 20, mcqPoint: 0.5, minutes: 35, fixed: 5 }; // toàn trắc nghiệm, app chấm; câu tự luận (ESSAYS) còn lưu nhưng không đưa vào đề
  const ids = (tap, lo, hi) => (SUBJ ? SUBJ.lessons.filter((l) => l.tap === tap && l.no >= lo && l.no <= hi).map((l) => l.id) : []);
  const EXAMS = [
    { id: 'gk1', name: 'Giữa học kì I', lessons: ids(1, 1, 16) },
    { id: 'ck1', name: 'Cuối học kì I', lessons: ids(1, 1, 32) },
    { id: 'gk2', name: 'Giữa học kì II', lessons: ids(2, 1, 16) },
    { id: 'ck2', name: 'Cuối học kì II', lessons: ids(2, 1, 32) },
  ];
  const ESSAYS = {};
  if (SUBJ) for (const l of SUBJ.lessons) {
    const d = l.raw, list = [{ q: `Đọc lại bài <i>${d.title}</i> và nêu nội dung chính của bài (2–3 câu).`, g: `Gợi ý: ${d.sum[0]} <br><i>Nêu đúng nội dung: 0,5 điểm; câu viết rõ ý, đúng chính tả: 0,5 điểm.</i>` }];
    const w = SUBJ.WRITE[l.part];
    if (l.no % 8 === 1 || l.no % 8 === 5) { const [q, g] = w[l.no % 8 === 1 ? 0 : 1]; list.push({ q, g }); }
    ESSAYS[l.id] = list;
  }
  const api = { FORMAT, EXAMS, ESSAYS };
  if (node) module.exports = api;
  else if (SUBJ) { SUBJ.exams = EXAMS; SUBJ.examFormat = FORMAT; SUBJ.lessons.forEach((l) => { l.essays = ESSAYS[l.id] || []; }); }
})(typeof window !== 'undefined' ? window : globalThis);
