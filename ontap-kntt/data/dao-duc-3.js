/*
 * Ngân hàng câu hỏi ôn tập Đạo đức 3 — theo bộ sách Kết nối tri thức với cuộc sống.
 * Câu hỏi do SaoÔn tự soạn dựa trên kiến thức từng bài (không chép nguyên văn sách).
 */
(function (root) {
  'use strict';
  const PARTS = [
    { id: 1, short: 'chủ đề 1', name: 'Chủ đề 1. Em yêu Tổ quốc Việt Nam' },
    { id: 2, short: 'chủ đề 2', name: 'Chủ đề 2. Em quan tâm hàng xóm láng giềng' },
    { id: 3, short: 'chủ đề 3', name: 'Chủ đề 3. Em ham học hỏi' },
    { id: 4, short: 'chủ đề 4', name: 'Chủ đề 4. Em giữ lời hứa' },
    { id: 5, short: 'chủ đề 5', name: 'Chủ đề 5. Em tích cực hoàn thành nhiệm vụ' },
    { id: 6, short: 'chủ đề 6', name: 'Chủ đề 6. Em khám phá bản thân' },
    { id: 7, short: 'chủ đề 7', name: 'Chủ đề 7. Em xử lí bất hoà với bạn bè' },
    { id: 8, short: 'chủ đề 8', name: 'Chủ đề 8. Em tuân thủ quy tắc an toàn giao thông' },
  ];

  const LESSONS = [
    // ================================================================ BÀI 1
    {
      id: 'dd3-b1', part: 1, no: 1, title: 'Chào cờ và hát Quốc ca', figure: 'quocki',
      summary: [
        '<b>Quốc hiệu</b>: Cộng hoà xã hội chủ nghĩa Việt Nam.',
        '<b>Quốc kì</b>: lá cờ đỏ, ở giữa có ngôi sao vàng năm cánh.',
        '<b>Quốc ca</b>: bài "Tiến quân ca" của nhạc sĩ <b>Văn Cao</b>.',
        'Khi chào cờ: trang phục chỉnh tề, đứng <b>nghiêm trang</b>, mắt hướng về Quốc kì, hát Quốc ca to, rõ ràng; không cười đùa, nói chuyện, xô đẩy.',
        'Nghiêm trang khi chào cờ và hát Quốc ca thể hiện <b>tình yêu Tổ quốc, niềm tự hào dân tộc</b>.',
      ],
      questions: [
        { c: 'cc-quochieu', t: 'mcq', q: '<b>Quốc hiệu</b> của nước ta là gì?', o: ['Cộng hoà xã hội chủ nghĩa Việt Nam', 'Việt Nam Dân chủ Cộng hoà', 'Đại Việt', 'Văn Lang'], e: 'Quốc hiệu: Cộng hoà xã hội chủ nghĩa Việt Nam.' },
        { c: 'cc-quocki', t: 'mcq', fig: 'quocki', q: 'Quốc kì Việt Nam có đặc điểm gì?', o: ['Nền đỏ, ở giữa có ngôi sao vàng năm cánh', 'Nền vàng, ở giữa có ngôi sao đỏ', 'Nền xanh, có ngôi sao trắng', 'Nền đỏ, có hai ngôi sao vàng'], e: 'Quốc kì là lá cờ đỏ có ngôi sao vàng năm cánh ở giữa.' },
        { c: 'cc-quocki', t: 'mcq', q: 'Ngôi sao trên Quốc kì Việt Nam có mấy cánh?', o: ['5 cánh', '4 cánh', '6 cánh', '3 cánh'], e: 'Ngôi sao vàng năm cánh.' },
        { c: 'cc-quocca', t: 'mcq', q: 'Quốc ca Việt Nam là bài hát nào?', o: ['Tiến quân ca', 'Lá cờ Việt Nam', 'Việt Nam ơi', 'Quê hương'], e: 'Quốc ca là bài "Tiến quân ca".' },
        { c: 'cc-quocca', t: 'mcq', q: 'Ai là tác giả của Quốc ca Việt Nam?', o: ['Nhạc sĩ Văn Cao', 'Nhạc sĩ Trịnh Công Sơn', 'Nhạc sĩ Phạm Tuyên', 'Nhạc sĩ Hoàng Long'], e: 'Tiến quân ca do nhạc sĩ Văn Cao sáng tác.' },
        { c: 'cc-tuthe', t: 'mcq', q: 'Khi chào cờ, em cần làm gì?', o: ['Đứng nghiêm trang, mắt hướng về Quốc kì', 'Nói chuyện với bạn bên cạnh', 'Khoác vai bạn, cười đùa', 'Cúi xuống buộc dây giày'], e: 'Đứng nghiêm trang, mắt nhìn Quốc kì.' },
        { c: 'cc-tuthe', t: 'mcq', q: 'Trước khi chào cờ, em cần chuẩn bị gì?', o: ['Chỉnh trang phục gọn gàng, xếp hàng ngay ngắn', 'Ăn quà vặt', 'Chen lên đứng đầu hàng', 'Chạy nhảy cho ấm người'], e: 'Trang phục chỉnh tề, xếp hàng ngay ngắn.' },
        { c: 'cc-tuthe', t: 'mcq', q: 'Khi hát Quốc ca, em cần hát như thế nào?', o: ['To, rõ ràng, nghiêm trang', 'Thật nhỏ hoặc không hát', 'Vừa hát vừa nhảy', 'Hát nhại lời cho vui'], e: 'Hát Quốc ca to, rõ ràng.' },
        { c: 'cc-tuthe', t: 'tf', q: 'Có thể cười đùa, nói chuyện trong lúc chào cờ.', a: false, e: 'Sai. Cần nghiêm trang.' },
        { c: 'cc-ynghia', t: 'mcq', q: 'Vì sao phải nghiêm trang khi chào cờ và hát Quốc ca?', o: ['Để thể hiện tình yêu Tổ quốc, niềm tự hào dân tộc', 'Vì sợ bị cô phạt', 'Để được về sớm', 'Vì không có việc gì khác'], e: 'Đó là cách thể hiện tình yêu Tổ quốc.' },
        { c: 'cc-ynghia', t: 'tf', q: 'Nghiêm trang khi chào cờ thể hiện lòng biết ơn các thế hệ cha ông đã bảo vệ Tổ quốc.', a: true, e: 'Đúng.' },
        { c: 'cc-khuyen', t: 'mcq', q: 'Thấy bạn trốn trong lớp không ra chào cờ, em nên làm gì?', o: ['Khuyên bạn ra chào cờ cùng mọi người', 'Trốn cùng bạn', 'Mặc kệ bạn', 'Mách cô để bạn bị phạt cho vui'], e: 'Khuyên bạn tham gia chào cờ.' },
        { c: 'cc-khuyen', t: 'mcq', q: 'Hai bạn cãi nhau trong lúc xếp hàng chào cờ. Em sẽ khuyên các bạn điều gì?', o: ['Giữ trật tự, nghiêm túc khi chào cờ', 'Cãi to hơn nữa', 'Đánh nhau cho xong', 'Đi về lớp'], e: 'Khuyên các bạn giữ trật tự, nghiêm túc.' },
      ],
    },

    // ================================================================ BÀI 2
    {
      id: 'dd3-b2', part: 1, no: 2, title: 'Tự hào Tổ quốc Việt Nam',
      summary: [
        'Đất nước Việt Nam có nhiều <b>cảnh đẹp</b> (Vịnh Hạ Long, Phong Nha – Kẻ Bàng, Sa Pa, Phú Quốc…) và <b>truyền thống văn hoá</b> đặc sắc.',
        'Con người Việt Nam: <b>yêu nước</b>, <b>cần cù, sáng tạo</b>, <b>nhân ái</b>, <b>hiếu học</b>, <b>tôn sư trọng đạo</b>, uống nước nhớ nguồn.',
        'Đất nước ngày càng <b>phát triển</b>: điện thay đèn dầu, trường học khang trang, cầu đường hiện đại.',
        'Thể hiện tình yêu Tổ quốc: chăm học, chăm làm; bảo vệ thiên nhiên, môi trường; tìm hiểu lịch sử; biết ơn người có công; giữ gìn của công.',
      ],
      questions: [
        { c: 'th-canhdep', t: 'mcq', q: 'Đâu là một cảnh đẹp nổi tiếng của Việt Nam?', o: ['Vịnh Hạ Long', 'Tháp Eiffel', 'Kim tự tháp', 'Vạn Lý Trường Thành'], e: 'Vịnh Hạ Long là cảnh đẹp của Việt Nam.' },
        { c: 'th-canhdep', t: 'tf', q: 'Việt Nam có nhiều cảnh đẹp thiên nhiên và truyền thống văn hoá đặc sắc.', a: true, e: 'Đúng.' },
        { c: 'th-connguoi', t: 'mcq', q: 'Đâu là vẻ đẹp của con người Việt Nam?', o: ['Yêu nước, cần cù, nhân ái, hiếu học', 'Lười biếng, ích kỉ', 'Thờ ơ với mọi người', 'Không quan tâm đến đất nước'], e: 'Người Việt Nam yêu nước, cần cù, nhân ái, hiếu học.' },
        { c: 'th-connguoi', t: 'mcq', q: '"Tôn sư trọng đạo" nghĩa là gì?', o: ['Kính trọng thầy cô, coi trọng đạo lí', 'Chỉ thích đi chơi', 'Coi thường thầy cô', 'Chăm chỉ làm ruộng'], e: 'Tôn sư trọng đạo: kính trọng thầy, coi trọng đạo lí.' },
        { c: 'th-connguoi', t: 'mcq', q: 'Truyền thống "uống nước nhớ nguồn" nhắc chúng ta điều gì?', o: ['Biết ơn những người đã giúp đỡ, có công với mình', 'Uống nhiều nước lọc', 'Chỉ uống nước suối', 'Quên đi quá khứ'], e: 'Uống nước nhớ nguồn: biết ơn người đi trước.' },
        { c: 'th-phattrien', t: 'mcq', q: 'Điều nào cho thấy đất nước ta đang phát triển?', o: ['Trường học khang trang, cầu đường hiện đại', 'Nhà nào cũng dùng đèn dầu', 'Lớp học vách đất nhiều hơn', 'Không có điện'], e: 'Trường học, cầu đường ngày càng hiện đại.' },
        { c: 'th-phattrien', t: 'tf', q: 'Đời sống của nhân dân ta ngày càng được cải thiện.', a: true, e: 'Đúng.' },
        { c: 'th-viec', t: 'mcq', q: 'Việc làm nào thể hiện <b>tình yêu Tổ quốc</b>?', o: ['Chăm chỉ học tập, bảo vệ môi trường', 'Vẽ bậy lên di tích', 'Bẻ cành cây ở công viên', 'Vứt rác xuống hồ'], e: 'Học tốt, bảo vệ môi trường là yêu Tổ quốc.' },
        { c: 'th-viec', t: 'mcq', q: 'Tìm hiểu lịch sử dựng nước và giữ nước giúp em điều gì?', o: ['Hiểu, yêu quý và tự hào về đất nước', 'Không có ích gì', 'Chỉ để thi', 'Để khoe với bạn'], e: 'Hiểu lịch sử giúp em thêm yêu và tự hào về đất nước.' },
        { c: 'th-viec', t: 'mcq', q: 'Ý kiến "Chỉ cần yêu gia đình mình là đủ" là đúng hay sai?', o: ['Sai, cần yêu cả thầy cô, bạn bè, quê hương, Tổ quốc', 'Đúng hoàn toàn', 'Đúng với học sinh', 'Không có ý kiến'], e: 'Tình yêu Tổ quốc rộng hơn tình yêu gia đình.' },
        { c: 'th-viec', t: 'tf', q: 'Giữ gìn tài sản công cộng là một cách thể hiện tình yêu Tổ quốc.', a: true, e: 'Đúng.' },
        { c: 'th-camxuc', t: 'mcq', q: 'Em cảm thấy thế nào khi là người Việt Nam?', o: ['Tự hào', 'Xấu hổ', 'Không quan tâm', 'Buồn chán'], e: 'Em tự hào là người Việt Nam.' },
      ],
    },

    // ================================================================ BÀI 3
    {
      id: 'dd3-b3', part: 2, no: 3, title: 'Quan tâm hàng xóm láng giềng',
      summary: [
        'Biểu hiện quan tâm hàng xóm: <b>lễ phép chào hỏi</b>, đưa đồ bằng hai tay, <b>hỏi thăm</b> khi hàng xóm ốm, <b>giúp đỡ</b> khi họ cần (xách đồ, trông em), chúc Tết…',
        'Vì sao: hàng xóm là người sống gần, gắn bó với gia đình mình; "<b>Hàng xóm tắt lửa tối đèn có nhau</b>".',
        'Không nên: vứt rác sang nhà hàng xóm, làm ồn khi người khác nghỉ ngơi, cười cợt khi người khác gặp nạn.',
      ],
      questions: [
        { c: 'hx-bieuhien', t: 'mcq', q: 'Việc làm nào thể hiện sự quan tâm hàng xóm láng giềng?', o: ['Lễ phép chào hỏi, hỏi thăm khi hàng xóm bị ốm', 'Làm ngơ khi gặp hàng xóm', 'Vứt rác sang cổng nhà hàng xóm', 'Nói to khi hàng xóm đang ngủ'], e: 'Chào hỏi, hỏi thăm, giúp đỡ là quan tâm hàng xóm.' },
        { c: 'hx-bieuhien', t: 'mcq', q: 'Bà hàng xóm xách đồ nặng, em nên làm gì?', o: ['Giúp bà xách đồ về nhà', 'Đứng nhìn', 'Chạy đi chỗ khác', 'Cười bà'], e: 'Giúp đỡ bà là việc làm tốt.' },
        { c: 'hx-bieuhien', t: 'mcq', q: 'Khi đưa đồ cho người lớn, em nên đưa thế nào?', o: ['Đưa bằng hai tay', 'Ném sang', 'Đưa bằng một tay sau lưng', 'Để xuống đất'], e: 'Đưa bằng hai tay thể hiện lễ phép.' },
        { c: 'hx-bieuhien', t: 'tf', q: 'Sang nhà hàng xóm chúc Tết là việc làm thể hiện sự quan tâm.', a: true, e: 'Đúng.' },
        { c: 'hx-visao', t: 'mcq', q: 'Vì sao phải quan tâm hàng xóm láng giềng?', o: ['Vì họ sống gần, gắn bó và có thể giúp đỡ nhau khi khó khăn', 'Vì để được cho quà', 'Vì bắt buộc', 'Không cần quan tâm'], e: 'Hàng xóm gần gũi, giúp đỡ nhau lúc khó khăn.' },
        { c: 'hx-visao', t: 'mcq', q: 'Câu tục ngữ nào nói về tình cảm hàng xóm?', o: ['Hàng xóm tắt lửa tối đèn có nhau', 'Có công mài sắt có ngày nên kim', 'Ăn quả nhớ kẻ trồng cây', 'Học thầy không tày học bạn'], e: '"Hàng xóm tắt lửa tối đèn có nhau".' },
        { c: 'hx-visao', t: 'mcq', q: 'Trong truyện "Hàng xóm của cô chồn", khi được giúp đỡ chồn mẹ cảm thấy thế nào?', o: ['Cảm động, thấy khoẻ hơn nhiều', 'Tức giận', 'Không vui', 'Sợ hãi'], e: 'Chồn mẹ cảm động và thấy khoẻ hơn.' },
        { c: 'hx-ykien', t: 'mcq', q: 'Ý kiến nào đúng?', o: ['Trẻ em cũng có thể quan tâm, giúp đỡ hàng xóm bằng việc vừa sức', 'Chỉ người lớn mới cần quan tâm hàng xóm', 'Không nên quan tâm đến hàng xóm', 'Chỉ giúp hàng xóm khi được trả công'], e: 'Trẻ em cũng quan tâm hàng xóm bằng việc vừa sức.' },
        { c: 'hx-ykien', t: 'tf', q: 'Thờ ơ, không quan tâm đến hàng xóm là cách ứng xử đúng.', a: false, e: 'Sai.' },
        { c: 'hx-tinhhuong', t: 'mcq', q: 'Các bạn chơi ồn ào trước nhà bác hàng xóm đang bị ốm. Em sẽ làm gì?', o: ['Khuyên các bạn chơi chỗ khác để bác nghỉ ngơi', 'Chơi ồn hơn nữa', 'Mặc kệ', 'Rủ thêm bạn đến chơi'], e: 'Khuyên các bạn giữ yên lặng cho bác nghỉ.' },
        { c: 'hx-tinhhuong', t: 'mcq', q: 'Bác hàng xóm bận việc gấp, nhờ em trông em bé một lúc. Em nên làm gì?', o: ['Nhận lời trông em giúp bác (khi bố mẹ đồng ý)', 'Từ chối để đi xem phim', 'Giả vờ không nghe', 'Đòi bác trả tiền'], e: 'Giúp bác trong khả năng của mình.' },
        { c: 'hx-tinhhuong', t: 'mcq', q: 'Thấy em nhỏ hàng xóm bị ngã, em nên làm gì?', o: ['Đỡ em dậy, hỏi han em', 'Cười em', 'Chụp ảnh', 'Bỏ đi'], e: 'Đỡ em dậy và hỏi han.' },
      ],
    },

    // ================================================================ BÀI 4
    {
      id: 'dd3-b4', part: 3, no: 4, title: 'Ham học hỏi',
      summary: [
        'Biểu hiện ham học hỏi: chú ý nghe giảng, <b>mạnh dạn đặt câu hỏi</b> về điều chưa biết, <b>ham đọc sách</b>, thích tìm hiểu thế giới xung quanh, học hỏi từ bạn bè.',
        'Lợi ích: mở mang hiểu biết, học tập tiến bộ. Ví dụ: <b>Nguyễn Hiền</b> nhà nghèo nhưng ham học, đỗ Trạng nguyên năm 13 tuổi.',
        '"Không biết thì phải hỏi, muốn giỏi phải học"; "Học thầy không tày học bạn".',
        'Không nên: ngại hỏi, sợ sai không dám làm, lười đọc sách.',
      ],
      questions: [
        { c: 'hh-bieuhien', t: 'mcq', q: 'Biểu hiện nào thể hiện <b>ham học hỏi</b>?', o: ['Mạnh dạn hỏi thầy cô điều mình chưa hiểu', 'Ngại hỏi vì sợ bạn cười', 'Không đọc sách', 'Chép bài của bạn'], e: 'Mạnh dạn đặt câu hỏi là ham học hỏi.' },
        { c: 'hh-bieuhien', t: 'mcq', q: 'Việc làm nào <b>không</b> thể hiện ham học hỏi?', o: ['Chưa làm đã sợ sai, bỏ cuộc', 'Thích đọc sách', 'Tìm hiểu mọi thứ xung quanh', 'Học hỏi cùng bạn trong nhóm'], e: 'Sợ sai, ngại làm là thiếu ham học hỏi.' },
        { c: 'hh-bieuhien', t: 'tf', q: 'Thích đọc sách, tìm hiểu thế giới xung quanh là biểu hiện của ham học hỏi.', a: true, e: 'Đúng.' },
        { c: 'hh-nguyenhien', t: 'mcq', q: 'Cậu bé Nguyễn Hiền đã học như thế nào khi nhà nghèo phải nghỉ học?', o: ['Đứng ngoài lớp nghe giảng nhờ, mượn vở bạn về học', 'Bỏ học đi chơi', 'Chỉ ngủ', 'Không học nữa'], e: 'Nguyễn Hiền nghe giảng nhờ, mượn vở bạn, làm bài vào lá chuối.' },
        { c: 'hh-nguyenhien', t: 'mcq', q: 'Nhờ ham học hỏi, Nguyễn Hiền đã trở thành ai?', o: ['Trạng nguyên nhỏ tuổi nhất nước ta', 'Một vị tướng', 'Một nhà vua', 'Một nhạc sĩ'], e: 'Nguyễn Hiền đỗ Trạng nguyên năm 13 tuổi.' },
        { c: 'hh-loiich', t: 'mcq', q: 'Ham học hỏi mang lại lợi ích gì?', o: ['Mở mang hiểu biết, học tập tiến bộ', 'Làm mất thời gian', 'Khiến bạn bè xa lánh', 'Không có lợi ích gì'], e: 'Ham học hỏi giúp hiểu biết rộng, học tiến bộ.' },
        { c: 'hh-loiich', t: 'mcq', q: 'Câu "Không biết phải hỏi, muốn giỏi phải học" khuyên em điều gì?', o: ['Phải chăm học, mạnh dạn hỏi điều chưa biết', 'Không cần hỏi ai', 'Chỉ học khi thích', 'Giấu điều mình không biết'], e: 'Hãy hỏi khi chưa biết, chăm học để giỏi.' },
        { c: 'hh-loiich', t: 'mcq', q: 'Ý kiến "Chỉ học hỏi từ người lớn tuổi mới tiến bộ" là đúng hay sai?', o: ['Sai, có thể học hỏi cả từ bạn bè', 'Đúng', 'Đúng với học sinh lớp 3', 'Không biết'], e: '"Học thầy không tày học bạn" – bạn bè cũng là thầy.' },
        { c: 'hh-loiich', t: 'tf', q: 'Ai sinh ra cũng đã biết hết mọi thứ, không cần học hỏi.', a: false, e: 'Sai.' },
        { c: 'hh-tinhhuong', t: 'mcq', q: 'Trong giờ học có điều em chưa hiểu nhưng đã hết giờ. Em nên làm gì?', o: ['Gặp cô sau giờ học để hỏi', 'Bỏ qua luôn', 'Đoán bừa', 'Chép đáp án của bạn'], e: 'Tìm gặp cô để được giải đáp.' },
        { c: 'hh-tinhhuong', t: 'mcq', q: 'Em muốn tìm hiểu thêm về các bài toán hay. Em có thể làm gì?', o: ['Mượn sách tham khảo ở thư viện, hỏi bạn bè, thầy cô', 'Không làm gì', 'Chơi điện tử', 'Chờ người khác làm hộ'], e: 'Tìm sách ở thư viện, hỏi thầy cô, bạn bè.' },
        { c: 'hh-tinhhuong', t: 'mcq', q: 'Bạn nói: "Tớ không dám hỏi cô vì sợ các bạn cười". Em khuyên bạn thế nào?', o: ['Mạnh dạn hỏi, hỏi điều chưa biết không có gì xấu hổ', 'Đừng bao giờ hỏi', 'Hỏi bạn cho bài để chép', 'Nghỉ học'], e: 'Khuyên bạn mạnh dạn hỏi.' },
      ],
    },

    // ================================================================ BÀI 5
    {
      id: 'dd3-b5', part: 4, no: 5, title: 'Giữ lời hứa',
      summary: [
        '<b>Giữ lời hứa</b> là thực hiện đúng điều mình đã hứa: đúng hẹn, làm xong việc được giao đúng hạn…',
        'Vì sao: người giữ lời hứa được mọi người <b>tin tưởng, quý mến</b>; người hay thất hứa sẽ không ai tin.',
        'Cách giữ lời hứa: <b>chỉ hứa điều mình làm được</b>; cố gắng thực hiện; không hứa xuông, không hứa chỉ để làm vui lòng người khác.',
        'Khi không thể thực hiện lời hứa: <b>giải thích lí do và xin lỗi</b> người mình đã hứa.',
      ],
      questions: [
        { c: 'lh-bieuhien', t: 'mcq', q: 'Việc làm nào thể hiện <b>giữ lời hứa</b>?', o: ['Đến đúng giờ hẹn với bạn', 'Hứa trả sách nhưng giữ luôn', 'Hẹn bạn rồi quên', 'Hứa giúp mẹ rồi đi chơi'], e: 'Đúng hẹn là giữ lời hứa.' },
        { c: 'lh-bieuhien', t: 'mcq', q: 'Trong câu chuyện, cậu bé đứng gác kho đạn đến tối vẫn chưa về vì sao?', o: ['Vì đã hứa gác cho đến khi có người tới thay', 'Vì bị lạc đường', 'Vì đang chơi', 'Vì sợ về nhà'], e: 'Cậu bé giữ đúng lời hứa.' },
        { c: 'lh-bieuhien', t: 'mcq', q: 'Minh đã hứa nấu cơm giúp mẹ. Các bạn rủ đi chơi, Minh từ chối. Việc làm của Minh thể hiện điều gì?', o: ['Minh biết giữ lời hứa', 'Minh không thích bạn', 'Minh lười chơi', 'Minh nói dối'], e: 'Minh giữ lời hứa với mẹ.' },
        { c: 'lh-visao', t: 'mcq', q: 'Vì sao phải giữ lời hứa?', o: ['Để được mọi người tin tưởng, quý mến', 'Để được cho tiền', 'Vì không còn cách nào khác', 'Không cần giữ lời hứa'], e: 'Giữ lời hứa tạo được lòng tin.' },
        { c: 'lh-visao', t: 'mcq', q: 'Điều gì xảy ra với người hay thất hứa?', o: ['Dần dần không ai tin lời người đó nữa', 'Được mọi người quý hơn', 'Có nhiều bạn hơn', 'Không có gì xảy ra'], e: 'Người hay thất hứa mất lòng tin của mọi người.' },
        { c: 'lh-visao', t: 'tf', q: 'Hứa với em nhỏ thì không cần giữ lời.', a: false, e: 'Sai. Hứa với ai cũng cần giữ lời.' },
        { c: 'lh-cach', t: 'mcq', q: 'Để giữ được lời hứa, em nên làm gì?', o: ['Chỉ hứa những điều mình chắc chắn làm được', 'Hứa thật nhiều cho mọi người vui', 'Hứa xuông cho xong', 'Không bao giờ nói chuyện'], e: 'Chỉ hứa điều mình làm được.' },
        { c: 'lh-cach', t: 'mcq', q: 'Khi không thể thực hiện được lời hứa, em nên làm gì?', o: ['Giải thích lí do và xin lỗi người mình đã hứa', 'Im lặng, coi như không có gì', 'Đổ lỗi cho người khác', 'Trốn tránh người đó'], e: 'Giải thích và xin lỗi.' },
        { c: 'lh-cach', t: 'tf', q: 'Không nên hứa chỉ để làm vui lòng người khác khi mình không làm được.', a: true, e: 'Đúng.' },
        { c: 'lh-tinhhuong', t: 'mcq', q: 'Em hẹn đến dự sinh nhật bạn nhưng bị ốm. Em nên làm gì?', o: ['Gọi điện báo cho bạn, xin lỗi và chúc mừng bạn', 'Không báo gì cả', 'Cố đi dù đang sốt cao', 'Nói dối là quên'], e: 'Báo cho bạn, giải thích và xin lỗi.' },
        { c: 'lh-tinhhuong', t: 'mcq', q: 'Em đã hứa với mẹ không ăn kẹo buổi tối. Tối nay em thấy hộp kẹo. Em sẽ làm gì?', o: ['Nhắc mình giữ lời hứa, cất hộp kẹo đi', 'Ăn lén', 'Ăn rồi nói dối mẹ', 'Ăn hết cả hộp'], e: 'Tự nhắc bản thân giữ lời hứa.' },
        { c: 'lh-tinhhuong', t: 'mcq', q: 'Bạn mượn truyện của em và hứa trả nhưng lại làm mất. Bạn nên làm gì?', o: ['Xin lỗi và tìm cách đền lại', 'Im lặng không nói', 'Nói là em chưa cho mượn', 'Tránh mặt em'], e: 'Thành thật xin lỗi và đền lại.' },
      ],
    },

    // ================================================================ BÀI 6
    {
      id: 'dd3-b6', part: 5, no: 6, title: 'Tích cực hoàn thành nhiệm vụ',
      summary: [
        'Biểu hiện: <b>xung phong</b> nhận nhiệm vụ, <b>chủ động</b> lập kế hoạch, nhiệt tình, sáng tạo, hoàn thành đúng hạn.',
        'Lợi ích: học tập tiến bộ, <b>tự tin</b>, được mọi người tin tưởng, yêu mến. Nếu không tích cực: rụt rè, bỏ lỡ cơ hội rèn luyện.',
        'Các bước hoàn thành nhiệm vụ: <b>1. Xác định nhiệm vụ → 2. Lập kế hoạch</b> (việc cần làm, cách làm, thời gian) <b>→ 3. Thực hiện theo kế hoạch → 4. Đánh giá kết quả</b>.',
        'Nhiệm vụ mình không thích cũng cần cố gắng làm tốt.',
      ],
      questions: [
        { c: 'nv-bieuhien', t: 'mcq', q: 'Biểu hiện nào thể hiện <b>tích cực hoàn thành nhiệm vụ</b>?', o: ['Xung phong nhận việc, chủ động, nhiệt tình làm', 'Đùn đẩy việc cho bạn', 'Làm qua loa cho xong', 'Để đến hạn mới làm vội'], e: 'Xung phong, chủ động, nhiệt tình.' },
        { c: 'nv-bieuhien', t: 'mcq', q: 'Lớp làm báo tường chào mừng 20/11. Bạn nào tích cực hoàn thành nhiệm vụ?', o: ['Bạn xung phong, cùng nhóm lập kế hoạch và làm đúng hạn', 'Bạn trốn việc đi chơi', 'Bạn chê bai mà không làm', 'Bạn chờ người khác làm hết'], e: 'Xung phong, có kế hoạch, làm đúng hạn.' },
        { c: 'nv-bieuhien', t: 'tf', q: 'Chỉ làm tốt những nhiệm vụ mình thích là đủ.', a: false, e: 'Sai. Nhiệm vụ nào cũng cần cố gắng làm tốt.' },
        { c: 'nv-loiich', t: 'mcq', q: 'Vì sao Hân trở nên mạnh dạn, tự tin và học tiến bộ?', o: ['Vì Hân tích cực phát biểu, hoàn thành tốt nhiệm vụ, tham gia nhiều hoạt động', 'Vì Hân được cho quà', 'Vì Hân nghỉ học nhiều', 'Vì Hân ít nói'], e: 'Hân tích cực hoàn thành nhiệm vụ.' },
        { c: 'nv-loiich', t: 'mcq', q: 'Tích cực hoàn thành nhiệm vụ mang lại điều gì?', o: ['Tiến bộ, tự tin, được mọi người tin tưởng', 'Mệt mỏi, không có ích', 'Bị bạn bè xa lánh', 'Không có gì'], e: 'Giúp em tiến bộ và được tin tưởng.' },
        { c: 'nv-loiich', t: 'mcq', q: 'Nếu không tích cực hoàn thành nhiệm vụ, điều gì có thể xảy ra?', o: ['Rụt rè, bỏ lỡ cơ hội rèn luyện, ảnh hưởng đến tập thể', 'Học giỏi hơn', 'Được khen nhiều hơn', 'Tự tin hơn'], e: 'Em sẽ rụt rè và bỏ lỡ cơ hội.' },
        { c: 'nv-buoc', t: 'mcq', q: 'Bước <b>đầu tiên</b> để hoàn thành tốt nhiệm vụ là gì?', o: ['Xác định nhiệm vụ', 'Đánh giá kết quả', 'Thực hiện ngay không cần nghĩ', 'Khoe với bạn'], e: 'Bước 1: Xác định nhiệm vụ.' },
        { c: 'nv-buoc', t: 'mcq', q: 'Thứ tự đúng các bước hoàn thành nhiệm vụ là:', o: ['Xác định nhiệm vụ → Lập kế hoạch → Thực hiện → Đánh giá', 'Thực hiện → Lập kế hoạch → Xác định → Đánh giá', 'Đánh giá → Thực hiện → Xác định', 'Lập kế hoạch → Đánh giá → Thực hiện'], e: 'Xác định → Lập kế hoạch → Thực hiện → Đánh giá kết quả.' },
        { c: 'nv-buoc', t: 'mcq', q: 'Khi lập kế hoạch, em cần xác định những gì?', o: ['Các việc cần làm, cách làm và thời gian thực hiện', 'Chỉ cần xác định giờ ăn', 'Ai sẽ làm hộ mình', 'Không cần xác định gì'], e: 'Liệt kê việc, cách làm, thời gian.' },
        { c: 'nv-buoc', t: 'tf', q: 'Sau khi làm xong nhiệm vụ, em nên đánh giá lại kết quả.', a: true, e: 'Đúng. Đó là bước 4.' },
        { c: 'nv-tinhhuong', t: 'mcq', q: 'Em được giao trực nhật lớp nhưng muốn đi chơi sớm. Em sẽ làm gì?', o: ['Trực nhật xong rồi mới đi chơi', 'Bỏ trực nhật', 'Nhờ bạn làm hộ không báo cô', 'Làm qua loa'], e: 'Hoàn thành nhiệm vụ trước đã.' },
        { c: 'nv-tinhhuong', t: 'mcq', q: 'Bạn trong nhóm không chịu làm phần việc của mình. Em nên làm gì?', o: ['Nhắc nhở, động viên bạn cùng làm', 'Mắng bạn', 'Bỏ nhóm', 'Làm hộ mà không nói gì'], e: 'Nhắc nhở, động viên bạn.' },
      ],
    },

    // ================================================================ BÀI 7
    {
      id: 'dd3-b7', part: 6, no: 7, title: 'Khám phá bản thân',
      summary: [
        'Mỗi người đều có <b>điểm mạnh</b> (tốt bụng, cẩn thận, hát hay…) và <b>điểm yếu</b> (nhút nhát, cẩu thả, sợ nước…).',
        'Cần biết điểm mạnh, điểm yếu để <b>phát huy điểm mạnh, khắc phục điểm yếu</b>, tự tin và tiến bộ.',
        'Cách khám phá bản thân: tự suy ngẫm, viết ra; <b>hỏi ý kiến</b> bố mẹ, thầy cô, bạn bè; tham gia hoạt động tập thể; tự đánh giá kết quả học tập; lập kế hoạch rèn luyện.',
      ],
      questions: [
        { c: 'kp-diem', t: 'mcq', q: 'Đâu là một <b>điểm mạnh</b>?', o: ['Tốt bụng, cẩn thận', 'Nhút nhát', 'Cẩu thả', 'Hay cáu giận'], e: 'Tốt bụng, cẩn thận là điểm mạnh.' },
        { c: 'kp-diem', t: 'mcq', q: 'Đâu là một <b>điểm yếu</b> cần khắc phục?', o: ['Nhút nhát, không dám phát biểu', 'Chăm chỉ', 'Hòa đồng', 'Trung thực'], e: 'Nhút nhát là điểm yếu.' },
        { c: 'kp-diem', t: 'tf', q: 'Ai cũng có điểm mạnh và điểm yếu.', a: true, e: 'Đúng.' },
        { c: 'kp-khacphuc', t: 'mcq', q: 'Bạn nhỏ sợ nước. Bạn nên làm gì để khắc phục?', o: ['Đi học bơi', 'Không bao giờ đến gần nước', 'Giấu mọi người', 'Chê bạn biết bơi'], e: 'Học bơi để không còn sợ nước.' },
        { c: 'kp-khacphuc', t: 'mcq', q: 'Bạn nhút nhát nên làm gì?', o: ['Mạnh dạn phát biểu, tham gia hoạt động tập thể', 'Ngồi một mình', 'Không nói chuyện với ai', 'Nghỉ học'], e: 'Mạnh dạn tham gia hoạt động sẽ bớt nhút nhát.' },
        { c: 'kp-visao', t: 'mcq', q: 'Vì sao cần biết điểm mạnh, điểm yếu của bản thân?', o: ['Để phát huy điểm mạnh, khắc phục điểm yếu và tiến bộ', 'Để khoe với bạn', 'Để chê người khác', 'Không cần biết'], e: 'Biết mình để tiến bộ.' },
        { c: 'kp-visao', t: 'mcq', q: 'Hà múa đẹp nhưng từ chối tham gia văn nghệ vì nghĩ mình không biết múa. Điều đó cho thấy gì?', o: ['Hà chưa biết điểm mạnh của bản thân', 'Hà rất hiểu mình', 'Hà lười', 'Hà không thích bạn'], e: 'Hà chưa nhận ra điểm mạnh của mình.' },
        { c: 'kp-cach', t: 'mcq', q: 'Cách nào giúp em khám phá bản thân?', o: ['Hỏi ý kiến bạn bè, thầy cô, bố mẹ về mình', 'Không bao giờ nghe ai nhận xét', 'Chỉ chơi một mình', 'Không làm gì cả'], e: 'Lắng nghe nhận xét của mọi người.' },
        { c: 'kp-cach', t: 'mcq', q: 'Bạn Hiền khám phá bản thân bằng cách nào?', o: ['Viết ra điểm mạnh, điểm yếu, hỏi ý kiến người thân, lập kế hoạch rèn luyện', 'Ngủ thật nhiều', 'Xem ti vi cả ngày', 'Không nói chuyện với ai'], e: 'Suy ngẫm, hỏi ý kiến, lập kế hoạch.' },
        { c: 'kp-cach', t: 'mcq', q: 'Ý kiến "Chỉ cần nghe nhận xét của bố mẹ là đủ" đúng hay sai?', o: ['Sai, nên lắng nghe nhiều người: thầy cô, bạn bè, anh chị', 'Đúng', 'Đúng với học sinh', 'Không biết'], e: 'Nghe nhiều người để có nhiều góc nhìn.' },
        { c: 'kp-cach', t: 'tf', q: 'Tham gia các hoạt động ở trường, lớp giúp em phát hiện khả năng mới của mình.', a: true, e: 'Đúng.' },
        { c: 'kp-cach', t: 'mcq', q: 'Khi bạn chỉ ra điểm yếu của em, em nên làm gì?', o: ['Cảm ơn bạn và cố gắng sửa', 'Giận bạn', 'Cãi lại', 'Không chơi với bạn nữa'], e: 'Lắng nghe, cảm ơn và sửa đổi.' },
      ],
    },

    // ================================================================ BÀI 8
    {
      id: 'dd3-b8', part: 7, no: 8, title: 'Xử lí bất hoà với bạn bè',
      summary: [
        'Biểu hiện bất hoà: tranh cãi, tẩy chay bạn, áp đặt ý kiến, nói xấu sau lưng, đổ lỗi cho nhau, tranh giành đồ vật.',
        'Nếu không xử lí: dễ xung đột, tình bạn rạn nứt. Xử lí tốt: thoải mái, được bạn quý, tình bạn đẹp hơn.',
        'Cách xử lí: <b>bình tĩnh</b> → <b>tìm hiểu nguyên nhân</b> → <b>nói chuyện, lắng nghe</b> (không cắt lời) → nếu có lỗi thì <b>thành thật xin lỗi</b> → vui vẻ làm hoà. Có thể nhờ bạn bè, thầy cô giúp.',
        'Không nên: im lặng giận dỗi, nói xấu bạn, quát tháo.',
      ],
      questions: [
        { c: 'bh-bieuhien', t: 'mcq', q: 'Đâu là biểu hiện của <b>bất hoà</b> với bạn bè?', o: ['Tranh cãi, nói xấu sau lưng nhau', 'Cùng nhau học bài', 'Chia sẻ đồ chơi', 'Giúp bạn khi bạn ốm'], e: 'Tranh cãi, nói xấu là biểu hiện bất hoà.' },
        { c: 'bh-bieuhien', t: 'mcq', q: 'Rủ cả lớp không chơi với một bạn là biểu hiện gì?', o: ['Tẩy chay bạn, gây bất hoà', 'Đoàn kết', 'Quan tâm bạn', 'Giúp đỡ bạn'], e: 'Đó là tẩy chay, gây bất hoà.' },
        { c: 'bh-bieuhien', t: 'tf', q: 'Luôn cho rằng mình đúng, phản đối mọi ý kiến của bạn có thể gây bất hoà.', a: true, e: 'Đúng.' },
        { c: 'bh-loiich', t: 'mcq', q: 'Nếu không xử lí bất hoà, điều gì có thể xảy ra?', o: ['Xung đột, tình bạn rạn nứt', 'Tình bạn tốt hơn', 'Được nhiều bạn hơn', 'Không có gì'], e: 'Bất hoà kéo dài làm rạn nứt tình bạn.' },
        { c: 'bh-loiich', t: 'mcq', q: 'Xử lí tốt bất hoà giúp em điều gì?', o: ['Tinh thần thoải mái, được bạn quý, tình bạn đẹp', 'Mất bạn', 'Bị phạt', 'Buồn hơn'], e: 'Giúp em vui vẻ và giữ được tình bạn.' },
        { c: 'bh-cach', t: 'mcq', q: 'Việc <b>đầu tiên</b> nên làm khi có bất hoà với bạn là gì?', o: ['Bình tĩnh', 'Quát to', 'Đánh bạn', 'Bỏ đi mãi mãi'], e: 'Bình tĩnh trước, rồi tìm hiểu nguyên nhân.' },
        { c: 'bh-cach', t: 'mcq', q: 'Khi nói chuyện với bạn để làm hoà, em cần làm gì?', o: ['Lắng nghe, không cắt lời bạn', 'Nói át lời bạn', 'Chỉ nói ý mình', 'Nói xấu bạn'], e: 'Bình tĩnh lắng nghe, không chen ngang.' },
        { c: 'bh-cach', t: 'mcq', q: 'Nếu mình có lỗi trong bất hoà, em nên làm gì?', o: ['Thành thật xin lỗi bạn', 'Đổ lỗi cho bạn', 'Im lặng giận dỗi', 'Kể xấu bạn với người khác'], e: 'Thành thật xin lỗi.' },
        { c: 'bh-cach', t: 'mcq', q: 'Em lỡ làm gãy thước của bạn. Em nên làm gì?', o: ['Xin lỗi và đền bạn chiếc thước khác', 'Giấu đi', 'Đổ lỗi cho bạn khác', 'Không nói gì'], e: 'Xin lỗi và đền lại.' },
        { c: 'bh-cach', t: 'tf', q: 'Im lặng giận dỗi là cách tốt nhất để xử lí bất hoà.', a: false, e: 'Sai. Cần nói chuyện để hiểu nhau.' },
        { c: 'bh-giup', t: 'mcq', q: 'Thấy hai bạn đang cãi nhau, Tuấn đã làm gì?', o: ['Lắng nghe, giúp hai bạn nhận ra đúng sai để làm lành', 'Cổ vũ hai bạn cãi tiếp', 'Bỏ đi', 'Cười hai bạn'], e: 'Tuấn giúp các bạn làm hoà.' },
        { c: 'bh-giup', t: 'mcq', q: 'Khi không tự xử lí được bất hoà, em có thể nhờ ai?', o: ['Thầy cô hoặc bạn bè giúp hoà giải', 'Người lạ', 'Không nhờ ai, đánh nhau', 'Nhờ bạn đi đánh hộ'], e: 'Nhờ thầy cô, bạn bè giúp đỡ.' },
      ],
    },

    // ================================================================ BÀI 9
    {
      id: 'dd3-b9', part: 8, no: 9, title: 'Đi bộ an toàn',
      summary: [
        'Đi bộ trên <b>vỉa hè</b> hoặc sát <b>lề đường bên phải</b>; không dàn hàng ngang, không chơi đùa dưới lòng đường.',
        'Sang đường: đi trên <b>vạch kẻ đường cho người đi bộ</b>, theo <b>đèn tín hiệu</b>, dùng <b>cầu vượt, hầm đi bộ</b>; quan sát kĩ; trẻ em sang đường cùng người lớn.',
        'Không trèo qua dải phân cách, không chơi gần đường tàu hoả.',
        'Tuân thủ quy tắc khi đi bộ để <b>bảo đảm an toàn</b> cho mình và mọi người.',
      ],
      questions: [
        { c: 'db-quytac', t: 'mcq', q: 'Khi đi bộ trên đường phố, em đi ở đâu?', o: ['Trên vỉa hè hoặc sát lề đường bên phải', 'Giữa lòng đường', 'Trên dải phân cách', 'Bên trái lòng đường'], e: 'Đi trên vỉa hè hoặc sát lề đường bên phải.' },
        { c: 'db-quytac', t: 'mcq', q: 'Khi sang đường, em nên đi ở đâu?', o: ['Trên vạch kẻ đường cho người đi bộ hoặc cầu vượt', 'Chỗ nào gần nhất', 'Trèo qua dải phân cách', 'Chạy thật nhanh qua đường'], e: 'Dùng vạch kẻ đường, cầu vượt, hầm đi bộ.' },
        { c: 'db-quytac', t: 'mcq', q: 'Trẻ em sang đường ở nơi đông xe cần làm gì?', o: ['Đi cùng người lớn, quan sát cẩn thận', 'Tự chạy qua thật nhanh', 'Vừa đi vừa xem điện thoại', 'Nhắm mắt đi qua'], e: 'Sang đường cùng người lớn.' },
        { c: 'db-quytac', t: 'tf', q: 'Đi bộ dàn hàng ngang trên đường là an toàn.', a: false, e: 'Sai. Dàn hàng ngang gây cản trở, dễ bị tai nạn.' },
        { c: 'db-quytac', t: 'tf', q: 'Có thể đi qua đường bằng cầu vượt hoặc hầm dành cho người đi bộ.', a: true, e: 'Đúng.' },
        { c: 'db-nguyhiem', t: 'mcq', q: 'Hành vi nào <b>nguy hiểm</b> khi đi bộ?', o: ['Trèo qua dải phân cách để sang đường', 'Đi trên vỉa hè', 'Sang đường ở vạch kẻ', 'Đi cùng người lớn'], e: 'Trèo qua dải phân cách rất nguy hiểm.' },
        { c: 'db-nguyhiem', t: 'mcq', q: 'Vì sao không được chơi đùa gần đường tàu hoả?', o: ['Rất nguy hiểm, có thể bị tàu đâm', 'Vì bị bẩn quần áo', 'Vì ồn ào', 'Không có lí do'], e: 'Chơi gần đường tàu có thể nguy hiểm tính mạng.' },
        { c: 'db-nguyhiem', t: 'mcq', q: 'Các bạn thả diều ngay trên lòng đường có thể gặp nguy hiểm gì?', o: ['Bị xe va phải', 'Diều bay cao hơn', 'Được khen', 'Không có nguy hiểm gì'], e: 'Có thể bị xe máy, ô tô va phải.' },
        { c: 'db-visao', t: 'mcq', q: 'Vì sao phải tuân thủ quy tắc an toàn khi đi bộ?', o: ['Để bảo đảm an toàn cho bản thân và người khác', 'Để đi nhanh hơn', 'Vì sợ bị chụp ảnh', 'Không cần tuân thủ'], e: 'Để an toàn cho mình và mọi người.' },
        { c: 'db-tinhhuong', t: 'mcq', q: 'Em cần sang đường nhưng xe cộ đông, không có người lớn đi cùng. Em làm gì?', o: ['Nhờ người lớn giúp đỡ sang đường', 'Chạy qua thật nhanh', 'Đi lùi qua đường', 'Đứng giữa đường chờ'], e: 'Nhờ người lớn giúp.' },
        { c: 'db-tinhhuong', t: 'mcq', q: 'Các bạn rủ em đi dàn hàng ngang trên đường cho vui. Em sẽ làm gì?', o: ['Từ chối và khuyên các bạn đi thành hàng một sát lề', 'Đồng ý ngay', 'Chạy lên trước các bạn', 'Rủ thêm bạn'], e: 'Từ chối, khuyên các bạn đi an toàn.' },
        { c: 'db-tinhhuong', t: 'mcq', fig: 'street', q: 'Trong hình, bạn nhỏ nên sang đường ở đâu?', o: ['Ở vạch kẻ đường cho người đi bộ', 'Chỗ có ô tô', 'Giữa lòng đường xa vạch kẻ', 'Bất cứ chỗ nào'], e: 'Sang đường ở vạch kẻ cho người đi bộ.' },
      ],
    },

    // ================================================================ BÀI 10
    {
      id: 'dd3-b10', part: 8, no: 10, title: 'An toàn khi tham gia các phương tiện giao thông', figure: 'light',
      summary: [
        '<b>Đèn tín hiệu</b>: đèn xanh được đi, đèn vàng chuẩn bị dừng, đèn đỏ dừng lại.',
        '<b>Xe máy, xe đạp điện</b>: đội <b>mũ bảo hiểm</b>, ngồi ngay ngắn. <b>Ô tô</b>: thắt <b>dây an toàn</b>, không thò đầu, tay ra ngoài cửa. <b>Tàu thuyền</b>: mặc <b>áo phao</b>. <b>Máy bay</b>: nghe hướng dẫn, thắt dây an toàn. Lên xuống tàu xe: xếp hàng, không chen lấn.',
        '<b>Đi xe đạp</b>: đi bên phải, không đi hàng ba, không buông hai tay, không đánh võng.',
        'Tuân thủ quy tắc để <b>bảo đảm an toàn</b> cho mình và người xung quanh.',
      ],
      questions: [
        { c: 'pt-den', t: 'mcq', q: 'Gặp <b>đèn đỏ</b>, người tham gia giao thông phải làm gì?', o: ['Dừng lại', 'Đi nhanh qua', 'Đi chậm', 'Bấm còi rồi đi'], e: 'Đèn đỏ: dừng lại.' },
        { c: 'pt-den', t: 'mcq', q: '<b>Đèn vàng</b> báo hiệu điều gì?', o: ['Chuẩn bị dừng lại', 'Được đi nhanh', 'Được rẽ tự do', 'Không có ý nghĩa'], e: 'Đèn vàng: chuẩn bị dừng.' },
        { c: 'pt-den', t: 'tf', q: 'Đèn xanh là được đi.', a: true, e: 'Đúng.' },
        { c: 'pt-quytac', t: 'mcq', q: 'Khi ngồi sau xe máy, em phải làm gì?', o: ['Đội mũ bảo hiểm, cài quai', 'Đứng lên yên xe', 'Buông hai tay', 'Quay ngang quay ngửa'], e: 'Luôn đội mũ bảo hiểm.' },
        { c: 'pt-quytac', t: 'mcq', q: 'Khi ngồi trên ô tô, em cần làm gì?', o: ['Thắt dây an toàn, không thò đầu ra cửa sổ', 'Đứng trên ghế', 'Thò tay ra ngoài vẫy', 'Mở cửa khi xe đang chạy'], e: 'Thắt dây an toàn, không thò đầu tay ra ngoài.' },
        { c: 'pt-quytac', t: 'mcq', q: 'Khi đi thuyền, đi phà, em cần làm gì?', o: ['Mặc áo phao, ngồi yên', 'Đứng lên ngồi xuống liên tục', 'Nhoài người ra ngoài', 'Nhảy xuống nước'], e: 'Mặc áo phao và ngồi yên.' },
        { c: 'pt-quytac', t: 'mcq', q: 'Khi lên tàu, xe, em nên làm thế nào?', o: ['Xếp hàng theo thứ tự, không chen lấn', 'Chen lên trước', 'Xô đẩy người khác', 'Chạy vượt lên'], e: 'Xếp hàng, không chen lấn.' },
        { c: 'pt-quytac', t: 'mcq', q: 'Khi đi máy bay, em cần làm gì?', o: ['Nghe hướng dẫn của tiếp viên, thắt dây an toàn', 'Chạy nhảy trên lối đi', 'Đứng lên khi máy bay cất cánh', 'Không nghe ai hướng dẫn'], e: 'Nghe hướng dẫn và thắt dây an toàn.' },
        { c: 'pt-xedap', t: 'mcq', q: 'Hành vi nào <b>sai</b> khi đi xe đạp?', o: ['Buông hai tay khi đạp xe', 'Đi bên phải đường', 'Đi chậm khi đông người', 'Quan sát trước khi rẽ'], e: 'Buông hai tay dễ mất thăng bằng, gây tai nạn.' },
        { c: 'pt-xedap', t: 'tf', q: 'Đi xe đạp hàng ba, hàng bốn trên đường là an toàn.', a: false, e: 'Sai.' },
        { c: 'pt-hauqua', t: 'mcq', q: 'Xe máy vượt đèn đỏ có thể gây hậu quả gì?', o: ['Gây tai nạn giao thông', 'Đến nơi sớm hơn an toàn', 'Được khen', 'Không có hậu quả'], e: 'Vượt đèn đỏ rất dễ gây tai nạn.' },
        { c: 'pt-hauqua', t: 'mcq', q: 'Bạn em ngồi sau xe máy nhưng không chịu đội mũ bảo hiểm. Em khuyên bạn điều gì?', o: ['Đội mũ bảo hiểm để bảo vệ đầu khi có va chạm', 'Không cần đội', 'Đội mũ lưỡi trai là đủ', 'Cầm mũ trên tay'], e: 'Mũ bảo hiểm bảo vệ đầu.' },
      ],
    },
  ];

  const SUBJECT = { id: 'daoduc', grade: 3, name: 'Đạo đức', book: 'Kết nối tri thức', icon: '🤝', parts: PARTS, lessons: LESSONS };
  const api = { SUBJECT };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.ONTAP_SUBJECTS = root.ONTAP_SUBJECTS || []).push(SUBJECT);
})(typeof window !== 'undefined' ? window : globalThis);
