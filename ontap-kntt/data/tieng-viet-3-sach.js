/*
 * LUYỆN NHƯ SÁCH — Tiếng Việt 3 (Kết nối tri thức): các hoạt động Đọc – Nói và nghe – Viết – Vận dụng.
 * Bé chỉ chọn hoặc chạm, không gõ chữ; bước nào cũng có đáp án để app chấm và lời giải thích `e`.
 * Hoạt động bám theo sách nhưng câu chữ, đoạn nghe – viết và hình do VIKA Edu tự soạn.
 * Loại bước (t):
 *   one   chọn câu trả lời hay nhất: o = [đúng, sai, sai…]; say: câu đọc lên cho bé nghe, au: file đọc câu đó
 *   many  chọn tất cả ý đúng: o = [[ý, đúng?]]
 *   sort  xếp vào cột: cols, o = [[ý, số cột]]; pic: ý là hình, kèm tên hiện ra sau khi chấm [hình, số cột, tên]
 *   order sắp xếp: o theo thứ tự đúng
 */
(function (root) {
  'use strict';
  const BOOK = {
    'tv3-t1-b1': [
      { id: 'doc', icon: '📖', name: 'Đọc', steps: [
        { id: 'kd', t: 'one', q: 'Em gặp lại bạn sau một kì nghỉ dài. Lời chào nào thân thiện và hỏi thăm bạn?',
          o: ['Chào cậu! Lâu quá mới gặp, nghỉ hè cậu có vui không?', 'Cậu tránh ra cho tớ đi.', 'Hôm nay là thứ mấy?'],
          e: 'Khi gặp lại bạn, em chào bạn, nói mình vui và hỏi thăm kì nghỉ của bạn.' },
        { id: 'c1', t: 'many', q: 'Chi tiết nào cho thấy Chi và Sơn vui khi gặp lại nhau? Chọn <b>tất cả</b> ý đúng.',
          o: [['Sơn giơ chiếc diều, vẫy rối rít', 1], ['Chi mừng rỡ chạy ra', 1], ['Hai bạn thi nhau kể chuyện mùa hè', 1], ['Chi đóng cửa sổ lại', 0], ['Chi nghĩ mình chẳng được đi đâu', 0]],
          e: 'Sơn vẫy rối rít, Chi mừng rỡ chạy ra, rồi hai bạn thi nhau kể chuyện: đó là niềm vui gặp lại. Nghĩ mình chẳng được đi đâu là lúc Chi buồn.' },
        { id: 'c2', t: 'sort', q: 'Đây là trải nghiệm mùa hè của ai? Xếp từng việc cho đúng bạn.', cols: ['Sơn', 'Chi'],
          o: [['Trồng rau cùng ông bà', 0], ['Tập đi xe đạp', 1], ['Câu cá', 0], ['Được bố dạy một điều mới', 1], ['Thả diều với bạn', 0]],
          e: 'Sơn về quê trồng rau, câu cá, thả diều. Chi ở nhà, được bố dạy đi xe đạp.' },
        { id: 'tt', t: 'order', q: 'Chạm lần lượt để xếp các sự việc theo đúng thứ tự câu chuyện.',
          o: ['Chi mở cửa sổ đón nắng đầu thu', 'Sơn đến và tặng Chi chiếc diều', 'Sơn kể chuyện mùa hè ở quê', 'Chi buồn vì chẳng được đi đâu', 'Chi kể chuyện bố dạy đi xe đạp'],
          e: 'Câu chuyện đi từ lúc Chi mở cửa sổ, Sơn đến chơi, Sơn kể chuyện, Chi thoáng buồn, rồi Chi vui vẻ kể chuyện của mình.' },
        { id: 'c3', t: 'one', q: 'Trải nghiệm mùa hè của Chi có gì khác với Sơn? Chọn câu trả lời <b>đủ ý nhất</b>.',
          o: ['Sơn về quê trồng rau, câu cá, thả diều; còn Chi ở nhà, được bố dạy đi xe đạp.', 'Sơn về quê chơi với ông bà.', 'Chi và Sơn đều về quê thả diều.', 'Chi được bố dạy đi xe đạp.'],
          e: 'Câu hỏi "có gì khác" cần nói về <b>cả hai bạn</b>. Nếu chỉ nói về Sơn hoặc chỉ nói về Chi thì chưa đủ ý.' },
        { id: 'c4', t: 'many', q: 'Vì sao khi đi học, mùa hè sẽ theo các bạn vào lớp? Chọn <b>tất cả</b> lí do hợp lí.',
          o: [['Vì các bạn vẫn nhớ những chuyện của mùa hè', 1], ['Vì các bạn sẽ kể cho nhau nghe chuyện mùa hè', 1], ['Vì các bạn có thể mang đồ vật kỉ niệm của mùa hè đến lớp', 1], ['Vì lớp học vẫn đang nghỉ hè', 0], ['Vì ngày mai trời sẽ rất nóng', 0]],
          e: 'Mùa hè "theo vào lớp" qua kỉ niệm: các bạn nhớ, kể cho nhau nghe hoặc mang theo đồ vật kỉ niệm.' },
      ] },
      { id: 'noi', icon: '💬', name: 'Nói và nghe', steps: [
        { id: 'n1', t: 'many', q: 'Khi kể về điều em nhớ nhất trong kì nghỉ hè, em nên nói những gì? Chọn <b>tất cả</b> ý đúng.',
          o: [['Em đã ở đâu, đi với ai', 1], ['Em đã làm những việc gì', 1], ['Em cảm thấy thế nào', 1], ['Bảng nhân 6', 0], ['Hôm nay lớp em có mấy tiết', 0]],
          e: 'Kể một trải nghiệm cần có: ở đâu, với ai, làm gì và cảm xúc của em.' },
        { id: 'n2', t: 'order', q: 'Xếp các câu thành một bài kể hoàn chỉnh về mùa hè.',
          o: ['Hè vừa rồi, em được về quê ngoại ở biển.', 'Sáng đầu tiên, cậu dắt em ra bãi cát tập bơi.', 'Lúc đầu em sợ nước nên cứ bám chặt tay cậu.', 'Sau một tuần, em đã tự bơi được một đoạn.', 'Em rất vui và mong hè năm sau lại được về quê.'],
          e: 'Bài kể mở đầu bằng nơi em đến, kể các việc theo thời gian và kết thúc bằng cảm xúc.' },
        { id: 'n3', t: 'one', q: 'Bạn hỏi: "Mùa hè năm nay của cậu có gì khác năm ngoái?" Câu trả lời nào <b>đúng ý câu hỏi</b>?',
          o: ['Năm ngoái tớ ở nhà đọc sách, còn năm nay tớ học bơi.', 'Năm nay tớ học bơi.', 'Tớ thích ăn kem vào mùa hè.', 'Mùa hè có ba tháng.'],
          e: 'Hỏi "khác gì" thì cần nhắc cả năm ngoái và năm nay để so sánh.' },
        { id: 'n4', t: 'one', q: '"Cậu thích mùa hè nào hơn?" Câu trả lời nào có nêu <b>lí do</b>?',
          o: ['Tớ thích hè năm nay hơn vì tớ đã bơi được.', 'Tớ thích hè năm nay hơn.', 'Hè nào cũng là mùa hè.', 'Tớ không nhớ hè năm ngoái.'],
          e: 'Từ <b>vì</b> mở đầu cho lí do. Nói rõ lí do giúp người nghe hiểu em hơn.' },
      ] },
      { id: 'viet', icon: '✏️', name: 'Viết', steps: [
        { id: 'v1', t: 'one', q: 'Nghe câu thơ rồi chọn dòng viết <b>đúng chính tả</b>.', say: 'Con kênh nho nhỏ, kể chuyện cá cờ', au: 'img/doc/tv3-t1-b1-v1.mp3',
          o: ['Con kênh nho nhỏ, kể chuyện cá cờ', 'Con cênh nho nhỏ, kể chuyện cá cờ', 'Con kênh nho nhỏ, cể chuyện cá kờ'],
          e: 'Viết <b>k</b> trước e, ê, i: <b>kênh</b>, <b>kể</b>. Viết <b>c</b> trước các âm còn lại: <b>con</b>, <b>cá</b>, <b>cờ</b>.' },
        { id: 'v2', t: 'one', q: 'Nghe câu thơ rồi chọn dòng viết <b>đúng chính tả</b>.', say: 'Em cùng chị Kim, cầm dây chạy mãi', au: 'img/doc/tv3-t1-b1-v2.mp3',
          o: ['Em cùng chị Kim, cầm dây chạy mãi', 'Em kùng chị Kim, cầm dây chạy mãi', 'Em cùng chị Cim, kầm dây chạy mãi'],
          e: '<b>Kim</b> viết k vì đứng trước i. <b>cùng</b>, <b>cầm</b> viết c. Kim là tên riêng nên viết hoa.' },
        { id: 'v3', t: 'sort', pic: 1, q: 'Tên mỗi hình bắt đầu bằng chữ nào?', cols: ['c', 'k', 'khác'],
          o: [['👓', 1, 'kính'], ['🌳', 0, 'cây'], ['✂️', 1, 'kéo'], ['💡', 2, 'bóng đèn'], ['🍬', 1, 'kẹo'], ['🚪', 0, 'cửa'], ['📖', 2, 'sách'], ['🐟', 0, 'cá']],
          e: 'Bắt đầu bằng <b>k</b>: kính, kéo, kẹo. Bắt đầu bằng <b>c</b>: cây, cửa, cá.' },
        { id: 'v4', t: 'sort', q: 'Từ nào chỉ sự vật, từ nào chỉ hoạt động?', cols: ['Sự vật', 'Hoạt động'],
          o: [['cặp sách', 0], ['kể chuyện', 1], ['cầu vồng', 0], ['cắt giấy', 1], ['kệ sách', 0], ['cười', 1]],
          e: 'Từ chỉ sự vật gọi tên đồ vật, cảnh vật. Từ chỉ hoạt động nói về việc làm: kể chuyện, cắt giấy, cười.' },
        { id: 'v5', t: 'many', q: 'Từ nào viết <b>đúng chính tả</b>? Chọn tất cả.',
          o: [['kim chỉ', 1], ['cờ vua', 1], ['kiên trì', 1], ['cẹp tóc', 0], ['kâu cá', 0], ['cái cìm', 0]],
          e: 'Viết đúng là <b>kẹp</b> tóc, <b>câu</b> cá, cái <b>kìm</b>. Nhớ: k đứng trước e, ê, i.' },
      ] },
      { id: 'vd', icon: '🏠', name: 'Vận dụng', steps: [
        { id: 'm1', t: 'one', q: 'Em muốn hè năm tới được học bơi. Em nói với bố mẹ thế nào cho lễ phép và rõ ý?',
          o: ['Bố mẹ ơi, hè năm tới con muốn học bơi để khoẻ hơn. Bố mẹ cho con đi học nhé!', 'Con muốn đi bơi, phải cho con đi!', 'Hè năm tới con muốn…'],
          e: 'Lời nói hay có lời thưa, mong muốn rõ ràng và lí do. Bây giờ em thử kể mong muốn của mình với người thân nhé.' },
      ] },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = { BOOK };
  else root.ONTAP_BOOK_DATA = Object.assign(root.ONTAP_BOOK_DATA || {}, BOOK);
})(typeof window !== 'undefined' ? window : globalThis);
