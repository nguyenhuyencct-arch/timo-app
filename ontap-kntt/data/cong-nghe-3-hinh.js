/*
 * Câu hỏi "chỉ vào bộ phận trên hình" — sinh từ mô hình thiết bị trong js/figures.js.
 * Ba kiểu cho mỗi bộ phận:
 *   - hình chỉ vào (dấu ?) → chọn TÊN bộ phận
 *   - hình chỉ vào → chọn TÁC DỤNG của bộ phận
 *   - cho tên → bé CHẠM vào đúng bộ phận trên hình (t: 'tap')
 */
(function (root) {
  'use strict';
  const { DEV } = typeof module !== 'undefined' && module.exports ? require('../js/figures.js') : root.ONTAP_DEV;
  const LESSON_OF = { lamp: 'cn3-b2', fan: 'cn3-b3', radio: 'cn3-b4', remote: 'cn3-b5' };
  const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

  function partQuestions(id) {
    const d = DEV[id], out = [];
    d.parts.forEach((p, i) => {
      const others = d.parts.filter((_, j) => j !== i);
      const rot = others.slice(i % others.length).concat(others.slice(0, i % others.length));
      const names = rot.map((x) => x.n).concat(d.extra || []).slice(0, 3);
      const fns = rot.map((x) => x.fn).slice(0, 3);
      while (fns.length < 3) fns.push(['Làm mát căn phòng', 'Chiếu sáng khi học bài', 'Bảo quản thực phẩm'][fns.length]);
      out.push({ c: p.c, t: 'mcq', fig: `${id}@${i}`, q: `Bộ phận của ${d.name} được chỉ bằng dấu <b>?</b> là gì?`, o: [p.n].concat(names), e: `Đó là <b>${lower(p.n)}</b>: ${lower(p.fn)}.` });
      out.push({ c: p.c, t: 'mcq', fig: `${id}@${i}`, q: `Bộ phận của ${d.name} được chỉ bằng dấu <b>?</b> có tác dụng gì?`, o: [p.fn].concat(fns), e: `Bộ phận được chỉ là <b>${lower(p.n)}</b>: ${lower(p.fn)}.` });
      out.push({ c: p.c, t: 'tap', dev: id, part: i, q: `Chạm vào <b>${lower(p.n)}</b> của ${d.name} trên hình.`, e: `${p.n}: ${lower(p.fn)}.` });
    });
    return out;
  }
  const HINH = {};
  for (const id of Object.keys(LESSON_OF)) HINH[LESSON_OF[id]] = partQuestions(id);

  const api = { HINH };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'congnghe');
    if (sub) sub.lessons.forEach((l) => { (HINH[l.id] || []).forEach((q) => l.questions.push(q)); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
