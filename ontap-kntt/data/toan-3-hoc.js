/*
 * Phần HỌC BÀI của Toán 3 (Kết nối tri thức): lấy từ định nghĩa bài trong data/toan-3.js.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const SUBJ = node ? require('./toan-3.js').SUBJECT : (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'toan');
  const LEARN = {};
  if (SUBJ) for (const l of SUBJ.lessons) LEARN[l.id] = l.learn;
  const api = { LEARN };
  if (node) module.exports = api;
  else if (SUBJ) SUBJ.lessons.forEach((l) => { l.learn = LEARN[l.id] || []; });
})(typeof window !== 'undefined' ? window : globalThis);
