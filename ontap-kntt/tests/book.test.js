// Kiểm tra phần Luyện như sách: node ontap-kntt/tests/book.test.js
const assert = require('assert');
const { BOOK } = require('../data/tieng-viet-3-sach.js');
const { SUBJECT } = require('../data/tieng-viet-3.js');
const B = require('../js/book.js');
let n = 0;
for (const [lid, secs] of Object.entries(BOOK)) {
  assert.ok(SUBJECT.lessons.some((l) => l.id === lid), lid + ': không có bài này');
  const ids = new Set();
  for (const sec of secs) for (const s of sec.steps) {
    const tag = `${lid} ${sec.id}.${s.id}`; n++;
    assert.ok(!ids.has(tag), tag + ': trùng mã'); ids.add(tag);
    assert.ok(['one', 'many', 'sort', 'order'].includes(s.t) && s.q && s.e, tag + ': thiếu loại, câu hỏi hoặc giải thích');
    const texts = s.o.map((x) => (Array.isArray(x) ? x[0] : x));
    assert.ok(texts.length >= 3 && new Set(texts).size === texts.length, tag + ': lựa chọn thiếu hoặc trùng');
    if (s.t === 'many') assert.ok(s.o.some((x) => x[1]) && s.o.some((x) => !x[1]), tag + ': cần cả ý đúng và ý sai');
    if (s.t === 'sort') { assert.ok(s.cols.every((_, j) => s.o.some((x) => x[1] === j)), tag + ': có cột trống'); if (s.pic) assert.ok(s.o.every((x) => x[2]), tag + ': thiếu tên hình'); }
    assert.strictEqual(!!s.say, !!s.au, tag + ': cần đủ câu đọc và file đọc');
    if (s.say) { assert.strictEqual(s.say, s.o[0], tag + ': câu đọc phải khớp đáp án'); assert.ok(require('fs').existsSync(require('path').join(__dirname, '..', s.au)), tag + ': thiếu file ' + s.au); }
    assert.ok(!B.ready(s, B.blank(s)) && !B.right(s, B.blank(s)), tag + ': chưa làm mà đã tính');
    assert.ok(B.ready(s, B.keyOf(s)) && B.right(s, B.keyOf(s)), tag + ': đáp án không được chấm đúng');
  }
}
console.log(`OK Luyện như sách: ${Object.keys(BOOK).length} bài, ${n} hoạt động`);
