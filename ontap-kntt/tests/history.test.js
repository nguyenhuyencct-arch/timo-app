// Kiểm tra lịch sử làm đề: node ontap-kntt/tests/history.test.js
const assert = require('assert');
const H = require('../js/history.js');
const r = (de, total, graded = true, mcq = total) => ({ de, mcq, essay: 0, total, graded, at: 0 });
let l = H.add(undefined, r(1, 7)); l = H.add(l, r(2, 5)); l = H.add(l, r(1, 8));
assert.deepStrictEqual(H.attempts(l, 1).map((x) => [x.n, x.total]), [[1, 7], [2, 8]]);
let s = H.summary(l, 1); assert.deepStrictEqual([s.times, s.last.total, s.best, s.state], [2, 8, 8, 'did']);
assert.strictEqual(H.summary(l, 3).state, '');
s = H.summary(H.add(H.add(l, r(1, 10)), r(1, 6)), 1); assert.deepStrictEqual([s.times, s.last.total, s.best, s.state], [4, 6, 10, 'full']);
// Bản ghi cũ chưa đánh số
assert.deepStrictEqual(H.attempts([r(1, 9), r(0, 3), r(1, 4)], 1).map((x) => [x.n, x.total]), [[1, 4], [2, 9]]);
assert.strictEqual(H.add([r(1, 9), r(1, 4)], r(1, 5))[0].n, 3);
// Danh sách dài: vẫn đúng số lần, không mất điểm cao nhất
l = H.add([], r(1, 10)); for (let i = 0; i < 100; i++) l = H.add(l, r(1, 5));
assert.ok(l.length <= H.KEEP + 6); s = H.summary(l, 1); assert.deepStrictEqual([s.times, s.best, s.state], [101, 10, 'full']);
assert.strictEqual(H.compare(null, r(1, 5)), null);
assert.deepStrictEqual(H.compare(r(1, 7), r(1, 8)), { whole: true, from: 7, to: 8, diff: 1 });
assert.deepStrictEqual(H.compare(r(1, 9, true, 7.5), r(1, 7, false, 7)), { whole: false, from: 7.5, to: 7, diff: -0.5 });
console.log('OK Lịch sử làm đề: đánh số lần, gần nhất, cao nhất, đạt tối đa');
