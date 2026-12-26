/*
 * ĐỀ KIỂM TRA ĐỊNH KÌ — Tin học 3 (Kết nối tri thức).
 * Phạm vi mỗi đề theo phân phối chương trình thường gặp (trường có thể khác, sửa ở `lessons`).
 * Cấu trúc giống data/cong-nghe-3-de.js: trắc nghiệm (app chấm) + tự luận (bố mẹ chấm theo gợi ý `g`).
 */
(function (root) {
  'use strict';
  const FORMAT = { mcq: 20, mcqPoint: 0.5, minutes: 35, fixed: 5 }; // toàn trắc nghiệm, app chấm; câu tự luận (ESSAYS) còn lưu nhưng không đưa vào đề
  const B = (...n) => n.map((x) => 'th3-b' + x);

  const EXAMS = [
    { id: 'gk1', name: 'Giữa học kì I', lessons: B(1, 2, 3, 4, 5) },
    { id: 'ck1', name: 'Cuối học kì I', lessons: B(1, 2, 3, 4, 5, 6, 7, 8, 9) },
    { id: 'gk2', name: 'Giữa học kì II', lessons: B(10, 11, 12, 13) },
    { id: 'ck2', name: 'Cuối học kì II', lessons: B(10, 11, 12, 13, 14, 15, 16) },
  ];

  const ESSAYS = {
    'th3-b1': [
      { q: 'Kể tên ba dạng thông tin thường gặp. Cho mỗi dạng một ví dụ.', g: 'Dạng chữ (tên trường, chữ trên biển), dạng hình ảnh (bức tranh, tấm ảnh), dạng âm thanh (tiếng chim hót, tiếng chuông). <br><i>Nêu đúng 3 dạng: 0,5 điểm; ví dụ đúng: 0,5 điểm.</i>' },
      { q: '"Thấy trời mưa, Khoa đưa áo mưa cho mẹ." Hãy chỉ ra thông tin và quyết định trong tình huống này.', g: 'Thông tin: trời mưa, mẹ chuẩn bị đi làm (0,5 điểm). Quyết định: Khoa đưa áo mưa cho mẹ (0,5 điểm).' },
    ],
    'th3-b2': [
      { q: 'Bộ phận nào của con người xử lí thông tin? Khi hát theo video, tai và mắt làm nhiệm vụ gì?', g: 'Bộ não xử lí thông tin (0,5 điểm). Tai nghe tiếng nhạc, mắt theo dõi lời bài hát (0,5 điểm).' },
      { q: 'Kể tên 2 thiết bị trong gia đình tiếp nhận thông tin để quyết định hành động. Nêu ví dụ cho một thiết bị.', g: 'Ví dụ: ti vi, quạt có điều khiển, bếp từ, máy giặt, điều hoà (0,5 điểm). Ví dụ: bấm số 3 trên điều khiển → ti vi chuyển sang kênh 3 (0,5 điểm).' },
    ],
    'th3-b3': [
      { q: 'Kể tên 4 bộ phận cơ bản của máy tính để bàn và nêu tác dụng của màn hình.', g: 'Màn hình, thân máy, bàn phím, chuột (mỗi tên 0,125 điểm = 0,5 điểm). Màn hình hiển thị kết quả làm việc của máy tính (0,5 điểm).' },
      { q: 'Em sẽ làm gì khi phát hiện dây điện của máy tính bị hở hoặc có mùi khét? Vì sao?', g: 'Không tự xử lí, báo ngay thầy cô hoặc người lớn (0,5 điểm). Vì có thể bị điện giật, cháy nổ (0,5 điểm).' },
    ],
    'th3-b4': [
      { q: 'Nêu các bước tắt máy tính đúng cách.', g: 'Đóng các phần mềm đang mở → nháy Start → Power → Shut down → tắt màn hình. <br><i>Đúng thứ tự các bước: 1 điểm; thiếu bước trừ 0,25 điểm.</i>' },
      { q: 'Nêu 2 điều cần nhớ về tư thế ngồi khi dùng máy tính.', g: 'Lưng thẳng, vai thả lỏng; mắt cách màn hình 50–80 cm, ngang tầm màn hình; tay ngang bàn phím; hai chân đặt trên sàn; nghỉ sau khoảng 30 phút. <br><i>Mỗi ý đúng: 0,5 điểm.</i>' },
      { q: 'Kể tên các thao tác với chuột. Muốn di chuyển một biểu tượng, em dùng thao tác nào?', g: 'Di chuyển chuột, nháy chuột, nháy nút phải chuột, nháy đúp chuột, kéo thả chuột (0,5 điểm). Di chuyển biểu tượng: kéo thả chuột (0,5 điểm).' },
    ],
    'th3-b5': [
      { q: 'Kể tên các hàng phím trong khu vực chính của bàn phím.', g: 'Hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới, hàng phím chứa dấu cách. <br><i>Đúng 5 hàng: 1 điểm; mỗi hàng thiếu trừ 0,25 điểm.</i>' },
      { q: 'Khi bắt đầu gõ, em đặt hai ngón trỏ và hai ngón cái ở đâu? Gõ xong, các ngón tay đặt về đâu?', g: 'Hai ngón trỏ ở phím F và J (0,25 điểm), hai ngón cái ở phím cách (0,25 điểm). Gõ xong đưa về vị trí xuất phát trên hàng phím cơ sở (0,5 điểm).' },
    ],
    'th3-b6': [
      { q: 'Kể 2 việc Internet có thể giúp em.', g: 'Xem tin tức, dự báo thời tiết; xem phim hoạt hình, ca nhạc; tra cứu thông tin học tập; liên lạc với người thân ở xa. <br><i>Mỗi ý đúng: 0,5 điểm.</i>' },
      { q: 'Vì sao khi dùng Internet các em cần bố mẹ, thầy cô cho phép và hướng dẫn?', g: 'Vì có thông tin không chính xác, khó hiểu (0,5 điểm), có nội dung xấu, bạo lực không phù hợp lứa tuổi (0,5 điểm).' },
    ],
    'th3-b7': [
      { q: 'Sắp xếp đồ vật hợp lí có lợi ích gì? Nêu một ví dụ ở nhà em.', g: 'Giúp quản lí dễ dàng, tìm kiếm nhanh hơn (0,5 điểm). Ví dụ: tủ quần áo chia ngăn quần, ngăn áo; góc học tập chia sách, vở, truyện (0,5 điểm).' },
      { q: 'Sắp xếp các số từ 1 đến 10 thành hai nhóm, mỗi nhóm có điểm chung. Nêu điểm chung của mỗi nhóm.', g: 'Ví dụ: số lẻ 1, 3, 5, 7, 9 và số chẵn 2, 4, 6, 8, 10 (0,5 điểm). Nêu đúng điểm chung (0,5 điểm). Chấp nhận cách chia hợp lí khác.' },
    ],
    'th3-b8': [
      { q: 'Tệp, thư mục, ổ đĩa là gì?', g: 'Tệp: thông tin được lưu trong máy tính, có tên và biểu tượng. Thư mục: chứa tệp và thư mục con. Ổ đĩa: nơi chứa thư mục và tệp, còn gọi là thư mục gốc. <br><i>Mỗi khái niệm đúng: 0,25–0,5 điểm (tối đa 1 điểm).</i>' },
      { q: 'Vẽ sơ đồ hình cây sắp xếp sách trên giá thành 3 nhóm: Sách giáo khoa, Truyện, Vở viết.', g: 'Gốc "Giá sách" (0,25 điểm), 3 nhánh đúng tên (0,5 điểm), mỗi nhánh có ít nhất 1 ví dụ (0,25 điểm).' },
    ],
    'th3-b9': [
      { q: 'Nêu các bước tạo một thư mục mới tên "Hoc tap" trong ổ đĩa D:.', g: 'Mở cửa sổ tệp và thư mục, chọn ổ D: → Home → New Folder → gõ tên "Hoc tap" → nhấn Enter. <br><i>Mỗi bước đúng: 0,25 điểm.</i>' },
      { q: 'Muốn đổi tên và xoá một thư mục, em dùng những lệnh nào?', g: 'Đổi tên: chọn thư mục → Home → Rename → gõ tên mới → Enter (0,5 điểm). Xoá: chọn thư mục → Home → Delete hoặc phím Delete (0,5 điểm).' },
    ],
    'th3-b10': [
      { q: 'Kể 2 cách trao đổi thông tin trong máy tính với người khác.', g: 'Qua thiết bị nhớ: USB, thẻ nhớ (0,5 điểm). Qua Internet: thư điện tử… (0,5 điểm).' },
      { q: 'Nêu 2 việc em cần làm để bảo vệ thông tin cá nhân và gia đình khi dùng máy tính.', g: 'Không cung cấp tên, địa chỉ cho người lạ; không gửi, nhận tệp từ người lạ; bảo vệ mật khẩu. <br><i>Mỗi ý đúng: 0,5 điểm.</i>' },
      { q: 'Vì sao không nên chia sẻ địa chỉ nhà, số điện thoại của bố mẹ lên Internet?', g: 'Kẻ xấu có thể dùng thông tin để đe doạ, bắt nạt, lừa đảo, mạo danh (1 điểm).' },
    ],
    'th3-b11': [
      { q: 'Nêu cách thêm một trang chiếu mới và cách thêm hình ảnh vào trang chiếu.', g: 'Thêm trang: New Slide hoặc Ctrl + M (0,5 điểm). Thêm hình: Insert → Pictures, chọn ảnh (0,5 điểm).' },
      { q: 'Muốn trình chiếu toàn màn hình và lưu bài trình chiếu, em làm thế nào?', g: 'Trình chiếu: nhấn F5 hoặc nút Slide Show (0,5 điểm). Lưu: File → Save, chọn thư mục, gõ tên tệp, nhấn Save (0,5 điểm).' },
    ],
    'th3-b12': [
      { q: 'Vòng đời của bướm gồm mấy giai đoạn? Kể tên theo thứ tự.', g: '4 giai đoạn (0,25 điểm): trứng → sâu bướm → nhộng → bướm (0,75 điểm).' },
      { q: 'Kim tinh, Mộc tinh, Thuỷ tinh mỗi hành tinh có đặc điểm gì nổi bật?', g: 'Kim tinh: sáng nhất, nóng nhất. Mộc tinh: lớn nhất. Thuỷ tinh: gần Mặt Trời nhất. <br><i>Mỗi ý đúng: khoảng 0,25–0,5 điểm (tối đa 1 điểm).</i>' },
    ],
    'th3-b13': [
      { q: 'Phần mềm Basic Mouse Skills có mấy mức luyện tập? Kể tên các thao tác được luyện.', g: '5 mức (0,25 điểm): di chuyển chuột, nháy chuột, nháy đúp chuột, nháy nút phải chuột, kéo thả chuột (0,75 điểm).' },
      { q: 'Nêu cách cầm chuột đúng.', g: 'Úp bàn tay phải lên chuột, cổ tay thẳng (0,25 điểm); ngón trỏ ở nút trái, ngón giữa ở nút phải (0,5 điểm); các ngón còn lại giữ hai bên thân chuột (0,25 điểm).' },
    ],
    'th3-b14': [
      { q: 'Chia việc "đánh răng" thành các việc nhỏ hơn theo thứ tự.', g: 'Ví dụ: lấy bàn chải, kem, cốc → cho kem vào bàn chải → chải răng cửa, răng hàm trái, răng hàm phải → súc miệng → rửa bàn chải. <br><i>Đúng thứ tự, hợp lí: 1 điểm.</i>' },
      { q: 'Vì sao nên chia một việc thành những việc nhỏ hơn? Cho ví dụ.', g: 'Giúp dễ hiểu, dễ thực hiện, dễ phân công (0,5 điểm). Ví dụ: trực nhật lớp chia thành quét lớp, lau bảng, đổ rác (0,5 điểm).' },
    ],
    'th3-b15': [
      { q: 'Viết 2 câu theo cách nói "Nếu … thì …" về việc em làm hằng ngày.', g: 'Ví dụ: Nếu trời mưa thì em mang áo mưa; Nếu đèn giao thông màu đỏ thì em dừng lại. <br><i>Mỗi câu đúng cấu trúc, hợp lí: 0,5 điểm.</i>' },
      { q: 'Khi có cháy em gọi số nào? Khi cần cấp cứu gọi số nào?', g: 'Báo cháy: 114 (0,5 điểm). Cấp cứu: 115 (0,5 điểm).' },
    ],
    'th3-b16': [
      { q: 'Kể các việc nhỏ để xây dựng bài trình chiếu. Việc nào làm trên máy tính?', g: 'Lên ý tưởng → chuẩn bị nội dung → tạo bài trình chiếu → hoàn thành sản phẩm (0,5 điểm). Tạo bài trình chiếu và hoàn thành sản phẩm làm trên máy tính (0,5 điểm).' },
      { q: 'Nêu các bước tạo bài trình chiếu giới thiệu cảnh đẹp quê hương em trên máy tính.', g: 'Khởi động phần mềm → tạo các trang chiếu → chèn hình (Insert → Pictures) → trình chiếu (F5) và lưu (File → Save). <br><i>Mỗi bước đúng: 0,25 điểm.</i>' },
    ],
  };

  const api = { FORMAT, EXAMS, ESSAYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tinhoc');
    if (sub) { sub.exams = EXAMS; sub.examFormat = FORMAT; sub.lessons.forEach((l) => { l.essays = ESSAYS[l.id] || []; }); }
  }
})(typeof window !== 'undefined' ? window : globalThis);
