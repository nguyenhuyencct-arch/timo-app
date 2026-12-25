/*
 * Điểm Vika: thưởng chăm học, phạt nhẹ khi bấm bừa. Chỉ có phần tính toán, không đụng tới giao diện.
 * Không liên quan tới điểm 10 hay sao của bài. Mức điểm chỉnh ở RULES và LEVELS.
 */
(function (root) {
  'use strict';
  const RULES = {
    right: 2,        // đúng một câu luyện tập
    redo: 1,         // sai rồi làm đúng câu khác cùng ý
    clear: 5,        // ôn xong một ý từng sai (trong phần Ôn câu sai)
    learn: 10,       // học xong một bài lần đầu
    star3: 20,       // đạt 3 sao một bài lần đầu
    testX: 2,        // bài kiểm tra 20 câu: điểm 10 × 2
    examX: 3,        // đề định kì: điểm trắc nghiệm × 3
    daily: 10,       // đủ số câu trong ngày
    dailyGoal: 10,   // số câu mỗi ngày để được thưởng và giữ chuỗi
    rushMs: 3000,    // trả lời nhanh hơn mức này mà sai thì coi là bấm bừa
    rushRun: 3,      // số câu bấm bừa liên tiếp thì bị phạt
    rushFine: 5,
    rushWait: 10,    // số giây phải nghỉ
    readMs: 4000,    // thời gian đọc tối thiểu trung bình mỗi mục để nhận điểm học bài
    gameMin: 10,     // số phút chơi trò chơi mỗi ngày (mở khi đủ dailyGoal câu)
    gamePts: 10,     // điểm tối đa mỗi ngày từ trò chơi
    gamePairs: 3, gameLight: 1, gameSudoku4: 3, gameSudoku6: 5,
  };
  const LEVELS = [[0, 'Tập Sự', '🌱'], [200, 'Chăm Chỉ', '🐝'], [600, 'Vững Vàng', '🌳'], [1500, 'Giỏi Giang', '🎖️'], [3000, 'Xuất Sắc', '🏆'], [6000, 'Siêu Sao', '🌟']];

  // Ngày dạng số thứ tự (theo giờ trên máy), tuần bắt đầu từ thứ Hai
  const dayNo = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  const weekNo = (day) => Math.floor((day + 3) / 7);

  const fresh = () => ({ total: 0, top: 0, once: {}, day: null, streak: { n: 0, last: 0, best: 0, rest: 0 } });
  /** Chuẩn hoá dữ liệu đã lưu và sang ngày mới nếu cần. */
  function open(saved, today) {
    const f = fresh(), s = { ...f, ...(saved || {}) };
    s.once = { ...s.once }; s.streak = { ...f.streak, ...s.streak };
    s.day = s.day && s.day.d === today ? { ...s.day, plays: { ...s.day.plays }, clears: { ...s.day.clears } } : { d: today, n: 0, pts: 0, plays: {}, clears: {} };
    return s;
  }
  function add(s, n) {
    const before = levelOf(s).i, old = s.total;
    s.total = Math.max(0, s.total + n); s.top = Math.max(s.top, s.total);
    s.day.pts += s.total - old;
    return { n: s.total - old, up: levelOf(s).i > before ? levelOf(s) : null };
  }
  /** Cấp tính theo mức cao nhất từng đạt, nên bị phạt không tụt cấp. */
  function levelOf(s) {
    let i = 0; while (i + 1 < LEVELS.length && s.top >= LEVELS[i + 1][0]) i++;
    const next = LEVELS[i + 1] || null, from = LEVELS[i][0];
    return { i, name: LEVELS[i][1], icon: LEVELS[i][2], next: next && { at: next[0], name: next[1], left: next[0] - s.top }, pct: next ? Math.floor((100 * (s.top - from)) / (next[0] - from)) : 100 };
  }
  /** Bắt đầu một lượt làm bài: lần 1 trong ngày đủ điểm, lần 2 nửa điểm, từ lần 3 không có điểm. */
  function play(s, key) { const k = (s.day.plays[key] || 0) + 1; s.day.plays[key] = k; return k === 1 ? 1 : k === 2 ? 0.5 : 0; }
  const scaled = (n, rate) => Math.ceil(n * rate);
  /** Thưởng chỉ một lần cho mỗi mã (học xong bài, đạt 3 sao). */
  function once(s, key, n) { if (s.once[key]) return 0; s.once[key] = 1; return n; }
  /** Xoá một ý khỏi danh sách câu sai: mỗi ý chỉ thưởng một lần mỗi ngày. */
  function clear(s, key) { if (s.day.clears[key]) return 0; s.day.clears[key] = 1; return RULES.clear; }

  /** Trò chơi: điểm có trần mỗi ngày; thời gian chơi trừ dần trong ngày. */
  function game(s, n) { const g = Math.min(n, RULES.gamePts - (s.day.gp || 0)); s.day.gp = (s.day.gp || 0) + g; return g; }
  const gameLeft = (s) => Math.max(0, RULES.gameMin * 60000 - (s.day.gm || 0));
  function gameSpend(s, ms) { s.day.gm = (s.day.gm || 0) + ms; }

  /** Những ngày nghỉ xen giữa có được bỏ qua không: mỗi tuần được nghỉ 1 ngày. Trả về tuần đã dùng ngày nghỉ, hoặc null nếu đứt chuỗi. */
  function bridge(st, today) {
    let rest = st.rest;
    if (today - st.last > 3) return null;
    for (let d = st.last + 1; d < today; d++) { if (weekNo(d) === rest) return null; rest = weekNo(d); }
    return rest;
  }
  /** Đếm số câu đã trả lời trong ngày; đủ chỉ tiêu thì tính chuỗi. Trả về điểm thưởng của ngày (0 nếu chưa tới). */
  function answered(s, n) {
    const before = s.day.n; s.day.n += n;
    if (before >= RULES.dailyGoal || s.day.n < RULES.dailyGoal) return 0;
    const st = s.streak;
    if (st.last === s.day.d) return 0;
    const rest = st.n && s.day.d > st.last ? bridge(st, s.day.d) : null;
    if (rest === null) st.n = 1; else { st.n++; st.rest = rest; }
    st.last = s.day.d; st.best = Math.max(st.best, st.n);
    return RULES.daily;
  }
  /** Chuỗi đang hiển thị: 0 nếu đã đứt. */
  const streakNow = (s) => (s.streak.n && (s.day.d <= s.streak.last || bridge(s.streak, s.day.d) !== null) ? s.streak.n : 0);

  const api = { RULES, LEVELS, dayNo, weekNo, open, add, levelOf, play, scaled, once, clear, game, gameLeft, gameSpend, answered, streakNow };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ONTAP_POINTS = api;
})(typeof window !== 'undefined' ? window : globalThis);
