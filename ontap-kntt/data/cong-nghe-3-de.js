/*
 * ĐỀ KIỂM TRA ĐỊNH KÌ — Công nghệ 3 (Kết nối tri thức).
 * Phạm vi mỗi đề theo phân phối chương trình thường gặp (trường có thể khác, sửa ở `lessons`).
 * Cấu trúc: Phần I trắc nghiệm (app tự chấm) + Phần II tự luận (bố mẹ chấm theo gợi ý).
 * Câu tự luận do SaoÔn soạn dựa trên kiến thức từng bài; `g` là gợi ý đáp án và cách cho điểm.
 */
(function (root) {
  'use strict';
  const FORMAT = { mcq: 20, mcqPoint: 0.5, minutes: 35, fixed: 5 }; // toàn trắc nghiệm, app chấm; câu tự luận (ESSAYS) còn lưu nhưng không đưa vào đề
  const B = (...n) => n.map((x) => 'cn3-b' + x);

  const EXAMS = [
    { id: 'gk1', name: 'Giữa học kì I', lessons: B(1, 2, 3) },
    { id: 'ck1', name: 'Cuối học kì I', lessons: B(1, 2, 3, 4, 5, 6) },
    { id: 'gk2', name: 'Giữa học kì II', lessons: B(7, 8) },
    { id: 'ck2', name: 'Cuối học kì II', lessons: B(7, 8, 9, 10) },
  ];

  const ESSAYS = {
    'cn3-b1': [
      { q: 'Kể tên 2 đối tượng tự nhiên và 2 sản phẩm công nghệ mà em biết.', g: 'Đối tượng tự nhiên: cây xanh, Mặt Trời, Mặt Trăng, núi, sông, đất… Sản phẩm công nghệ: đèn học, quạt điện, ti vi, tủ lạnh, xe máy, chiếc nón… <br><i>Mỗi tên đúng: 0,25 điểm.</i>' },
      { q: 'Vì sao phải giữ gìn sản phẩm công nghệ trong gia đình? Nêu 2 cách giữ gìn.', g: 'Vì đồ dùng do bố mẹ mua, nếu không giữ gìn sẽ nhanh hỏng (0,5 điểm). Cách giữ gìn: dùng nhẹ nhàng, cẩn thận; thường xuyên lau chùi; cất gọn hoặc ngắt điện khi không dùng; không nô đùa, chơi thể thao trong nhà. <br><i>Mỗi cách đúng: 0,25 điểm.</i>' },
      { q: 'Nêu tác dụng của: ti vi, tủ lạnh, quạt điện, bóng đèn điện.', g: 'Ti vi: giải trí. Tủ lạnh: bảo quản thực phẩm. Quạt điện: làm mát. Bóng đèn điện: chiếu sáng. <br><i>Mỗi ý đúng: 0,25 điểm.</i>' },
    ],
    'cn3-b2': [
      { q: 'Nêu các bước sử dụng đèn học.', g: '1. Đặt đèn ở vị trí phù hợp. 2. Bật đèn. 3. Điều chỉnh độ cao và hướng chiếu sáng. 4. Tắt đèn khi không sử dụng. <br><i>Mỗi bước đúng thứ tự: 0,25 điểm.</i>' },
      { q: 'Vì sao không được sờ tay vào bóng đèn đang sáng và không đặt đèn học trên mặt bàn ướt?', g: 'Bóng đèn đang sáng rất nóng, sờ vào sẽ bị bỏng (0,5 điểm). Nước dẫn điện, đặt đèn trên bàn ướt dễ bị điện giật (0,5 điểm).' },
      { q: 'Kể tên 4 bộ phận chính của đèn học.', g: 'Bóng đèn, chụp đèn, thân đèn, đế đèn, công tắc, dây nguồn. <br><i>Mỗi bộ phận đúng: 0,25 điểm (tối đa 1 điểm).</i>' },
    ],
    'cn3-b3': [
      { q: 'Nêu các bước sử dụng quạt điện.', g: '1. Đặt quạt trên bề mặt bằng phẳng, chắc chắn. 2. Bật quạt và chọn tốc độ quay. 3. Điều chỉnh hướng gió. 4. Tắt quạt khi không sử dụng. <br><i>Mỗi bước đúng thứ tự: 0,25 điểm.</i>' },
      { q: 'Kể 2 việc không được làm khi sử dụng quạt điện và giải thích vì sao.', g: 'Không cho ngón tay vào lồng quạt đang quay (cánh quạt kẹp tay); không ngồi sát quạt (tóc bị cuốn vào cánh quạt); không đặt quạt chênh vênh (quạt đổ vào người); không tắt quạt bằng cách giật dây nguồn (mất an toàn điện). <br><i>Mỗi việc kèm lí do đúng: 0,5 điểm.</i>' },
      { q: 'Nêu tác dụng của: cánh quạt, lồng quạt, tuốc năng, đế quạt.', g: 'Cánh quạt: tạo ra gió. Lồng quạt: bảo vệ cánh quạt, an toàn cho người dùng. Tuốc năng: thay đổi hướng gió. Đế quạt: giữ quạt đứng vững. <br><i>Mỗi ý đúng: 0,25 điểm.</i>' },
    ],
    'cn3-b4': [
      { q: 'Đài phát thanh và máy thu thanh có quan hệ với nhau như thế nào?', g: 'Đài phát thanh sản xuất các chương trình phát thanh và phát tín hiệu qua ăng ten (0,5 điểm). Máy thu thanh thu nhận tín hiệu qua ăng ten và phát ra loa (0,5 điểm).' },
      { q: 'Nêu các bước sử dụng máy thu thanh.', g: '1. Bật công tắc nguồn. 2. Điều chỉnh âm lượng. 3. Chọn kênh phát thanh. 4. Tắt nguồn khi không sử dụng. <br><i>Mỗi bước đúng: 0,25 điểm.</i>' },
    ],
    'cn3-b5': [
      { q: 'Nêu 2 việc em cần làm để xem ti vi đúng cách.', g: 'Ngồi chính diện với màn hình; giữ khoảng cách an toàn; ngồi đúng tư thế; không xem quá lâu; không xem khi buồn ngủ. <br><i>Mỗi ý đúng: 0,5 điểm.</i>' },
      { q: 'Chương trình truyền hình được sản xuất ở đâu? Máy thu hình nhận chương trình bằng cách nào?', g: 'Được sản xuất ở đài truyền hình (0,5 điểm). Máy thu hình nhận chương trình bằng ăng ten thu sóng (0,5 điểm).' },
    ],
    'cn3-b6': [
      { q: 'Khi bị bỏng, em cần làm gì?', g: 'Rửa vết bỏng bằng nước nguội sạch (0,5 điểm). Băng vết bỏng bằng bông, băng gạc; báo người lớn, nếu nặng gọi cấp cứu 115 (0,5 điểm).' },
      { q: 'Kể 2 tình huống trong gia đình có thể gây điện giật.', g: 'Chọc đồ vật vào ổ điện; chạm tay vào dây điện bị hở; không ngắt điện bình nóng lạnh khi tắm; đặt đồ dùng điện ở chỗ ướt… <br><i>Mỗi tình huống đúng: 0,5 điểm.</i>' },
      { q: 'Khi trong nhà có khói, cháy, em cần làm gì?', g: 'Báo ngay cho người lớn, gọi cứu hỏa 114 (0,5 điểm). Lấy khăn (ướt) che mũi miệng, cúi khom người di chuyển ra ngoài (0,5 điểm).' },
    ],
    'cn3-b7': [
      { q: 'Kể tên 2 vật liệu và 2 dụng cụ làm thủ công.', g: 'Vật liệu: giấy, bìa, đất nặn, dây buộc, keo, băng dính, que gỗ… Dụng cụ: kéo, thước, bút chì, bút màu, com pa… <br><i>Mỗi tên đúng: 0,25 điểm.</i>' },
      { q: 'Nêu các bước cắt, dán hình tròn.', g: '1. Vẽ đường tròn bằng com pa (0,25). 2. Cắt theo đường tròn bằng kéo (0,25). 3. Dán hình tròn bằng hồ dán (0,25). Đúng thứ tự cả 3 bước: thêm 0,25 điểm.' },
      { q: 'Khi sử dụng dụng cụ làm thủ công, em cần chú ý những gì để an toàn?', g: 'Chọn dụng cụ phù hợp với vật liệu; chọn dụng cụ vừa tay; tập trung khi sử dụng; cất gọn sau khi dùng. <br><i>Mỗi ý đúng: 0,25 điểm.</i>' },
    ],
    'cn3-b8': [
      { q: 'Kể tên 2 đồ dùng học tập và nêu tác dụng của chúng.', g: 'Ví dụ: bút chì – viết, vẽ; thước – kẻ; tẩy – xóa; hộp bút – đựng bút, thước; vở – ghi chép; ba lô – đựng đồ dùng học tập. <br><i>Mỗi đồ dùng kèm tác dụng đúng: 0,5 điểm.</i>' },
      { q: 'Thước kẻ tự làm cần đạt những yêu cầu gì?', g: 'Thước thẳng; đúng kích thước; chắc chắn; vạch chia số đều nhau. <br><i>Mỗi ý đúng: 0,25 điểm.</i>' },
    ],
    'cn3-b9': [
      { q: 'Biển cấm, biển báo nguy hiểm và biển chỉ dẫn có hình dạng, màu sắc như thế nào?', g: 'Biển cấm: hình tròn, viền đỏ. Biển báo nguy hiểm: hình tam giác, viền đỏ, nền vàng. Biển chỉ dẫn: hình vuông hoặc chữ nhật, màu xanh. <br><i>Đúng 1 loại: 0,25 điểm; 2 loại: 0,5 điểm; cả 3 loại: 1 điểm.</i>' },
      { q: 'Mô hình biển báo giao thông gồm những bộ phận nào? Em có thể dùng vật liệu gì làm đế biển báo?', g: 'Gồm biển báo, cột biển báo, đế biển báo (0,75 điểm). Đế có thể làm bằng đất nặn (0,25 điểm).' },
    ],
    'cn3-b10': [
      { q: 'Nêu các bước tính chi phí làm xe đồ chơi.', g: '1. Liệt kê tên, số lượng vật liệu, dụng cụ. 2. Tìm giá tiền từng thứ. 3. Tính tiền từng loại theo số lượng. 4. Tính tổng số tiền. <br><i>Mỗi bước đúng: 0,25 điểm.</i>' },
      { q: 'Kể 2 việc cần chú ý để chơi đồ chơi an toàn.', g: 'Không thả diều gần đường dây điện; không chơi dưới trời mưa, gần ao hồ; không thức khuya để chơi; không ném đồ chơi vào người khác. <br><i>Mỗi ý đúng: 0,5 điểm.</i>' },
      { q: 'Mua 3 tấm bìa, mỗi tấm 1 000 đồng và 2 ống hút, mỗi ống 1 000 đồng. Hỏi mua tất cả hết bao nhiêu tiền?', g: '3 × 1 000 = 3 000 (đồng); 2 × 1 000 = 2 000 (đồng) (0,5 điểm). Tổng: 3 000 + 2 000 = 5 000 (đồng) (0,5 điểm).' },
    ],
  };

  const api = { FORMAT, EXAMS, ESSAYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'congnghe');
    if (sub) { sub.exams = EXAMS; sub.examFormat = FORMAT; sub.lessons.forEach((l) => { l.essays = ESSAYS[l.id] || []; }); }
  }
})(typeof window !== 'undefined' ? window : globalThis);
