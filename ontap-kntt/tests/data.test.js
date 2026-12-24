// Kiểm tra ngân hàng câu hỏi: node ontap-kntt/tests/data.test.js
const assert = require('assert');
const { SUBJECT } = require('../data/cong-nghe-3.js');
const { FIG, DEV, figOf } = require('../js/figures.js');
const { HINH } = require('../data/cong-nghe-3-hinh.js');
const { LEARN } = require('../data/cong-nghe-3-hoc.js');
const { KN } = require('../data/cong-nghe-3-khainiem.js');
for (const l of SUBJECT.lessons) (KN[l.id] || []).forEach((q) => l.questions.push({ ...q, k: 1 }));
for (const l of SUBJECT.lessons) (HINH[l.id] || []).forEach((q) => l.questions.push(q));
assert.strictEqual(Object.values(HINH).flat().filter((q) => q.t === 'tap').length, 6 + 8 + 5 + 3, 'mỗi bộ phận có 1 câu chạm');
assert.ok(SUBJECT.lessons.every((l) => l.questions.filter((q) => q.k).length >= 4), 'mỗi bài cần ít nhất 4 câu khái niệm');
let n = 0;
assert.strictEqual(SUBJECT.lessons.length, 10, 'Công nghệ 3 có 10 bài');
const seen = new Set();
for (const l of SUBJECT.lessons) {
  assert.ok(l.summary.length >= 3, l.id + ': thiếu kiến thức cần nhớ');
  assert.ok(l.questions.length >= 12, l.id + ': ít nhất 12 câu');
  if (l.figure) assert.ok(FIG[l.figure], l.id + ': thiếu hình ' + l.figure);
  const secs = LEARN[l.id];
  assert.ok(secs && secs.length >= 3, l.id + ': phần học bài cần ít nhất 3 mục');
  for (const sc of secs) {
    assert.ok(sc.t && sc.html, l.id + ': mục học thiếu tên/nội dung');
    if (sc.fig) assert.ok(FIG[sc.fig], l.id + ': thiếu hình ' + sc.fig);
    if (sc.explore) assert.ok(DEV[sc.explore], l.id + ': thiếu thiết bị ' + sc.explore);
    assert.ok(sc.ask && l.questions.some((q) => q.c === sc.ask), l.id + ': mục "' + sc.t + '" có ask không khớp câu hỏi nào: ' + sc.ask);
  }
  const byC = {};
  for (const q of l.questions) {
    n++;
    const tag = `${l.id} "${q.q.slice(0, 40)}"`;
    assert.ok(q.c && q.q && q.e, tag + ': thiếu c/q/e');
    const id = q.q + '|' + (q.fig || '') + '|' + (q.part !== undefined ? q.part : '');
    assert.ok(!seen.has(id), tag + ': trùng đề'); seen.add(id);
    if (q.t === 'mcq') {
      assert.strictEqual(q.o.length, 4, tag + ': cần 4 lựa chọn');
      assert.strictEqual(new Set(q.o).size, 4, tag + ': lựa chọn trùng nhau');
    } else if (q.t === 'tap') {
      assert.ok(DEV[q.dev] && DEV[q.dev].parts[q.part], tag + ': câu chạm sai thiết bị/bộ phận');
    } else {
      assert.strictEqual(q.t, 'tf', tag + ': loại câu không hợp lệ');
      assert.strictEqual(typeof q.a, 'boolean', tag + ': câu đúng/sai thiếu a');
    }
    if (q.fig) assert.ok(figOf(q.fig), tag + ': thiếu hình ' + q.fig);
    byC[q.c] = (byC[q.c] || 0) + 1;
  }
  const multi = Object.values(byC).filter((x) => x >= 2).length;
  assert.ok(multi / Object.keys(byC).length >= 0.5, l.id + ': quá ít ý có câu hỏi thay thế');
}
console.log(`OK: ${SUBJECT.lessons.length} bài, ${n} câu hỏi`);

// Đề kiểm tra định kì
const { FORMAT, EXAMS, ESSAYS } = require('../data/cong-nghe-3-de.js');
for (const ex of EXAMS) {
  for (const id of ex.lessons) assert.ok(SUBJECT.lessons.some((l) => l.id === id), ex.id + ': không có bài ' + id);
  const pool = ex.lessons.reduce((a, id) => a + SUBJECT.lessons.find((l) => l.id === id).questions.length, 0);
  assert.ok(pool >= FORMAT.mcq * 3, ex.id + ': ngân hàng câu quá ít so với số câu của đề');
  assert.ok(ex.lessons.reduce((a, id) => a + (ESSAYS[id] || []).length, 0) >= FORMAT.essays * 2, ex.id + ': thiếu câu tự luận');
}
for (const [id, list] of Object.entries(ESSAYS)) for (const e of list) assert.ok(e.q && e.g, id + ': câu tự luận thiếu đề/gợi ý');
assert.strictEqual(FORMAT.mcq * FORMAT.mcqPoint + FORMAT.essays * FORMAT.essayPoint, 10, 'tổng điểm đề phải là 10');
console.log(`OK: ${EXAMS.length} đề định kì, ${Object.values(ESSAYS).flat().length} câu tự luận`);
