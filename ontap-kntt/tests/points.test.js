// Kiểm tra cách tính điểm Vika: node ontap-kntt/tests/points.test.js
const assert = require('assert');
const P = require('../js/points.js');
const R = P.RULES;
const MON = P.dayNo(new Date(2026, 11, 21)); // thứ Hai
const save = (s) => JSON.parse(JSON.stringify(s));
const run = (s, days) => { for (const d of days) { s = P.open(save(s), d); P.answered(s, R.dailyGoal); } return s; };

assert.strictEqual(P.weekNo(MON), P.weekNo(MON + 6)); assert.notStrictEqual(P.weekNo(MON), P.weekNo(MON - 1));

// Buổi học mẫu: học xong 1 bài, đúng 8/10 câu, sửa được 2 câu sai → 38 điểm
let s = P.open(null, MON), sum = 0;
const give = (n) => { sum += P.add(s, n).n; };
give(P.once(s, 'learn:a', R.learn));
const rate = P.play(s, 'a');
for (let i = 0; i < 8; i++) { give(P.scaled(R.right, rate)); give(P.answered(s, 1)); }
for (let i = 0; i < 2; i++) { give(P.answered(s, 1)); give(P.scaled(R.redo, rate)); give(P.answered(s, 1)); }
assert.strictEqual(sum, 38); assert.strictEqual(s.total, 38); assert.strictEqual(s.day.pts, 38);

// Thưởng một lần
assert.strictEqual(P.once(s, 'learn:a', R.learn), 0);
assert.strictEqual(P.clear(s, 'x'), 5); assert.strictEqual(P.clear(s, 'x'), 0);
// Làm lại cùng bài: nửa điểm rồi 0; bài khác vẫn đủ; hôm sau tính lại
assert.strictEqual(P.play(s, 'a'), 0.5); assert.strictEqual(P.play(s, 'a'), 0); assert.strictEqual(P.play(s, 'b'), 1);
assert.strictEqual(P.play(P.open(save(s), MON + 1), 'a'), 1);
assert.strictEqual(P.scaled(2, 0.5), 1); assert.strictEqual(P.scaled(1, 0.5), 1); assert.strictEqual(P.scaled(2, 0), 0);

// Không xuống dưới 0, phạt không tụt cấp
let z = P.open(null, MON); P.add(z, 3); assert.strictEqual(P.add(z, -5).n, -3); assert.strictEqual(z.total, 0);
const up = P.add(z, 200); assert.strictEqual(up.up.name, 'Chăm Chỉ'); P.add(z, -5);
assert.strictEqual(P.levelOf(z).name, 'Chăm Chỉ'); assert.strictEqual(P.add(z, 5).up, null);
P.add(z, 99999); assert.strictEqual(P.levelOf(z).next, null); assert.strictEqual(P.levelOf(z).pct, 100);

// Chuỗi ngày
assert.strictEqual(run(P.open(null, MON), [MON, MON + 1, MON + 2]).streak.n, 3);
let t = run(P.open(null, MON), [MON, MON + 2]); assert.strictEqual(t.streak.n, 2, 'nghỉ 1 ngày trong tuần vẫn giữ');
assert.strictEqual(run(t, [MON + 4]).streak.n, 1, 'nghỉ ngày thứ hai trong cùng tuần thì đứt');
assert.strictEqual(run(P.open(null, MON), [MON, MON + 3]).streak.n, 1, 'nghỉ 2 ngày liền trong tuần thì đứt');
assert.strictEqual(run(P.open(null, MON), [MON + 5, MON + 8]).streak.n, 2, 'nghỉ Chủ nhật và thứ Hai là hai tuần khác nhau');
assert.strictEqual(P.streakNow(P.open(save(t), MON + 3)), 2); assert.strictEqual(P.streakNow(P.open(save(t), MON + 4)), 0);
assert.strictEqual(P.streakNow(P.open(save(t), MON + 9)), 0);
// Thưởng ngày chỉ một lần, chưa đủ câu thì chưa có
let d = P.open(null, MON); assert.strictEqual(P.answered(d, 9), 0); assert.strictEqual(P.streakNow(d), 0);
assert.strictEqual(P.answered(d, 1), 10); assert.strictEqual(P.answered(d, 20), 0); assert.strictEqual(d.streak.n, 1);
// Dữ liệu thiếu trường vẫn mở được
assert.strictEqual(P.open({ total: 5 }, MON).day.n, 0);
console.log('OK Điểm Vika: thưởng, phạt, làm lại, lên cấp, chuỗi ngày');
