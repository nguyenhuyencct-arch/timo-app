// Kiểm tra luật các trò chơi: node ontap-kntt/tests/games.test.js
const assert = require('assert');
const G = require('../js/games.js'), P = require('../js/points.js');
const { SUBJECT } = require('../data/tieng-anh-3.js');

const en = SUBJECT.lessons.flatMap((l) => l.vocab).filter((v) => v[2]).map((v) => [v[0], v[2]]);
assert.ok(en.length >= 40, 'đủ từ có hình');
for (const src of [en, G.mathPairs()]) for (let k = 0; k < 300; k++) {
  const p = G.pickPairs(src, 6), faces = p.flat();
  assert.strictEqual(p.length, 6); assert.strictEqual(new Set(faces).size, 12, 'mỗi thẻ chỉ có một bạn');
  const d = G.deckOf(p); assert.strictEqual(d.length, 12); for (let i = 0; i < 6; i++) assert.strictEqual(d.filter((c) => c.p === i).length, 2);
}
for (const [q, a] of G.mathPairs()) { const [x, op, y] = q.split(' '); assert.strictEqual(op === '×' ? x * y : x / y, +a, q); }

for (let lv = 1; lv <= 30; lv++) { const { g, on } = G.lightCells(lv); assert.strictEqual(new Set(on).size, on.length); assert.ok(on.length < g * g && on.every((i) => i >= 0 && i < g * g)); }

for (const [n, holes, times] of [[4, 8, 200], [6, 18, 100]]) for (let k = 0; k < times; k++) {
  const s = G.sudoku(n);
  assert.ok(G.solved(n, s.sol)); assert.strictEqual(G.solve(n, s.puz.slice(), 2), 1, 'đúng một lời giải');
  assert.ok(s.puz.every((v, i) => !v || v === s.sol[i])); assert.ok(s.puz.filter((v) => !v).length >= holes - 2);
  for (let b = 0; b < n; b++) assert.strictEqual(new Set(s.sol.filter((_, i) => G.boxOf(n, i) === b)).size, n);
}
assert.strictEqual(G.clashes(4, [1, 1, ...Array(14).fill(0)]).size, 2); assert.ok(!G.solved(4, Array(16).fill(0)));

// Trần điểm và thời gian mỗi ngày
let s = P.open(null, 100); assert.strictEqual(P.game(s, 5), 5); assert.strictEqual(P.game(s, 3), 3); assert.strictEqual(P.game(s, 3), 2); assert.strictEqual(P.game(s, 3), 0);
P.gameSpend(s, 9 * 60000); assert.strictEqual(P.gameLeft(s), 60000); P.gameSpend(s, 90000); assert.strictEqual(P.gameLeft(s), 0);
s = P.open(JSON.parse(JSON.stringify(s)), 101); assert.strictEqual(P.gameLeft(s), 600000); assert.strictEqual(P.game(s, 3), 3);
console.log('OK Trò chơi: lật thẻ, ô sáng, sudoku một lời giải, giới hạn mỗi ngày');
