/*
 * Ngân hàng câu hỏi ôn tập Tin học 3 — theo bộ sách Kết nối tri thức với cuộc sống.
 * Câu hỏi do SaoÔn tự soạn dựa trên kiến thức từng bài (không chép nguyên văn sách).
 * Cấu trúc giống data/cong-nghe-3.js.
 */
(function (root) {
  'use strict';
  const PARTS = [
    { id: 1, short: 'chủ đề 1', name: 'Chủ đề 1. Máy tính và em' },
    { id: 2, short: 'chủ đề 2', name: 'Chủ đề 2. Mạng máy tính và Internet' },
    { id: 3, short: 'chủ đề 3', name: 'Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin' },
    { id: 4, short: 'chủ đề 4', name: 'Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số' },
    { id: 5, short: 'chủ đề 5', name: 'Chủ đề 5. Ứng dụng tin học' },
    { id: 6, short: 'chủ đề 6', name: 'Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính' },
  ];

  const LESSONS = [
    // ================================================================ BÀI 1
    {
      id: 'th3-b1', part: 1, no: 1, title: 'Thông tin và quyết định',
      summary: [
        'Những điều em biết là <b>thông tin</b>. Từ thông tin thu được, sau khi suy nghĩ, em đưa ra <b>quyết định</b> của mình.',
        'Ví dụ: Tiếng chuông báo thức (thông tin) → Minh thức dậy, chuẩn bị đi học (quyết định).',
        '<b>Cần có thông tin để ra quyết định.</b> Khi thông tin thay đổi, quyết định cũng có thể thay đổi.',
        'Ba dạng thông tin thường gặp: <b>dạng chữ</b>, <b>dạng hình ảnh</b>, <b>dạng âm thanh</b>.',
      ],
      questions: [
        { c: 'tt-qd', t: 'mcq', q: 'Mẹ chuẩn bị đi làm. Thấy trời mưa, Khoa đưa áo mưa cho mẹ. Đâu là <b>quyết định</b>?', o: ['Khoa đưa áo mưa cho mẹ', 'Trời mưa', 'Mẹ chuẩn bị đi làm', 'Mẹ có áo mưa'], e: 'Thông tin: mẹ chuẩn bị đi làm, trời mưa. Từ thông tin đó, Khoa quyết định đưa áo mưa cho mẹ.' },
        { c: 'tt-qd', t: 'mcq', q: 'Minh thấy An cởi mở, dễ nói chuyện nên muốn kết bạn với An. Đâu là <b>thông tin</b>?', o: ['Minh thấy An cởi mở, dễ nói chuyện', 'Minh muốn kết bạn với An', 'Minh rủ An đi chơi', 'Minh không thích An'], e: '"An cởi mở, dễ nói chuyện" là điều Minh nhận thấy (thông tin). "Muốn kết bạn với An" là quyết định.' },
        { c: 'tt-qd', t: 'mcq', q: 'Đi học về, An xem trước bài hôm sau để đến lớp hiểu bài tốt hơn. Đâu là <b>quyết định</b>?', o: ['An xem trước bài hôm sau khi đi học về', 'Xem trước bài giúp hiểu bài tốt hơn', 'Ngày mai có tiết học', 'An đi học về'], e: 'Thông tin: xem trước bài giúp hiểu bài tốt hơn. Quyết định: An xem trước bài khi đi học về.' },
        { c: 'tt-qd', t: 'tf', q: 'Tiếng chuông báo thức buổi sáng là <b>thông tin</b> giúp Minh quyết định thức dậy.', a: true, e: 'Đúng. Tiếng chuông là thông tin; thức dậy, chuẩn bị đi học là quyết định.' },
        { c: 'tt-vaitro', t: 'mcq', q: 'Theo thời khoá biểu, hôm nay có tiết Giáo dục thể chất nên Minh mang giày thể thao. Minh dựa vào thông tin nào?', o: ['Thời khoá biểu có tiết Giáo dục thể chất', 'Trời hôm nay nắng', 'Bạn An mang giày thể thao', 'Mẹ mua giày mới'], e: 'Minh dựa vào thông tin trong thời khoá biểu để quyết định mang giày thể thao.' },
        { c: 'tt-vaitro', t: 'mcq', q: 'Vì sao nói thông tin quan trọng với việc ra quyết định?', o: ['Vì cần có thông tin mới ra được quyết định', 'Vì có thông tin thì không cần suy nghĩ', 'Vì quyết định không liên quan đến thông tin', 'Vì thông tin luôn là quyết định'], e: 'Cần phải có thông tin để ra quyết định. Từ thông tin, em suy nghĩ rồi mới quyết định.' },
        { c: 'tt-vaitro', t: 'tf', q: 'Ta có thể đưa ra quyết định đúng mà không cần biết thông tin gì.', a: false, e: 'Sai. Cần có thông tin để ra quyết định.' },
        { c: 'tt-doi', t: 'mcq', q: '"Nếu trời không mưa em sẽ đi đá bóng, nếu trời mưa em ở nhà đọc truyện." Câu này cho thấy điều gì?', o: ['Thông tin thay đổi thì quyết định có thể thay đổi', 'Quyết định không bao giờ thay đổi', 'Trời mưa không phải là thông tin', 'Đọc truyện là thông tin'], e: 'Thông tin về thời tiết thay đổi làm quyết định của em thay đổi.' },
        { c: 'tt-doi', t: 'tf', q: 'Khi thông tin thay đổi, quyết định của em có thể thay đổi theo.', a: true, e: 'Đúng.' },
        { c: 'tt-dang', t: 'mcq', q: 'Ba dạng thông tin thường gặp là gì?', o: ['Chữ, hình ảnh, âm thanh', 'Chữ, số, màu sắc', 'Hình ảnh, mùi, vị', 'Âm thanh, nhiệt độ, ánh sáng'], e: 'Ba dạng thông tin thường gặp: dạng chữ, dạng hình ảnh và dạng âm thanh.' },
        { c: 'tt-dang', t: 'mcq', q: 'Tiếng chim hót là thông tin dạng nào?', o: ['Dạng âm thanh', 'Dạng chữ', 'Dạng hình ảnh', 'Không phải thông tin'], e: 'Tiếng chim hót ta nghe được bằng tai, đó là thông tin dạng âm thanh.' },
        { c: 'tt-dang', t: 'mcq', q: 'Tấm biển ghi câu "Muốn biết thì hỏi, muốn giỏi thì học" cho em thông tin dạng nào?', o: ['Dạng chữ', 'Dạng âm thanh', 'Dạng hình ảnh', 'Dạng mùi'], e: 'Câu tục ngữ được viết bằng chữ nên là thông tin dạng chữ.' },
        { c: 'tt-dang', t: 'mcq', q: 'Bức tranh vẽ bên cạnh cổng trường là thông tin dạng nào?', o: ['Dạng hình ảnh', 'Dạng chữ', 'Dạng âm thanh', 'Dạng số'], e: 'Bức tranh ta nhìn thấy là thông tin dạng hình ảnh.' },
        { c: 'tt-dang', t: 'tf', q: 'Chữ ghi trên mỗi thùng rác giúp em bỏ rác đúng thùng. Đó là thông tin dạng chữ.', a: true, e: 'Đúng. Dòng chữ trên thùng rác là thông tin dạng chữ.' },
      ],
    },

    // ================================================================ BÀI 2
    {
      id: 'th3-b2', part: 1, no: 2, title: 'Xử lí thông tin',
      summary: [
        'Con người thu nhận thông tin bằng các giác quan: <b>mắt</b> nhìn, <b>tai</b> nghe…',
        '<b>Bộ não</b> là nơi xử lí thông tin, tạo ra quyết định, điều khiển suy nghĩ và hành động của con người.',
        'Có nhiều <b>thiết bị</b> cũng tiếp nhận thông tin để quyết định hành động: ti vi, máy giặt, điều hoà, quạt có điều khiển, bếp từ…',
        'Ví dụ: Bấm số 3 trên điều khiển → ti vi nhận thông tin "số 3" → bộ phận xử lí quyết định chuyển kênh → ti vi hiện kênh số 3.',
      ],
      questions: [
        { c: 'xl-nao', t: 'mcq', q: 'Bộ phận nào của con người làm nhiệm vụ <b>xử lí thông tin</b>?', o: ['Bộ não', 'Đôi tai', 'Đôi mắt', 'Chân tay'], e: 'Bộ não là nơi xử lí thông tin, tạo ra quyết định, điều khiển suy nghĩ và hành động.' },
        { c: 'xl-nao', t: 'tf', q: 'Đôi mắt là nơi xử lí thông tin và tạo ra quyết định.', a: false, e: 'Sai. Mắt chỉ thu nhận thông tin (nhìn). Bộ não mới xử lí thông tin.' },
        { c: 'xl-nao', t: 'mcq', q: 'Khi hát theo video, tai và mắt làm nhiệm vụ gì?', o: ['Thu nhận thông tin: tai nghe nhạc, mắt theo dõi lời', 'Xử lí thông tin thành câu hát', 'Điều khiển chân tay', 'Không làm gì cả'], e: 'Tai nghe tiếng nhạc, mắt theo dõi lời bài hát (thu nhận thông tin). Bộ não kết hợp chúng thành câu hát.' },
        { c: 'xl-nao', t: 'mcq', q: 'Khi hát theo video, <b>bộ não</b> làm nhiệm vụ gì?', o: ['Kết hợp lời và nhạc, chuyển thành câu hát', 'Nghe tiếng nhạc', 'Nhìn lời bài hát', 'Bật video'], e: 'Bộ não xử lí thông tin (lời và nhạc) và điều khiển em hát.' },
        { c: 'xl-ketqua', t: 'mcq', q: 'Dây diều bị chùng, diều không lên cao, người thả diều chạy ngược chiều gió. Đâu là <b>kết quả của việc xử lí thông tin</b>?', o: ['Chạy ngược chiều gió để dây diều căng ra', 'Dây diều bị chùng', 'Diều không lên cao', 'Trời có gió'], e: 'Thông tin thu nhận: dây chùng, diều không lên cao. Kết quả xử lí: quyết định chạy ngược chiều gió.' },
        { c: 'xl-ketqua', t: 'mcq', q: 'Bố kể cho Minh một câu chuyện hay, Minh quyết định kể lại cho An và Khoa. "Câu chuyện bố kể" là gì?', o: ['Thông tin bộ não tiếp nhận', 'Kết quả xử lí thông tin', 'Một thiết bị', 'Một quyết định'], e: 'Câu chuyện là thông tin bộ não tiếp nhận. "Kể lại cho bạn" là kết quả xử lí.' },
        { c: 'xl-ketqua', t: 'tf', q: 'Minh quyết định kể lại câu chuyện cho bạn. Đó là kết quả xử lí thông tin của bộ não.', a: true, e: 'Đúng.' },
        { c: 'xl-may', t: 'mcq', q: 'Em bấm phím số 3 trên điều khiển ti vi. Ti vi nhận được thông tin gì?', o: ['Số 3', 'Tắt ti vi', 'Tăng âm lượng', 'Không nhận gì'], e: 'Ti vi nhận thông tin "số 3", bộ phận xử lí quyết định chuyển sang kênh số 3.' },
        { c: 'xl-may', t: 'mcq', q: 'Nhấn nút dấu cộng (+) của bếp từ, bếp sẽ quyết định làm gì?', o: ['Tăng nhiệt độ của bếp', 'Tắt bếp', 'Giảm nhiệt độ', 'Hẹn giờ tắt'], e: 'Bếp nhận thông tin "tăng thêm", bộ phận xử lí quyết định tăng nhiệt độ.' },
        { c: 'xl-may', t: 'mcq', q: 'Minh chụp ảnh cánh đồng lúa bằng điện thoại. Thông tin điện thoại thu nhận thuộc dạng nào?', o: ['Dạng hình ảnh', 'Dạng chữ', 'Dạng âm thanh', 'Dạng số'], e: 'Điện thoại thu nhận hình ảnh; kết quả xử lí là bức ảnh cánh đồng lúa.' },
        { c: 'xl-may', t: 'mcq', q: 'Thiết bị nào dưới đây <b>tiếp nhận thông tin để quyết định hành động</b>?', o: ['Quạt có điều khiển từ xa', 'Cái ghế', 'Quyển sách', 'Cái bút chì'], e: 'Quạt nhận lệnh từ điều khiển (thông tin) rồi quyết định bật, tắt, đổi tốc độ.' },
        { c: 'xl-giong', t: 'mcq', q: 'Các thiết bị như ti vi, bếp từ, quạt có điều khiển giống nhau ở điểm nào?', o: ['Đều thu nhận và xử lí thông tin rồi quyết định hành động', 'Đều dùng để nấu ăn', 'Đều không cần điện', 'Đều dùng để chiếu sáng'], e: 'Điểm giống nhau: có khả năng thu nhận, xử lí thông tin rồi quyết định hành động.' },
        { c: 'xl-giong', t: 'tf', q: 'Ngoài con người, nhiều thiết bị cũng có thể tiếp nhận thông tin để quyết định hành động.', a: true, e: 'Đúng. Ví dụ ti vi, máy giặt, điều hoà, bếp từ.' },
      ],
    },

    // ================================================================ BÀI 3
    {
      id: 'th3-b3', part: 1, no: 3, title: 'Máy tính và em', figure: 'pc',
      summary: [
        'Máy tính để bàn có 4 bộ phận cơ bản: <b>màn hình, thân máy, bàn phím, chuột</b>.',
        'Màn hình: hiển thị kết quả làm việc. Thân máy (bộ xử lí): điều khiển mọi hoạt động. Bàn phím: nhập thông tin. Chuột: giúp điều khiển máy tính thuận lợi.',
        'Máy tính xách tay, máy tính bảng, điện thoại thông minh cũng có các bộ phận cơ bản như máy tính để bàn. <b>Màn hình cảm ứng</b> dùng để đưa thông tin vào (thay chuột và bàn phím).',
        'An toàn điện: không tự cắm, rút dây điện; thấy dây hở, ổ cắm lỏng, mùi khét phải <b>báo ngay người lớn</b>.',
      ],
      questions: [
        { c: 'pc-bophan', t: 'mcq', q: 'Các bộ phận cơ bản của máy tính để bàn là:', o: ['Màn hình, thân máy, bàn phím, chuột', 'Màn hình, máy in, bàn phím', 'Thân máy, loa, bàn phím', 'Màn hình, loa, máy in, chuột'], e: 'Máy tính để bàn có 4 bộ phận cơ bản: màn hình, thân máy, bàn phím và chuột.' },
        { c: 'pc-bophan', t: 'tf', q: 'Máy in là một trong các bộ phận cơ bản của máy tính để bàn.', a: false, e: 'Sai. Máy in là thiết bị gắn thêm. Bộ phận cơ bản là màn hình, thân máy, bàn phím, chuột.' },
        { c: 'pc-nhap', t: 'mcq', q: 'Bộ phận nào của máy tính dùng để <b>nhập thông tin</b> (gõ chữ)?', o: ['Bàn phím', 'Màn hình', 'Thân máy', 'Loa'], e: 'Bàn phím gửi thông tin vào máy tính khi ta gõ các phím.' },
        { c: 'pc-nhap', t: 'mcq', q: 'Bộ phận nào <b>điều khiển mọi hoạt động</b> của máy tính?', o: ['Bộ xử lí trong thân máy', 'Màn hình', 'Chuột', 'Bàn phím'], e: 'Bộ xử lí đặt trong thân máy điều khiển mọi hoạt động của máy tính.' },
        { c: 'pc-nhap', t: 'mcq', q: 'Bộ phận nào <b>hiển thị kết quả</b> làm việc của máy tính?', o: ['Màn hình', 'Bàn phím', 'Chuột', 'Thân máy'], e: 'Màn hình hiển thị kết quả làm việc của máy tính.' },
        { c: 'pc-loa', t: 'mcq', q: 'Máy tính nhà Minh có đủ bộ phận cơ bản nhưng không nghe được âm thanh. Cần lắp thêm gì?', o: ['Loa', 'Máy in', 'Chuột', 'Bàn phím'], e: 'Muốn nghe âm thanh, máy tính cần có loa (hoặc tai nghe).' },
        { c: 'pc-loai', t: 'mcq', q: 'Bộ phận nào của điện thoại thông minh làm chức năng của chuột và bàn phím?', o: ['Màn hình cảm ứng', 'Loa', 'Pin', 'Camera'], e: 'Màn hình cảm ứng vừa hiển thị vừa dùng để chạm, gõ, đưa thông tin vào.' },
        { c: 'pc-loai', t: 'mcq', q: 'Trong máy tính bảng, bộ phận nào <b>tiếp nhận thông tin vào</b>?', o: ['Màn hình cảm ứng', 'Thân máy', 'Loa', 'Vỏ máy'], e: 'Máy tính bảng dùng màn hình cảm ứng để đưa thông tin vào.' },
        { c: 'pc-loai', t: 'mcq', q: 'Máy tính xách tay khác máy tính để bàn ở điểm nào?', o: ['Màn hình, bàn phím gắn liền với thân máy và có vùng cảm ứng thay chuột', 'Không có màn hình', 'Không có bàn phím', 'Không cần điện'], e: 'Máy tính xách tay gọn: màn hình, bàn phím, vùng cảm ứng chuột gắn liền thân máy.' },
        { c: 'pc-loai', t: 'tf', q: 'Máy tính xách tay, máy tính bảng, điện thoại thông minh cũng có các bộ phận cơ bản như máy tính để bàn.', a: true, e: 'Đúng.' },
        { c: 'pc-dien', t: 'mcq', q: 'Trong phòng máy, em thấy dây chuột chưa cắm vào máy tính. Em sẽ làm gì?', o: ['Thông báo với thầy cô', 'Tự cắm lại', 'Lấy ra chơi', 'Kệ nó'], e: 'Không tự cắm, rút dây vì dễ nguy hiểm. Hãy báo thầy cô.' },
        { c: 'pc-dien', t: 'mcq', q: 'Đang dùng máy tính, Minh ngửi thấy mùi khét từ dây điện. Minh nên làm gì?', o: ['Chạy ra ngoài báo với người lớn', 'Tiếp tục làm việc', 'Mở cửa cho bớt mùi', 'Tự rút dây điện'], e: 'Có sự cố điện phải ra ngoài báo người lớn ngay, không tự rút dây.' },
        { c: 'pc-dien', t: 'tf', q: 'Em có thể tự cắm, rút dây điện của máy tính khi cần.', a: false, e: 'Sai. Dây nối với ổ điện rất nguy hiểm, có thể gây điện giật, cháy nổ.' },
        { c: 'pc-dien', t: 'tf', q: 'Thấy dây điện bị hở, ổ cắm lỏng, em phải báo ngay thầy cô hoặc người lớn.', a: true, e: 'Đúng.' },
        { c: 'pc-vesinh', t: 'mcq', q: 'Để vệ sinh bàn phím máy tính, em nên dùng gì?', o: ['Chổi phủi bụi hoặc khăn mềm khô', 'Khăn ướt sũng nước', 'Xô nước', 'Bình xịt nước'], e: 'Không dùng dụng cụ có nước vì sẽ làm hỏng bàn phím. Dùng chổi phủi bụi, khăn mềm.' },
      ],
    },

    // ================================================================ BÀI 4
    {
      id: 'th3-b4', part: 1, no: 4, title: 'Làm việc với máy tính', figure: 'mouse',
      summary: [
        'Tư thế ngồi đúng: lưng thẳng, vai thả lỏng; mắt ngang tầm màn hình và cách màn hình <b>50–80 cm</b>; tay ngang bàn phím; hai chân đặt trên sàn. Nghỉ sau khoảng <b>30 phút</b>.',
        'Chuột có <b>nút trái, nút phải, nút cuộn</b>. Cầm chuột bằng tay phải: ngón trỏ ở nút trái, ngón giữa ở nút phải, các ngón còn lại giữ hai bên.',
        'Thao tác với chuột: <b>di chuyển, nháy chuột, nháy nút phải, nháy đúp, kéo thả</b>.',
        'Tắt máy đúng: đóng các phần mềm → <b>Start → Power → Shut down</b> → tắt màn hình. Không ngắt điện khi máy đang chạy.',
      ],
      questions: [
        { c: 'tt-ngoi', t: 'mcq', q: 'Khi ngồi dùng máy tính, mắt nên cách màn hình khoảng bao nhiêu?', o: ['50–80 cm', '5–10 cm', '15–20 cm', '2–3 m'], e: 'Mắt ngang tầm màn hình và cách màn hình 50–80 cm.' },
        { c: 'tt-ngoi', t: 'mcq', q: 'Ngồi đúng tư thế khi dùng máy tính giúp em tránh những bệnh nào?', o: ['Vẹo cột sống và cận thị', 'Đau tai và đau chân', 'Sâu răng', 'Cảm cúm'], e: 'Ngồi sai tư thế dễ gây cong vẹo cột sống và cận thị.' },
        { c: 'tt-ngoi', t: 'mcq', q: 'Tư thế nào là <b>đúng</b> khi dùng máy tính?', o: ['Lưng thẳng, vai thả lỏng, tay ngang bàn phím, hai chân đặt trên sàn', 'Cúi sát màn hình', 'Nằm trên ghế', 'Ngồi co chân lên ghế, lưng cong'], e: 'Ngồi thẳng lưng, vai thả lỏng, tay ngang bàn phím, mắt cách màn hình 50–80 cm.' },
        { c: 'tt-ngoi', t: 'tf', q: 'Sau khoảng 30 phút dùng máy tính, em nên dừng lại nghỉ ngơi.', a: true, e: 'Đúng.' },
        { c: 'chuot-cam', t: 'mcq', q: 'Cầm chuột đúng cách: ngón trỏ đặt vào đâu?', o: ['Nút trái chuột', 'Nút phải chuột', 'Dây chuột', 'Mặt bàn'], e: 'Ngón trỏ đặt vào nút trái, ngón giữa đặt vào nút phải, các ngón còn lại giữ hai bên thân chuột.' },
        { c: 'chuot-cam', t: 'mcq', q: 'Cầm chuột đúng cách: ngón giữa đặt vào đâu?', o: ['Nút phải chuột', 'Nút trái chuột', 'Nút cuộn', 'Bên trái thân chuột'], e: 'Ngón giữa đặt vào nút phải chuột.' },
        { c: 'chuot-contro', t: 'tf', q: 'Khi di chuyển chuột trên bàn, con trỏ chuột trên màn hình cũng di chuyển theo.', a: true, e: 'Đúng. Điều khiển chuột là điều khiển con trỏ chuột trên màn hình.' },
        { c: 'chuot-thaotac', t: 'mcq', q: 'Muốn <b>di chuyển biểu tượng</b> sang chỗ khác trên màn hình, em dùng thao tác nào?', o: ['Kéo thả chuột', 'Nháy chuột', 'Nháy đúp chuột', 'Nháy nút phải chuột'], e: 'Nhấn giữ nút trái trên biểu tượng, di chuyển chuột rồi thả tay: đó là kéo thả.' },
        { c: 'chuot-thaotac', t: 'mcq', q: 'Muốn <b>khởi động</b> một phần mềm từ biểu tượng trên màn hình nền, em dùng thao tác nào?', o: ['Nháy đúp chuột', 'Nháy nút phải chuột', 'Kéo thả chuột', 'Lăn nút cuộn'], e: 'Nháy đúp chuột (nháy nhanh hai lần nút trái) vào biểu tượng để mở phần mềm.' },
        { c: 'chuot-thaotac', t: 'mcq', q: 'Nháy nút phải chuột vào một biểu tượng trên màn hình nền thì điều gì xảy ra?', o: ['Mở ra một bảng chọn', 'Máy tính tắt', 'Biểu tượng bị xoá ngay', 'Màn hình tối đen'], e: 'Nháy nút phải chuột sẽ mở ra bảng chọn. Nháy ra màn hình nền để đóng bảng chọn.' },
        { c: 'chuot-thaotac', t: 'mcq', q: 'Thao tác nào <b>không phải</b> là thao tác với chuột?', o: ['Gõ phím cách', 'Nháy đúp chuột', 'Kéo thả chuột', 'Nháy nút phải chuột'], e: 'Gõ phím cách là thao tác với bàn phím.' },
        { c: 'tat-may', t: 'mcq', q: 'Thao tác nào <b>đúng</b> khi tắt máy tính?', o: ['Đóng các phần mềm đang mở, chọn Start → Power → Shut down', 'Rút phích cắm điện', 'Nhấn công tắc trên thân máy', 'Tắt màn hình là xong'], e: 'Đóng phần mềm, chọn Start → Power → Shut down, rồi tắt màn hình.' },
        { c: 'tat-may', t: 'mcq', q: 'Khi tắt máy tính, sau khi nháy Start rồi Power, em nháy vào mục nào?', o: ['Shut down', 'Restart', 'Sleep', 'New Folder'], e: 'Shut down là tắt máy.' },
        { c: 'tat-may', t: 'tf', q: 'Được phép rút điện khi máy tính đang hoạt động.', a: false, e: 'Sai. Không ngắt điện khi máy tính đang hoạt động.' },
        { c: 'luuy-may', t: 'mcq', q: 'Việc nào em <b>không được</b> làm khi dùng máy tính?', o: ['Tự ý xoá các biểu tượng trên màn hình nền', 'Ngồi đúng tư thế', 'Đóng phần mềm trước khi tắt máy', 'Nghỉ sau 30 phút'], e: 'Không tự ý xoá biểu tượng; không di chuyển màn hình, thân máy khi máy đang chạy.' },
        { c: 'luuy-may', t: 'tf', q: 'Có thể di chuyển màn hình, thân máy khi máy tính để bàn đang hoạt động.', a: false, e: 'Sai. Không di chuyển màn hình, thân máy khi máy đang hoạt động.' },
      ],
    },

    // ================================================================ BÀI 5
    {
      id: 'th3-b5', part: 1, no: 5, title: 'Sử dụng bàn phím', figure: 'kb',
      summary: [
        'Khu vực chính của bàn phím có 5 hàng: <b>hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới, hàng phím chứa dấu cách</b>.',
        'Đặt tay ở <b>vị trí xuất phát trên hàng phím cơ sở</b>: hai ngón trỏ đặt lên hai phím có gờ <b>F</b> và <b>J</b>, hai ngón cái đặt trên phím cách.',
        'Mỗi ngón tay gõ đúng các phím mình phụ trách. Gõ xong, đưa ngón tay về vị trí xuất phát trên hàng phím cơ sở.',
        'Luyện gõ 10 ngón với phần mềm <b>Kiran’s Typing Tutor</b> (mục Typing Practice).',
      ],
      questions: [
        { c: 'kb-khuvuc', t: 'mcq', q: 'Khu vực chính của bàn phím gồm mấy hàng phím?', o: ['5 hàng', '3 hàng', '4 hàng', '7 hàng'], e: 'Hàng phím số, hàng phím trên, hàng phím cơ sở, hàng phím dưới, hàng phím chứa dấu cách.' },
        { c: 'kb-khuvuc', t: 'mcq', q: 'Hàng nào <b>không thuộc</b> khu vực chính của bàn phím?', o: ['Hàng phím màu', 'Hàng phím cơ sở', 'Hàng phím số', 'Hàng phím dưới'], e: 'Không có "hàng phím màu". 5 hàng: số, trên, cơ sở, dưới, chứa dấu cách.' },
        { c: 'kb-fj', t: 'mcq', q: 'Các phím F và J thuộc hàng phím nào?', o: ['Hàng phím cơ sở', 'Hàng phím trên', 'Hàng phím dưới', 'Hàng phím số'], e: 'F và J là hai phím có gờ trên hàng phím cơ sở.' },
        { c: 'kb-fj', t: 'mcq', q: 'Hai ngón trỏ đặt lên hai phím nào?', o: ['F và J', 'A và L', 'D và K', 'G và H'], e: 'Hai ngón trỏ đặt lên hai phím có gờ F và J.' },
        { c: 'kb-fj', t: 'mcq', q: 'Vì sao phím F và J có gờ nhỏ?', o: ['Để ngón trỏ dễ tìm đúng vị trí xuất phát mà không cần nhìn', 'Để trang trí cho đẹp', 'Vì phím bị hỏng', 'Để gõ chữ in hoa'], e: 'Gờ giúp hai ngón trỏ tìm đúng vị trí trên hàng phím cơ sở.' },
        { c: 'kb-fj', t: 'tf', q: 'Ngón trỏ tay phải đặt lên phím H khi ở vị trí xuất phát.', a: false, e: 'Sai. Ngón trỏ phải đặt lên phím J (có gờ).' },
        { c: 'kb-cai', t: 'mcq', q: 'Hai ngón cái đặt ở đâu khi ở vị trí xuất phát?', o: ['Trên phím cách', 'Trên phím F và J', 'Trên hàng phím số', 'Đặt ngoài bàn phím'], e: 'Hai ngón cái đặt trên phím cách (hàng phím chứa dấu cách).' },
        { c: 'kb-xuatphat', t: 'mcq', q: 'Khi gõ xong, các ngón tay phải đặt về hàng phím nào?', o: ['Hàng phím cơ sở', 'Hàng phím trên', 'Hàng phím dưới', 'Hàng phím số'], e: 'Gõ xong, đưa ngón tay về vị trí xuất phát trên hàng phím cơ sở.' },
        { c: 'kb-xuatphat', t: 'mcq', q: 'Vị trí xuất phát của các ngón tay khi gõ phím nằm ở đâu?', o: ['Hàng phím cơ sở', 'Hàng phím số', 'Hàng phím chứa dấu cách', 'Hàng phím trên'], e: 'Em đặt tay ở vị trí xuất phát trên hàng phím cơ sở.' },
        { c: 'kb-xuatphat', t: 'tf', q: 'Mỗi ngón tay chỉ gõ những phím mà ngón đó phụ trách.', a: true, e: 'Đúng. Mỗi ngón gõ đúng các phím phụ trách, gõ xong đưa về vị trí xuất phát.' },
        { c: 'kb-kiran', t: 'mcq', q: 'Phần mềm nào dùng để luyện gõ bàn phím trong bài?', o: ['Kiran’s Typing Tutor', 'Basic Mouse Skills', 'Kids Games Learning Science', 'Microsoft Word'], e: 'Kiran’s Typing Tutor giúp luyện gõ 10 ngón.' },
        { c: 'kb-kiran', t: 'mcq', q: 'Trong Kiran’s Typing Tutor, chọn mục nào để luyện gõ với các hàng phím?', o: ['Typing Practice', 'Typing Games', 'Shut down', 'New Folder'], e: 'Chọn Typing Practice rồi chọn hàng phím ở mục Course.' },
        { c: 'kb-kiran', t: 'tf', q: 'Luyện tập càng nhiều lần thì gõ càng chính xác và nhanh hơn.', a: true, e: 'Đúng. So sánh kết quả độ chính xác, số từ gõ trong một phút giữa các lần.' },
      ],
    },

    // ================================================================ BÀI 6
    {
      id: 'th3-b6', part: 2, no: 6, title: 'Khám phá thông tin trên Internet',
      summary: [
        'Truy cập <b>Internet</b>, em có thể xem tin tức, chương trình giải trí (phim hoạt hình, ca nhạc…), tra cứu thông tin, liên lạc với người thân ở xa.',
        'Internet là <b>kho thông tin khổng lồ</b>, đa dạng, phong phú và được <b>cập nhật thường xuyên</b>.',
        'Không phải thông tin nào trên Internet cũng phù hợp: có thông tin <b>không chính xác</b>, khó hiểu, thậm chí nội dung xấu, bạo lực.',
        'Vì vậy khi dùng Internet, em cần được <b>thầy cô hoặc bố mẹ cho phép và hướng dẫn</b>.',
      ],
      questions: [
        { c: 'net-xem', t: 'mcq', q: 'Em có thể xem những gì trên Internet?', o: ['Cả lịch thi đấu bóng đá, phim hoạt hình và video danh lam thắng cảnh', 'Chỉ xem được tin tức', 'Chỉ nghe được nhạc', 'Không xem được gì'], e: 'Thông tin trên Internet rất phong phú: tin tức, phim, ca nhạc, video du lịch…' },
        { c: 'net-xem', t: 'mcq', q: 'Internet <b>không</b> giúp được em việc nào dưới đây?', o: ['Quét nhà giúp mẹ', 'Xem lại bàn thắng đẹp của đội bóng', 'Tra cứu kỉ lục xoay ru-bích', 'Gọi hỏi thăm ông bà ở xa'], e: 'Quét nhà là việc em phải tự làm. Internet giúp tra cứu, giải trí, kết nối người thân.' },
        { c: 'net-xem', t: 'tf', q: 'Qua Internet, em có thể nói chuyện, hỏi thăm ông bà ở xa.', a: true, e: 'Đúng.' },
        { c: 'net-kho', t: 'mcq', q: 'Thông tin "cách quàng khăn đỏ" không có sẵn trong máy tính. An có thể tìm ở đâu?', o: ['Trên Internet', 'Trong thùng rác máy tính', 'Trong bàn phím', 'Không tìm được'], e: 'Internet là kho thông tin khổng lồ, được cập nhật thường xuyên.' },
        { c: 'net-kho', t: 'mcq', q: 'Ý nào <b>không phải</b> đặc điểm của thông tin trên Internet?', o: ['Luôn đáng tin cậy và chính xác', 'Được cập nhật thường xuyên', 'Đa dạng và phong phú', 'Có rất nhiều thông tin'], e: 'Không phải thông tin nào trên Internet cũng chính xác.' },
        { c: 'net-kho', t: 'mcq', q: 'Xem dự báo thời tiết trên Internet thấy thứ Hai có mưa dông. Lớp An nên tổ chức lễ kết nạp Đội ở đâu?', o: ['Trong lớp học', 'Ngoài sân trường', 'Trên mái nhà', 'Ngoài cánh đồng'], e: 'Dự báo có mưa dông nên tổ chức trong lớp. Thông tin giúp ra quyết định đúng.' },
        { c: 'net-kho', t: 'tf', q: 'Thông tin trên Internet được cập nhật thường xuyên.', a: true, e: 'Đúng.' },
        { c: 'net-phuhop', t: 'mcq', q: 'Trang thông tin nào <b>không phù hợp</b> với các em?', o: ['Trang có nội dung bạo lực', 'Trang về trò chơi dân gian', 'Trang về lịch sử, địa lí', 'Trang truyện cổ tích'], e: 'Nội dung bạo lực không phù hợp lứa tuổi, có thể gây hại.' },
        { c: 'net-phuhop', t: 'mcq', q: 'Khi dùng Internet, các em cần làm gì?', o: ['Được bố mẹ, thầy cô cho phép và hướng dẫn', 'Tự vào mọi trang web', 'Tin mọi thông tin đọc được', 'Dùng cả đêm'], e: 'Cần người lớn cho phép, hướng dẫn để chọn thông tin phù hợp.' },
        { c: 'net-phuhop', t: 'mcq', q: 'Minh tìm thông tin về động vật dưới nước nhưng thấy toàn nội dung khó hiểu. Minh nên làm gì?', o: ['Nhờ bố mẹ, thầy cô giúp tìm trang phù hợp', 'Tắt máy và bỏ bài tập', 'Tin luôn mọi thứ', 'Gửi thông tin cá nhân để hỏi người lạ'], e: 'Nhờ người lớn trợ giúp để tìm được trang thông tin phù hợp.' },
        { c: 'net-phuhop', t: 'tf', q: 'Mọi thông tin trên Internet đều phù hợp với học sinh lớp 3.', a: false, e: 'Sai. Có thông tin không chính xác, khó hiểu, thậm chí nội dung xấu.' },
        { c: 'net-phuhop', t: 'tf', q: 'Gặp nội dung đáng sợ trên mạng, em nên báo ngay với bố mẹ hoặc thầy cô.', a: true, e: 'Đúng. Người lớn sẽ giúp em xử lí.' },
      ],
    },

    // ================================================================ BÀI 7
    {
      id: 'th3-b7', part: 3, no: 7, title: 'Sắp xếp để dễ tìm',
      summary: [
        'Sắp xếp đồ vật <b>hợp lí</b> giúp quản lí dễ dàng và <b>tìm kiếm nhanh hơn</b>.',
        '<b>Sắp xếp</b> là phân loại đồ vật, dữ liệu vào các <b>nhóm</b> sao cho những thứ trong cùng nhóm có đặc điểm chung.',
        'Ví dụ: tủ quần áo chia ngăn quần, ngăn áo; trong ngăn áo lại chia chồng áo dài tay, áo cộc tay.',
        'Cửa hàng xếp hàng hoá theo từng nhóm để khách tìm nhanh. Muốn tìm đồ, em tìm theo đúng quy tắc đã sắp xếp.',
      ],
      questions: [
        { c: 'sx-loiich', t: 'mcq', q: 'Sắp xếp đồ vật hợp lí giúp chúng ta điều gì?', o: ['Quản lí dễ hơn và tìm kiếm nhanh hơn', 'Làm người khác khó tìm thấy', 'Đồ vật nhiều hơn', 'Không có ích gì'], e: 'Sắp xếp hợp lí giúp quản lí đồ vật dễ dàng hơn, tìm kiếm nhanh hơn.' },
        { c: 'sx-loiich', t: 'mcq', q: 'Chủ cửa hàng làm gì để khách tìm mặt hàng nhanh hơn?', o: ['Sắp xếp hàng theo từng nhóm hợp lí', 'Để lẫn lộn mọi thứ', 'Cất hết vào kho', 'Tắt đèn cửa hàng'], e: 'Hàng hoá được xếp theo từng nhóm giúp khách tìm nhanh.' },
        { c: 'sx-loiich', t: 'tf', q: 'Đồ dùng học tập xếp theo từng nhóm giúp An tìm cục tẩy nhanh hơn so với để lẫn lộn.', a: true, e: 'Đúng.' },
        { c: 'sx-nhom', t: 'mcq', q: 'Sắp xếp là gì?', o: ['Phân loại đồ vật, dữ liệu vào các nhóm có đặc điểm chung', 'Vứt bỏ bớt đồ vật', 'Mua thêm đồ vật mới', 'Đếm số đồ vật'], e: 'Sắp xếp là phân loại vào các nhóm sao cho mỗi nhóm có một số đặc điểm chung.' },
        { c: 'sx-nhom', t: 'mcq', q: 'Chia các số từ 1 đến 20 thành hai nhóm, mỗi nhóm 10 số có điểm chung. Cách nào đúng?', o: ['Nhóm số chẵn và nhóm số lẻ', 'Nhóm số 1 và nhóm các số còn lại', 'Chia ngẫu nhiên', 'Nhóm số 5 và nhóm số 10'], e: 'Số lẻ: 1, 3, 5…19; số chẵn: 2, 4, 6…20. Mỗi nhóm 10 số có điểm chung.' },
        { c: 'sx-nhom', t: 'mcq', q: 'Màn hình, chuột, nồi cơm điện, bàn phím, tủ lạnh. Thiết bị nào <b>không cùng nhóm</b> "thiết bị của máy tính"?', o: ['Nồi cơm điện', 'Màn hình', 'Chuột', 'Bàn phím'], e: 'Nồi cơm điện (và tủ lạnh) thuộc nhóm thiết bị trong gia đình.' },
        { c: 'sx-nhom', t: 'mcq', q: 'Muốn tìm nhanh chuột máy tính sau khi đã chia nhóm, em tìm ở nhóm nào?', o: ['Nhóm thiết bị của máy tính', 'Nhóm thiết bị trong gia đình', 'Nhóm đồ chơi', 'Tìm ở tất cả các nhóm'], e: 'Tìm theo quy tắc đã sắp xếp: chuột thuộc nhóm thiết bị của máy tính.' },
        { c: 'sx-nhom2', t: 'mcq', q: 'Con vật nào thuộc nhóm <b>sống dưới nước</b>?', o: ['Cá mập', 'Voi', 'Ngựa', 'Sư tử'], e: 'Cá mập, tôm, cá hề sống dưới nước. Voi, ngựa, sư tử sống trên cạn.' },
        { c: 'sx-nhom2', t: 'mcq', q: 'Trong nhóm "củ", loại nào <b>không phù hợp</b>?', o: ['Nhãn', 'Su hào', 'Cà rốt', 'Khoai tây'], e: 'Nhãn là quả. Su hào, cà rốt, khoai tây là củ.' },
        { c: 'sx-nhom2', t: 'mcq', q: 'Chia các con vật sống trên cạn thành "sống trong rừng" và "nuôi trong nhà". Con nào thuộc nhóm sống trong rừng?', o: ['Voi', 'Mèo', 'Chó', 'Ngựa'], e: 'Voi, sư tử sống trong rừng. Mèo, chó, ngựa là vật nuôi.' },
        { c: 'sx-chiatiep', t: 'mcq', q: 'Vì sao chia nhỏ thêm nhóm (trên cạn → trong rừng) giúp tìm thẻ con voi nhanh hơn?', o: ['Vì mỗi nhóm nhỏ ít thẻ hơn, các con vật có nhiều điểm chung hơn', 'Vì có nhiều hộp hơn nên vui hơn', 'Vì con voi to nhất', 'Không nhanh hơn'], e: 'Nhóm càng nhỏ, đặc điểm chung càng rõ nên tìm nhanh hơn.' },
        { c: 'sx-chiatiep', t: 'tf', q: 'Trong một ngăn tủ, có thể chia tiếp thành các chồng nhỏ hơn để dễ tìm.', a: true, e: 'Đúng. Ví dụ ngăn áo chia chồng áo dài tay, chồng áo cộc tay.' },
      ],
    },

    // ================================================================ BÀI 8
    {
      id: 'th3-b8', part: 3, no: 8, title: 'Sơ đồ hình cây. Tổ chức thông tin trong máy tính', figure: 'folder-tree',
      summary: [
        'Có thể biểu diễn một cách sắp xếp, phân loại bằng <b>sơ đồ hình cây</b>: có gốc, chia thành các nhánh.',
        '<b>Tệp</b>: thông tin trong máy tính được lưu thành các tệp, có tên và biểu tượng.',
        '<b>Thư mục</b>: chứa các tệp và thư mục con, giúp sắp xếp, tìm kiếm dễ dàng; có tên riêng, biểu tượng thường giống chiếc kẹp giấy màu vàng.',
        '<b>Ổ đĩa</b>: nơi chứa các thư mục và tệp, còn gọi là <b>thư mục gốc</b> (ví dụ ổ C:, ổ D:). Ổ đĩa, thư mục, tệp được tổ chức theo sơ đồ hình cây.',
        'Một thư mục không chứa hai thư mục con cùng tên; hai tệp cùng tên có thể nằm ở hai thư mục khác nhau.',
      ],
      questions: [
        { c: 'cay-dn', t: 'mcq', q: 'Sơ đồ hình cây dùng để làm gì?', o: ['Biểu diễn một cách sắp xếp, phân loại', 'Vẽ tranh cây xanh', 'Tính toán phép cộng', 'Trang trí màn hình'], e: 'Sơ đồ hình cây biểu diễn cách sắp xếp, phân loại: có gốc và chia nhánh.' },
        { c: 'cay-dn', t: 'mcq', q: 'Vì sao một sơ đồ <b>không phải</b> là sơ đồ hình cây?', o: ['Vì không có gốc và không chia thành các nhánh', 'Vì có màu xanh', 'Vì có quá nhiều chữ', 'Vì vẽ bằng bút chì'], e: 'Sơ đồ hình cây phải có gốc và phân thành các nhánh.' },
        { c: 'cay-dn', t: 'tf', q: 'Sở thích của cả lớp có thể biểu diễn bằng sơ đồ hình cây: gốc là "Sở thích", các cành là Thể thao, Học tập, Giải trí…', a: true, e: 'Đúng.' },
        { c: 'tep-tm', t: 'mcq', q: 'Trong máy tính, thông tin được lưu thành các …, có tên và biểu tượng.', o: ['tệp', 'ổ đĩa', 'bàn phím', 'màn hình'], e: 'Thông tin được lưu trữ thành các tệp.' },
        { c: 'tep-tm', t: 'mcq', q: 'Biểu tượng của thư mục thường có hình gì?', o: ['Chiếc kẹp giấy (cặp hồ sơ) màu vàng', 'Con chuột', 'Bông hoa', 'Chiếc loa'], e: 'Thư mục thường có biểu tượng hình kẹp giấy màu vàng.' },
        { c: 'tep-tm', t: 'mcq', q: '"Ke hoach hoc tap.docx", "thoi khoa bieu.pdf" là gì?', o: ['Tệp', 'Thư mục', 'Ổ đĩa', 'Phần mềm luyện gõ'], e: 'Đó là tên các tệp (có phần đuôi như .docx, .pdf).' },
        { c: 'tep-tm', t: 'tf', q: 'Một thư mục có thể chứa nhiều tệp và nhiều thư mục con.', a: true, e: 'Đúng.' },
        { c: 'odia', t: 'mcq', q: 'Ổ đĩa còn được gọi là gì?', o: ['Thư mục gốc', 'Tệp gốc', 'Thư mục con', 'Màn hình nền'], e: 'Ổ đĩa là nơi chứa thư mục và tệp, còn gọi là thư mục gốc.' },
        { c: 'odia', t: 'mcq', q: 'Câu nào sau đây là <b>sai</b>?', o: ['Một thư mục có thể chứa nhiều thư mục con cùng tên', 'Một ổ đĩa có thể chứa nhiều thư mục', 'Một thư mục có thể chứa nhiều tệp và thư mục con', 'Hai tệp cùng tên có thể nằm ở hai thư mục khác nhau'], e: 'Trong cùng một thư mục không thể có hai thư mục con trùng tên.' },
        { c: 'odia', t: 'tf', q: 'Hai tệp có cùng tên có thể nằm ở hai thư mục khác nhau.', a: true, e: 'Đúng.' },
        { c: 'cay-hinh', t: 'mcq', fig: 'folder-tree', q: 'Trong hình, ổ đĩa tên là gì?', o: ['D:', 'C:', 'Truyen tranh', 'Anh.jpg'], e: 'Ổ đĩa ở gốc cây thư mục là ổ D:.' },
        { c: 'cay-hinh', t: 'mcq', fig: 'folder-tree', q: 'Trong hình, thư mục Co-nan nằm trong thư mục nào?', o: ['Truyen tranh', 'Truyen co tich', 'Do-re-mon', 'Trang Quynh'], e: 'Co-nan là một nhánh của thư mục Truyen tranh.' },
        { c: 'cay-hinh', t: 'mcq', fig: 'folder-tree', q: 'Trong hình, thư mục Truyen tranh chứa <b>tệp</b> nào?', o: ['Anh.jpg', 'Co-nan', 'Do-re-mon', 'Truyen co tich'], e: 'Anh.jpg có biểu tượng tờ giấy nên là tệp. Co-nan, Do-re-mon là thư mục.' },
        { c: 'cay-hinh', t: 'tf', fig: 'folder-tree', q: 'Trong hình, Do-re-mon là một thư mục con của Truyen tranh.', a: true, e: 'Đúng.' },
      ],
    },

    // ================================================================ BÀI 9
    {
      id: 'th3-b9', part: 3, no: 9, title: 'Thực hành với tệp và thư mục trong máy tính',
      summary: [
        'Mở cửa sổ làm việc với tệp và thư mục: <b>nháy đúp</b> vào biểu tượng trên màn hình nền; nháy <b>This PC</b> ở khung trái để xem các ổ đĩa.',
        '<b>Tạo thư mục mới</b>: chọn nơi tạo → dải lệnh Home → <b>New Folder</b> → gõ tên → nhấn <b>Enter</b>.',
        '<b>Đổi tên</b>: nháy chọn thư mục → Home → <b>Rename</b> → gõ tên mới → Enter.',
        '<b>Xoá</b>: nháy chọn thư mục → Home → <b>Delete</b> (hoặc nhấn phím Delete).',
        '<b>Tìm tệp</b>: lần lượt mở các thư mục (nháy đúp ở khung phải hoặc mở ở khung trái) cho đến khi thấy tệp.',
      ],
      questions: [
        { c: 'tm-mo', t: 'mcq', q: 'Muốn xem các ổ đĩa trong máy tính, ở khung bên trái cửa sổ em nháy vào mục nào?', o: ['This PC', 'Recycle Bin', 'Start', 'Shut down'], e: 'Nháy This PC ở khung trái, các ổ đĩa hiện ở khung phải.' },
        { c: 'tm-mo', t: 'mcq', q: 'Muốn mở một thư mục ở khung bên phải, em làm thế nào?', o: ['Nháy đúp chuột vào thư mục', 'Nháy nút phải chuột', 'Kéo thả thư mục ra màn hình nền', 'Lăn nút cuộn'], e: 'Nháy đúp chuột vào thư mục để mở.' },
        { c: 'tm-mo', t: 'tf', q: 'Có thể mở thư mục và thư mục con ở khung bên trái hoặc nháy đúp vào thư mục ở khung bên phải.', a: true, e: 'Đúng.' },
        { c: 'tm-tao', t: 'mcq', q: 'Lệnh nào trong dải lệnh Home dùng để <b>tạo thư mục mới</b>?', o: ['New Folder', 'Rename', 'Delete', 'Save'], e: 'New Folder tạo thư mục mới.' },
        { c: 'tm-tao', t: 'mcq', q: 'Thư mục vừa tạo có tên mặc định là gì?', o: ['New folder', 'Thư mục 1', 'Untitled', 'My Folder'], e: 'Thư mục mới có tên mặc định là New folder; em gõ tên mới rồi nhấn Enter.' },
        { c: 'tm-tao', t: 'mcq', q: 'Gõ xong tên thư mục mới, em nhấn phím nào để kết thúc?', o: ['Enter', 'Phím cách', 'F', 'J'], e: 'Nhấn phím Enter để kết thúc.' },
        { c: 'tm-doiten', t: 'mcq', q: 'Lệnh nào dùng để <b>đổi tên</b> thư mục?', o: ['Rename', 'New Folder', 'Delete', 'Shut down'], e: 'Chọn thư mục → Home → Rename → gõ tên mới → Enter.' },
        { c: 'tm-doiten', t: 'mcq', q: 'Bước <b>đầu tiên</b> để đổi tên thư mục Do-re-mon là gì?', o: ['Nháy chuột vào thư mục Do-re-mon để chọn', 'Gõ tên mới', 'Nhấn Enter', 'Chọn lệnh Delete'], e: 'Phải chọn thư mục trước rồi mới chọn Rename.' },
        { c: 'tm-xoa', t: 'mcq', q: 'Lệnh nào dùng để <b>xoá</b> thư mục?', o: ['Delete', 'Rename', 'New Folder', 'This PC'], e: 'Chọn thư mục → Home → Delete (hoặc nhấn phím Delete trên bàn phím).' },
        { c: 'tm-xoa', t: 'tf', q: 'Có thể nhấn phím Delete trên bàn phím để xoá thư mục đang chọn.', a: true, e: 'Đúng.' },
        { c: 'tm-tim', t: 'mcq', q: 'Muốn tìm tệp Anh.jpg trong thư mục Truyen tranh ở ổ D:, em làm thế nào?', o: ['Mở ổ D:, rồi nháy đúp thư mục Truyen tranh', 'Mở ổ C: rồi tìm ngẫu nhiên', 'Tắt máy rồi bật lại', 'Chọn lệnh Delete'], e: 'Lần lượt mở các thư mục theo yêu cầu cho đến khi thấy tệp cần tìm.' },
        { c: 'tm-tim', t: 'mcq', q: 'Vì sao nên tạo thư mục "Anh chup" và các thư mục con để lưu ảnh?', o: ['Để sắp xếp ảnh hợp lí, dễ tìm', 'Để ảnh đẹp hơn', 'Để máy chạy nhanh hơn', 'Để xoá ảnh'], e: 'Sắp xếp tệp vào thư mục hợp lí giúp tìm kiếm nhanh.' },
      ],
    },

    // ================================================================ BÀI 10
    {
      id: 'th3-b10', part: 4, no: 10, title: 'Bảo vệ thông tin khi dùng máy tính',
      summary: [
        'Thông tin của em và gia đình (họ tên, địa chỉ, ngày sinh, số điện thoại, ảnh, mật khẩu…) có thể được <b>lưu trữ trong máy tính</b>.',
        'Thông tin trong máy tính có thể trao đổi qua <b>thiết bị nhớ</b> (USB, thẻ nhớ) hoặc qua <b>Internet</b> (thư điện tử…).',
        'Kẻ xấu có thể dùng thông tin bí mật của em để đe doạ, bắt nạt, lừa đảo, mạo danh.',
        'Bảo vệ thông tin: <b>không cung cấp tên, địa chỉ cho người lạ</b>; <b>không gửi, nhận tệp từ người không quen biết</b>; <b>bảo vệ mật khẩu</b>.',
      ],
      questions: [
        { c: 'bv-luu', t: 'mcq', q: 'Thông tin nào của gia đình có thể được lưu trữ trong máy tính?', o: ['Tất cả: họ tên, ngày sinh, số điện thoại, ảnh gia đình', 'Chỉ có ảnh', 'Chỉ có chữ', 'Không lưu được gì'], e: 'Máy tính lưu được văn bản, hình ảnh, âm thanh: họ tên, địa chỉ, ảnh, mật khẩu…' },
        { c: 'bv-luu', t: 'tf', q: 'Máy tính không có khả năng lưu trữ giọng nói của em.', a: false, e: 'Sai. Máy tính lưu được văn bản, hình ảnh và âm thanh.' },
        { c: 'bv-luu', t: 'tf', q: 'Máy tính có thể lưu thông tin cá nhân và gửi những thông tin đó đến máy tính khác.', a: true, e: 'Đúng.' },
        { c: 'bv-traodoi', t: 'mcq', q: 'Em muốn gửi ảnh trong máy tính cho bạn. Em có thể làm cách nào?', o: ['Nhờ người lớn gửi qua thư điện tử hoặc chép vào USB', 'Chỉ gửi được qua thư điện tử', 'Chỉ gửi được bằng USB', 'Không gửi được'], e: 'Thông tin có thể trao đổi qua thiết bị nhớ (USB) hoặc qua Internet.' },
        { c: 'bv-traodoi', t: 'tf', q: 'Chỉ có thể trao đổi thông tin giữa các máy tính khi có Internet.', a: false, e: 'Sai. Còn có thể trao đổi qua thiết bị nhớ như USB, thẻ nhớ.' },
        { c: 'bv-traodoi', t: 'tf', q: 'USB là thiết bị lưu trữ và trao đổi thông tin giữa các máy tính.', a: true, e: 'Đúng.' },
        { c: 'bv-hai', t: 'mcq', q: 'Khi có thông tin cá nhân của em, người xấu có thể làm gì?', o: ['Tất cả các ý: tìm đến em, nói xấu em trên mạng, mạo danh em', 'Tìm đến em để làm hại', 'Đăng tin nói xấu em', 'Mạo danh em làm việc xấu'], e: 'Kẻ xấu có thể đe doạ, bắt nạt, lừa đảo, mạo danh.' },
        { c: 'bv-hai', t: 'mcq', q: 'Thông tin nào em <b>có thể</b> chia sẻ trên Internet mà không nguy hiểm?', o: ['Bài thơ em thích', 'Họ tên và địa chỉ nhà em', 'Số điện thoại của bố', 'Nơi làm việc của mẹ'], e: 'Không chia sẻ địa chỉ, số điện thoại, nơi làm việc của bố mẹ.' },
        { c: 'bv-cach', t: 'mcq', q: 'Việc nào giúp <b>bảo vệ thông tin</b> khi dùng máy tính?', o: ['Không gửi, nhận tệp từ người không quen biết', 'Cho người lạ biết địa chỉ nhà', 'Nói mật khẩu cho mọi người', 'Mở mọi tệp người lạ gửi'], e: 'Không cung cấp thông tin cho người lạ, không gửi/nhận tệp từ người lạ, bảo vệ mật khẩu.' },
        { c: 'bv-cach', t: 'mcq', q: 'Đặt mật khẩu cho máy tính để làm gì?', o: ['Để người khác không tự ý dùng thông tin trong máy', 'Để máy chạy nhanh hơn', 'Để màn hình sáng hơn', 'Để gõ phím nhanh hơn'], e: 'Mật khẩu ngăn người khác tự ý sử dụng thông tin trong máy tính.' },
        { c: 'bv-cach', t: 'mcq', q: 'Vì sao không cung cấp thông tin cá nhân tuỳ tiện?', o: ['Vì người xấu có thể lợi dụng để gây hại cho em và gia đình', 'Vì gõ phím rất mệt', 'Vì máy tính sẽ hỏng', 'Vì Internet bị chậm'], e: 'Người xấu có thể lợi dụng thông tin cá nhân gây hại.' },
        { c: 'bv-cach', t: 'tf', q: 'Người lạ trên mạng hỏi địa chỉ nhà, em nên trả lời để kết bạn.', a: false, e: 'Sai. Không cung cấp tên, địa chỉ cho người lạ; hãy báo bố mẹ.' },
      ],
    },

    // ================================================================ BÀI 11
    {
      id: 'th3-b11', part: 5, no: 11, title: 'Bài trình chiếu của em',
      summary: [
        '<b>Phần mềm trình chiếu</b> giúp tạo các <b>trang chiếu</b> có chữ, hình ảnh để trình bày, giới thiệu. Khởi động: <b>nháy đúp</b> vào biểu tượng phần mềm trên màn hình nền.',
        'Nhập văn bản vào trang chiếu; <b>thêm trang chiếu mới</b> (lệnh New Slide hoặc Ctrl+M).',
        '<b>Thêm hình</b>: Insert → Pictures, chọn ảnh. Có thể kéo thả để đổi vị trí và kéo góc hình để đổi kích thước.',
        '<b>Trình chiếu toàn màn hình</b>: nháy nút trình chiếu (Slide Show) hoặc nhấn <b>F5</b>.',
        '<b>Lưu bài</b>: bảng chọn File → <b>Save</b>, chọn thư mục, gõ tên tệp rồi nhấn Save.',
      ],
      questions: [
        { c: 'tc-dung', t: 'mcq', q: 'Phần mềm trình chiếu dùng để làm gì?', o: ['Tạo các trang chiếu có chữ, hình để trình bày, giới thiệu', 'Luyện gõ bàn phím', 'Luyện dùng chuột', 'Tắt máy tính'], e: 'Phần mềm trình chiếu giúp tạo bài trình chiếu gồm các trang chiếu.' },
        { c: 'tc-dung', t: 'mcq', q: 'Muốn khởi động phần mềm trình chiếu, em làm gì?', o: ['Nháy đúp vào biểu tượng phần mềm trên màn hình nền', 'Nháy nút phải vào màn hình', 'Nhấn công tắc thân máy', 'Gõ phím F, J'], e: 'Nháy đúp chuột vào biểu tượng để khởi động phần mềm.' },
        { c: 'tc-dung', t: 'tf', q: 'Bài trình chiếu có thể có nhiều trang chiếu.', a: true, e: 'Đúng.' },
        { c: 'tc-them', t: 'mcq', q: 'Muốn <b>thêm một trang chiếu mới</b>, em dùng tổ hợp phím nào?', o: ['Ctrl + M', 'Ctrl + F', 'Ctrl + J', 'Ctrl + Q'], e: 'Nhấn Ctrl + M (hoặc chọn New Slide) để thêm trang chiếu.' },
        { c: 'tc-them', t: 'mcq', q: 'Lệnh nào dùng để thêm trang chiếu?', o: ['New Slide', 'New Folder', 'Rename', 'Shut down'], e: 'New Slide thêm trang chiếu. New Folder là tạo thư mục.' },
        { c: 'tc-hinh', t: 'mcq', q: 'Muốn thêm hình ảnh vào trang chiếu, em chọn lệnh nào?', o: ['Insert → Pictures', 'File → Save', 'Home → Delete', 'Start → Power'], e: 'Chọn Insert → Pictures, rồi chọn ảnh trong máy.' },
        { c: 'tc-hinh', t: 'mcq', q: 'Muốn đổi vị trí của hình trên trang chiếu, em làm gì?', o: ['Kéo thả hình đến vị trí mới', 'Nháy đúp vào hình', 'Nhấn phím Delete', 'Tắt phần mềm'], e: 'Kéo thả chuột để di chuyển hình.' },
        { c: 'tc-hinh', t: 'tf', q: 'Có thể thay đổi kích thước hình trên trang chiếu bằng cách kéo các nút ở góc hình.', a: true, e: 'Đúng.' },
        { c: 'tc-chieu', t: 'mcq', q: 'Nhấn phím nào để <b>trình chiếu toàn màn hình</b>?', o: ['F5', 'F2', 'Enter', 'Delete'], e: 'Nhấn F5 (hoặc nút Slide Show) để trình chiếu toàn màn hình.' },
        { c: 'tc-chieu', t: 'mcq', q: 'Khi trình chiếu toàn màn hình, các trang chiếu được hiển thị như thế nào?', o: ['Chiếm cả màn hình, lần lượt từng trang', 'Rất nhỏ ở góc màn hình', 'Bị xoá hết', 'Chỉ hiện trang cuối'], e: 'Trình chiếu toàn màn hình hiển thị từng trang chiếm cả màn hình để người xem dễ nhìn.' },
        { c: 'tc-luu', t: 'mcq', q: 'Muốn <b>lưu</b> bài trình chiếu, em chọn lệnh nào trong bảng chọn File?', o: ['Save', 'New Slide', 'Pictures', 'Rename'], e: 'File → Save, chọn thư mục, gõ tên tệp, nhấn Save.' },
        { c: 'tc-luu', t: 'mcq', q: 'Khi lưu bài trình chiếu, em nên lưu vào đâu?', o: ['Thư mục phù hợp trong máy tính', 'Thùng rác', 'Không cần lưu', 'Bất kì đâu rồi quên'], e: 'Lưu vào thư mục phù hợp để dễ tìm lại.' },
        { c: 'tc-luu', t: 'tf', q: 'Nếu không lưu, khi tắt phần mềm bài trình chiếu có thể bị mất.', a: true, e: 'Đúng. Cần lưu bài trước khi đóng phần mềm.' },
      ],
    },

    // ================================================================ BÀI 12
    {
      id: 'th3-b12', part: 5, no: 12, title: 'Tìm hiểu về thế giới tự nhiên',
      summary: [
        'Phần mềm <b>Kids Games Learning Science</b> giúp em khám phá thế giới tự nhiên: Hệ Mặt Trời, vòng đời của động vật…',
        'Tìm hiểu Hệ Mặt Trời: chọn nhân vật → <b>kéo thả</b> các bộ phận lắp ráp tên lửa → chọn hành tinh → nháy chuột trái/phải điều khiển tên lửa tránh thiên thạch.',
        '<b>Sao Kim</b> (Kim tinh) là hành tinh <b>sáng nhất và nóng nhất</b>. Hành tinh lớn nhất là <b>Mộc tinh</b>; gần Mặt Trời nhất là <b>Thuỷ tinh</b>.',
        'Vòng đời của bướm có <b>4 giai đoạn</b>: trứng → sâu bướm → nhộng → bướm.',
        'Máy tính giúp em <b>quan sát, khám phá</b> những điều khó nhìn thấy trong thực tế.',
      ],
      questions: [
        { c: 'tn-phanmem', t: 'mcq', q: 'Phần mềm nào giúp em khám phá thế giới tự nhiên trong bài?', o: ['Kids Games Learning Science', 'Kiran’s Typing Tutor', 'Basic Mouse Skills', 'Phần mềm trình chiếu'], e: 'Kids Games Learning Science giúp tìm hiểu Hệ Mặt Trời, vòng đời động vật.' },
        { c: 'tn-phanmem', t: 'mcq', q: 'Để lắp ráp tên lửa trong phần mềm, em dùng thao tác nào?', o: ['Kéo thả các bộ phận vào đúng vị trí', 'Gõ phím Enter', 'Nháy nút phải chuột', 'Lăn nút cuộn'], e: 'Kéo thả các bộ phận vào đúng vị trí để lắp ráp tên lửa.' },
        { c: 'tn-phanmem', t: 'mcq', q: 'Em điều khiển tên lửa tránh thiên thạch bằng cách nào?', o: ['Nháy chuột sang trái hoặc sang phải tên lửa', 'Gõ chữ vào bàn phím', 'Tắt máy tính', 'Nháy đúp vào màn hình nền'], e: 'Nháy chuột sang trái hoặc phải tên lửa để lấy sao và tránh thiên thạch.' },
        { c: 'tn-phanmem', t: 'tf', q: 'Nhờ máy tính, em có thể quan sát những hành tinh mà mắt thường khó nhìn thấy.', a: true, e: 'Đúng.' },
        { c: 'tn-saokim', t: 'mcq', q: 'Sao Kim (Kim tinh) có đặc điểm gì?', o: ['Là hành tinh sáng nhất và nóng nhất', 'Là hành tinh lớn nhất', 'Là hành tinh gần Mặt Trời nhất', 'Là hành tinh có sự sống'], e: 'Kim tinh sáng nhất, nóng nhất. Lớn nhất là Mộc tinh, gần Mặt Trời nhất là Thuỷ tinh.' },
        { c: 'tn-saokim', t: 'mcq', q: 'Hành tinh <b>lớn nhất</b> trong Hệ Mặt Trời là hành tinh nào?', o: ['Mộc tinh', 'Kim tinh', 'Thuỷ tinh', 'Trái Đất'], e: 'Mộc tinh (Sao Mộc) là hành tinh lớn nhất.' },
        { c: 'tn-saokim', t: 'mcq', q: 'Hành tinh nào <b>gần Mặt Trời nhất</b>?', o: ['Thuỷ tinh', 'Mộc tinh', 'Kim tinh', 'Hải Vương tinh'], e: 'Thuỷ tinh (Sao Thuỷ) gần Mặt Trời nhất.' },
        { c: 'tn-saokim', t: 'tf', q: 'Kim tinh là hành tinh có kích thước lớn nhất trong Hệ Mặt Trời.', a: false, e: 'Sai. Lớn nhất là Mộc tinh. Kim tinh là hành tinh sáng nhất, nóng nhất.' },
        { c: 'tn-buom', t: 'mcq', q: 'Vòng đời của bướm gồm mấy giai đoạn?', o: ['4 giai đoạn', '2 giai đoạn', '3 giai đoạn', '5 giai đoạn'], e: 'Trứng → sâu bướm → nhộng → bướm: 4 giai đoạn.' },
        { c: 'tn-buom', t: 'mcq', q: 'Các giai đoạn trong vòng đời của bướm theo đúng thứ tự là:', o: ['Trứng → sâu bướm → nhộng → bướm', 'Trứng → bướm → nhộng → sâu bướm', 'Sâu bướm → trứng → bướm → nhộng', 'Trứng → sâu bướm → bướm'], e: 'Thứ tự: trứng, sâu bướm, nhộng, bướm.' },
        { c: 'tn-buom', t: 'mcq', q: 'Trong vòng đời của bướm, giai đoạn nào đứng ngay <b>trước</b> giai đoạn bướm?', o: ['Nhộng', 'Trứng', 'Sâu bướm', 'Không có'], e: 'Sâu bướm hoá nhộng, nhộng nở thành bướm.' },
        { c: 'tn-buom', t: 'tf', q: 'Vòng đời của bướm gồm 3 giai đoạn: trứng, sâu bướm, bướm.', a: false, e: 'Sai. Còn giai đoạn nhộng; tất cả là 4 giai đoạn.' },
      ],
    },

    // ================================================================ BÀI 13
    {
      id: 'th3-b13', part: 5, no: 13, title: 'Luyện tập sử dụng chuột', figure: 'mouse',
      summary: [
        'Cầm chuột đúng: úp bàn tay phải lên chuột, cổ tay thẳng; ngón trỏ ở nút trái, ngón giữa ở nút phải, các ngón còn lại giữ hai bên.',
        'Phần mềm <b>Basic Mouse Skills</b> luyện 5 mức: <b>di chuyển chuột → nháy chuột → nháy đúp chuột → nháy nút phải chuột → kéo thả chuột</b>.',
        'Trong phần mềm: phím <b>N</b> chuyển mức, <b>F2</b> luyện lại từ đầu, <b>Q</b> kết thúc. Kết thúc 5 mức, phần mềm cho tổng điểm.',
        'Lăn <b>nút cuộn</b> để chuyển giữa các trang chiếu. Nháy đúp để khởi động phần mềm hoặc mở thư mục.',
      ],
      questions: [
        { c: 'ms-phanmem', t: 'mcq', q: 'Phần mềm nào giúp luyện tập các thao tác với chuột?', o: ['Basic Mouse Skills', 'Kiran’s Typing Tutor', 'Kids Games Learning Science', 'Phần mềm trình chiếu'], e: 'Basic Mouse Skills luyện các thao tác với chuột qua 5 mức.' },
        { c: 'ms-phanmem', t: 'mcq', q: 'Phần mềm Basic Mouse Skills có bao nhiêu mức luyện tập?', o: ['5 mức', '2 mức', '3 mức', '10 mức'], e: '5 mức: di chuyển, nháy chuột, nháy đúp, nháy nút phải, kéo thả.' },
        { c: 'ms-muc', t: 'mcq', q: 'Mức <b>đầu tiên</b> của Basic Mouse Skills luyện thao tác nào?', o: ['Di chuyển chuột', 'Kéo thả chuột', 'Nháy đúp chuột', 'Nháy nút phải chuột'], e: 'Mức 1: di chuyển chuột.' },
        { c: 'ms-muc', t: 'mcq', q: 'Mức <b>cuối cùng</b> (mức 5) luyện thao tác nào?', o: ['Kéo thả chuột', 'Di chuyển chuột', 'Nháy chuột', 'Nháy đúp chuột'], e: 'Mức 5: kéo thả biểu tượng vào trong cửa sổ.' },
        { c: 'ms-muc', t: 'tf', q: 'Ở các mức 1 đến 4, các hình vuông xuất hiện ngày càng nhỏ.', a: true, e: 'Đúng. Hình vuông nhỏ dần nên cần di chuyển chuột chính xác hơn.' },
        { c: 'ms-phim', t: 'mcq', q: 'Trong Basic Mouse Skills, nhấn phím nào để <b>chuyển sang mức tiếp theo</b>?', o: ['N', 'Q', 'F2', 'Enter'], e: 'N: chuyển mức; F2: luyện lại từ đầu; Q: kết thúc.' },
        { c: 'ms-phim', t: 'mcq', q: 'Trong Basic Mouse Skills, nhấn phím nào để <b>kết thúc</b> luyện tập?', o: ['Q', 'N', 'F2', 'F5'], e: 'Nhấn Q để kết thúc luyện tập.' },
        { c: 'ms-phim', t: 'mcq', q: 'Trong Basic Mouse Skills, nhấn phím nào để <b>luyện tập lại từ đầu</b>?', o: ['F2', 'N', 'Q', 'Delete'], e: 'F2 để luyện tập lại từ đầu.' },
        { c: 'ms-nhaydup', t: 'mcq', q: 'Tình huống nào cần dùng thao tác <b>nháy đúp chuột</b>?', o: ['Mở một thư mục trên máy tính', 'Chọn lệnh New Folder trên dải lệnh', 'Di chuyển con trỏ chuột', 'Mở bảng chọn'], e: 'Nháy đúp để khởi động phần mềm hoặc mở thư mục, tệp. Chọn lệnh chỉ cần nháy chuột.' },
        { c: 'ms-nhaydup', t: 'tf', q: 'Chọn lệnh New Folder trên dải lệnh Home cần nháy đúp chuột.', a: false, e: 'Sai. Chọn lệnh chỉ cần nháy chuột một lần.' },
        { c: 'ms-cuon', t: 'mcq', q: 'Trong bài trình chiếu, lăn <b>nút cuộn</b> chuột để làm gì?', o: ['Chuyển giữa các trang chiếu', 'Xoá trang chiếu', 'Lưu bài trình chiếu', 'Tắt phần mềm'], e: 'Đưa con trỏ vào vùng soạn thảo, lăn nút cuộn tiến, lùi để chuyển trang.' },
        { c: 'ms-cam', t: 'mcq', q: 'Cầm chuột đúng cách, cổ tay nên như thế nào?', o: ['Thẳng hàng với bàn tay, không cong lên hay võng xuống', 'Cong lên thật cao', 'Đặt lơ lửng trên không', 'Gập xuống dưới bàn'], e: 'Bàn tay và cổ tay thẳng hàng, đặt nhẹ nhàng lên chuột.' },
      ],
    },

    // ================================================================ BÀI 14
    {
      id: 'th3-b14', part: 6, no: 14, title: 'Em thực hiện công việc như thế nào',
      summary: [
        'Nhiều công việc được thực hiện <b>theo từng bước</b>; mỗi bước là một việc nhỏ, các bước phải <b>theo thứ tự nhất định</b>.',
        'Ví dụ buổi sáng: thức dậy → vệ sinh cá nhân → thay quần áo → ăn sáng → đi giày dép.',
        'Một việc có thể <b>chia thành những việc nhỏ hơn</b> giúp dễ hiểu, dễ thực hiện. Ví dụ chải răng: chải răng cửa, răng hàm trái, răng hàm phải.',
        'Rô-bốt thực hiện các lệnh: <b>tiến 1 ô, quay trái, quay phải</b>. Em chỉ dẫn rô-bốt bằng các bước theo thứ tự.',
      ],
      questions: [
        { c: 'cv-buoc', t: 'mcq', q: 'Nhiều công việc được thực hiện theo từng bước. Các bước đó phải như thế nào?', o: ['Sắp xếp theo một thứ tự nhất định', 'Làm bước nào trước cũng được', 'Chỉ cần làm bước cuối', 'Bỏ bớt các bước'], e: 'Mỗi bước là một việc nhỏ, các bước phải theo thứ tự nhất định.' },
        { c: 'cv-buoc', t: 'mcq', q: 'Việc nào An phải làm <b>trước</b> khi vệ sinh cá nhân buổi sáng?', o: ['Thức dậy', 'Ăn sáng', 'Đi giày dép', 'Thay quần áo'], e: 'Thức dậy rồi mới vệ sinh cá nhân.' },
        { c: 'cv-buoc', t: 'mcq', q: 'Vẽ ngôi nhà: việc nào làm <b>đầu tiên</b>?', o: ['Vẽ khung và mái nhà', 'Vẽ cánh cửa ra vào', 'Vẽ hai cửa sổ', 'Vẽ khung cửa ra vào'], e: 'Thứ tự: khung và mái nhà → khung cửa ra vào → cánh cửa → cửa sổ.' },
        { c: 'cv-buoc', t: 'mcq', q: 'Vẽ máy bay: bước nào làm <b>cuối cùng</b>?', o: ['Tô màu cho máy bay', 'Vẽ thân máy bay', 'Vẽ hai cánh', 'Vẽ hai đuôi'], e: 'Vẽ thân → vẽ cánh → vẽ đuôi → tô màu.' },
        { c: 'cv-buoc', t: 'mcq', q: 'Các bước: mở bút → bơm mực → lau mực trên bút → lắp lại bút mô tả công việc gì?', o: ['Bơm mực vào bút máy', 'Gọt bút chì', 'Rửa bàn chải', 'Vẽ máy bay'], e: 'Đó là các bước bơm mực vào bút máy.' },
        { c: 'cv-chia', t: 'mcq', q: 'Chia một việc thành những việc nhỏ hơn có lợi gì?', o: ['Dễ hiểu và dễ thực hiện hơn', 'Làm việc lâu hơn', 'Không có lợi gì', 'Khó hiểu hơn'], e: 'Chia nhỏ công việc giúp dễ hiểu, dễ thực hiện, dễ phân công.' },
        { c: 'cv-chia', t: 'mcq', q: 'Việc "chải răng" có thể chia thành những việc nhỏ nào?', o: ['Chải răng cửa, chải răng hàm trái, chải răng hàm phải', 'Ăn sáng, đi học', 'Quét nhà, lau bảng', 'Mở bút, bơm mực'], e: 'Chải răng chia thành chải răng cửa, răng hàm trái, răng hàm phải.' },
        { c: 'cv-chia', t: 'mcq', q: 'Việc trực nhật lớp có thể chia thành những việc nhỏ nào?', o: ['Quét lớp, lau bảng, giặt giẻ lau, đổ rác', 'Ăn sáng, ngủ trưa', 'Bơm mực, gọt bút', 'Bật ti vi, xem phim'], e: 'Chia trực nhật thành việc nhỏ để phân công cho từng bạn.' },
        { c: 'cv-chia', t: 'tf', q: 'Một việc lớn có thể chia thành những việc nhỏ hơn để phân công cho mỗi bạn trong nhóm.', a: true, e: 'Đúng.' },
        { c: 'cv-robot', t: 'mcq', q: 'Rô-bốt trong bài thực hiện được những lệnh nào?', o: ['Tiến 1 ô, quay trái, quay phải', 'Bay lên, nhảy xuống', 'Lùi 5 ô, chạy nhanh', 'Hát, múa'], e: 'Rô-bốt chỉ thực hiện các lệnh: tiến 1 ô, quay trái, quay phải.' },
        { c: 'cv-robot', t: 'mcq', q: 'Rô-bốt cần tiến 2 ô. Em phải đưa lệnh "tiến 1 ô" mấy lần?', o: ['2 lần', '1 lần', '3 lần', '4 lần'], e: 'Mỗi lệnh "tiến 1 ô" đi được 1 ô, nên cần 2 lần.' },
        { c: 'cv-robot', t: 'tf', q: 'Khi chỉ dẫn rô-bốt, thứ tự các lệnh không quan trọng.', a: false, e: 'Sai. Đổi thứ tự lệnh thì rô-bốt sẽ đi đến chỗ khác.' },
      ],
    },

    // ================================================================ BÀI 15
    {
      id: 'th3-b15', part: 6, no: 15, title: 'Công việc được thực hiện theo điều kiện',
      summary: [
        'Có những việc được thực hiện hay không <b>tuỳ thuộc vào một điều kiện</b> có xảy ra hay không. Ví dụ: giặt xong quần áo thì mới phơi.',
        'Dùng cách nói <b>"Nếu … thì …"</b>: Nếu <i>điều kiện</i> thì <i>việc làm</i>.',
        'Ví dụ: <b>Nếu</b> đèn giao thông màu đỏ <b>thì</b> em phải dừng lại. (Điều kiện: đèn đỏ. Việc: dừng lại.)',
        'Số điện thoại khẩn cấp: <b>111</b> bảo vệ trẻ em, <b>112</b> cứu nạn, <b>113</b> cảnh sát, <b>114</b> báo cháy, <b>115</b> cấp cứu.',
      ],
      questions: [
        { c: 'dk-viec', t: 'mcq', q: 'Việc "phơi quần áo" được thực hiện khi nào?', o: ['Khi đã giặt xong quần áo', 'Khi bút hết mực', 'Khi gặp cô giáo', 'Khi bị sốt'], e: 'Phơi quần áo phụ thuộc điều kiện: đã giặt xong.' },
        { c: 'dk-viec', t: 'mcq', q: 'Ghép đúng: "Bút bị hết mực" thì em làm gì?', o: ['Bơm mực', 'Cặp nhiệt độ', 'Phơi quần áo', 'Chào cô'], e: 'Bút hết mực → bơm mực. Bị sốt → cặp nhiệt độ.' },
        { c: 'dk-viec', t: 'mcq', q: 'Chuẩn bị đi học thấy trời mưa, em sẽ làm gì?', o: ['Mang ô (áo mưa)', 'Mang kính râm', 'Ở nhà nghỉ học', 'Mang quạt'], e: 'Trời mưa (điều kiện) → mang ô để không bị ướt (việc làm).' },
        { c: 'dk-viec', t: 'tf', q: 'Có những việc được thực hiện hay không tuỳ thuộc vào một điều kiện có xảy ra hay không.', a: true, e: 'Đúng.' },
        { c: 'dk-neuthi', t: 'mcq', q: 'Trong câu "Nếu đèn giao thông màu đỏ thì em phải dừng lại", <b>điều kiện</b> là gì?', o: ['Đèn giao thông màu đỏ', 'Em phải dừng lại', 'Em đi tiếp', 'Đèn màu xanh'], e: 'Điều kiện đứng sau "Nếu": đèn màu đỏ. Việc làm đứng sau "thì": dừng lại.' },
        { c: 'dk-neuthi', t: 'mcq', q: 'Trong câu "Nếu trời không mưa thì Khoa đi đá bóng", <b>việc làm</b> là gì?', o: ['Khoa đi đá bóng', 'Trời không mưa', 'Trời mưa', 'Khoa ở nhà'], e: 'Việc làm đứng sau "thì": Khoa đi đá bóng.' },
        { c: 'dk-neuthi', t: 'mcq', q: 'Ghép đúng: "Nếu phát hiện phích cắm máy tính bị lỏng…"', o: ['…thì em phải thông báo cho người lớn biết', '…thì em sẽ thức dậy', '…thì em phải dừng lại', '…thì em tự cắm lại'], e: 'Phích cắm lỏng là sự cố điện, phải báo người lớn.' },
        { c: 'dk-neuthi', t: 'mcq', q: 'Ghép đúng: "Nếu máy tính bị bụi bẩn…"', o: ['…thì em dùng khăn mềm hoặc chổi phủi bụi để vệ sinh', '…thì em dội nước rửa máy', '…thì em tắt điện ngay khi máy đang chạy', '…thì em phải dừng lại'], e: 'Vệ sinh máy tính bằng khăn mềm, chổi phủi bụi, không dùng nước.' },
        { c: 'dk-neuthi', t: 'mcq', q: 'Câu nào được viết theo cách nói "Nếu … thì …"?', o: ['Nếu đi bộ đi học thì em đi trên vỉa hè', 'Em đi bộ đi học trên vỉa hè', 'Đi bộ trên vỉa hè rất an toàn', 'Em thích đi bộ'], e: 'Câu có dạng "Nếu (điều kiện) thì (việc làm)".' },
        { c: 'dk-sdt', t: 'mcq', q: 'Khi có <b>cháy</b>, em gọi số điện thoại nào?', o: ['114', '113', '115', '111'], e: '114: báo cháy. 113: cảnh sát. 115: cấp cứu. 111: bảo vệ trẻ em.' },
        { c: 'dk-sdt', t: 'mcq', q: 'Khi có người cần <b>cấp cứu</b> về sức khoẻ, gọi số nào?', o: ['115', '114', '113', '112'], e: '115 là số cấp cứu y tế.' },
        { c: 'dk-sdt', t: 'mcq', q: 'Số điện thoại <b>bảo vệ trẻ em</b> là số nào?', o: ['111', '112', '113', '114'], e: '111 là tổng đài quốc gia bảo vệ trẻ em.' },
        { c: 'dk-sdt', t: 'tf', q: 'Số 113 là số điện thoại gọi cảnh sát.', a: true, e: 'Đúng. 113 là cảnh sát (an ninh trật tự), 112 là cứu nạn.' },
      ],
    },

    // ================================================================ BÀI 16
    {
      id: 'th3-b16', part: 6, no: 16, title: 'Công việc của em và sự trợ giúp của máy tính',
      summary: [
        'Một công việc được chia thành những việc nhỏ hơn; <b>có những việc nhỏ được thực hiện trên máy tính</b>.',
        'Xây dựng bài trình chiếu: <b>Lên ý tưởng → Chuẩn bị nội dung → Tạo bài trình chiếu → Hoàn thành sản phẩm</b>.',
        'Việc <b>Tạo bài trình chiếu</b> và <b>Hoàn thành sản phẩm</b> có thể làm trên máy tính; lên ý tưởng, chuẩn bị nội dung do em suy nghĩ, trao đổi.',
        'Thực hành: khởi động phần mềm trình chiếu → tạo các trang chiếu → chèn hình (Insert → Pictures) → trình chiếu toàn màn hình (F5) → lưu (File → Save).',
      ],
      questions: [
        { c: 'mt-chia', t: 'mcq', q: 'Để xây dựng bài trình chiếu, việc nào làm <b>đầu tiên</b>?', o: ['Lên ý tưởng', 'Tạo bài trình chiếu', 'Hoàn thành sản phẩm', 'Lưu bài trình chiếu'], e: 'Thứ tự: lên ý tưởng → chuẩn bị nội dung → tạo bài trình chiếu → hoàn thành sản phẩm.' },
        { c: 'mt-chia', t: 'mcq', q: 'Sau khi lên ý tưởng, việc tiếp theo là gì?', o: ['Chuẩn bị nội dung', 'Hoàn thành sản phẩm', 'Tắt máy', 'Trình chiếu toàn màn hình'], e: 'Lên ý tưởng xong thì chuẩn bị nội dung.' },
        { c: 'mt-chia', t: 'mcq', q: 'An, Minh, Khoa dựa vào đâu để làm bài trình chiếu về kế hoạch trồng hoa?', o: ['Thông báo của nhà trường và kế hoạch của lớp', 'Trò chơi trên mạng', 'Phim hoạt hình', 'Bài hát yêu thích'], e: 'Các bạn dựa vào thông báo của nhà trường và kế hoạch của lớp.' },
        { c: 'mt-chia', t: 'tf', q: 'Một công việc lớn có thể chia thành những việc nhỏ hơn, trong đó có việc làm trên máy tính.', a: true, e: 'Đúng.' },
        { c: 'mt-maytinh', t: 'mcq', q: 'Trong các việc nhỏ để xây dựng bài trình chiếu, việc nào <b>cần dùng máy tính</b>?', o: ['Tạo bài trình chiếu', 'Lên ý tưởng', 'Trao đổi với bạn', 'Đọc thông báo của trường'], e: 'Tạo bài trình chiếu và hoàn thành sản phẩm được làm trên máy tính.' },
        { c: 'mt-maytinh', t: 'mcq', q: 'Việc nào <b>không cần</b> làm trên máy tính?', o: ['Lên ý tưởng trồng hoa', 'Tạo các trang chiếu', 'Chèn hình vào trang chiếu', 'Lưu tệp trình chiếu'], e: 'Lên ý tưởng do em suy nghĩ, trao đổi với bạn.' },
        { c: 'mt-maytinh', t: 'tf', q: 'Máy tính tự lên ý tưởng thay cho em mọi việc.', a: false, e: 'Sai. Em lên ý tưởng, chuẩn bị nội dung; máy tính trợ giúp tạo và hoàn thành sản phẩm.' },
        { c: 'mt-thuchanh', t: 'mcq', q: 'Khi tạo bài trình chiếu, muốn chèn hình ảnh em chọn:', o: ['Insert → Pictures', 'File → Save', 'Home → Rename', 'Start → Power'], e: 'Insert → Pictures để chèn hình minh hoạ.' },
        { c: 'mt-thuchanh', t: 'mcq', q: 'Bước <b>cuối cùng</b> khi thực hành bài trình chiếu là gì?', o: ['Trình chiếu toàn màn hình và lưu tệp', 'Khởi động phần mềm', 'Tạo trang chiếu đầu tiên', 'Lên ý tưởng'], e: 'Cuối cùng trình chiếu (F5) và lưu tệp (File → Save).' },
        { c: 'mt-thuchanh', t: 'mcq', q: 'Bước <b>đầu tiên</b> khi tạo bài trình chiếu trên máy tính là gì?', o: ['Khởi động phần mềm trình chiếu', 'Lưu tệp', 'Chèn hình ảnh', 'Trình chiếu toàn màn hình'], e: 'Phải khởi động phần mềm trình chiếu trước.' },
        { c: 'mt-robot', t: 'mcq', q: 'Trong trò chơi "Em làm rô-bốt", bạn đóng vai rô-bốt chỉ được thực hiện những lệnh nào?', o: ['Tiến 1 ô, quay trái, quay phải', 'Chạy, nhảy, bay', 'Lùi, ngồi, nằm', 'Hát, vỗ tay'], e: 'Rô-bốt chỉ thực hiện: tiến 1 ô, quay trái, quay phải.' },
      ],
    },
  ];

  const SUBJECT = { id: 'tinhoc', grade: 3, name: 'Tin học', book: 'Kết nối tri thức', icon: '💻', parts: PARTS, lessons: LESSONS };
  const api = { SUBJECT };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.ONTAP_SUBJECTS = root.ONTAP_SUBJECTS || []).push(SUBJECT);
})(typeof window !== 'undefined' ? window : globalThis);
