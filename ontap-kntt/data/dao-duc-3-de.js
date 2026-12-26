/*
 * ĐỀ KIỂM TRA ĐỊNH KÌ — Đạo đức 3 (Kết nối tri thức).
 * Phạm vi mỗi đề theo phân phối chương trình thường gặp (trường có thể khác, sửa ở `lessons`).
 * Trắc nghiệm (app chấm) + tự luận (bố mẹ chấm theo gợi ý `g`).
 */
(function (root) {
  'use strict';
  const FORMAT = { mcq: 20, mcqPoint: 0.5, minutes: 35, fixed: 5 }; // toàn trắc nghiệm, app chấm; câu tự luận (ESSAYS) còn lưu nhưng không đưa vào đề
  const B = (...n) => n.map((x) => 'dd3-b' + x);

  const EXAMS = [
    { id: 'gk1', name: 'Giữa học kì I', lessons: B(1, 2, 3) },
    { id: 'ck1', name: 'Cuối học kì I', lessons: B(1, 2, 3, 4, 5) },
    { id: 'gk2', name: 'Giữa học kì II', lessons: B(6, 7, 8) },
    { id: 'ck2', name: 'Cuối học kì II', lessons: B(6, 7, 8, 9, 10) },
  ];

  const ESSAYS = {
    'dd3-b1': [
      { q: 'Nêu Quốc hiệu, mô tả Quốc kì và cho biết tên bài Quốc ca Việt Nam.', g: 'Quốc hiệu: Cộng hoà xã hội chủ nghĩa Việt Nam (0,25 điểm). Quốc kì: lá cờ đỏ, ở giữa có ngôi sao vàng năm cánh (0,25 điểm). Quốc ca: bài "Tiến quân ca" (0,25 điểm) của nhạc sĩ Văn Cao (0,25 điểm).' },
      { q: 'Khi chào cờ và hát Quốc ca, em cần làm gì? Vì sao?', g: 'Trang phục gọn gàng, đứng nghiêm trang, mắt nhìn Quốc kì, hát to rõ, không cười đùa (0,5 điểm). Để thể hiện tình yêu Tổ quốc, niềm tự hào dân tộc (0,5 điểm).' },
    ],
    'dd3-b2': [
      { q: 'Kể 2 cảnh đẹp của đất nước và 2 vẻ đẹp của con người Việt Nam.', g: 'Cảnh đẹp: Vịnh Hạ Long, Phong Nha – Kẻ Bàng, Sa Pa, Phú Quốc… (0,5 điểm). Con người: yêu nước, cần cù, nhân ái, hiếu học, tôn sư trọng đạo… (0,5 điểm).' },
      { q: 'Kể 3 việc em có thể làm để thể hiện tình yêu Tổ quốc.', g: 'Ví dụ: chăm học, bảo vệ môi trường, tìm hiểu lịch sử, biết ơn người có công, giữ gìn của công, nghiêm trang khi chào cờ. <br><i>Đúng 3 việc: 1 điểm.</i>' },
    ],
    'dd3-b3': [
      { q: 'Kể 3 việc làm thể hiện sự quan tâm hàng xóm láng giềng.', g: 'Ví dụ: lễ phép chào hỏi, hỏi thăm khi ốm, giúp xách đồ, trông em giúp, sang chúc Tết. <br><i>Đúng 3 việc: 1 điểm.</i>' },
      { q: 'Bác hàng xóm bị ốm, các bạn lại chơi ồn ào trước cửa nhà bác. Em sẽ làm gì? Vì sao?', g: 'Khuyên các bạn ra chỗ khác chơi, giữ yên lặng (0,5 điểm). Để bác được nghỉ ngơi, mau khoẻ — đó là quan tâm hàng xóm (0,5 điểm).' },
    ],
    'dd3-b4': [
      { q: 'Nêu 2 biểu hiện của ham học hỏi và 1 lợi ích của ham học hỏi.', g: 'Biểu hiện: mạnh dạn hỏi khi chưa hiểu, ham đọc sách, thích tìm hiểu xung quanh… (0,5 điểm). Lợi ích: mở mang hiểu biết, học tập tiến bộ (0,5 điểm).' },
      { q: 'Kể ngắn về tấm gương ham học Nguyễn Hiền.', g: 'Nhà nghèo phải nghỉ học, cậu đứng ngoài lớp nghe giảng nhờ, mượn vở bạn, làm bài trên lá chuối (0,5 điểm). Cậu đỗ Trạng nguyên năm 13 tuổi (0,5 điểm).' },
    ],
    'dd3-b5': [
      { q: 'Vì sao phải giữ lời hứa? Để giữ được lời hứa em cần làm gì?', g: 'Giữ lời hứa giúp được mọi người tin tưởng, quý mến (0,5 điểm). Chỉ hứa điều mình làm được và cố gắng thực hiện (0,5 điểm).' },
      { q: 'Em đã hẹn bạn cùng ôn bài nhưng hôm đó nhà có việc bận. Em sẽ làm gì?', g: 'Báo trước cho bạn biết (0,5 điểm), giải thích lí do, xin lỗi và hẹn lại hôm khác (0,5 điểm).' },
    ],
    'dd3-b6': [
      { q: 'Nêu các bước để hoàn thành tốt một nhiệm vụ.', g: 'Xác định nhiệm vụ (0,25 điểm) → Lập kế hoạch (0,25 điểm) → Thực hiện theo kế hoạch (0,25 điểm) → Đánh giá kết quả (0,25 điểm).' },
      { q: 'Tích cực hoàn thành nhiệm vụ mang lại lợi ích gì? Nếu không tích cực thì sao?', g: 'Lợi ích: tiến bộ, tự tin, được tin tưởng, yêu mến (0,5 điểm). Không tích cực: rụt rè, bỏ lỡ cơ hội rèn luyện, ảnh hưởng tập thể (0,5 điểm).' },
    ],
    'dd3-b7': [
      { q: 'Nêu 2 điểm mạnh và 1 điểm yếu của em. Em sẽ làm gì để khắc phục điểm yếu đó?', g: 'Nêu đúng 2 điểm mạnh, 1 điểm yếu phù hợp (0,5 điểm). Nêu cách khắc phục hợp lí, ví dụ nhút nhát → mạnh dạn phát biểu (0,5 điểm).' },
      { q: 'Kể 2 cách giúp em khám phá bản thân. Vì sao cần biết điểm mạnh, điểm yếu của mình?', g: 'Ví dụ: tự viết ra điểm mạnh, điểm yếu; hỏi ý kiến bố mẹ, thầy cô, bạn bè; tham gia hoạt động tập thể (0,5 điểm). Để phát huy điểm mạnh, khắc phục điểm yếu, ngày càng tiến bộ (0,5 điểm).' },
    ],
    'dd3-b8': [
      { q: 'Nêu các bước xử lí khi em bất hoà với bạn.', g: 'Bình tĩnh; tìm hiểu nguyên nhân (0,5 điểm). Nói chuyện, lắng nghe; nếu có lỗi thì xin lỗi; vui vẻ làm hoà (0,5 điểm).' },
      { q: 'Em lỡ làm rách vở của bạn, bạn rất giận. Em sẽ làm gì?', g: 'Thành thật xin lỗi bạn (0,5 điểm), đền bạn quyển vở mới hoặc giúp bạn chép lại bài, vui vẻ làm hoà (0,5 điểm).' },
    ],
    'dd3-b9': [
      { q: 'Kể 3 quy tắc an toàn khi đi bộ.', g: 'Ví dụ: đi trên vỉa hè hoặc sát lề phải; sang đường ở vạch kẻ cho người đi bộ, theo đèn tín hiệu; dùng cầu vượt, hầm đi bộ; sang đường cùng người lớn; không dàn hàng ngang. <br><i>Đúng 3 ý: 1 điểm.</i>' },
      { q: 'Các bạn rủ em thả diều ngay cạnh đường quốc lộ. Em sẽ làm gì? Vì sao?', g: 'Từ chối, khuyên các bạn ra bãi đất trống xa đường (0,5 điểm). Vì chơi gần đường có thể bị xe va phải, rất nguy hiểm (0,5 điểm).' },
    ],
    'dd3-b10': [
      { q: 'Nêu ý nghĩa của đèn đỏ, đèn vàng, đèn xanh.', g: 'Đèn đỏ: dừng lại (0,25 điểm). Đèn vàng: chuẩn bị dừng, đi chậm (0,25 điểm). Đèn xanh: được đi (0,5 điểm).' },
      { q: 'Em cần làm gì để an toàn khi ngồi trên xe máy, ô tô và khi đi thuyền?', g: 'Xe máy: đội mũ bảo hiểm (0,25 điểm). Ô tô: thắt dây an toàn, không thò đầu tay ra ngoài (0,5 điểm). Thuyền: mặc áo phao, ngồi yên (0,25 điểm).' },
    ],
  };

  const api = { FORMAT, EXAMS, ESSAYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'daoduc');
    if (sub) { sub.exams = EXAMS; sub.examFormat = FORMAT; sub.lessons.forEach((l) => { l.essays = ESSAYS[l.id] || []; }); }
  }
})(typeof window !== 'undefined' ? window : globalThis);
