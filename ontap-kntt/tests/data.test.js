// Kiểm tra ngân hàng câu hỏi: node ontap-kntt/tests/data.test.js
const assert = require('assert');
const { SUBJECT } = require('../data/cong-nghe-3.js');
const { FIG } = require('../js/figures.js');
let n = 0;
assert.strictEqual(SUBJECT.lessons.length, 10, 'Công nghệ 3 có 10 bài');
const seen = new Set();
for (const l of SUBJECT.lessons) {
  assert.ok(l.summary.length >= 3, l.id + ': thiếu kiến thức cần nhớ');
  assert.ok(l.questions.length >= 12, l.id + ': ít nhất 12 câu');
  if (l.figure) assert.ok(FIG[l.figure], l.id + ': thiếu hình ' + l.figure);
  const byC = {};
  for (const q of l.questions) {
    n++;
    const tag = `${l.id} "${q.q.slice(0, 40)}"`;
    assert.ok(q.c && q.q && q.e, tag + ': thiếu c/q/e');
    assert.ok(!seen.has(q.q), tag + ': trùng đề'); seen.add(q.q);
    if (q.t === 'mcq') {
      assert.strictEqual(q.o.length, 4, tag + ': cần 4 lựa chọn');
      assert.strictEqual(new Set(q.o).size, 4, tag + ': lựa chọn trùng nhau');
    } else {
      assert.strictEqual(q.t, 'tf', tag + ': loại câu không hợp lệ');
      assert.strictEqual(typeof q.a, 'boolean', tag + ': câu đúng/sai thiếu a');
    }
    if (q.fig) assert.ok(FIG[q.fig], tag + ': thiếu hình ' + q.fig);
    byC[q.c] = (byC[q.c] || 0) + 1;
  }
  const multi = Object.values(byC).filter((x) => x >= 2).length;
  assert.ok(multi / Object.keys(byC).length >= 0.5, l.id + ': quá ít ý có câu hỏi thay thế');
}
console.log(`OK: ${SUBJECT.lessons.length} bài, ${n} câu hỏi`);
