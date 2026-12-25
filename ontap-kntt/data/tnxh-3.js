/*
 * Ngân hàng câu hỏi ôn tập Tự nhiên và Xã hội 3 — theo bộ sách Kết nối tri thức với cuộc sống.
 * Câu hỏi do SaoÔn tự soạn dựa trên kiến thức từng bài (không chép nguyên văn sách).
 * Các bài "Ôn tập chủ đề" (4, 8, 12, 17, 25, 30) không tách riêng: dùng "Kiểm tra chủ đề" trong app.
 * Số bài (no) giữ đúng số trong sách.
 */
(function (root) {
  'use strict';
  const PARTS = [
    { id: 1, short: 'chủ đề 1', name: 'Chủ đề 1. Gia đình' },
    { id: 2, short: 'chủ đề 2', name: 'Chủ đề 2. Trường học' },
    { id: 3, short: 'chủ đề 3', name: 'Chủ đề 3. Cộng đồng địa phương' },
    { id: 4, short: 'chủ đề 4', name: 'Chủ đề 4. Thực vật và động vật' },
    { id: 5, short: 'chủ đề 5', name: 'Chủ đề 5. Con người và sức khoẻ' },
    { id: 6, short: 'chủ đề 6', name: 'Chủ đề 6. Trái Đất và bầu trời' },
  ];

  const LESSONS = [
    // ================================================================ BÀI 1
    {
      id: 'xh3-b1', part: 1, no: 1, title: 'Họ hàng và những ngày kỉ niệm của gia đình',
      summary: [
        '<b>Họ nội</b> là họ hàng bên bố: ông bà nội, bác, chú, cô… <b>Họ ngoại</b> là họ hàng bên mẹ: ông bà ngoại, bác, cậu, dì…',
        'Cách xưng hô: anh trai của bố là <b>bác</b>, em trai của bố là <b>chú</b>, chị hoặc em gái của bố là <b>bác/cô</b>; anh hoặc em trai của mẹ là <b>bác/cậu</b>, em gái của mẹ là <b>dì</b>; con của bác, chú, cô, cậu, dì là <b>anh, chị, em họ</b>.',
        'Thể hiện tình cảm với họ hàng: hỏi thăm sức khoẻ, giúp đỡ, chơi cùng anh chị em họ, tặng quà…',
        '<b>Ngày kỉ niệm</b> của gia đình: sinh nhật, ngày cưới của bố mẹ, ngày giỗ, ngày em bé ra đời, ngày em vào lớp 1… Những ngày này giúp mọi người <b>gắn bó, yêu thương</b> nhau hơn.',
      ],
      questions: [
        { c: 'hh-noingoai', t: 'mcq', q: 'Ai là họ hàng bên <b>nội</b> của em?', o: ['Ông bà nội, anh trai của bố', 'Ông bà ngoại', 'Em gái của mẹ', 'Anh trai của mẹ'], e: 'Họ nội là họ hàng bên bố.' },
        { c: 'hh-noingoai', t: 'mcq', q: 'Ai là họ hàng bên <b>ngoại</b> của em?', o: ['Em gái của mẹ', 'Anh trai của bố', 'Ông bà nội', 'Em trai của bố'], e: 'Họ ngoại là họ hàng bên mẹ.' },
        { c: 'hh-noingoai', t: 'tf', q: 'Họ hàng bên ngoại là những người thân bên mẹ.', a: true, e: 'Đúng.' },
        { c: 'hh-xungho', t: 'mcq', q: 'Hoa gọi <b>anh trai của bố</b> là gì?', o: ['Bác', 'Cậu', 'Dì', 'Chú'], e: 'Anh trai của bố gọi là bác.' },
        { c: 'hh-xungho', t: 'mcq', q: 'Hoa gọi <b>em gái của mẹ</b> là gì?', o: ['Dì', 'Cô', 'Bác', 'Thím'], e: 'Em gái của mẹ gọi là dì.' },
        { c: 'hh-xungho', t: 'mcq', q: 'Em gọi <b>em trai của bố</b> là gì?', o: ['Chú', 'Cậu', 'Bác', 'Dượng'], e: 'Em trai của bố gọi là chú.' },
        { c: 'hh-xungho', t: 'mcq', q: 'Em gọi <b>em trai của mẹ</b> là gì?', o: ['Cậu', 'Chú', 'Bác', 'Dì'], e: 'Em trai của mẹ gọi là cậu.' },
        { c: 'hh-xungho', t: 'mcq', q: 'Con của bác, chú, cô, cậu, dì được gọi là gì?', o: ['Anh, chị, em họ', 'Anh, chị, em ruột', 'Cháu nội', 'Ông bà'], e: 'Con của bác, chú, cô, cậu, dì là anh, chị, em họ.' },
        { c: 'hh-tinhcam', t: 'mcq', q: 'Việc làm nào thể hiện tình cảm với họ hàng?', o: ['Hỏi thăm sức khoẻ ông bà, cô chú', 'Không chào khi gặp', 'Tranh đồ chơi của em họ', 'Nói trống không với bác'], e: 'Hỏi thăm, giúp đỡ, chơi cùng anh chị em họ là thể hiện tình cảm.' },
        { c: 'hh-tinhcam', t: 'tf', q: 'Tặng quà sinh nhật cho em họ là một cách thể hiện tình cảm.', a: true, e: 'Đúng.' },
        { c: 'hh-kiniem', t: 'mcq', q: 'Ngày nào là <b>ngày kỉ niệm</b> của gia đình?', o: ['Ngày sinh nhật, ngày cưới của bố mẹ', 'Ngày thứ Hai hằng tuần', 'Ngày đi chợ', 'Ngày mưa to'], e: 'Ngày kỉ niệm: sinh nhật, ngày cưới, ngày giỗ, ngày em bé ra đời…' },
        { c: 'hh-kiniem', t: 'mcq', q: 'Những ngày kỉ niệm có ý nghĩa gì với gia đình?', o: ['Giúp mọi người gắn bó, yêu thương nhau hơn', 'Để được nghỉ học', 'Không có ý nghĩa gì', 'Để mua thật nhiều đồ'], e: 'Ngày kỉ niệm giúp các thành viên gắn bó, thể hiện tình cảm với nhau.' },
        { c: 'hh-kiniem', t: 'tf', q: 'Ngày Minh vào lớp 1 và ngày mẹ sinh em bé là những sự kiện đáng nhớ của gia đình Minh.', a: true, e: 'Đúng.' },
      ],
    },

    // ================================================================ BÀI 2
    {
      id: 'xh3-b2', part: 1, no: 2, title: 'Phòng tránh hoả hoạn khi ở nhà',
      summary: [
        'Nguyên nhân gây cháy nhà: đốt lửa gần vật dễ cháy (rơm, giấy), <b>chập điện</b>, vừa sạc vừa dùng điện thoại, <b>nghịch lửa</b>, để xăng gần bếp, quên tắt bàn là, cắm quá nhiều đồ vào một ổ điện.',
        'Hoả hoạn gây thiệt hại về <b>người</b> (bị thương, mất mạng) và <b>tài sản</b> (nhà cửa, đồ đạc bị cháy).',
        'Khi có cháy: bình tĩnh, <b>kêu cứu</b>, báo người lớn, gọi <b>114</b>; thoát ra bằng <b>cầu thang bộ</b>, không đi thang máy; dùng khăn ướt che mũi miệng, cúi thấp người.',
        'Trẻ em <b>không tự dập lửa</b>, không quay lại lấy đồ.',
      ],
      questions: [
        { c: 'hh-nguyennhan', t: 'mcq', q: 'Việc nào có thể <b>gây cháy nhà</b>?', o: ['Vừa sạc vừa chơi điện thoại', 'Tắt bàn là khi không dùng', 'Để diêm xa tầm tay trẻ em', 'Rút phích cắm khi ra khỏi nhà'], e: 'Vừa sạc vừa dùng điện thoại dễ gây chập, cháy.' },
        { c: 'hh-nguyennhan', t: 'mcq', q: 'Để can xăng ở đâu là <b>nguy hiểm</b>?', o: ['Gần bếp lửa', 'Xa bếp, nơi thoáng mát', 'Trong kho có khoá', 'Xa tầm tay trẻ em'], e: 'Xăng rất dễ cháy, không để gần bếp lửa.' },
        { c: 'hh-nguyennhan', t: 'mcq', q: 'Cắm quá nhiều đồ dùng điện vào một ổ cắm có thể gây ra điều gì?', o: ['Quá tải, chập điện gây cháy', 'Điện mạnh hơn, tốt hơn', 'Tiết kiệm điện', 'Không sao cả'], e: 'Ổ điện quá tải dễ chập, gây cháy.' },
        { c: 'hh-nguyennhan', t: 'tf', q: 'Nghịch diêm, bật lửa có thể gây ra hoả hoạn.', a: true, e: 'Đúng. Không được nghịch lửa.' },
        { c: 'hh-thiethai', t: 'mcq', q: 'Hoả hoạn có thể gây thiệt hại gì?', o: ['Cả về người và tài sản', 'Chỉ về tài sản', 'Chỉ làm khói bay lên', 'Không gây thiệt hại'], e: 'Cháy có thể làm người bị thương, mất mạng và thiêu rụi nhà cửa, đồ đạc.' },
        { c: 'hh-xuly', t: 'mcq', q: 'Khi xảy ra cháy, em gọi số điện thoại nào?', o: ['114', '113', '115', '111'], e: '114 là số báo cháy.' },
        { c: 'hh-xuly', t: 'mcq', q: 'Khi có cháy ở toà nhà cao tầng, em nên thoát ra bằng cách nào?', o: ['Đi cầu thang bộ', 'Đi thang máy', 'Trốn vào tủ', 'Nhảy từ cửa sổ'], e: 'Không dùng thang máy khi có cháy; thoát bằng cầu thang bộ.' },
        { c: 'hh-xuly', t: 'mcq', q: 'Khi có khói, em nên làm gì để bảo vệ mình?', o: ['Dùng khăn ướt che mũi miệng, cúi thấp người', 'Đứng thẳng hít thở mạnh', 'Mở hết cửa để xem lửa', 'Chạy vào phòng có khói'], e: 'Khói bay lên cao; cúi thấp và che mũi miệng bằng khăn ướt.' },
        { c: 'hh-xuly', t: 'mcq', q: 'Bạn nhỏ thấy lửa cháy, liền xách xô nước tự dập. Việc làm đó thế nào?', o: ['Không nên, phải báo ngay người lớn', 'Rất đúng, nên làm', 'Nên làm một mình', 'Nên quay video'], e: 'Trẻ em tự dập lửa rất nguy hiểm, cần báo người lớn và gọi 114.' },
        { c: 'hh-xuly', t: 'tf', q: 'Khi có cháy, em cần bình tĩnh, kêu cứu để được giúp đỡ.', a: true, e: 'Đúng.' },
        { c: 'hh-phongtranh', t: 'mcq', q: 'Việc làm nào giúp <b>phòng tránh</b> hoả hoạn?', o: ['Tắt bàn là, bếp khi không sử dụng', 'Đốt rơm gần nhà', 'Để sách vở cạnh bếp lửa', 'Cho trẻ em chơi bật lửa'], e: 'Tắt đồ dùng điện, bếp khi không dùng; để vật dễ cháy xa lửa.' },
        { c: 'hh-phongtranh', t: 'tf', q: 'Nên để diêm, bật lửa ở chỗ trẻ em dễ lấy.', a: false, e: 'Sai. Phải để xa tầm tay trẻ em.' },
      ],
    },

    // ================================================================ BÀI 3
    {
      id: 'xh3-b3', part: 1, no: 3, title: 'Vệ sinh xung quanh nhà',
      summary: [
        'Việc làm giữ vệ sinh xung quanh nhà: <b>quét dọn</b> sân vườn, <b>cắt tỉa cây</b>, <b>đổ nước đọng</b> trong xô, chum, <b>vệ sinh chuồng gia súc</b>, khơi thông cống rãnh, sắp xếp đồ đạc gọn gàng.',
        'Lợi ích: <b>phòng tránh bệnh tật</b> (không cho ruồi, muỗi sinh sản), bảo vệ môi trường, nhà cửa sạch đẹp, sinh hoạt thoải mái.',
        'Không nên: vứt rác bừa bãi, đổ nước thải ra đường, rửa xe để nước bẩn chảy ra lòng đường.',
      ],
      questions: [
        { c: 'vs-viec', t: 'mcq', q: 'Việc làm nào giúp giữ vệ sinh xung quanh nhà?', o: ['Quét dọn sân vườn, cắt tỉa cây', 'Vứt rác ra ngõ', 'Đổ nước thải ra đường', 'Để nước đọng trong chum vỡ'], e: 'Quét dọn, cắt tỉa cây, vệ sinh chuồng trại giúp nhà sạch sẽ.' },
        { c: 'vs-viec', t: 'mcq', q: 'Đổ nước thừa đọng trong xô, chum, lốp xe cũ có lợi ích gì?', o: ['Không cho muỗi có nơi đẻ trứng', 'Để cây khô héo', 'Để tiết kiệm nước', 'Không có lợi gì'], e: 'Nước đọng là nơi muỗi sinh sản; đổ đi để phòng bệnh sốt xuất huyết…' },
        { c: 'vs-viec', t: 'mcq', q: 'Cắt tỉa cây cối quanh nhà có lợi ích gì?', o: ['Thoáng mát, côn trùng không có chỗ trú ngụ', 'Cây ra nhiều lá hơn ngay', 'Để có củi đốt', 'Che kín cửa sổ'], e: 'Cây gọn gàng giúp thoáng mát, hạn chế muỗi, côn trùng.' },
        { c: 'vs-viec', t: 'tf', q: 'Vệ sinh chuồng gia súc và sửa đường thoát nước thải giúp giữ vệ sinh xung quanh nhà.', a: true, e: 'Đúng.' },
        { c: 'vs-loiich', t: 'mcq', q: 'Vì sao phải giữ vệ sinh xung quanh nhà?', o: ['Để phòng tránh bệnh tật, môi trường sạch đẹp', 'Để được khen thưởng', 'Để có nhiều rác hơn', 'Vì bắt buộc mỗi năm một lần'], e: 'Giữ vệ sinh giúp phòng bệnh, bảo vệ môi trường, sinh hoạt thoải mái.' },
        { c: 'vs-loiich', t: 'tf', q: 'Môi trường xung quanh nhà bẩn có thể làm ruồi, muỗi phát triển và gây bệnh.', a: true, e: 'Đúng.' },
        { c: 'vs-khongnen', t: 'mcq', q: 'Việc làm nào em <b>không đồng tình</b>?', o: ['Rửa xe để nước bẩn chảy ra lòng đường', 'Cùng mọi người quét dọn đường làng', 'Thu gom rác vào thùng', 'Khơi thông cống rãnh'], e: 'Rửa xe ra đường làm bẩn đường, có thể gây trơn trượt, tai nạn.' },
        { c: 'vs-khongnen', t: 'mcq', q: 'Thấy bạn vứt vỏ bánh ra ngõ, em sẽ làm gì?', o: ['Nhắc bạn nhặt bỏ vào thùng rác', 'Vứt theo bạn', 'Mặc kệ', 'Đá vỏ bánh sang nhà hàng xóm'], e: 'Nhắc nhở bạn bỏ rác đúng nơi quy định.' },
        { c: 'vs-khongnen', t: 'tf', q: 'Đổ nước thải ra đường là việc làm giữ vệ sinh.', a: false, e: 'Sai. Việc đó làm bẩn môi trường.' },
        { c: 'vs-em', t: 'mcq', q: 'Học sinh lớp 3 có thể làm việc nào để giữ vệ sinh quanh nhà?', o: ['Quét sân, nhặt rác, tưới cây', 'Leo lên mái nhà dọn dẹp', 'Tự sửa đường điện', 'Đốt rác gần nhà'], e: 'Em làm những việc vừa sức: quét sân, nhặt rác, sắp xếp đồ gọn gàng.' },
        { c: 'vs-em', t: 'tf', q: 'Em nên tham gia giữ vệ sinh xung quanh nhà cùng gia đình.', a: true, e: 'Đúng.' },
      ],
    },

    // ================================================================ BÀI 5
    {
      id: 'xh3-b5', part: 2, no: 5, title: 'Hoạt động kết nối với cộng đồng',
      summary: [
        'Trường học tổ chức nhiều <b>hoạt động kết nối với cộng đồng</b>: ủng hộ các bạn vùng lũ, ngày hội tái chế "đổi rác lấy cây", ngày hội an toàn giao thông, thăm gia đình thương binh liệt sĩ, ngày chủ nhật xanh…',
        'Ý nghĩa: giúp đỡ, chia sẻ với người gặp khó khăn; bảo vệ môi trường; nâng cao ý thức (an toàn giao thông); gắn bó nhà trường với cộng đồng.',
        'Em nên <b>tích cực, nhiệt tình</b> tham gia các hoạt động này.',
      ],
      questions: [
        { c: 'kn-hoatdong', t: 'mcq', q: 'Hoạt động nào là hoạt động <b>kết nối với cộng đồng</b> của trường?', o: ['Quyên góp ủng hộ các bạn vùng lũ', 'Làm bài kiểm tra Toán', 'Ngủ trưa ở lớp', 'Học bài ở nhà'], e: 'Ủng hộ vùng lũ là hoạt động trường kết nối với cộng đồng.' },
        { c: 'kn-hoatdong', t: 'mcq', q: 'Ngày hội "Đổi rác lấy cây" có ý nghĩa gì?', o: ['Hạn chế rác thải, bảo vệ môi trường', 'Để vứt rác nhiều hơn', 'Để bán cây lấy tiền', 'Để nghỉ học'], e: 'Đổi rác tái chế lấy cây giúp giảm rác, bảo vệ môi trường.' },
        { c: 'kn-hoatdong', t: 'mcq', q: 'Ngày hội an toàn giao thông giúp học sinh điều gì?', o: ['Hiểu và thực hiện đúng luật giao thông', 'Đi xe nhanh hơn', 'Được chơi điện tử', 'Biết lái ô tô'], e: 'Giúp nâng cao ý thức tham gia giao thông an toàn.' },
        { c: 'kn-hoatdong', t: 'tf', q: 'Thăm hỏi, giúp đỡ gia đình thương binh, liệt sĩ là một hoạt động kết nối với cộng đồng.', a: true, e: 'Đúng.' },
        { c: 'kn-ynghia', t: 'mcq', q: 'Quyên góp quần áo, sách vở cho các bạn vùng lũ có ý nghĩa gì?', o: ['Giúp các bạn vượt qua khó khăn, thể hiện tình yêu thương', 'Để nhà rộng hơn', 'Để được điểm cao', 'Không có ý nghĩa'], e: 'Thể hiện tinh thần đoàn kết, yêu thương, giúp đỡ lẫn nhau.' },
        { c: 'kn-ynghia', t: 'mcq', q: 'Ngày chủ nhật xanh, học sinh thường làm gì?', o: ['Vệ sinh trường học, đường làng ngõ xóm', 'Ngủ đến trưa', 'Đi xem phim', 'Chơi điện tử'], e: 'Chủ nhật xanh: cùng nhau làm sạch trường, đường làng.' },
        { c: 'kn-ynghia', t: 'tf', q: 'Các hoạt động kết nối với cộng đồng giúp nhà trường gắn bó hơn với địa phương.', a: true, e: 'Đúng.' },
        { c: 'kn-thamgia', t: 'mcq', q: 'Em nên tham gia các hoạt động kết nối cộng đồng như thế nào?', o: ['Tích cực, nhiệt tình', 'Trốn tránh', 'Làm cho có', 'Chê bai bạn tham gia'], e: 'Tích cực, nhiệt tình tham gia.' },
        { c: 'kn-thamgia', t: 'mcq', q: 'Lớp tổ chức quyên góp sách cũ cho bạn vùng khó khăn. Em nên làm gì?', o: ['Chọn sách còn tốt để ủng hộ', 'Không góp gì', 'Góp sách rách nát', 'Lấy sách của bạn khác'], e: 'Ủng hộ những cuốn sách còn dùng được.' },
        { c: 'kn-thamgia', t: 'tf', q: 'Học sinh lớp 3 còn nhỏ nên không cần tham gia hoạt động cộng đồng.', a: false, e: 'Sai. Em có thể tham gia những việc vừa sức.' },
        { c: 'kn-gioithieu', t: 'mcq', q: 'Khi giới thiệu một hoạt động kết nối cộng đồng, em cần nêu những gì?', o: ['Tên, địa điểm, ý nghĩa và sự tham gia của các bạn', 'Chỉ nêu tên bạn thân', 'Chỉ nêu món ăn', 'Không cần nêu gì'], e: 'Nêu tên hoạt động, nơi tổ chức, ý nghĩa và nhận xét sự tham gia.' },
      ],
    },

    // ================================================================ BÀI 6
    {
      id: 'xh3-b6', part: 2, no: 6, title: 'Truyền thống trường em',
      summary: [
        '<b>Truyền thống nhà trường</b> gồm: năm thành lập, thành tích dạy và học, thành tích văn nghệ, thể dục thể thao, những tấm gương thầy cô, học sinh tiêu biểu…',
        'Tìm hiểu truyền thống trường: dùng <b>phiếu thu thập thông tin</b>, hỏi thầy cô, người lớn, tham quan phòng truyền thống, đọc tài liệu.',
        'Em góp phần phát huy truyền thống: <b>chăm ngoan, học giỏi</b>, tham gia các phong trào, giữ gìn trường lớp, tự hào về trường.',
      ],
      questions: [
        { c: 'tt-noidung', t: 'mcq', q: 'Nội dung nào thuộc <b>truyền thống nhà trường</b>?', o: ['Năm thành lập và thành tích dạy, học của trường', 'Món ăn em thích', 'Giá vé xem phim', 'Đồ chơi của em'], e: 'Truyền thống gồm năm thành lập, thành tích, tấm gương tiêu biểu…' },
        { c: 'tt-noidung', t: 'mcq', q: 'Truyền thống "hiếu học" của trường nghĩa là gì?', o: ['Thầy trò chăm chỉ, ham học', 'Chỉ thích vui chơi', 'Không thích đi học', 'Hay đi học muộn'], e: 'Hiếu học là ham học, chăm học.' },
        { c: 'tt-noidung', t: 'tf', q: 'Những tấm gương thầy cô, học sinh tiêu biểu là một phần truyền thống của trường.', a: true, e: 'Đúng.' },
        { c: 'tt-cachtim', t: 'mcq', q: 'Em có thể tìm hiểu truyền thống trường bằng cách nào?', o: ['Hỏi thầy cô, tham quan phòng truyền thống', 'Đoán bừa', 'Hỏi người lạ trên mạng', 'Không cần tìm hiểu'], e: 'Hỏi thầy cô, người lớn; xem phòng truyền thống; đọc tài liệu.' },
        { c: 'tt-cachtim', t: 'mcq', q: 'Để ghi lại thông tin thu thập về truyền thống trường, em dùng gì?', o: ['Phiếu thu thập thông tin', 'Vở vẽ tranh tự do', 'Giấy gói quà', 'Không cần ghi'], e: 'Ghi vào phiếu thu thập thông tin theo các mục gợi ý.' },
        { c: 'tt-cachtim', t: 'tf', q: 'Phòng truyền thống của trường là nơi em có thể tìm hiểu về lịch sử của trường.', a: true, e: 'Đúng.' },
        { c: 'tt-phathuy', t: 'mcq', q: 'Việc làm nào góp phần <b>phát huy truyền thống</b> nhà trường?', o: ['Chăm ngoan, học tốt, tham gia phong trào', 'Viết bậy lên tường', 'Bỏ học đi chơi', 'Phá hỏng bàn ghế'], e: 'Chăm ngoan, học tốt, giữ gìn trường lớp.' },
        { c: 'tt-phathuy', t: 'mcq', q: 'Em cảm thấy thế nào về truyền thống tốt đẹp của trường mình?', o: ['Tự hào và cố gắng giữ gìn', 'Không quan tâm', 'Xấu hổ', 'Chê bai'], e: 'Em tự hào và cố gắng học tốt để phát huy truyền thống.' },
        { c: 'tt-phathuy', t: 'tf', q: 'Giữ gìn trường lớp sạch đẹp cũng là góp phần phát huy truyền thống nhà trường.', a: true, e: 'Đúng.' },
        { c: 'tt-chiase', t: 'mcq', q: 'Khi chia sẻ về truyền thống trường, em nên nói như thế nào?', o: ['Rõ ràng, đúng thông tin đã thu thập', 'Bịa thêm cho hay', 'Nói thật nhỏ không ai nghe', 'Chỉ nói về mình'], e: 'Chia sẻ rõ ràng, trung thực theo phiếu thu thập thông tin.' },
      ],
    },

    // ================================================================ BÀI 7
    {
      id: 'xh3-b7', part: 2, no: 7, title: 'Giữ an toàn và vệ sinh ở trường',
      summary: [
        'Khảo sát an toàn và vệ sinh ở: <b>phòng học</b> (bàn ghế, cửa sổ, quạt trần), cầu thang, hành lang; <b>sân chơi, bãi tập</b>; <b>khu vệ sinh</b>.',
        'Những chỗ không an toàn: dưới tán cây có cành khô, bờ tường cũ, lan can lung lay, sàn trơn…',
        'Phát hiện chỗ không an toàn, mất vệ sinh: <b>báo thầy cô</b> để sửa chữa; đề xuất biện pháp; cùng các bạn làm vệ sinh trường lớp.',
      ],
      questions: [
        { c: 'at-vitri', t: 'mcq', q: 'Vị trí nào trong sân trường <b>không an toàn</b>?', o: ['Dưới tán cây có cành khô', 'Giữa sân trống, bằng phẳng', 'Trong lớp học có cô giáo', 'Thư viện'], e: 'Cành khô có thể gãy rơi trúng người.' },
        { c: 'at-vitri', t: 'mcq', q: 'Thấy lan can cầu thang bị lung lay, em nên làm gì?', o: ['Báo ngay với thầy cô', 'Trèo lên thử', 'Rung mạnh cho rơi', 'Không nói với ai'], e: 'Báo thầy cô để sửa chữa, tránh tai nạn.' },
        { c: 'at-vitri', t: 'tf', q: 'Chơi gần bờ tường cũ, nứt vỡ là nguy hiểm.', a: true, e: 'Đúng.' },
        { c: 'at-khaosat', t: 'mcq', q: 'Khi khảo sát an toàn, vệ sinh phòng học, em quan sát những gì?', o: ['Bàn ghế, cửa sổ, quạt trần, bảng', 'Bãi gửi xe của phụ huynh', 'Cửa hàng ngoài cổng', 'Nhà của bạn'], e: 'Phòng học: bàn ghế, cửa sổ, quạt trần, bảng, trần nhà…' },
        { c: 'at-khaosat', t: 'mcq', q: 'Sau khi khảo sát, các nhóm cần làm gì?', o: ['Báo cáo kết quả và đề xuất biện pháp', 'Giấu kết quả đi', 'Tự sửa điện, sửa quạt', 'Không làm gì'], e: 'Tổng hợp, báo cáo và đề xuất để trường lớp an toàn, sạch sẽ.' },
        { c: 'at-khaosat', t: 'tf', q: 'Học sinh có thể tự sửa quạt trần bị lung lay.', a: false, e: 'Sai. Báo thầy cô để người lớn sửa chữa.' },
        { c: 'at-vesinh', t: 'mcq', q: 'Việc làm nào giúp giữ vệ sinh trường học?', o: ['Bỏ rác vào thùng, giữ sạch nhà vệ sinh', 'Vẽ bậy lên bàn', 'Vứt giấy dưới gầm bàn', 'Khạc nhổ ra hành lang'], e: 'Bỏ rác đúng nơi, giữ sạch lớp và nhà vệ sinh.' },
        { c: 'at-vesinh', t: 'mcq', q: 'Cây trong sân trường quá um tùm có thể gây ra điều gì?', o: ['Có nhiều muỗi', 'Không khí sạch hơn hẳn', 'Lớp học sáng hơn', 'Không sao cả'], e: 'Cây um tùm là nơi muỗi trú ngụ; cần cắt tỉa thường xuyên.' },
        { c: 'at-vesinh', t: 'tf', q: 'Cùng các bạn làm vệ sinh trường học là việc làm tốt.', a: true, e: 'Đúng.' },
        { c: 'at-choi', t: 'mcq', q: 'Trò chơi nào <b>nguy hiểm</b> ở trường?', o: ['Đu bám, trượt trên lan can cầu thang', 'Nhảy dây ở sân', 'Đá cầu ở sân', 'Đọc sách ở thư viện'], e: 'Trượt lan can, leo trèo dễ bị ngã, chấn thương.' },
      ],
    },

    // ================================================================ BÀI 9
    {
      id: 'xh3-b9', part: 3, no: 9, title: 'Hoạt động sản xuất nông nghiệp',
      summary: [
        'Hoạt động sản xuất nông nghiệp gồm: <b>trồng trọt</b> (lúa, rau, hoa, cây ăn quả), <b>chăn nuôi</b> (lợn, gà, bò), <b>trồng rừng</b>, <b>nuôi trồng và khai thác thuỷ sản</b> (tôm, cá).',
        'Sản phẩm: lúa gạo, ngô, khoai, rau, quả, thịt, trứng, sữa, tôm, cá, gỗ…',
        'Ích lợi: cung cấp <b>lương thực, thực phẩm</b>; nguyên liệu cho sản xuất; trao đổi, mua bán, xuất khẩu; trang trí (hoa, cây cảnh).',
        'Mỗi địa phương có sản phẩm nông nghiệp, <b>đặc sản</b> riêng (ví dụ chè Thái Nguyên).',
      ],
      questions: [
        { c: 'nn-hoatdong', t: 'mcq', q: 'Hoạt động nào là hoạt động sản xuất <b>nông nghiệp</b>?', o: ['Trồng lúa, chăn nuôi lợn', 'Dệt vải bằng máy', 'Khai thác dầu mỏ', 'Làm xe máy'], e: 'Trồng trọt, chăn nuôi, trồng rừng, nuôi trồng thuỷ sản là nông nghiệp.' },
        { c: 'nn-hoatdong', t: 'mcq', q: 'Thu hoạch thanh long thuộc hoạt động nào?', o: ['Trồng trọt', 'Chăn nuôi', 'Khai thác khoáng sản', 'May mặc'], e: 'Thanh long là cây trồng nên thuộc trồng trọt.' },
        { c: 'nn-hoatdong', t: 'mcq', q: 'Nuôi tôm, nuôi cá thuộc hoạt động nào?', o: ['Nuôi trồng thuỷ sản', 'Trồng trọt', 'Trồng rừng', 'Sản xuất thủ công'], e: 'Nuôi tôm, cá là nuôi trồng thuỷ sản.' },
        { c: 'nn-hoatdong', t: 'tf', q: 'Trồng rừng cũng là một hoạt động sản xuất nông nghiệp.', a: true, e: 'Đúng.' },
        { c: 'nn-sanpham', t: 'mcq', q: 'Sản phẩm nào là sản phẩm của hoạt động <b>chăn nuôi</b>?', o: ['Trứng, sữa, thịt', 'Lúa, ngô', 'Rau cải', 'Gỗ'], e: 'Chăn nuôi cho thịt, trứng, sữa.' },
        { c: 'nn-sanpham', t: 'mcq', q: 'Lúa, ngô, khoai, sắn là sản phẩm của hoạt động nào?', o: ['Trồng trọt', 'Chăn nuôi', 'Công nghiệp', 'Thủ công'], e: 'Đó là sản phẩm trồng trọt.' },
        { c: 'nn-sanpham', t: 'tf', q: 'Gạo là một sản phẩm của nông nghiệp.', a: true, e: 'Đúng.' },
        { c: 'nn-loiich', t: 'mcq', q: 'Ích lợi chính của hoạt động sản xuất nông nghiệp là gì?', o: ['Cung cấp lương thực, thực phẩm cho con người', 'Làm ra ô tô, xe máy', 'Sản xuất xăng dầu', 'Làm ra điện thoại'], e: 'Nông nghiệp cung cấp lương thực, thực phẩm, nguyên liệu, hàng xuất khẩu.' },
        { c: 'nn-loiich', t: 'mcq', q: 'Trồng hoa, cây cảnh có ích lợi gì?', o: ['Trang trí, làm đẹp và bán lấy tiền', 'Làm thức ăn chính hằng ngày', 'Làm nhiên liệu cho xe', 'Không có ích lợi'], e: 'Hoa, cây cảnh dùng để trang trí và trao đổi, mua bán.' },
        { c: 'nn-loiich', t: 'tf', q: 'Sản phẩm nông nghiệp có thể được xuất khẩu ra nước ngoài.', a: true, e: 'Đúng. Ví dụ gạo, chè, cà phê.' },
        { c: 'nn-dacsan', t: 'mcq', q: 'Chè Thái Nguyên là gì của tỉnh Thái Nguyên?', o: ['Đặc sản nông nghiệp', 'Sản phẩm công nghiệp nặng', 'Di tích lịch sử', 'Một dòng sông'], e: 'Chè Thái Nguyên là đặc sản nổi tiếng.' },
      ],
    },

    // ================================================================ BÀI 10
    {
      id: 'xh3-b10', part: 3, no: 10, title: 'Hoạt động sản xuất thủ công và công nghiệp',
      summary: [
        '<b>Sản xuất thủ công</b>: làm chủ yếu <b>bằng tay</b> với dụng cụ đơn giản. Ví dụ: làm gốm (chum, bát), mây tre đan, dệt vải, vẽ tranh Đông Hồ, làm nón, thêu.',
        '<b>Sản xuất công nghiệp</b>: làm <b>bằng máy móc</b>. Ví dụ: chế biến nông sản, sản xuất vật liệu xây dựng (sắt thép), may mặc, khai thác khoáng sản (dầu mỏ).',
        'Ích lợi: tạo ra đồ dùng, thực phẩm, vật liệu… phục vụ đời sống, mua bán, xuất khẩu.',
        'Tiêu dùng <b>tiết kiệm, bảo vệ môi trường</b>: không mua đồ không cần thiết; dùng đồ làm từ vật liệu tự nhiên như mây tre.',
      ],
      questions: [
        { c: 'tc-thucong', t: 'mcq', q: 'Sản phẩm nào được làm <b>bằng tay</b> (thủ công)?', o: ['Nón lá', 'Xe máy', 'Bút bi', 'Ti vi'], e: 'Nón lá làm bằng tay; xe máy, bút bi làm bằng máy móc.' },
        { c: 'tc-thucong', t: 'mcq', q: 'Hoạt động nào là sản xuất <b>thủ công</b>?', o: ['Đan rổ rá bằng mây tre', 'Lọc dầu trong nhà máy', 'Sản xuất sắt thép', 'Lắp ráp ô tô'], e: 'Mây tre đan là nghề thủ công.' },
        { c: 'tc-thucong', t: 'mcq', q: 'Tranh Đông Hồ là sản phẩm của hoạt động sản xuất nào?', o: ['Thủ công', 'Công nghiệp', 'Chăn nuôi', 'Trồng trọt'], e: 'Tranh Đông Hồ được làm thủ công.' },
        { c: 'tc-thucong', t: 'tf', q: 'Làm gốm (chum, bát) là một nghề thủ công.', a: true, e: 'Đúng.' },
        { c: 'tc-congnghiep', t: 'mcq', q: 'Hoạt động nào là sản xuất <b>công nghiệp</b>?', o: ['May quần áo trong nhà máy', 'Thêu tay khăn', 'Đan nón lá', 'Nặn chum bằng tay'], e: 'Công nghiệp dùng máy móc, ví dụ may mặc trong nhà máy.' },
        { c: 'tc-congnghiep', t: 'mcq', q: 'Khai thác dầu mỏ thuộc hoạt động sản xuất nào?', o: ['Công nghiệp (khai thác khoáng sản)', 'Thủ công', 'Trồng trọt', 'Chăn nuôi'], e: 'Khai thác khoáng sản là công nghiệp.' },
        { c: 'tc-congnghiep', t: 'mcq', q: 'Điểm khác nhau chính giữa sản xuất thủ công và công nghiệp là gì?', o: ['Thủ công chủ yếu làm bằng tay, công nghiệp dùng máy móc', 'Thủ công dùng máy, công nghiệp làm bằng tay', 'Không khác nhau', 'Công nghiệp chỉ làm ở nhà'], e: 'Thủ công: bằng tay. Công nghiệp: bằng máy móc.' },
        { c: 'tc-congnghiep', t: 'tf', q: 'Chế biến tôm đông lạnh trong nhà máy là hoạt động sản xuất công nghiệp.', a: true, e: 'Đúng. Đó là chế biến sản phẩm nông nghiệp.' },
        { c: 'tc-loiich', t: 'mcq', q: 'Ích lợi của sản xuất công nghiệp là gì?', o: ['Tạo ra nhiều sản phẩm như thực phẩm, đồ dùng, vật liệu phục vụ đời sống', 'Chỉ làm ô nhiễm', 'Không tạo ra gì', 'Chỉ trồng được lúa'], e: 'Công nghiệp tạo ra nhiều sản phẩm phục vụ cuộc sống.' },
        { c: 'tc-tietkiem', t: 'mcq', q: 'Việc nào thể hiện tiêu dùng <b>tiết kiệm, bảo vệ môi trường</b>?', o: ['Dùng rổ mây tre thay túi ni-lông', 'Mua thật nhiều đồ không cần', 'Vứt đồ còn dùng được', 'Dùng mỗi lần một túi ni-lông mới'], e: 'Đồ mây tre làm từ thiên nhiên, thân thiện với môi trường.' },
        { c: 'tc-tietkiem', t: 'tf', q: 'Không nên mua những đồ không thực sự cần thiết.', a: true, e: 'Đúng. Như vậy là tiết kiệm.' },
      ],
    },

    // ================================================================ BÀI 11
    {
      id: 'xh3-b11', part: 3, no: 11, title: 'Di tích lịch sử – văn hoá và cảnh quan thiên nhiên',
      summary: [
        '<b>Di tích lịch sử – văn hoá</b>: công trình, địa điểm có giá trị lịch sử, văn hoá. Ví dụ: Văn Miếu – Quốc Tử Giám, Chùa Một Cột, Hoàng thành Thăng Long, Lăng Bác…',
        '<b>Cảnh quan thiên nhiên</b>: nơi có cảnh đẹp tự nhiên. Ví dụ: Vịnh Hạ Long (thuyền, đảo, hang động, biển xanh), Phong Nha – Kẻ Bàng…',
        'Khi tham quan: ăn mặc lịch sự, giữ trật tự, lắng nghe, <b>không leo trèo, vẽ bậy</b>, không sờ vào hiện vật, <b>bỏ rác đúng nơi</b>, phân loại rác đúng.',
      ],
      questions: [
        { c: 'dt-phanbiet', t: 'mcq', q: 'Đâu là một <b>di tích lịch sử – văn hoá</b>?', o: ['Văn Miếu – Quốc Tử Giám', 'Vịnh Hạ Long', 'Cánh đồng lúa', 'Bãi biển'], e: 'Văn Miếu – Quốc Tử Giám là di tích lịch sử – văn hoá. Vịnh Hạ Long là cảnh quan thiên nhiên.' },
        { c: 'dt-phanbiet', t: 'mcq', q: 'Đâu là một <b>cảnh quan thiên nhiên</b>?', o: ['Vịnh Hạ Long', 'Chùa Một Cột', 'Hoàng thành Thăng Long', 'Văn Miếu'], e: 'Vịnh Hạ Long có cảnh đẹp tự nhiên: đảo, hang động, biển.' },
        { c: 'dt-phanbiet', t: 'tf', q: 'Chùa Một Cột là một di tích lịch sử – văn hoá.', a: true, e: 'Đúng.' },
        { c: 'dt-halong', t: 'mcq', q: 'Ở Vịnh Hạ Long có những gì?', o: ['Nhiều hòn đảo, hang động, biển xanh', 'Nhiều nhà máy lớn', 'Sa mạc cát', 'Núi lửa'], e: 'Vịnh Hạ Long có thuyền, đảo, hang động, bãi biển xanh.' },
        { c: 'dt-unxu', t: 'mcq', q: 'Việc làm nào <b>nên làm</b> khi đi tham quan di tích?', o: ['Ăn mặc lịch sự, giữ trật tự, lắng nghe', 'Leo trèo lên di tích', 'Vẽ bậy lên tường', 'Vứt rác bừa bãi'], e: 'Cần ăn mặc lịch sự, tuân thủ quy định, giữ vệ sinh.' },
        { c: 'dt-unxu', t: 'mcq', q: 'Việc làm nào <b>không nên</b> làm khi đi tham quan?', o: ['Viết, vẽ lên di tích', 'Bỏ rác vào thùng', 'Xếp hàng ngay ngắn', 'Nghe hướng dẫn viên'], e: 'Viết vẽ lên di tích làm hư hại di tích.' },
        { c: 'dt-unxu', t: 'mcq', q: 'Thấy các bạn định trèo vào khu vực cấm trong di tích, em làm gì?', o: ['Nhắc các bạn không trèo vào', 'Trèo theo', 'Cổ vũ các bạn', 'Chụp ảnh khoe'], e: 'Nhắc nhở các bạn tuân thủ quy định, tôn trọng di tích.' },
        { c: 'dt-unxu', t: 'tf', q: 'Khi tham quan bảo tàng, có thể tự do sờ vào các hiện vật.', a: false, e: 'Sai. Không sờ vào hiện vật để bảo vệ chúng.' },
        { c: 'dt-unxu', t: 'tf', q: 'Phân loại rác đúng quy định là việc nên làm khi đi tham quan.', a: true, e: 'Đúng.' },
        { c: 'dt-gioithieu', t: 'mcq', q: 'Văn Miếu – Quốc Tử Giám được xây dựng để làm gì?', o: ['Thờ Khổng Tử và dạy học, cổ vũ tinh thần hiếu học', 'Làm chợ', 'Làm nhà máy', 'Làm sân bóng'], e: 'Văn Miếu – Quốc Tử Giám là nơi thờ và dạy học, được coi là trường đại học đầu tiên của nước ta.' },
      ],
    },

    // ================================================================ BÀI 13
    {
      id: 'xh3-b13', part: 4, no: 13, title: 'Một số bộ phận của thực vật', figure: 'leaf',
      summary: [
        'Cây thường có: <b>rễ, thân, lá</b>; nhiều cây có <b>hoa, quả</b>.',
        'Rễ: <b>rễ cọc</b> có một rễ cái to và nhiều rễ con (rau dền, bưởi); <b>rễ chùm</b> có nhiều rễ con mọc đều (lúa, cần tây).',
        'Thân: <b>thân đứng</b> (lúa, mít), <b>thân leo</b> (mướp, mồng tơi), <b>thân bò</b> (dưa hấu, rau má, bí); <b>thân gỗ</b> cứng (mít, phượng), <b>thân thảo</b> mềm (lúa, rau).',
        'Lá có <b>cuống lá, gân lá, phiến lá</b>. Lá các cây khác nhau về hình dạng, kích thước, màu sắc (lá huyết dụ đỏ, lá tía tô tím ở mặt dưới).',
      ],
      questions: [
        { c: 'tv-recoc', t: 'mcq', q: '<b>Rễ cọc</b> có đặc điểm gì?', o: ['Có một rễ cái to và nhiều rễ con', 'Có nhiều rễ con mọc đều, không có rễ cái', 'Không có rễ', 'Rễ mọc trên thân'], e: 'Rễ cọc: một rễ cái và nhiều rễ con. Rễ chùm: nhiều rễ con mọc đều.' },
        { c: 'tv-recoc', t: 'mcq', q: 'Cây nào có <b>rễ chùm</b>?', o: ['Cây lúa', 'Cây bưởi', 'Cây rau dền', 'Cây mít'], e: 'Lúa, cần tây có rễ chùm. Bưởi, rau dền có rễ cọc.' },
        { c: 'tv-recoc', t: 'mcq', q: 'Cây nào có <b>rễ cọc</b>?', o: ['Cây bưởi', 'Cây lúa', 'Cây cần tây', 'Cây hành'], e: 'Cây bưởi có rễ cọc.' },
        { c: 'tv-recoc', t: 'tf', q: 'Rễ chùm có nhiều rễ con mọc đều nhau.', a: true, e: 'Đúng.' },
        { c: 'tv-thanmoc', t: 'mcq', q: 'Cây nào có <b>thân leo</b>?', o: ['Cây mướp', 'Cây dưa hấu', 'Cây lúa', 'Cây mít'], e: 'Mướp, mồng tơi, đậu là thân leo.' },
        { c: 'tv-thanmoc', t: 'mcq', q: 'Cây nào có <b>thân bò</b>?', o: ['Cây dưa hấu', 'Cây mướp', 'Cây phượng', 'Cây ổi'], e: 'Dưa hấu, rau má, bí đỏ có thân bò trên mặt đất.' },
        { c: 'tv-thanmoc', t: 'mcq', q: 'Cây mít có loại thân nào?', o: ['Thân đứng, thân gỗ', 'Thân leo, thân thảo', 'Thân bò, thân thảo', 'Thân leo, thân gỗ'], e: 'Mít có thân đứng và cứng (thân gỗ).' },
        { c: 'tv-thanmoc', t: 'mcq', q: 'Cây lúa có loại thân nào?', o: ['Thân đứng, thân thảo', 'Thân leo, thân gỗ', 'Thân bò, thân gỗ', 'Thân leo, thân thảo'], e: 'Lúa thân đứng, mềm (thân thảo).' },
        { c: 'tv-thanmoc', t: 'tf', q: 'Thân thảo là thân mềm, thân gỗ là thân cứng.', a: true, e: 'Đúng.' },
        { c: 'tv-la-hinh', t: 'mcq', q: 'Lá của các loài cây khác nhau ở điểm nào?', o: ['Hình dạng, kích thước, màu sắc', 'Không khác nhau', 'Chỉ khác về tên', 'Lá nào cũng màu đỏ'], e: 'Lá các cây có hình dạng, kích thước, màu sắc khác nhau.' },
        { c: 'tv-la-hinh', t: 'mcq', q: 'Lá cây nào có màu <b>đỏ</b>?', o: ['Lá huyết dụ', 'Lá lúa', 'Lá sen', 'Lá dong'], e: 'Lá huyết dụ màu đỏ.' },
        { c: 'tv-la-hinh', t: 'tf', q: 'Tất cả các lá cây đều có màu xanh.', a: false, e: 'Sai. Có lá đỏ (huyết dụ), lá tía tô mặt dưới màu tím…' },
      ],
    },

    // ================================================================ BÀI 14
    {
      id: 'xh3-b14', part: 4, no: 14, title: 'Chức năng một số bộ phận của thực vật', figure: 'plant',
      summary: [
        '<b>Rễ</b>: hút nước, chất khoáng trong đất và giữ cho cây đứng vững.',
        '<b>Thân</b>: vận chuyển nước, chất dinh dưỡng; nâng đỡ cây. (Cành cúc héo cắm vào nước sẽ tươi lại.)',
        '<b>Lá</b>: <b>quang hợp</b> (dưới ánh sáng Mặt Trời: hút khí các-bô-níc, thải khí ô-xi), <b>hô hấp</b> (suốt ngày đêm: hút ô-xi, thải các-bô-níc), <b>thoát hơi nước</b>.',
        '<b>Hoa</b> giúp cây tạo quả. <b>Quả</b> chứa hạt; hạt gặp điều kiện thích hợp mọc thành cây mới.',
      ],
      questions: [
        { c: 'cn-re', t: 'mcq', q: 'Rễ cây có chức năng gì?', o: ['Hút nước, chất khoáng và giữ cây đứng vững', 'Quang hợp', 'Tạo quả', 'Thoát hơi nước'], e: 'Rễ hút nước, chất khoáng và bám đất giữ cây.' },
        { c: 'cn-re', t: 'mcq', q: 'Vì sao cần tưới nước cho cây?', o: ['Vì rễ cây hút nước để hoà tan và lấy chất dinh dưỡng', 'Để rửa lá cho sạch', 'Để cây không có rễ', 'Vì cây không cần đất'], e: 'Cây cần nước; rễ hút nước cùng chất khoáng hoà tan.' },
        { c: 'cn-than', t: 'mcq', q: 'Cắm cành cúc héo vào lọ nước, sau một thời gian cành cúc tươi lại. Vì sao?', o: ['Thân cây hút và vận chuyển nước lên lá, hoa', 'Lá cây hút nước', 'Hoa uống nước', 'Không có lí do'], e: 'Thân vận chuyển nước lên lá và hoa.' },
        { c: 'cn-than', t: 'mcq', q: 'Thân cây có chức năng gì?', o: ['Vận chuyển nước, chất dinh dưỡng và nâng đỡ cây', 'Tạo ra hạt', 'Hút khí từ đất', 'Bám vào đất'], e: 'Thân vận chuyển các chất và nâng đỡ cây.' },
        { c: 'cn-la', t: 'mcq', q: 'Khi <b>quang hợp</b>, lá cây hút khí gì và thải ra khí gì?', o: ['Hút các-bô-níc, thải ô-xi', 'Hút ô-xi, thải các-bô-níc', 'Hút ni-tơ, thải ô-xi', 'Không hút khí nào'], e: 'Quang hợp diễn ra dưới ánh sáng Mặt Trời: hút các-bô-níc, thải ô-xi.' },
        { c: 'cn-la', t: 'mcq', q: 'Quá trình <b>hô hấp</b> của cây diễn ra khi nào?', o: ['Suốt ngày đêm', 'Chỉ ban ngày', 'Chỉ ban đêm', 'Chỉ khi trời mưa'], e: 'Cây hô hấp suốt ngày đêm: hút ô-xi, thải các-bô-níc.' },
        { c: 'cn-la', t: 'mcq', q: 'Quá trình <b>quang hợp</b> diễn ra khi nào?', o: ['Khi có ánh sáng Mặt Trời', 'Chỉ ban đêm', 'Khi trời tối', 'Khi cây bị héo'], e: 'Quang hợp cần ánh sáng Mặt Trời.' },
        { c: 'cn-la', t: 'mcq', q: 'Chụp túi ni-lông lên cành lá, sau một thời gian trong túi bị ướt. Vì sao?', o: ['Lá cây thoát hơi nước', 'Túi bị thủng', 'Trời mưa vào túi', 'Rễ hút nước vào túi'], e: 'Lá có chức năng thoát hơi nước.' },
        { c: 'cn-la', t: 'tf', q: 'Lá cây có chức năng quang hợp, hô hấp và thoát hơi nước.', a: true, e: 'Đúng.' },
        { c: 'cn-hoaqua', t: 'mcq', q: 'Hoa có chức năng gì đối với cây?', o: ['Giúp cây tạo quả', 'Hút nước', 'Nâng đỡ cây', 'Thoát hơi nước'], e: 'Hoa giúp cây tạo quả.' },
        { c: 'cn-hoaqua', t: 'mcq', q: 'Quả có chức năng gì đối với cây?', o: ['Chứa hạt, hạt mọc thành cây mới', 'Hút chất khoáng', 'Quang hợp', 'Giữ cây đứng vững'], e: 'Quả chứa hạt; hạt gặp điều kiện thích hợp mọc thành cây mới.' },
        { c: 'cn-hoaqua', t: 'mcq', q: 'Quá trình phát triển của cây đu đủ theo thứ tự là:', o: ['Hạt nảy mầm → cây lớn lên → ra hoa → kết quả', 'Ra hoa → hạt → cây con → quả', 'Quả → hoa → hạt → rễ', 'Cây lớn → hạt → hoa'], e: 'Hạt nảy mầm, cây lớn, ra hoa, kết quả, quả chín có hạt.' },
      ],
    },

    // ================================================================ BÀI 15
    {
      id: 'xh3-b15', part: 4, no: 15, title: 'Một số bộ phận của động vật và chức năng của chúng',
      summary: [
        'Các con vật có hình dạng, kích thước, màu sắc khác nhau; thường có <b>đầu, mình và cơ quan di chuyển</b>.',
        '<b>Lớp che phủ</b> cơ thể: <b>lông mao</b> (chó, mèo, trâu), <b>lông vũ</b> (gà, vịt, chim), <b>vảy</b> (cá), <b>vỏ cứng</b> (cua, ốc).',
        '<b>Cơ quan di chuyển</b>: <b>chân</b> (chó, trâu, cua, vịt), <b>cánh</b> (chim, bướm), <b>vây và đuôi</b> (cá).',
        'Có thể phân loại con vật dựa vào cơ quan di chuyển hoặc lớp che phủ.',
      ],
      questions: [
        { c: 'dv-chephu', t: 'mcq', q: 'Con vật nào có lớp <b>lông vũ</b>?', o: ['Con vịt', 'Con chó', 'Con cá', 'Con cua'], e: 'Gà, vịt, chim có lông vũ. Chó, trâu có lông mao.' },
        { c: 'dv-chephu', t: 'mcq', q: 'Con vật nào có lớp <b>lông mao</b>?', o: ['Con trâu', 'Con chim', 'Con cá', 'Con cua'], e: 'Trâu, chó, mèo có lông mao.' },
        { c: 'dv-chephu', t: 'mcq', q: 'Cơ thể con cá được che phủ bởi gì?', o: ['Vảy', 'Lông vũ', 'Lông mao', 'Vỏ cứng'], e: 'Cá có vảy che phủ.' },
        { c: 'dv-chephu', t: 'mcq', q: 'Con cua có lớp che phủ nào?', o: ['Vỏ cứng', 'Lông vũ', 'Vảy', 'Lông mao'], e: 'Cua có vỏ cứng.' },
        { c: 'dv-chephu', t: 'tf', q: 'Các con vật đều có lớp che phủ cơ thể giống nhau.', a: false, e: 'Sai. Mỗi con vật có lớp che phủ riêng: lông mao, lông vũ, vảy, vỏ cứng…' },
        { c: 'dv-dichuyen', t: 'mcq', q: 'Con cá di chuyển nhờ bộ phận nào?', o: ['Vây và đuôi', 'Cánh', 'Chân', 'Mỏ'], e: 'Cá bơi nhờ vây và đuôi.' },
        { c: 'dv-dichuyen', t: 'mcq', q: 'Con chim bay nhờ bộ phận nào?', o: ['Cánh', 'Vây', 'Đuôi', 'Mỏ'], e: 'Chim bay nhờ cánh.' },
        { c: 'dv-dichuyen', t: 'mcq', q: 'Nhóm con vật nào cùng di chuyển bằng <b>chân</b>?', o: ['Chó, trâu, cua', 'Cá, chim, bướm', 'Chim, cá, chó', 'Bướm, chuồn chuồn, cá'], e: 'Chó, trâu, cua (và vịt) di chuyển bằng chân.' },
        { c: 'dv-dichuyen', t: 'tf', q: 'Con bướm di chuyển bằng cánh.', a: true, e: 'Đúng.' },
        { c: 'dv-thobo', t: 'mcq', q: 'Con cá thở bằng bộ phận nào?', o: ['Mang', 'Mũi', 'Miệng', 'Vây'], e: 'Cá thở bằng mang; mèo thở bằng mũi.' },
        { c: 'dv-thobo', t: 'mcq', q: 'Con vật nào sống được cả trên cạn và dưới nước?', o: ['Con ếch', 'Con hươu', 'Con bò sữa', 'Con bướm'], e: 'Ếch sống được cả trên cạn và dưới nước.' },
        { c: 'dv-thobo', t: 'mcq', q: 'Cơ thể động vật thường gồm mấy phần chính?', o: ['Đầu, mình và cơ quan di chuyển', 'Rễ, thân, lá', 'Chỉ có đầu', 'Hoa và quả'], e: 'Động vật thường có đầu, mình và cơ quan di chuyển.' },
      ],
    },

    // ================================================================ BÀI 16
    {
      id: 'xh3-b16', part: 4, no: 16, title: 'Sử dụng hợp lí thực vật và động vật',
      summary: [
        'Con người dùng thực vật, động vật để làm <b>thức ăn</b>, <b>đồ dùng</b> (bàn ghế, giấy), thuốc, sữa, làm cảnh…',
        'Sử dụng <b>hợp lí</b>: ăn hết thức ăn đã lấy; bảo quản đồ ăn thừa trong tủ lạnh; tiết kiệm giấy; tái chế đồ cũ; dùng phế phẩm ủ phân bón.',
        '<b>Không hợp lí</b>: vứt bỏ thức ăn, dùng giấy lãng phí, bắt vật nuôi làm việc quá sức, nuôi gấu lấy mật, ăn thịt động vật hoang dã, khai thác cạn kiệt.',
      ],
      questions: [
        { c: 'sd-congdung', t: 'mcq', q: 'Con người sử dụng thực vật để làm gì?', o: ['Làm thức ăn, đồ dùng, giấy, cây cảnh', 'Chỉ để ngắm', 'Không dùng được', 'Chỉ làm củi'], e: 'Thực vật cho lương thực, thực phẩm, gỗ làm đồ dùng, giấy, cây cảnh…' },
        { c: 'sd-congdung', t: 'mcq', q: 'Sữa, trứng, thịt là sản phẩm con người lấy từ đâu?', o: ['Động vật', 'Thực vật', 'Đất đá', 'Nhà máy điện'], e: 'Sữa, trứng, thịt lấy từ động vật.' },
        { c: 'sd-congdung', t: 'tf', q: 'Bàn ghế bằng gỗ được làm từ thực vật.', a: true, e: 'Đúng.' },
        { c: 'sd-hopli', t: 'mcq', q: 'Việc làm nào là sử dụng <b>hợp lí</b>?', o: ['Ăn hết phần thức ăn đã lấy', 'Lấy thật nhiều rồi bỏ thừa', 'Xé giấy trắng để chơi', 'Vứt rau còn tươi'], e: 'Lấy vừa đủ, ăn hết là hợp lí.' },
        { c: 'sd-hopli', t: 'mcq', q: 'Khi thức ăn còn thừa, em nên làm gì?', o: ['Đậy kín, bảo quản trong tủ lạnh', 'Đổ ngay vào thùng rác', 'Để ngoài cho ruồi bậu', 'Cho vào túi ni-lông vứt đi'], e: 'Bảo quản đồ ăn thừa để dùng tiếp, tránh lãng phí.' },
        { c: 'sd-hopli', t: 'mcq', q: 'Chị cắt chiếc quần cũ làm thành chiếc túi. Việc làm đó thế nào?', o: ['Tiết kiệm, bảo vệ môi trường', 'Lãng phí', 'Không nên làm', 'Làm hỏng đồ'], e: 'Tái chế đồ cũ là tiết kiệm, bảo vệ môi trường.' },
        { c: 'sd-hopli', t: 'mcq', q: 'Dùng rau, lá thừa để ủ phân bón là việc làm thế nào?', o: ['Hợp lí, tiết kiệm', 'Lãng phí', 'Nguy hiểm', 'Gây ô nhiễm'], e: 'Tận dụng phế phẩm ủ phân bón là hợp lí.' },
        { c: 'sd-khonghopli', t: 'mcq', q: 'Việc làm nào là <b>không hợp lí</b>?', o: ['Nuôi gấu để lấy mật', 'Tiết kiệm giấy', 'Ăn hết thức ăn', 'Trồng thêm cây'], e: 'Nuôi gấu lấy mật gây hại cho động vật.' },
        { c: 'sd-khonghopli', t: 'mcq', q: 'Bạn rủ đi ăn món thịt chim trời, thú rừng. Em sẽ làm gì?', o: ['Không đồng ý, vì cần bảo vệ động vật hoang dã', 'Đồng ý ngay', 'Rủ thêm nhiều bạn', 'Mua về làm quà'], e: 'Ăn động vật hoang dã là tiếp tay cho săn bắt trái phép.' },
        { c: 'sd-khonghopli', t: 'tf', q: 'Bắt ngựa chở hàng quá nặng là sử dụng động vật không hợp lí.', a: true, e: 'Đúng.' },
        { c: 'sd-khonghopli', t: 'tf', q: 'Dùng giấy viết một mặt rồi vứt đi là tiết kiệm.', a: false, e: 'Sai. Nên viết cả hai mặt, tận dụng giấy.' },
      ],
    },

    // ================================================================ BÀI 18
    {
      id: 'xh3-b18', part: 5, no: 18, title: 'Cơ quan tiêu hoá', figure: 'digest',
      summary: [
        'Cơ quan tiêu hoá gồm: <b>miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn</b> và các tuyến tiêu hoá: <b>tuyến nước bọt, gan, túi mật, tuỵ</b>.',
        'Đường đi của thức ăn: <b>miệng → thực quản → dạ dày → ruột non → ruột già → hậu môn</b>.',
        'Miệng nghiền nhỏ thức ăn; dạ dày nhào trộn; ruột non hấp thụ chất dinh dưỡng vào máu; ruột già hấp thụ nước, tạo phân; hậu môn thải phân ra ngoài.',
        'Thức ăn được tiêu hoá thành chất dinh dưỡng <b>nuôi cơ thể</b>; chất cặn bã được thải ra ngoài.',
      ],
      questions: [
        { c: 'tieu-gom', t: 'mcq', q: 'Bộ phận nào <b>không thuộc</b> cơ quan tiêu hoá?', o: ['Tim', 'Dạ dày', 'Ruột non', 'Thực quản'], e: 'Tim thuộc cơ quan tuần hoàn.' },
        { c: 'tieu-gom', t: 'mcq', q: 'Các tuyến tiêu hoá gồm những gì?', o: ['Tuyến nước bọt, gan, túi mật, tuỵ', 'Tim, mạch máu', 'Não, tuỷ sống', 'Phổi, khí quản'], e: 'Tuyến nước bọt, gan, túi mật, tuỵ là các tuyến tiêu hoá.' },
        { c: 'tieu-gom', t: 'tf', q: 'Gan là một bộ phận của cơ quan tiêu hoá.', a: true, e: 'Đúng. Gan tiết ra dịch mật giúp tiêu hoá.' },
        { c: 'tieu-duongdi', t: 'mcq', q: 'Đường đi của thức ăn trong cơ quan tiêu hoá theo thứ tự là:', o: ['Miệng → thực quản → dạ dày → ruột non → ruột già → hậu môn', 'Miệng → dạ dày → thực quản → ruột già → ruột non → hậu môn', 'Miệng → ruột non → dạ dày → hậu môn', 'Thực quản → miệng → dạ dày → ruột non'], e: 'Thức ăn đi từ miệng qua thực quản, dạ dày, ruột non, ruột già rồi ra hậu môn.' },
        { c: 'tieu-duongdi', t: 'mcq', q: 'Sau khi rời dạ dày, thức ăn được đưa tới đâu?', o: ['Ruột non', 'Ruột già', 'Thực quản', 'Miệng'], e: 'Dạ dày → ruột non.' },
        { c: 'tieu-duongdi', t: 'mcq', q: 'Thức ăn đi qua bộ phận nào ngay sau miệng?', o: ['Thực quản', 'Dạ dày', 'Ruột non', 'Gan'], e: 'Miệng → thực quản → dạ dày.' },
        { c: 'tieu-chucnang', t: 'mcq', q: 'Chất dinh dưỡng được hấp thụ vào máu chủ yếu ở đâu?', o: ['Ruột non', 'Thực quản', 'Hậu môn', 'Miệng'], e: 'Ruột non hấp thụ chất dinh dưỡng vào máu.' },
        { c: 'tieu-chucnang', t: 'mcq', q: 'Ở miệng, thức ăn được làm gì?', o: ['Răng nghiền nhỏ, lưỡi đảo, nước bọt làm mềm', 'Hấp thụ vào máu', 'Biến thành phân', 'Không có gì xảy ra'], e: 'Thức ăn được nhai, đảo, trộn với nước bọt ở miệng.' },
        { c: 'tieu-chucnang', t: 'tf', q: 'Ruột già hấp thụ nước và tạo thành phân.', a: true, e: 'Đúng.' },
        { c: 'tieu-thaibo', t: 'mcq', q: 'Điều gì xảy ra với thức ăn khi chúng ta ăn vào cơ thể?', o: ['Được tiêu hoá thành chất dinh dưỡng nuôi cơ thể, phần bã thải ra ngoài', 'Giữ nguyên trong bụng', 'Biến mất hoàn toàn', 'Đi lên não'], e: 'Thức ăn được tiêu hoá; chất dinh dưỡng nuôi cơ thể, chất bã được thải ra.' },
      ],
    },

    // ================================================================ BÀI 19
    {
      id: 'xh3-b19', part: 5, no: 19, title: 'Chăm sóc và bảo vệ cơ quan tiêu hoá',
      summary: [
        'Thức ăn, đồ uống <b>có lợi</b>: rau xanh, hoa quả, thịt, cá, sữa, nước lọc. <b>Không có lợi</b>: đồ nhiều dầu mỡ, nước có ga, đồ ngọt, bim bim, rượu bia.',
        '<b>Nên</b>: ăn chín, uống sôi; ăn chậm, nhai kĩ; ăn đúng bữa; đậy thức ăn; rửa tay trước khi ăn và sau khi đi vệ sinh; đi vệ sinh đúng giờ.',
        '<b>Tránh</b>: vận động mạnh ngay sau khi ăn, ăn vội vàng, vừa ăn vừa đùa nghịch, ăn đồ không đảm bảo vệ sinh, ăn quả chưa rửa.',
      ],
      questions: [
        { c: 'btieu-thucan', t: 'mcq', q: 'Thức ăn nào <b>có lợi</b> cho cơ quan tiêu hoá?', o: ['Rau xanh, hoa quả', 'Nước có ga', 'Đồ chiên nhiều dầu mỡ', 'Bim bim'], e: 'Rau, quả có nhiều chất xơ tốt cho tiêu hoá.' },
        { c: 'btieu-thucan', t: 'mcq', q: 'Đồ uống nào <b>không có lợi</b> cho cơ quan tiêu hoá?', o: ['Nước ngọt có ga', 'Nước lọc', 'Nước ép hoa quả', 'Sữa'], e: 'Nước có ga, rượu bia không tốt cho cơ quan tiêu hoá.' },
        { c: 'btieu-thucan', t: 'tf', q: 'Uống đủ nước giúp cơ quan tiêu hoá hoạt động tốt.', a: true, e: 'Đúng.' },
        { c: 'btieu-nen', t: 'mcq', q: 'Việc nào <b>nên làm</b> để bảo vệ cơ quan tiêu hoá?', o: ['Rửa tay trước khi ăn, ăn chậm nhai kĩ', 'Chạy nhảy ngay sau khi ăn', 'Vừa ăn vừa đùa nghịch', 'Ăn đồ bán ở lề đường bụi bặm'], e: 'Rửa tay, ăn chậm nhai kĩ, ăn chín uống sôi.' },
        { c: 'btieu-nen', t: 'mcq', q: 'Vì sao phải đậy thức ăn khi chưa ăn?', o: ['Để ruồi, côn trùng không đậu vào', 'Để thức ăn nóng mãi', 'Để không ai thấy', 'Để thức ăn ngon hơn'], e: 'Đậy thức ăn để tránh ruồi, bụi bẩn.' },
        { c: 'btieu-nen', t: 'mcq', q: 'Hái quả trên cây xuống, em nên làm gì trước khi ăn?', o: ['Rửa sạch rồi mới ăn', 'Ăn ngay', 'Lau vào áo rồi ăn', 'Thổi bụi rồi ăn'], e: 'Quả có thể dính bụi, vi khuẩn, thuốc trừ sâu; cần rửa sạch.' },
        { c: 'btieu-nen', t: 'tf', q: 'Cần rửa tay sau khi đi vệ sinh.', a: true, e: 'Đúng.' },
        { c: 'btieu-tranh', t: 'mcq', q: 'Vì sao <b>không nên</b> chạy nhảy ngay sau khi ăn no?', o: ['Dễ đau bụng, ảnh hưởng tiêu hoá ở dạ dày', 'Vì sẽ đói nhanh', 'Vì sẽ cao lên', 'Không có lí do'], e: 'Vận động mạnh sau ăn dễ đau bụng, tiêu hoá kém.' },
        { c: 'btieu-tranh', t: 'mcq', q: 'Vì sao không nên vừa ăn vừa đùa nghịch?', o: ['Dễ bị sặc, thức ăn rơi vào khí quản rất nguy hiểm', 'Vì ăn sẽ chậm', 'Vì bị cô mắng', 'Vì thức ăn nguội'], e: 'Đùa nghịch khi ăn dễ bị sặc, nguy hiểm.' },
        { c: 'btieu-tranh', t: 'tf', q: 'Ăn vội vàng, nuốt chửng thức ăn là thói quen tốt.', a: false, e: 'Sai. Cần ăn chậm, nhai kĩ.' },
      ],
    },

    // ================================================================ BÀI 20
    {
      id: 'xh3-b20', part: 5, no: 20, title: 'Cơ quan tuần hoàn', figure: 'circ',
      summary: [
        'Cơ quan tuần hoàn gồm <b>tim</b> và các <b>mạch máu</b> (động mạch, tĩnh mạch, mao mạch).',
        '<b>Tim</b> co bóp đẩy máu đi khắp cơ thể. <b>Động mạch</b> đưa máu từ tim đến các cơ quan. <b>Tĩnh mạch</b> đưa máu từ các cơ quan về tim. <b>Mao mạch</b> nối động mạch với tĩnh mạch.',
        'Chức năng: vận chuyển máu mang <b>ô-xi và chất dinh dưỡng</b> đi nuôi cơ thể; mang <b>khí các-bô-níc và chất thải</b> để thải ra ngoài.',
        'Đặt tay lên ngực, cổ tay hoặc cổ sẽ cảm nhận <b>nhịp đập</b> của tim, mạch. Khi vận động, tim đập <b>nhanh hơn</b> lúc ngồi yên.',
      ],
      questions: [
        { c: 'tuan-gom', t: 'mcq', q: 'Cơ quan tuần hoàn gồm những bộ phận nào?', o: ['Tim và các mạch máu', 'Não và tuỷ sống', 'Dạ dày và ruột', 'Phổi và mũi'], e: 'Tim và mạch máu (động mạch, tĩnh mạch, mao mạch).' },
        { c: 'tuan-gom', t: 'mcq', q: 'Mạch máu gồm những loại nào?', o: ['Động mạch, tĩnh mạch, mao mạch', 'Thực quản, dạ dày', 'Não, dây thần kinh', 'Gan, tuỵ'], e: 'Ba loại mạch máu: động mạch, tĩnh mạch, mao mạch.' },
        { c: 'tuan-gom', t: 'tf', q: 'Dạ dày là một bộ phận của cơ quan tuần hoàn.', a: false, e: 'Sai. Dạ dày thuộc cơ quan tiêu hoá.' },
        { c: 'tuan-bophan', t: 'mcq', q: 'Bộ phận nào co bóp, đẩy máu đi khắp cơ thể?', o: ['Tim', 'Tĩnh mạch', 'Mao mạch', 'Phổi'], e: 'Tim co bóp đẩy máu.' },
        { c: 'tuan-bophan', t: 'mcq', q: 'Mạch máu nào đưa máu <b>từ tim đến</b> các cơ quan?', o: ['Động mạch', 'Tĩnh mạch', 'Mao mạch', 'Thực quản'], e: 'Động mạch: từ tim đi; tĩnh mạch: về tim.' },
        { c: 'tuan-bophan', t: 'mcq', q: 'Mạch máu nào đưa máu từ các cơ quan <b>về tim</b>?', o: ['Tĩnh mạch', 'Động mạch', 'Mao mạch', 'Dây thần kinh'], e: 'Tĩnh mạch đưa máu về tim.' },
        { c: 'tuan-chucnang', t: 'mcq', q: 'Cơ quan tuần hoàn có chức năng gì?', o: ['Vận chuyển máu mang ô-xi, chất dinh dưỡng đi nuôi cơ thể và mang chất thải đi', 'Tiêu hoá thức ăn', 'Điều khiển suy nghĩ', 'Hít thở không khí'], e: 'Tuần hoàn vận chuyển máu nuôi cơ thể và đưa chất thải đi thải ra ngoài.' },
        { c: 'tuan-chucnang', t: 'tf', q: 'Máu mang ô-xi và chất dinh dưỡng đến nuôi các bộ phận của cơ thể.', a: true, e: 'Đúng.' },
        { c: 'tuan-nhip', t: 'mcq', q: 'Em có thể cảm nhận nhịp đập của mạch ở đâu?', o: ['Cổ tay hoặc cổ', 'Móng tay', 'Tóc', 'Đầu gối'], e: 'Đặt ngón tay lên cổ tay hoặc cổ để cảm nhận mạch đập.' },
        { c: 'tuan-nhip', t: 'mcq', q: 'So với lúc ngồi yên, sau khi chạy nhảy tim đập như thế nào?', o: ['Nhanh hơn', 'Chậm hơn', 'Ngừng đập', 'Không thay đổi'], e: 'Khi vận động, tim đập nhanh hơn.' },
      ],
    },

    // ================================================================ BÀI 21
    {
      id: 'xh3-b21', part: 5, no: 21, title: 'Chăm sóc và bảo vệ cơ quan tuần hoàn',
      summary: [
        'Thức ăn <b>có lợi</b>: rau xanh, hoa quả, cá, trứng, sữa, các loại đậu, nước lọc. <b>Không có lợi</b>: đồ ngọt, đồ chiên rán, đồ ăn mặn, nước ngọt có ga, rượu bia.',
        '<b>Nên</b>: tập thể dục, vận động vừa sức, vui chơi vui vẻ, ngủ đủ giấc, ăn uống đủ chất, đi khám khi có dấu hiệu bệnh.',
        '<b>Tránh</b>: vận động quá sức, mặc quần áo quá chật, ăn mặn, dùng chất kích thích (rượu, bia, thuốc lá), tức giận, lo lắng kéo dài.',
      ],
      questions: [
        { c: 'btuan-thucan', t: 'mcq', q: 'Thức ăn nào <b>có lợi</b> cho cơ quan tuần hoàn?', o: ['Cá, rau xanh, hoa quả', 'Khoai tây chiên', 'Nước ngọt có ga', 'Đồ ăn rất mặn'], e: 'Cá, rau, quả tốt cho tim mạch.' },
        { c: 'btuan-thucan', t: 'mcq', q: 'Đồ ăn uống nào <b>không có lợi</b> cho cơ quan tuần hoàn?', o: ['Rượu, bia, đồ nhiều đường', 'Sữa', 'Trứng', 'Súp lơ'], e: 'Rượu bia, đồ ngọt, đồ chiên, đồ mặn có hại cho tim mạch.' },
        { c: 'btuan-thucan', t: 'tf', q: 'Ăn quá mặn không tốt cho cơ quan tuần hoàn.', a: true, e: 'Đúng.' },
        { c: 'btuan-nen', t: 'mcq', q: 'Việc nào giúp bảo vệ cơ quan tuần hoàn?', o: ['Tập thể dục, vận động vừa sức', 'Chạy thật lâu đến kiệt sức', 'Thức khuya chơi game', 'Mặc quần áo thật chật'], e: 'Vận động vừa sức giúp máu lưu thông tốt.' },
        { c: 'btuan-nen', t: 'mcq', q: 'Khi có dấu hiệu tức ngực, mệt, tim đập bất thường, em nên làm gì?', o: ['Báo bố mẹ và đi khám', 'Cố chạy tiếp', 'Giấu không nói', 'Uống nước ngọt có ga'], e: 'Cần báo người lớn và đi khám kịp thời.' },
        { c: 'btuan-nen', t: 'tf', q: 'Sống vui vẻ, thoải mái có lợi cho cơ quan tuần hoàn.', a: true, e: 'Đúng.' },
        { c: 'btuan-tranh', t: 'mcq', q: 'Vì sao không nên mặc quần áo, đi giày dép quá chật?', o: ['Làm máu khó lưu thông', 'Vì trông không đẹp', 'Vì nhanh rách', 'Không có lí do'], e: 'Quần áo, giày dép quá chật làm cản trở máu lưu thông.' },
        { c: 'btuan-tranh', t: 'mcq', q: 'Vì sao không nên vận động quá sức?', o: ['Tim phải làm việc quá mức, cơ thể mệt mỏi', 'Vì sẽ khoẻ quá', 'Vì sẽ đói', 'Vì tim đập chậm lại'], e: 'Vận động quá sức làm tim đập quá nhanh, cơ thể mệt.' },
        { c: 'btuan-tranh', t: 'tf', q: 'Sử dụng rượu, bia, thuốc lá có hại cho tim và mạch máu.', a: true, e: 'Đúng.' },
        { c: 'btuan-tranh', t: 'tf', q: 'Ngồi một chỗ thật lâu, không vận động là tốt cho tuần hoàn.', a: false, e: 'Sai. Cần vận động vừa sức để máu lưu thông.' },
      ],
    },

    // ================================================================ BÀI 22
    {
      id: 'xh3-b22', part: 5, no: 22, title: 'Cơ quan thần kinh', figure: 'nerve',
      summary: [
        'Cơ quan thần kinh gồm: <b>não, tuỷ sống và các dây thần kinh</b>.',
        '<b>Não</b> nằm trong <b>hộp sọ</b>; <b>tuỷ sống</b> nằm trong <b>cột sống</b>.',
        '<b>Não</b> điều khiển mọi suy nghĩ, cảm xúc, cách ứng xử và hoạt động của cơ thể (suy nghĩ làm bài, vui khi được điểm cao, chạy bộ…).',
        '<b>Tuỷ sống</b> điều khiển các <b>phản xạ</b>: chạm vật nóng thì rụt tay lại, bụi bay vào mắt thì nhắm mắt…',
      ],
      questions: [
        { c: 'tk-gom', t: 'mcq', q: 'Cơ quan thần kinh gồm những bộ phận nào?', o: ['Não, tuỷ sống và các dây thần kinh', 'Tim và mạch máu', 'Miệng, dạ dày, ruột', 'Mũi và phổi'], e: 'Não, tuỷ sống, dây thần kinh.' },
        { c: 'tk-gom', t: 'tf', q: 'Tim là một bộ phận của cơ quan thần kinh.', a: false, e: 'Sai. Tim thuộc cơ quan tuần hoàn.' },
        { c: 'tk-vitri', t: 'mcq', q: 'Não nằm ở đâu trong cơ thể?', o: ['Trong hộp sọ', 'Trong cột sống', 'Trong lồng ngực', 'Trong bụng'], e: 'Não nằm trong hộp sọ.' },
        { c: 'tk-vitri', t: 'mcq', q: 'Tuỷ sống nằm ở đâu?', o: ['Trong cột sống', 'Trong hộp sọ', 'Trong dạ dày', 'Ở bàn tay'], e: 'Tuỷ sống nằm trong cột sống.' },
        { c: 'tk-nao-cn', t: 'mcq', q: 'Não có chức năng gì?', o: ['Điều khiển suy nghĩ, cảm xúc và hoạt động của cơ thể', 'Bơm máu', 'Tiêu hoá thức ăn', 'Hút nước'], e: 'Não điều khiển mọi suy nghĩ, cảm xúc, hoạt động.' },
        { c: 'tk-nao-cn', t: 'mcq', q: 'Khi em suy nghĩ làm bài kiểm tra, bộ phận nào điều khiển?', o: ['Não', 'Tuỷ sống', 'Tim', 'Dạ dày'], e: 'Suy nghĩ do não điều khiển.' },
        { c: 'tk-nao-cn', t: 'tf', q: 'Cảm thấy vui khi được điểm cao là do não điều khiển.', a: true, e: 'Đúng. Não điều khiển cảm xúc.' },
        { c: 'tk-phanxa', t: 'mcq', q: 'Chạm tay vào cốc nước nóng, em rụt tay lại ngay. Bộ phận nào điều khiển phản ứng này?', o: ['Tuỷ sống', 'Dạ dày', 'Tim', 'Ruột non'], e: 'Phản xạ rụt tay do tuỷ sống điều khiển.' },
        { c: 'tk-phanxa', t: 'mcq', q: 'Hạt bụi bay vào mắt, em nhắm mắt ngay. Đó là gì?', o: ['Một phản xạ do tuỷ sống điều khiển', 'Một bệnh về mắt', 'Do tim điều khiển', 'Do dạ dày điều khiển'], e: 'Đó là phản xạ.' },
        { c: 'tk-phanxa', t: 'mcq', q: 'Khi viết bài, em nghe, nhìn, suy nghĩ và viết. Các hoạt động đó do đâu điều khiển?', o: ['Não', 'Tuỷ sống', 'Tim', 'Thực quản'], e: 'Não điều khiển các hoạt động có suy nghĩ như viết bài.' },
      ],
    },

    // ================================================================ BÀI 23
    {
      id: 'xh3-b23', part: 5, no: 23, title: 'Chăm sóc và bảo vệ cơ quan thần kinh',
      summary: [
        'Việc <b>có lợi</b>: ngủ đủ giấc, đúng giờ; vui chơi, nghỉ ngơi điều độ; sống vui vẻ, suy nghĩ tích cực; ăn uống đủ chất; đội mũ bảo hiểm khi đi xe máy, xe đạp.',
        'Việc <b>có hại</b>: thức khuya, thiếu ngủ; chơi điện tử quá nhiều; đùa nghịch nguy hiểm (va đập vào đầu); căng thẳng, buồn bực kéo dài; dùng chất kích thích.',
        'Thức ăn có lợi: thịt, cá, trứng, sữa, rau củ quả, các loại hạt. Không có lợi: nước ngọt, bim bim, đồ chiên, rượu bia.',
        'Lập và thực hiện <b>thời gian biểu</b> hợp lí: học tập, vui chơi, nghỉ ngơi, ngủ đủ giấc.',
      ],
      questions: [
        { c: 'btk-coloi', t: 'mcq', q: 'Việc làm nào <b>có lợi</b> cho cơ quan thần kinh?', o: ['Ngủ đủ giấc, đúng giờ', 'Thức khuya xem phim', 'Chơi điện tử cả ngày', 'Lo lắng, cáu giận'], e: 'Ngủ đủ giấc giúp não được nghỉ ngơi.' },
        { c: 'btk-coloi', t: 'mcq', q: 'Vui chơi cùng gia đình, bạn bè có tác dụng gì?', o: ['Giúp tinh thần thoải mái, tốt cho cơ quan thần kinh', 'Làm não mệt mỏi', 'Gây hại cho sức khoẻ', 'Không có tác dụng gì'], e: 'Vui vẻ, thoải mái có lợi cho thần kinh.' },
        { c: 'btk-coloi', t: 'tf', q: 'Đội mũ bảo hiểm khi ngồi xe máy giúp bảo vệ não.', a: true, e: 'Đúng. Mũ bảo hiểm bảo vệ đầu khi va chạm.' },
        { c: 'btk-cohai', t: 'mcq', q: 'Việc làm nào <b>có hại</b> cho cơ quan thần kinh?', o: ['Đùa nghịch xô đẩy, dễ va đập vào đầu', 'Ngủ trưa', 'Đọc sách đúng giờ', 'Tập thể dục buổi sáng'], e: 'Va đập vào đầu có thể làm tổn thương não.' },
        { c: 'btk-cohai', t: 'mcq', q: 'Phân biệt đối xử, trêu chọc bạn có thể làm bạn thế nào?', o: ['Buồn, căng thẳng, hại cho thần kinh', 'Vui vẻ hơn', 'Khoẻ mạnh hơn', 'Học giỏi hơn'], e: 'Bị trêu chọc khiến bạn buồn, căng thẳng.' },
        { c: 'btk-cohai', t: 'tf', q: 'Thức khuya thường xuyên không ảnh hưởng gì đến cơ quan thần kinh.', a: false, e: 'Sai. Thiếu ngủ làm não mệt mỏi.' },
        { c: 'btk-thucan', t: 'mcq', q: 'Thức ăn nào <b>có lợi</b> cho cơ quan thần kinh?', o: ['Cá, trứng, sữa, các loại hạt', 'Bim bim', 'Nước ngọt có ga', 'Rượu bia'], e: 'Thức ăn đủ chất tốt cho não.' },
        { c: 'btk-thucan', t: 'tf', q: 'Rượu, bia có hại cho cơ quan thần kinh.', a: true, e: 'Đúng.' },
        { c: 'btk-tgbieu', t: 'mcq', q: 'Lập thời gian biểu giúp em điều gì?', o: ['Sắp xếp học tập, vui chơi, nghỉ ngơi hợp lí', 'Được chơi cả ngày', 'Không cần ngủ', 'Bỏ bữa ăn'], e: 'Thời gian biểu hợp lí giúp não làm việc và nghỉ ngơi điều độ.' },
        { c: 'btk-tgbieu', t: 'mcq', q: 'Khi bị mắng vì làm sai, em nên làm gì để tinh thần tốt hơn?', o: ['Nhận lỗi, sửa sai và chia sẻ với người thân', 'Giận dữ đập phá đồ', 'Bỏ ăn', 'Thức khuya buồn bã'], e: 'Suy nghĩ tích cực, chia sẻ giúp tinh thần thoải mái.' },
      ],
    },

    // ================================================================ BÀI 24
    {
      id: 'xh3-b24', part: 5, no: 24, title: 'Thu thập thông tin về các chất và hoạt động có hại cho sức khoẻ',
      summary: [
        'Một số <b>chất có hại</b>: thuốc lá, rượu bia, ma tuý — có thể <b>gây nghiện</b>, hại cơ quan tiêu hoá, tuần hoàn, thần kinh.',
        'Một số <b>hoạt động có hại</b>: chơi trò chơi điện tử quá lâu (hại mắt, đau đầu), thức khuya…',
        '<b>Nguồn thu thập thông tin</b>: sách, báo, ti vi, Internet (có người lớn hướng dẫn), hỏi bố mẹ, thầy cô, nhân viên y tế.',
        'Cách phòng tránh: <b>không thử</b> (kể cả một lần), tránh xa khói thuốc lá, biết <b>từ chối</b>, hạn chế thời gian chơi điện tử.',
      ],
      questions: [
        { c: 'ch-chat', t: 'mcq', q: 'Chất nào <b>có hại</b> cho sức khoẻ, có thể gây nghiện?', o: ['Thuốc lá, rượu bia, ma tuý', 'Nước lọc', 'Sữa', 'Rau xanh'], e: 'Thuốc lá, rượu bia, ma tuý có hại và gây nghiện.' },
        { c: 'ch-chat', t: 'mcq', q: 'Với ma tuý, em cần làm gì?', o: ['Không thử dù chỉ một lần', 'Thử một lần cho biết', 'Giữ hộ người lạ', 'Rủ bạn cùng thử'], e: 'Tuyệt đối không thử ma tuý.' },
        { c: 'ch-chat', t: 'tf', q: 'Hít phải khói thuốc lá của người khác cũng có hại cho sức khoẻ.', a: true, e: 'Đúng. Cần tránh xa khói thuốc.' },
        { c: 'ch-hoatdong', t: 'mcq', q: 'Chơi trò chơi điện tử quá lâu có thể gây hại gì?', o: ['Hại mắt, đau đầu, mệt mỏi', 'Làm mắt sáng hơn', 'Giúp ngủ ngon', 'Không có hại'], e: 'Chơi điện tử lâu hại mắt, đau đầu, ảnh hưởng thần kinh.' },
        { c: 'ch-hoatdong', t: 'mcq', q: 'Để phòng tránh tác hại của trò chơi điện tử, em nên làm gì?', o: ['Hạn chế thời gian chơi', 'Chơi suốt đêm', 'Bỏ ăn để chơi', 'Chơi khi đang học'], e: 'Hạn chế thời gian, chơi khi được bố mẹ cho phép.' },
        { c: 'ch-nguon', t: 'mcq', q: 'Em có thể thu thập thông tin về các chất có hại từ đâu?', o: ['Sách báo, ti vi, hỏi bố mẹ, thầy cô', 'Hỏi người lạ ngoài đường', 'Tự thử các chất đó', 'Không thể tìm hiểu'], e: 'Sách báo, ti vi, Internet (có người lớn hướng dẫn), hỏi người lớn.' },
        { c: 'ch-nguon', t: 'mcq', q: 'Khi tìm thông tin trên Internet, em cần gì?', o: ['Bố mẹ, thầy cô hướng dẫn', 'Không cần ai', 'Tin tất cả mọi thứ', 'Gửi thông tin cá nhân'], e: 'Cần người lớn hướng dẫn khi dùng Internet.' },
        { c: 'ch-tuchoi', t: 'mcq', q: 'Có người lạ mời em hút thử thuốc lá. Em làm gì?', o: ['Từ chối dứt khoát và báo người lớn', 'Hút thử một hơi', 'Cầm về cho bạn', 'Im lặng nhận lấy'], e: 'Biết từ chối và báo bố mẹ, thầy cô.' },
        { c: 'ch-tuchoi', t: 'tf', q: 'Rượu bia chỉ có hại cho người lớn, trẻ em uống không sao.', a: false, e: 'Sai. Rượu bia đặc biệt có hại cho trẻ em.' },
        { c: 'ch-tuchoi', t: 'mcq', q: 'Phiếu thu thập thông tin về chất có hại nên có những mục nào?', o: ['Tên chất, tác hại, cách phòng tránh, nguồn thông tin', 'Giá tiền, nơi bán', 'Màu sắc, mùi vị', 'Tên người bán'], e: 'Ghi tên chất/hoạt động, tác hại, cách phòng tránh và nguồn thu thập.' },
      ],
    },

    // ================================================================ BÀI 26
    {
      id: 'xh3-b26', part: 6, no: 26, title: 'Xác định các phương trong không gian', figure: 'compass',
      summary: [
        'Có <b>bốn phương</b>: <b>Đông, Tây, Nam, Bắc</b>.',
        'Mặt Trời <b>mọc ở phương Đông</b>, <b>lặn ở phương Tây</b>.',
        'Đứng dang hai tay: <b>tay phải</b> chỉ phương Mặt Trời mọc (<b>Đông</b>), <b>tay trái</b> chỉ phương Mặt Trời lặn (<b>Tây</b>); <b>trước mặt là Bắc</b>, <b>sau lưng là Nam</b>.',
        '<b>La bàn</b>: kim màu đỏ luôn chỉ <b>phương Bắc</b>. Cách dùng: đặt la bàn nằm ngang trên lòng bàn tay, chờ kim dừng → xoay la bàn cho chữ B trùng đầu đỏ của kim → xác định các phương.',
      ],
      questions: [
        { c: 'ph-bon', t: 'mcq', q: 'Có mấy phương chính trong không gian?', o: ['4 phương: Đông, Tây, Nam, Bắc', '2 phương: trên, dưới', '3 phương', '6 phương'], e: 'Bốn phương: Đông, Tây, Nam, Bắc.' },
        { c: 'ph-mattroi', t: 'mcq', q: 'Mặt Trời mọc ở phương nào?', o: ['Phương Đông', 'Phương Tây', 'Phương Nam', 'Phương Bắc'], e: 'Mặt Trời mọc ở phương Đông.' },
        { c: 'ph-mattroi', t: 'mcq', q: 'Mặt Trời lặn ở phương nào?', o: ['Phương Tây', 'Phương Đông', 'Phương Bắc', 'Phương Nam'], e: 'Mặt Trời lặn ở phương Tây.' },
        { c: 'ph-mattroi', t: 'tf', q: 'Mặt Trời mọc ở phương Tây và lặn ở phương Đông.', a: false, e: 'Sai. Mọc ở phương Đông, lặn ở phương Tây.' },
        { c: 'ph-dangtay', t: 'mcq', fig: 'sunway', q: 'Dang tay, tay phải chỉ phương Mặt Trời mọc, tay trái chỉ phương Mặt Trời lặn. Trước mặt em là phương nào?', o: ['Phương Bắc', 'Phương Nam', 'Phương Đông', 'Phương Tây'], e: 'Trước mặt là Bắc, sau lưng là Nam.' },
        { c: 'ph-dangtay', t: 'mcq', fig: 'sunway', q: 'Khi tay phải chỉ phương Mặt Trời mọc, <b>sau lưng</b> em là phương nào?', o: ['Phương Nam', 'Phương Bắc', 'Phương Đông', 'Phương Tây'], e: 'Sau lưng là phương Nam.' },
        { c: 'ph-dangtay', t: 'mcq', q: 'Buổi sáng, em đứng quay mặt về phía Mặt Trời mọc. Em đang nhìn về phương nào?', o: ['Phương Đông', 'Phương Tây', 'Phương Nam', 'Phương Bắc'], e: 'Mặt Trời mọc ở phương Đông.' },
        { c: 'ph-laban', t: 'mcq', fig: 'compass', q: 'Kim màu đỏ của la bàn luôn chỉ về phương nào?', o: ['Phương Bắc', 'Phương Nam', 'Phương Đông', 'Phương Tây'], e: 'Kim đỏ của la bàn luôn chỉ phương Bắc.' },
        { c: 'ph-laban', t: 'mcq', q: 'Bước <b>đầu tiên</b> khi dùng la bàn là gì?', o: ['Đặt la bàn nằm ngang trên lòng bàn tay, chờ kim dừng hẳn', 'Lắc mạnh la bàn', 'Xoay kim bằng tay', 'Đặt la bàn dựng đứng'], e: 'Đặt nằm ngang, giữ cố định cho kim dừng, rồi xoay chữ B trùng đầu đỏ.' },
        { c: 'ph-laban', t: 'mcq', fig: 'compass', q: 'Trên la bàn, chữ <b>Đ</b> chỉ phương nào?', o: ['Phương Đông', 'Phương Đỏ', 'Phương Bắc', 'Phương Tây'], e: 'B: Bắc, N: Nam, Đ: Đông, T: Tây.' },
        { c: 'ph-laban', t: 'tf', q: 'Có thể dùng la bàn để xác định cổng trường quay về phương nào.', a: true, e: 'Đúng.' },
      ],
    },

    // ================================================================ BÀI 27
    {
      id: 'xh3-b27', part: 6, no: 27, title: 'Trái Đất và các đới khí hậu', figure: 'zones',
      summary: [
        'Trái Đất có dạng <b>hình cầu</b>. <b>Quả địa cầu</b> là mô hình thu nhỏ của Trái Đất.',
        'Trên quả địa cầu có: <b>cực Bắc, cực Nam, đường Xích đạo</b>; Xích đạo chia Trái Đất thành <b>bán cầu Bắc</b> và <b>bán cầu Nam</b>.',
        'Mỗi bán cầu có ba đới khí hậu: <b>đới nóng</b> (nóng quanh năm), <b>đới ôn hoà</b> (có bốn mùa xuân, hạ, thu, đông), <b>đới lạnh</b> (lạnh quanh năm, nhiều băng tuyết). <b>Việt Nam ở đới nóng</b>.',
        'Hoạt động của con người: đới lạnh – chăn nuôi tuần lộc, câu cá trên băng; đới ôn hoà – trồng nho, táo, lúa mì, du lịch theo mùa; đới nóng – hoang mạc đi lại bằng lạc đà, vùng nóng ẩm trồng trọt.',
      ],
      questions: [
        { c: 'tdat-hinh', t: 'mcq', q: 'Trái Đất có dạng hình gì?', o: ['Hình cầu', 'Hình vuông', 'Hình tam giác', 'Hình phẳng như tờ giấy'], e: 'Trái Đất có dạng hình cầu.' },
        { c: 'tdat-hinh', t: 'mcq', q: 'Quả địa cầu là gì?', o: ['Mô hình thu nhỏ của Trái Đất', 'Một quả bóng đá', 'Mặt Trăng', 'Một hành tinh khác'], e: 'Quả địa cầu là mô hình thu nhỏ của Trái Đất.' },
        { c: 'tdat-xichdao', t: 'mcq', q: 'Đường Xích đạo chia Trái Đất thành mấy phần?', o: ['Hai phần: bán cầu Bắc và bán cầu Nam', 'Bốn phần bằng nhau', 'Ba phần', 'Không chia'], e: 'Xích đạo chia Trái Đất thành bán cầu Bắc và bán cầu Nam.' },
        { c: 'tdat-xichdao', t: 'tf', q: 'Cực Bắc và cực Nam nằm ở hai đầu của Trái Đất.', a: true, e: 'Đúng.' },
        { c: 'kh-doi', t: 'mcq', q: 'Mỗi bán cầu có mấy đới khí hậu?', o: ['3 đới: nóng, ôn hoà, lạnh', '2 đới', '4 đới', '5 đới'], e: 'Mỗi bán cầu có đới nóng, đới ôn hoà, đới lạnh.' },
        { c: 'kh-doi', t: 'mcq', q: 'Việt Nam nằm ở đới khí hậu nào?', o: ['Đới nóng', 'Đới lạnh', 'Đới ôn hoà', 'Không ở đới nào'], e: 'Việt Nam nằm ở đới nóng.' },
        { c: 'kh-doi', t: 'mcq', q: 'Đới khí hậu nào có đủ bốn mùa xuân, hạ, thu, đông?', o: ['Đới ôn hoà', 'Đới nóng', 'Đới lạnh', 'Cả ba đới'], e: 'Đới ôn hoà có bốn mùa rõ rệt.' },
        { c: 'kh-doi', t: 'mcq', q: 'Đới lạnh có đặc điểm gì?', o: ['Lạnh quanh năm, nhiều băng tuyết, ít người sinh sống', 'Nóng quanh năm', 'Có bốn mùa rõ rệt', 'Có nhiều rừng nhiệt đới'], e: 'Đới lạnh lạnh quanh năm, chủ yếu băng tuyết.' },
        { c: 'kh-doi', t: 'tf', q: 'Đới nóng nằm ở hai bên đường Xích đạo.', a: true, e: 'Đúng.' },
        { c: 'kh-hoatdong', t: 'mcq', q: 'Ở <b>đới lạnh</b>, người dân thường làm gì?', o: ['Chăn nuôi tuần lộc, câu cá trên băng', 'Trồng lúa nước', 'Đi lạc đà trên sa mạc', 'Trồng cà phê'], e: 'Đới lạnh: nuôi tuần lộc, câu cá trên băng.' },
        { c: 'kh-hoatdong', t: 'mcq', q: 'Ở vùng hoang mạc thuộc <b>đới nóng</b>, người dân thường đi lại bằng gì?', o: ['Lạc đà', 'Xe trượt tuyết', 'Tuần lộc', 'Thuyền'], e: 'Ở hoang mạc khô hạn, người dân di chuyển bằng lạc đà.' },
        { c: 'kh-hoatdong', t: 'mcq', q: 'Ở <b>đới ôn hoà</b>, người dân thường trồng những cây gì?', o: ['Nho, táo, lúa mì', 'Dừa, chuối', 'Không trồng được gì', 'Chỉ trồng rêu'], e: 'Đới ôn hoà phù hợp trồng nho, táo, lựu, lúa mì.' },
      ],
    },

    // ================================================================ BÀI 28
    {
      id: 'xh3-b28', part: 6, no: 28, title: 'Bề mặt Trái Đất',
      summary: [
        'Bề mặt Trái Đất gồm <b>lục địa</b> (đất liền) và <b>đại dương</b> (nước). Đại dương chiếm <b>phần lớn</b> bề mặt Trái Đất.',
        '<b>6 châu lục</b>: châu Á, châu Âu, châu Phi, châu Mĩ, châu Đại Dương, châu Nam Cực. <b>4 đại dương</b>: Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương.',
        '<b>Việt Nam</b> nằm ở <b>châu Á</b>, giáp <b>Biển Đông</b> thuộc <b>Thái Bình Dương</b>.',
        'Các dạng địa hình: <b>núi</b> (cao, đỉnh nhọn, sườn dốc), <b>đồi</b> (thấp, đỉnh tròn, sườn thoải), <b>cao nguyên</b> (tương đối bằng phẳng, cao hơn đồng bằng, có sườn dốc), <b>đồng bằng</b> (thấp, bằng phẳng); ngoài ra có sông, hồ, biển.',
      ],
      questions: [
        { c: 'bm-lucdia', t: 'mcq', q: 'Bề mặt Trái Đất gồm những phần nào?', o: ['Lục địa và đại dương', 'Chỉ có đất liền', 'Chỉ có nước', 'Núi và mây'], e: 'Bề mặt Trái Đất gồm lục địa và đại dương.' },
        { c: 'bm-lucdia', t: 'mcq', q: 'Phần nào chiếm diện tích <b>lớn hơn</b> trên bề mặt Trái Đất?', o: ['Đại dương', 'Lục địa', 'Bằng nhau', 'Sa mạc'], e: 'Đại dương chiếm phần lớn bề mặt Trái Đất.' },
        { c: 'bm-chau', t: 'mcq', q: 'Trên Trái Đất có mấy châu lục?', o: ['6 châu lục', '4 châu lục', '5 châu lục', '7 châu lục'], e: 'Châu Á, Âu, Phi, Mĩ, Đại Dương, Nam Cực.' },
        { c: 'bm-chau', t: 'mcq', q: 'Trên Trái Đất có mấy đại dương?', o: ['4 đại dương', '6 đại dương', '3 đại dương', '5 đại dương'], e: 'Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương.' },
        { c: 'bm-chau', t: 'mcq', q: 'Nước Việt Nam nằm ở châu lục nào?', o: ['Châu Á', 'Châu Âu', 'Châu Phi', 'Châu Mĩ'], e: 'Việt Nam nằm ở châu Á.' },
        { c: 'bm-chau', t: 'mcq', q: 'Biển Đông của nước ta thuộc đại dương nào?', o: ['Thái Bình Dương', 'Đại Tây Dương', 'Ấn Độ Dương', 'Bắc Băng Dương'], e: 'Biển Đông thuộc Thái Bình Dương.' },
        { c: 'bm-chau', t: 'tf', q: 'Bắc Băng Dương là một châu lục.', a: false, e: 'Sai. Bắc Băng Dương là một đại dương.' },
        { c: 'bm-diahinh', t: 'mcq', q: 'Dạng địa hình nào <b>cao, đỉnh nhọn, sườn dốc</b>?', o: ['Núi', 'Đồi', 'Đồng bằng', 'Cao nguyên'], e: 'Núi cao, đỉnh nhọn, sườn dốc.' },
        { c: 'bm-diahinh', t: 'mcq', q: 'Dạng địa hình nào <b>thấp, đỉnh tương đối tròn, sườn thoải</b>?', o: ['Đồi', 'Núi', 'Cao nguyên', 'Biển'], e: 'Đồi thấp, đỉnh tròn, sườn thoải.' },
        { c: 'bm-diahinh', t: 'mcq', q: 'Cao nguyên và đồng bằng giống nhau ở điểm nào?', o: ['Đều tương đối bằng phẳng', 'Đều rất thấp', 'Đều có đỉnh nhọn', 'Đều là nước'], e: 'Cả hai tương đối bằng phẳng; cao nguyên cao hơn và có sườn dốc.' },
        { c: 'bm-diahinh', t: 'mcq', q: 'Cao nguyên khác đồng bằng ở điểm nào?', o: ['Cao nguyên cao hơn và có sườn dốc', 'Cao nguyên thấp hơn', 'Cao nguyên có đỉnh nhọn', 'Không khác nhau'], e: 'Cao nguyên cao hơn đồng bằng và có sườn dốc.' },
        { c: 'bm-diahinh', t: 'tf', q: 'Sông, hồ, biển cũng là những dạng địa hình trên bề mặt Trái Đất.', a: true, e: 'Đúng.' },
      ],
    },

    // ================================================================ BÀI 29
    {
      id: 'xh3-b29', part: 6, no: 29, title: 'Mặt Trời, Trái Đất, Mặt Trăng',
      summary: [
        '<b>Hệ Mặt Trời</b> có Mặt Trời ở giữa và <b>8 hành tinh</b> chuyển động quanh. Từ Mặt Trời ra xa, Trái Đất là <b>hành tinh thứ 3</b>.',
        'Trái Đất vừa <b>tự quay quanh mình nó</b> vừa <b>chuyển động quanh Mặt Trời</b>, theo chiều <b>từ tây sang đông</b> (nhìn từ cực Bắc xuống: ngược chiều kim đồng hồ).',
        '<b>Mặt Trăng</b> chuyển động quanh Trái Đất (Mặt Trăng là vệ tinh của Trái Đất).',
        'Trái Đất hình cầu nên Mặt Trời chỉ chiếu sáng <b>một nửa</b>: phần được chiếu sáng là <b>ban ngày</b>, phần không được chiếu sáng là <b>ban đêm</b>. Trái Đất tự quay nên <b>ngày và đêm luân phiên</b> kế tiếp nhau.',
      ],
      questions: [
        { c: 'mt-hmt', t: 'mcq', q: 'Hệ Mặt Trời có bao nhiêu hành tinh?', o: ['8 hành tinh', '3 hành tinh', '5 hành tinh', '10 hành tinh'], e: 'Hệ Mặt Trời có 8 hành tinh.' },
        { c: 'mt-hmt', t: 'mcq', q: 'Từ Mặt Trời ra xa dần, Trái Đất là hành tinh thứ mấy?', o: ['Thứ 3', 'Thứ 1', 'Thứ 2', 'Thứ 8'], e: 'Trái Đất là hành tinh thứ 3 tính từ Mặt Trời.' },
        { c: 'mt-hmt', t: 'tf', q: 'Mặt Trời nằm ở trung tâm của Hệ Mặt Trời.', a: true, e: 'Đúng.' },
        { c: 'mt-quay', t: 'mcq', q: 'Trái Đất tự quay quanh mình nó theo chiều nào?', o: ['Từ tây sang đông', 'Từ đông sang tây', 'Từ bắc xuống nam', 'Không quay'], e: 'Trái Đất tự quay theo chiều từ tây sang đông.' },
        { c: 'mt-quay', t: 'mcq', q: 'Nhìn từ cực Bắc xuống, Trái Đất tự quay như thế nào?', o: ['Ngược chiều kim đồng hồ', 'Cùng chiều kim đồng hồ', 'Đứng yên', 'Lúc xuôi lúc ngược'], e: 'Nhìn từ cực Bắc, Trái Đất quay ngược chiều kim đồng hồ.' },
        { c: 'mt-quay', t: 'mcq', q: 'Trái Đất có những chuyển động nào?', o: ['Tự quay quanh mình nó và chuyển động quanh Mặt Trời', 'Chỉ đứng yên', 'Chỉ quay quanh Mặt Trăng', 'Chỉ rơi xuống'], e: 'Trái Đất vừa tự quay vừa quay quanh Mặt Trời.' },
        { c: 'mt-trang', t: 'mcq', q: 'Mặt Trăng chuyển động quanh thiên thể nào?', o: ['Trái Đất', 'Sao Hoả', 'Không chuyển động', 'Sao Kim'], e: 'Mặt Trăng chuyển động quanh Trái Đất.' },
        { c: 'mt-trang', t: 'tf', q: 'Mặt Trăng là vệ tinh của Trái Đất.', a: true, e: 'Đúng.' },
        { c: 'mt-ngaydem', t: 'mcq', q: 'Vì sao Mặt Trời không chiếu sáng toàn bộ bề mặt Trái Đất cùng một lúc?', o: ['Vì Trái Đất có dạng hình cầu', 'Vì Mặt Trời quá nhỏ', 'Vì có mây che', 'Vì Trái Đất phẳng'], e: 'Trái Đất hình cầu nên chỉ một nửa được chiếu sáng.' },
        { c: 'mt-ngaydem', t: 'mcq', q: 'Phần Trái Đất được Mặt Trời chiếu sáng là gì?', o: ['Ban ngày', 'Ban đêm', 'Mùa đông', 'Mùa hè'], e: 'Phần được chiếu sáng là ban ngày, phần còn lại là ban đêm.' },
        { c: 'mt-ngaydem', t: 'mcq', q: 'Vì sao ngày và đêm kế tiếp nhau liên tục?', o: ['Vì Trái Đất tự quay quanh mình nó', 'Vì Mặt Trời tắt rồi bật', 'Vì Mặt Trăng che Mặt Trời mỗi ngày', 'Vì mây di chuyển'], e: 'Trái Đất tự quay nên mỗi nơi lần lượt có ngày rồi đêm.' },
      ],
    },
  ];

  const SUBJECT = { id: 'tnxh', grade: 3, name: 'Tự nhiên và Xã hội', book: 'Kết nối tri thức', icon: '🌿', parts: PARTS, lessons: LESSONS };
  const api = { SUBJECT };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.ONTAP_SUBJECTS = root.ONTAP_SUBJECTS || []).push(SUBJECT);
})(typeof window !== 'undefined' ? window : globalThis);
