/*
 * Lịch sử làm đề định kì: đánh số từng lần làm của mỗi đề. Danh sách lưu mới nhất trước.
 * Mỗi lần: { de (0 = ngẫu nhiên), n (lần thứ mấy), mcq, essay, total, graded, at }. Bản ghi cũ chưa có n thì đếm theo thứ tự.
 */
(function (root) {
  'use strict';
  const KEEP = 60, FULL = 10;
  /** Các lần làm một đề, cũ nhất trước, có đủ số lần. */
  function attempts(list, de) {
    let n = 0;
    return (list || []).filter((x) => x.de === de).reverse().map((x) => ({ ...x, n: (n = Math.max(n + 1, x.n || 0)) }));
  }
  /** Thêm một lần làm; danh sách quá dài thì bỏ lần cũ nhưng giữ lần điểm cao nhất của mỗi đề. */
  function add(list, rec) {
    const old = attempts(list, rec.de), all = [{ ...rec, n: old.length ? old[old.length - 1].n + 1 : 1 }, ...(list || [])];
    const best = {}; all.forEach((x) => { if (!best[x.de] || x.total > best[x.de].total) best[x.de] = x; });
    return all.filter((x, i) => i < KEEP || best[x.de] === x);
  }
  /** Tóm tắt một đề: số lần, lần gần nhất, điểm cao nhất, trạng thái '' | 'did' | 'full'. */
  function summary(list, de) {
    const a = attempts(list, de); if (!a.length) return { times: 0, state: '' };
    const best = Math.max(...a.map((x) => x.total)), last = a[a.length - 1];
    return { times: last.n, last, best, state: best >= FULL ? 'full' : 'did' };
  }
  /** So với lần trước. Một trong hai lần chưa chấm tự luận thì chỉ so phần trắc nghiệm cho công bằng. */
  function compare(prev, cur) {
    if (!prev) return null;
    const whole = prev.graded && cur.graded, k = whole ? 'total' : 'mcq';
    return { whole, from: prev[k], to: cur[k], diff: cur[k] - prev[k] };
  }
  const api = { KEEP, FULL, attempts, add, summary, compare };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ONTAP_HISTORY = api;
})(typeof window !== 'undefined' ? window : globalThis);
