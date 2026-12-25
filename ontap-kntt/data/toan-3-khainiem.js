/*
 * Câu hỏi trắc nghiệm về ĐỊNH NGHĨA, KHÁI NIỆM, QUY TẮC — Toán 3 (Kết nối tri thức):
 * tên thành phần phép tính (thừa số, tích, số bị chia…) và các khái niệm hình học, đo lường.
 * Lấy từ trường `kn` của từng bài trong data/toan-3.js; gắn k: 1 khi gộp vào ngân hàng câu.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const SUBJ = node ? require('./toan-3.js').SUBJECT : (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'toan');
  const KN = {};
  if (SUBJ) for (const l of SUBJ.lessons) KN[l.id] = l.kn || [];
  const api = { KN };
  if (node) module.exports = api;
  else if (SUBJ) SUBJ.lessons.forEach((l) => { (KN[l.id] || []).forEach((q) => l.questions.push({ ...q, k: 1 })); });
})(typeof window !== 'undefined' ? window : globalThis);
