/*
 * Ngân hàng câu hỏi ôn tập Công nghệ 3 — theo bộ sách Kết nối tri thức với cuộc sống.
 * Câu hỏi do SaoÔn tự soạn dựa trên kiến thức từng bài (không chép nguyên văn sách).
 *
 * Mỗi bài: { id, part, no, title, summary[], figure?, questions[] }
 * Mỗi câu hỏi: { c: mã ý kiến thức, t: 'mcq' | 'tf', q: đề, o: [đáp án đúng, nhiễu...] (mcq),
 *                a: true/false (tf), e: lời giải, fig?: tên hình }
 * Các câu cùng mã ý kiến thức (c) là những cách hỏi khác nhau cho cùng một ý:
 * khi bé làm sai, app hỏi lại ý đó bằng một câu khác.
 */
(function (root) {
  'use strict';
  const PARTS = [
    { id: 1, name: 'Phần 1. Công nghệ và đời sống' },
    { id: 2, name: 'Phần 2. Thủ công kĩ thuật' },
  ];

  const LESSONS = [
    // ================================================================ BÀI 1
    {
      id: 'cn3-b1', part: 1, no: 1, title: 'Tự nhiên và công nghệ',
      summary: [
        '<b>Đối tượng tự nhiên</b> là những thứ có sẵn trong tự nhiên, không do con người làm ra: cây xanh, Mặt Trời, Mặt Trăng, đất, núi, sông…',
        '<b>Sản phẩm công nghệ</b> là những thứ do con người làm ra để phục vụ cuộc sống: chiếc nón, hòn non bộ, đèn học, quạt, ti vi, ô tô, xe máy…',
        'Tác dụng của một số sản phẩm công nghệ: ti vi, máy thu thanh để <b>giải trí</b>; tủ lạnh để <b>bảo quản thực phẩm</b>; quạt, điều hòa để <b>làm mát</b>; bóng đèn điện để <b>chiếu sáng</b>; lò vi sóng để <b>làm nóng thức ăn</b>.',
        'Bóng điện và Mặt Trời đều chiếu sáng; bóng điện chiếu sáng <b>nhân tạo</b>, Mặt Trời chiếu sáng <b>tự nhiên</b>.',
        '<b>Giữ gìn</b> sản phẩm công nghệ: dùng nhẹ nhàng, cẩn thận; thường xuyên lau chùi; cất gọn hoặc ngắt điện khi không dùng; không nô đùa, chơi thể thao trong nhà.',
      ],
      questions: [
        { c: 'tn-dinhnghia', t: 'mcq', q: 'Đối tượng nào dưới đây là <b>đối tượng tự nhiên</b>?', o: ['Cây xanh', 'Đèn học', 'Quạt để bàn', 'Ti vi'], e: 'Cây xanh có sẵn trong tự nhiên, không do con người làm ra. Đèn học, quạt, ti vi đều do con người làm ra.' },
        { c: 'tn-dinhnghia', t: 'mcq', q: 'Nhóm nào gồm toàn <b>đối tượng tự nhiên</b>?', o: ['Mặt Trời, núi, đất', 'Mặt Trời, bóng đèn, núi', 'Ô tô, xe máy, máy bay', 'Đất, tủ quần áo, sông'], e: 'Mặt Trời, núi, đất có sẵn trong tự nhiên. Bóng đèn, ô tô, tủ quần áo do con người làm ra.' },
        { c: 'tn-dinhnghia', t: 'tf', q: 'Mặt Trăng là một sản phẩm công nghệ.', a: false, e: 'Sai. Mặt Trăng có sẵn trong tự nhiên, không do con người làm ra, nên là đối tượng tự nhiên.' },
        { c: 'cn-dinhnghia', t: 'mcq', q: 'Sản phẩm công nghệ là gì?', o: ['Những thứ do con người làm ra để phục vụ cuộc sống', 'Những thứ có sẵn trong tự nhiên', 'Chỉ những đồ dùng chạy bằng điện', 'Những thứ mọc lên từ đất'], e: 'Sản phẩm công nghệ là những thứ do con người làm ra để phục vụ cuộc sống, không nhất thiết phải dùng điện (ví dụ chiếc nón).' },
        { c: 'cn-dinhnghia', t: 'mcq', q: 'Đâu là <b>sản phẩm công nghệ</b>?', o: ['Chiếc nón', 'Cây xanh', 'Mặt Trời', 'Ngọn núi'], e: 'Chiếc nón do con người làm ra nên là sản phẩm công nghệ.' },
        { c: 'cn-dinhnghia', t: 'tf', q: 'Hòn non bộ do con người làm ra nên là sản phẩm công nghệ.', a: true, e: 'Đúng. Hòn non bộ do con người tạo ra để trang trí, nên là sản phẩm công nghệ.' },
        { c: 'tacdung-sp', t: 'mcq', q: 'Tủ lạnh có tác dụng gì?', o: ['Bảo quản thực phẩm', 'Làm mát căn phòng', 'Giải trí', 'Chiếu sáng'], e: 'Tủ lạnh dùng để cất giữ và bảo quản thức ăn, thực phẩm.' },
        { c: 'tacdung-sp', t: 'mcq', q: 'Sản phẩm công nghệ nào dùng để <b>làm mát toàn bộ căn phòng</b>?', o: ['Điều hòa', 'Tủ lạnh', 'Lò vi sóng', 'Máy thu thanh'], e: 'Điều hòa làm mát toàn bộ căn phòng. Quạt cũng làm mát nhưng chủ yếu ở chỗ gió thổi tới.' },
        { c: 'tacdung-sp', t: 'mcq', q: 'Sản phẩm nào dùng để <b>làm nóng thức ăn</b>?', o: ['Lò vi sóng', 'Tủ lạnh', 'Quạt điện', 'Bóng đèn điện'], e: 'Lò vi sóng dùng để làm nóng thức ăn.' },
        { c: 'tacdung-sp2', t: 'mcq', q: 'Ti vi và máy thu thanh có chung tác dụng nào?', o: ['Giải trí', 'Làm mát', 'Bảo quản thực phẩm', 'Chiếu sáng'], e: 'Ti vi và máy thu thanh đều dùng để giải trí (xem, nghe chương trình).' },
        { c: 'tacdung-sp2', t: 'tf', q: 'Bóng đèn điện có tác dụng chiếu sáng.', a: true, e: 'Đúng. Bóng đèn điện dùng để chiếu sáng.' },
        { c: 'den-mattroi', t: 'mcq', q: 'Bóng điện và Mặt Trời <b>giống nhau</b> ở điểm nào?', o: ['Đều có tác dụng chiếu sáng', 'Đều do con người làm ra', 'Đều chỉ sáng vào ban đêm', 'Đều có sẵn trong tự nhiên'], e: 'Cả hai đều chiếu sáng. Khác nhau: bóng điện chiếu sáng nhân tạo (do con người làm ra), Mặt Trời chiếu sáng tự nhiên.' },
        { c: 'den-mattroi', t: 'mcq', q: 'Ánh sáng của bóng điện khác ánh sáng Mặt Trời ở chỗ nào?', o: ['Bóng điện chiếu sáng nhân tạo, Mặt Trời chiếu sáng tự nhiên', 'Bóng điện chiếu sáng tự nhiên, Mặt Trời chiếu sáng nhân tạo', 'Bóng điện không chiếu sáng được', 'Không có gì khác nhau'], e: 'Bóng điện do con người làm ra nên chiếu sáng nhân tạo; Mặt Trời chiếu sáng tự nhiên.' },
        { c: 'giugin', t: 'mcq', q: 'Việc làm nào giúp <b>giữ gìn</b> sản phẩm công nghệ trong gia đình?', o: ['Thường xuyên lau chùi, sử dụng nhẹ nhàng', 'Đá bóng trong nhà', 'Để ti vi bật cả ngày', 'Leo trèo lên tủ lạnh'], e: 'Cần sử dụng nhẹ nhàng, cẩn thận, thường xuyên lau chùi, cất gọn hoặc ngắt điện khi không dùng.' },
        { c: 'giugin', t: 'tf', q: 'Đá bóng trong nhà có thể làm hỏng đồ dùng trong gia đình.', a: true, e: 'Đúng. Đá bóng trong nhà dễ làm hỏng ti vi và đồ dùng khác.' },
        { c: 'giugin', t: 'mcq', q: 'Khi <b>không sử dụng</b> đồ dùng điện, em nên làm gì?', o: ['Cất gọn hoặc ngắt điện', 'Để nguyên cho tiện', 'Phủ khăn ướt lên', 'Cắm thêm đồ dùng khác vào'], e: 'Khi không dùng, nên cất gọn hoặc ngắt điện để giữ gìn đồ dùng và tiết kiệm điện.' },
      ],
    },

    // ================================================================ BÀI 2
    {
      id: 'cn3-b2', part: 1, no: 2, title: 'Sử dụng đèn học', figure: 'lamp',
      summary: [
        'Đèn học giúp chiếu sáng khi học bài, đọc sách, viết bài.',
        'Các bộ phận chính: <b>bóng đèn</b> (phát ra ánh sáng), <b>chụp đèn</b> (bảo vệ bóng, tập trung ánh sáng, chống mỏi mắt), <b>thân đèn</b> (điều chỉnh hướng chiếu sáng), <b>đế đèn</b> (giữ cho đèn đứng vững), <b>công tắc</b> (bật, tắt đèn), <b>dây nguồn</b> (nối đèn với nguồn điện).',
        'Các bước sử dụng: <b>1.</b> Đặt đèn ở vị trí phù hợp → <b>2.</b> Bật đèn → <b>3.</b> Điều chỉnh độ cao và hướng chiếu sáng → <b>4.</b> Tắt đèn khi không sử dụng.',
        'An toàn: không đặt đèn trên mặt bàn ướt; không tắt đèn bằng cách giật dây nguồn; không sờ tay vào bóng đèn đang sáng (rất nóng, gây bỏng); không để ánh sáng chiếu thẳng vào mắt; đèn nhấp nháy hoặc không sáng rõ thì báo người lớn.',
      ],
      questions: [
        { c: 'den-congdung', t: 'mcq', q: 'Đèn học dùng để làm gì?', o: ['Chiếu sáng khi học bài, đọc sách', 'Làm mát khi học bài', 'Phát nhạc khi học bài', 'Sưởi ấm căn phòng'], e: 'Đèn học chiếu sáng giúp em học bài, đọc sách, viết bài rõ hơn.' },
        { c: 'den-congdung', t: 'tf', q: 'Đèn học giúp chiếu sáng khi em viết bài, đọc sách.', a: true, e: 'Đúng.' },
        { c: 'den-bong', t: 'mcq', q: 'Bộ phận nào của đèn học <b>phát ra ánh sáng</b>?', o: ['Bóng đèn', 'Chụp đèn', 'Đế đèn', 'Thân đèn'], e: 'Bóng đèn là bộ phận phát ra ánh sáng.' },
        { c: 'den-bong', t: 'mcq', q: 'Bóng đèn có tác dụng gì?', o: ['Phát ra ánh sáng', 'Giữ cho đèn đứng vững', 'Bật và tắt đèn', 'Nối đèn với nguồn điện'], e: 'Bóng đèn phát ra ánh sáng.' },
        { c: 'den-chup', t: 'mcq', q: 'Bộ phận nào <b>bảo vệ bóng đèn, tập trung ánh sáng và chống mỏi mắt</b>?', o: ['Chụp đèn', 'Thân đèn', 'Công tắc', 'Dây nguồn'], e: 'Chụp đèn bao quanh bóng đèn: bảo vệ bóng, tập trung ánh sáng xuống bàn và chống mỏi mắt.' },
        { c: 'den-chup', t: 'mcq', q: 'Chụp đèn có tác dụng gì?', o: ['Bảo vệ bóng đèn, tập trung ánh sáng, chống mỏi mắt', 'Phát ra ánh sáng', 'Bật và tắt đèn', 'Giữ cho đèn đứng vững'], e: 'Chụp đèn bảo vệ bóng đèn, tập trung ánh sáng và chống mỏi mắt.' },
        { c: 'den-than', t: 'mcq', q: 'Bộ phận nào giúp <b>điều chỉnh hướng chiếu sáng</b> của đèn?', o: ['Thân đèn', 'Đế đèn', 'Dây nguồn', 'Bóng đèn'], e: 'Thân đèn uốn hoặc xoay được để điều chỉnh hướng chiếu sáng.' },
        { c: 'den-than', t: 'tf', q: 'Thân đèn giúp điều chỉnh hướng chiếu sáng của đèn học.', a: true, e: 'Đúng.' },
        { c: 'den-de', t: 'mcq', q: 'Bộ phận nào <b>giữ cho đèn đứng vững</b>?', o: ['Đế đèn', 'Chụp đèn', 'Công tắc', 'Bóng đèn'], e: 'Đế đèn nặng và rộng, giữ cho đèn đứng vững trên bàn.' },
        { c: 'den-de', t: 'mcq', q: 'Đế đèn có tác dụng gì?', o: ['Giữ cho đèn đứng vững', 'Phát ra ánh sáng', 'Chống mỏi mắt', 'Nối đèn với nguồn điện'], e: 'Đế đèn giữ cho đèn đứng vững.' },
        { c: 'den-congtac', t: 'mcq', q: 'Muốn <b>bật và tắt</b> đèn học, em dùng bộ phận nào?', o: ['Công tắc', 'Chụp đèn', 'Thân đèn', 'Đế đèn'], e: 'Công tắc dùng để bật và tắt đèn.' },
        { c: 'den-congtac', t: 'tf', q: 'Công tắc của đèn học dùng để giữ cho đèn đứng vững.', a: false, e: 'Sai. Công tắc dùng để bật, tắt đèn. Đế đèn mới giữ cho đèn đứng vững.' },
        { c: 'den-day', t: 'mcq', q: 'Bộ phận nào <b>nối đèn học với nguồn điện</b>?', o: ['Dây nguồn', 'Thân đèn', 'Công tắc', 'Chụp đèn'], e: 'Dây nguồn (có phích cắm) nối đèn học với ổ điện.' },
        { c: 'den-day', t: 'tf', q: 'Dây nguồn dùng để nối đèn học với nguồn điện.', a: true, e: 'Đúng. Dây nguồn có phích cắm để cắm vào ổ điện.' },
        { c: 'den-hinh', t: 'mcq', fig: 'lamp', q: 'Quan sát hình. Bộ phận số <b>1</b> của đèn học là gì?', o: ['Chụp đèn', 'Đế đèn', 'Công tắc', 'Dây nguồn'], e: 'Số 1 là chụp đèn, phần bao quanh bóng đèn ở trên cùng.' },
        { c: 'den-hinh', t: 'mcq', fig: 'lamp', q: 'Quan sát hình. Bộ phận số <b>5</b> của đèn học là gì?', o: ['Đế đèn', 'Thân đèn', 'Bóng đèn', 'Chụp đèn'], e: 'Số 5 là đế đèn, phần dưới cùng giữ cho đèn đứng vững.' },
        { c: 'den-hinh', t: 'mcq', fig: 'lamp', q: 'Quan sát hình. Bộ phận số <b>2</b> của đèn học là gì?', o: ['Thân đèn', 'Dây nguồn', 'Công tắc', 'Đế đèn'], e: 'Số 2 là thân đèn, nối chụp đèn với đế đèn.' },
        { c: 'den-buoc', t: 'mcq', q: 'Bước <b>đầu tiên</b> khi sử dụng đèn học là gì?', o: ['Đặt đèn ở vị trí phù hợp', 'Bật đèn', 'Điều chỉnh hướng chiếu sáng', 'Tắt đèn'], e: 'Các bước: 1. Đặt đèn ở vị trí phù hợp → 2. Bật đèn → 3. Điều chỉnh độ cao và hướng chiếu sáng → 4. Tắt đèn khi không dùng.' },
        { c: 'den-buoc', t: 'mcq', q: 'Sau khi bật đèn, em làm gì tiếp theo?', o: ['Điều chỉnh độ cao và hướng chiếu sáng', 'Tắt đèn', 'Đặt đèn ở vị trí phù hợp', 'Rút dây nguồn'], e: 'Bước 3 là điều chỉnh độ cao và hướng chiếu sáng cho phù hợp.' },
        { c: 'den-buoc', t: 'mcq', q: 'Thứ tự đúng các bước sử dụng đèn học là:', o: ['Đặt đèn → Bật đèn → Điều chỉnh → Tắt đèn', 'Bật đèn → Đặt đèn → Tắt đèn → Điều chỉnh', 'Điều chỉnh → Đặt đèn → Bật đèn → Tắt đèn', 'Bật đèn → Điều chỉnh → Đặt đèn → Tắt đèn'], e: 'Đặt đèn ở vị trí phù hợp → Bật đèn → Điều chỉnh độ cao và hướng chiếu sáng → Tắt đèn khi không sử dụng.' },
        { c: 'den-antoan-bong', t: 'mcq', q: 'Vì sao <b>không được sờ tay</b> vào bóng đèn đang sáng?', o: ['Bóng đèn rất nóng, có thể gây bỏng', 'Bóng đèn sẽ tắt', 'Tay sẽ bị bẩn', 'Đèn sẽ sáng hơn'], e: 'Khi đèn đang sáng, bóng đèn rất nóng, sờ vào sẽ bị bỏng.' },
        { c: 'den-antoan-bong', t: 'tf', q: 'Có thể chạm tay vào bóng đèn khi đèn đang sáng.', a: false, e: 'Sai. Bóng đèn đang sáng rất nóng, chạm vào sẽ bị bỏng.' },
        { c: 'den-antoan', t: 'mcq', q: 'Vì sao không đặt đèn học trên mặt bàn bị ướt?', o: ['Nước dẫn điện, dễ bị điện giật', 'Đèn sẽ bị bẩn', 'Đèn sẽ sáng yếu đi', 'Bàn sẽ bị hỏng'], e: 'Nước dẫn điện, đặt đèn trên bàn ướt dễ bị điện giật, rất nguy hiểm.' },
        { c: 'den-antoan', t: 'mcq', q: 'Cách tắt đèn học nào là <b>không an toàn</b>?', o: ['Giật mạnh dây nguồn', 'Bấm công tắc', 'Nhờ người lớn tắt', 'Tắt công tắc rồi mới rút phích cắm'], e: 'Giật dây nguồn có thể làm đứt dây, hở điện, gây mất an toàn. Hãy tắt bằng công tắc.' },
        { c: 'den-antoan', t: 'mcq', q: 'Để ánh sáng đèn học chiếu thẳng vào mắt sẽ gây hại gì?', o: ['Gây lóa và hại mắt', 'Giúp nhìn rõ hơn', 'Làm đèn nhanh hỏng', 'Không ảnh hưởng gì'], e: 'Ánh sáng chiếu thẳng vào mắt gây lóa mắt và hại mắt.' },
        { c: 'den-antoan', t: 'mcq', q: 'Khi đèn học <b>nhấp nháy hoặc không sáng rõ</b>, em nên làm gì?', o: ['Báo cho người lớn', 'Tự tháo bóng đèn ra sửa', 'Lắc mạnh đèn', 'Dùng tay vỗ vào bóng đèn'], e: 'Khi đèn có dấu hiệu bất thường, cần nói với người lớn để đảm bảo an toàn.' },
      ],
    },

    // ================================================================ BÀI 3
    {
      id: 'cn3-b3', part: 1, no: 3, title: 'Sử dụng quạt điện', figure: 'fan',
      summary: [
        'Quạt điện có tác dụng <b>làm mát</b>. Một số loại quạt: <b>quạt trần</b>, <b>quạt bàn</b>, <b>quạt treo tường</b>, <b>quạt hộp</b>.',
        'Bộ phận chính: <b>cánh quạt</b> (tạo ra gió), <b>lồng quạt</b> (bảo vệ cánh quạt, an toàn cho người dùng), <b>hộp động cơ</b> (chứa động cơ), <b>tuốc năng</b> (thay đổi hướng gió), <b>thân quạt</b> (đỡ động cơ và cánh quạt, chỉnh được độ cao), <b>đế quạt</b> (giữ quạt đứng vững), <b>các nút điều khiển</b> (bật, tắt, chỉnh tốc độ), <b>dây nguồn</b> (nối quạt với nguồn điện).',
        'Các bước sử dụng: <b>1.</b> Đặt quạt trên bề mặt bằng phẳng, chắc chắn → <b>2.</b> Bật quạt và chọn tốc độ quay → <b>3.</b> Điều chỉnh hướng gió → <b>4.</b> Tắt quạt khi không sử dụng.',
        'An toàn: không đặt quạt chênh vênh (dễ đổ vào người); không ngồi sát quạt (tóc bị cuốn vào cánh quạt); không cho ngón tay vào lồng quạt đang quay; không tắt quạt bằng cách giật dây nguồn.',
      ],
      questions: [
        { c: 'quat-tacdung', t: 'mcq', q: 'Quạt điện có tác dụng chính là gì?', o: ['Làm mát', 'Chiếu sáng', 'Giải trí', 'Bảo quản thực phẩm'], e: 'Quạt điện tạo ra gió để làm mát.' },
        { c: 'quat-tacdung', t: 'tf', q: 'Quạt điện dùng để làm mát.', a: true, e: 'Đúng. Quạt điện tạo ra gió để làm mát.' },
        { c: 'quat-loai', t: 'mcq', q: 'Loại quạt nào được treo trên trần nhà?', o: ['Quạt trần', 'Quạt bàn', 'Quạt hộp', 'Quạt treo tường'], e: 'Quạt trần được treo trên trần nhà.' },
        { c: 'quat-loai', t: 'mcq', q: 'Đâu <b>không phải</b> là tên một loại quạt điện trong bài?', o: ['Quạt giấy', 'Quạt trần', 'Quạt treo tường', 'Quạt hộp'], e: 'Quạt giấy không dùng điện. Các loại quạt điện trong bài: quạt trần, quạt bàn, quạt treo tường, quạt hộp.' },
        { c: 'quat-canh', t: 'mcq', q: 'Bộ phận nào của quạt <b>tạo ra gió</b>?', o: ['Cánh quạt', 'Lồng quạt', 'Đế quạt', 'Thân quạt'], e: 'Cánh quạt quay để tạo ra gió.' },
        { c: 'quat-canh', t: 'tf', q: 'Cánh quạt là bộ phận tạo ra gió.', a: true, e: 'Đúng. Cánh quạt quay tạo ra gió.' },
        { c: 'quat-long', t: 'mcq', q: 'Bộ phận nào <b>bảo vệ cánh quạt, an toàn cho người sử dụng</b>?', o: ['Lồng quạt', 'Tuốc năng', 'Hộp động cơ', 'Dây nguồn'], e: 'Lồng quạt bao quanh cánh quạt để bảo vệ cánh quạt và giữ an toàn cho người dùng.' },
        { c: 'quat-long', t: 'mcq', q: 'Lồng quạt có tác dụng gì?', o: ['Bảo vệ cánh quạt, an toàn cho người dùng', 'Tạo ra gió', 'Thay đổi hướng gió', 'Chứa động cơ'], e: 'Lồng quạt bảo vệ cánh quạt và an toàn cho người sử dụng.' },
        { c: 'quat-tuocnang', t: 'mcq', q: 'Bộ phận nào giúp quạt <b>thay đổi hướng gió</b> (quay qua quay lại)?', o: ['Tuốc năng', 'Đế quạt', 'Lồng quạt', 'Dây nguồn'], e: 'Tuốc năng giúp quạt quay qua lại để thay đổi hướng gió.' },
        { c: 'quat-tuocnang', t: 'mcq', q: 'Tuốc năng của quạt có tác dụng gì?', o: ['Giúp thay đổi hướng gió', 'Tạo ra gió', 'Giữ quạt đứng vững', 'Bật, tắt quạt'], e: 'Tuốc năng giúp thay đổi hướng gió.' },
        { c: 'quat-dongco', t: 'mcq', q: 'Hộp động cơ quạt có tác dụng gì?', o: ['Chứa động cơ của quạt', 'Tạo ra gió', 'Giữ cho quạt đứng vững', 'Bảo vệ cánh quạt'], e: 'Hộp động cơ chứa động cơ, bộ phận làm cánh quạt quay.' },
        { c: 'quat-dongco', t: 'mcq', q: 'Động cơ của quạt điện được đặt trong bộ phận nào?', o: ['Hộp động cơ', 'Lồng quạt', 'Đế quạt', 'Dây nguồn'], e: 'Động cơ nằm trong hộp động cơ quạt, phía sau cánh quạt.' },
        { c: 'quat-nut', t: 'mcq', q: 'Muốn <b>bật, tắt và chỉnh tốc độ</b> quạt, em dùng bộ phận nào?', o: ['Các nút điều khiển', 'Tuốc năng', 'Lồng quạt', 'Thân quạt'], e: 'Các nút điều khiển dùng để bật, tắt và điều chỉnh tốc độ quay của cánh quạt.' },
        { c: 'quat-nut', t: 'tf', q: 'Các nút điều khiển dùng để bật, tắt và chỉnh tốc độ quay của cánh quạt.', a: true, e: 'Đúng.' },
        { c: 'quat-than', t: 'mcq', q: 'Bộ phận nào <b>đỡ động cơ và cánh quạt</b>, có thể điều chỉnh độ cao của quạt?', o: ['Thân quạt', 'Đế quạt', 'Lồng quạt', 'Các nút điều khiển'], e: 'Thân quạt đỡ động cơ và cánh quạt; có thể kéo lên hạ xuống để chỉnh độ cao.' },
        { c: 'quat-than', t: 'mcq', q: 'Muốn quạt cây <b>cao lên hoặc thấp xuống</b>, em điều chỉnh bộ phận nào?', o: ['Thân quạt', 'Tuốc năng', 'Cánh quạt', 'Lồng quạt'], e: 'Thân quạt có thể điều chỉnh độ cao của quạt.' },
        { c: 'quat-de', t: 'mcq', q: 'Bộ phận nào <b>giữ cho quạt đứng vững</b>?', o: ['Đế quạt', 'Cánh quạt', 'Tuốc năng', 'Lồng quạt'], e: 'Đế quạt giữ cho quạt đứng vững.' },
        { c: 'quat-de', t: 'tf', q: 'Đế quạt giúp giữ cho quạt đứng vững.', a: true, e: 'Đúng.' },
        { c: 'quat-hinh', t: 'mcq', fig: 'fan', q: 'Quan sát hình. Bộ phận số <b>1</b> của quạt là gì?', o: ['Lồng quạt', 'Đế quạt', 'Thân quạt', 'Các nút điều khiển'], e: 'Số 1 là lồng quạt, phần lưới bao quanh cánh quạt.' },
        { c: 'quat-hinh', t: 'mcq', fig: 'fan', q: 'Quan sát hình. Bộ phận số <b>4</b> của quạt là gì?', o: ['Đế quạt', 'Cánh quạt', 'Hộp động cơ', 'Tuốc năng'], e: 'Số 4 là đế quạt, phần dưới cùng.' },
        { c: 'quat-hinh', t: 'mcq', fig: 'fan', q: 'Quan sát hình. Bộ phận số <b>3</b> của quạt là gì?', o: ['Các nút điều khiển', 'Lồng quạt', 'Dây nguồn', 'Cánh quạt'], e: 'Số 3 là các nút điều khiển trên đế quạt.' },
        { c: 'quat-buoc', t: 'mcq', q: 'Bước <b>đầu tiên</b> khi sử dụng quạt điện là gì?', o: ['Đặt quạt trên bề mặt bằng phẳng, chắc chắn', 'Bật quạt và chọn tốc độ', 'Điều chỉnh hướng gió', 'Tắt quạt'], e: 'Các bước: 1. Đặt quạt trên bề mặt bằng phẳng, chắc chắn → 2. Bật quạt, chọn tốc độ → 3. Điều chỉnh hướng gió → 4. Tắt quạt khi không dùng.' },
        { c: 'quat-buoc', t: 'mcq', q: 'Sau khi bật quạt và chọn tốc độ, bước tiếp theo là gì?', o: ['Điều chỉnh hướng gió', 'Đặt quạt lên bề mặt bằng phẳng', 'Tắt quạt', 'Lau cánh quạt'], e: 'Bước 3 là điều chỉnh hướng gió cho phù hợp.' },
        { c: 'quat-antoan-tay', t: 'mcq', q: 'Vì sao không được cho ngón tay vào lồng quạt khi quạt đang chạy?', o: ['Cánh quạt có thể kẹp vào tay, rất nguy hiểm', 'Quạt sẽ chạy nhanh hơn', 'Lồng quạt sẽ bẩn', 'Quạt sẽ đổi hướng'], e: 'Cánh quạt đang quay có thể kẹp vào tay gây thương tích.' },
        { c: 'quat-antoan-tay', t: 'tf', q: 'Có thể chọc ngón tay vào lồng quạt khi quạt đang quay.', a: false, e: 'Sai. Cánh quạt đang quay có thể kẹp tay, rất nguy hiểm.' },
        { c: 'quat-antoan', t: 'mcq', q: 'Ngồi quá sát quạt điện đang chạy có thể gặp nguy hiểm gì?', o: ['Tóc bị cánh quạt cuốn vào', 'Bị bỏng', 'Bị chói mắt', 'Không nguy hiểm gì'], e: 'Ngồi sát quạt, tóc có thể bị cuốn vào cánh quạt, rất nguy hiểm.' },
        { c: 'quat-antoan', t: 'mcq', q: 'Đặt quạt <b>chênh vênh trên ghế</b> thì có thể xảy ra điều gì?', o: ['Quạt dễ đổ vào người', 'Quạt mát hơn', 'Quạt chạy êm hơn', 'Không có gì xảy ra'], e: 'Quạt đặt chênh vênh dễ bị đổ vào người. Cần đặt quạt trên bề mặt bằng phẳng, chắc chắn.' },
        { c: 'quat-antoan', t: 'mcq', q: 'Cách tắt quạt nào là <b>đúng</b>?', o: ['Bấm nút tắt trên quạt', 'Giật mạnh dây nguồn', 'Dùng tay giữ cánh quạt', 'Đẩy quạt đổ xuống'], e: 'Tắt quạt bằng nút điều khiển. Giật dây nguồn là vi phạm an toàn điện.' },
      ],
    },

    // ================================================================ BÀI 4
    {
      id: 'cn3-b4', part: 1, no: 4, title: 'Sử dụng máy thu thanh',
      summary: [
        'Máy thu thanh (radio, đài) dùng để <b>nghe</b> chương trình phát thanh: nghe nhạc, học bài, nghe dự báo thời tiết, nghe tin tức…',
        '<b>Đài phát thanh</b> là nơi sản xuất các chương trình phát thanh và phát tín hiệu truyền thanh qua ăng ten. <b>Máy thu thanh</b> thu nhận tín hiệu qua ăng ten và phát ra loa.',
        'Chương trình phù hợp với học sinh: ca nhạc thiếu nhi, đọc truyện dài kì, chương trình thiếu nhi, giáo dục từ xa.',
        'Các bước sử dụng: <b>1.</b> Bật công tắc nguồn → <b>2.</b> Xoay núm điều chỉnh âm lượng (to/nhỏ) → <b>3.</b> Chọn kênh phát thanh → <b>4.</b> Tắt nguồn khi không sử dụng.',
        'Kênh phát thanh có hai loại sóng <b>AM</b> và <b>FM</b>, ví dụ VOV1, VOV2, VOV Giao thông. Nghe đài nên để âm lượng vừa đủ.',
      ],
      questions: [
        { c: 'tt-tacdung', t: 'mcq', q: 'Máy thu thanh dùng để làm gì?', o: ['Nghe các chương trình phát thanh', 'Xem phim', 'Làm mát', 'Chiếu sáng'], e: 'Máy thu thanh (radio) dùng để nghe chương trình phát thanh: ca nhạc, tin tức, dự báo thời tiết…' },
        { c: 'tt-tacdung', t: 'mcq', q: 'Ông bà dùng máy thu thanh để nghe <b>dự báo thời tiết</b>. Đó là tác dụng gì của máy thu thanh?', o: ['Nghe thông tin, tin tức', 'Xem hình ảnh', 'Làm mát', 'Bảo quản thực phẩm'], e: 'Máy thu thanh giúp nghe thông tin như tin tức, dự báo thời tiết; ngoài ra còn nghe nhạc, học bài.' },
        { c: 'tt-tacdung', t: 'tf', q: 'Máy thu thanh có thể giúp em học bài (ví dụ nghe chương trình giáo dục).', a: true, e: 'Đúng. Có các chương trình như giáo dục từ xa, đọc truyện giúp em học.' },
        { c: 'tt-dai', t: 'mcq', q: 'Nơi <b>sản xuất các chương trình phát thanh</b> và phát tín hiệu qua ăng ten gọi là gì?', o: ['Đài phát thanh', 'Máy thu thanh', 'Đài truyền hình', 'Rạp chiếu phim'], e: 'Đài phát thanh sản xuất chương trình và phát tín hiệu truyền thanh qua ăng ten.' },
        { c: 'tt-dai', t: 'mcq', q: 'Máy thu thanh nhận tín hiệu truyền thanh bằng bộ phận nào rồi phát ra loa?', o: ['Ăng ten', 'Núm âm lượng', 'Công tắc nguồn', 'Màn hình'], e: 'Máy thu thanh thu nhận tín hiệu qua ăng ten, rồi phát âm thanh ra loa.' },
        { c: 'tt-dai', t: 'tf', q: 'Máy thu thanh là nơi sản xuất các chương trình phát thanh.', a: false, e: 'Sai. Đài phát thanh mới là nơi sản xuất chương trình; máy thu thanh chỉ thu nhận tín hiệu và phát ra loa.' },
        { c: 'tt-chuongtrinh', t: 'mcq', q: 'Chương trình phát thanh nào <b>phù hợp với học sinh</b>?', o: ['Ca nhạc thiếu nhi', 'Quảng cáo', '360 độ sức khỏe', 'Thời sự sáng'], e: 'Ca nhạc thiếu nhi, đọc truyện dài kì, chương trình thiếu nhi, giáo dục từ xa phù hợp với học sinh.' },
        { c: 'tt-chuongtrinh', t: 'mcq', q: 'Đâu là chương trình phát thanh dành cho lứa tuổi học sinh?', o: ['Đọc truyện dài kì', 'Kết nối công nghệ', 'Quảng cáo', 'Thời sự sáng'], e: 'Đọc truyện dài kì phù hợp với học sinh.' },
        { c: 'tt-buoc', t: 'mcq', q: 'Bước <b>đầu tiên</b> khi sử dụng máy thu thanh là gì?', o: ['Bật công tắc nguồn', 'Chọn kênh phát thanh', 'Điều chỉnh âm lượng', 'Tắt nguồn'], e: 'Các bước: 1. Bật công tắc nguồn → 2. Điều chỉnh âm lượng → 3. Chọn kênh → 4. Tắt nguồn khi không dùng.' },
        { c: 'tt-buoc', t: 'mcq', q: 'Muốn âm thanh <b>to hơn hoặc nhỏ đi</b>, em làm thế nào?', o: ['Xoay núm điều chỉnh âm lượng', 'Bật tắt công tắc nguồn', 'Rút ăng ten ra', 'Lắc máy thu thanh'], e: 'Xoay núm điều chỉnh âm lượng để âm thanh to hoặc nhỏ.' },
        { c: 'tt-buoc', t: 'mcq', q: 'Bước cuối cùng khi sử dụng máy thu thanh là gì?', o: ['Tắt nguồn khi không sử dụng', 'Bật công tắc nguồn', 'Chọn kênh phát thanh', 'Tăng âm lượng thật to'], e: 'Khi không nghe nữa thì tắt nguồn.' },
        { c: 'tt-kenh', t: 'mcq', q: 'Kênh phát thanh có thể thuộc hai loại sóng nào?', o: ['AM và FM', 'AB và CD', 'TV và DVD', 'USB và CD'], e: 'Máy thu thanh có hai loại sóng AM và FM để chọn kênh.' },
        { c: 'tt-kenh', t: 'mcq', q: 'Đâu là tên một kênh phát thanh?', o: ['VOV Giao thông', 'Lồng quạt', 'Chụp đèn', 'Tuốc năng'], e: 'VOV1, VOV2, VOV Giao thông là các kênh phát thanh.' },
        { c: 'tt-amluong', t: 'mcq', q: 'Khi nghe đài, em nên để âm lượng như thế nào?', o: ['Vừa đủ nghe', 'Thật to', 'Lúc to lúc nhỏ', 'To nhất có thể'], e: 'Nên điều chỉnh âm thanh vừa đủ khi nghe đài, không bật quá to.' },
        { c: 'tt-amluong', t: 'tf', q: 'Nên bật máy thu thanh thật to để nghe cho rõ.', a: false, e: 'Sai. Bật quá to hại tai và làm phiền người khác; chỉ nên để âm lượng vừa đủ.' },
      ],
    },

    // ================================================================ BÀI 5
    {
      id: 'cn3-b5', part: 1, no: 5, title: 'Sử dụng máy thu hình',
      summary: [
        'Máy thu hình (ti vi) dùng để xem các chương trình truyền hình: thời sự, phim, quảng cáo, ca nhạc, chương trình thiếu nhi…',
        'Chương trình truyền hình được sản xuất ở <b>đài truyền hình</b>. Máy thu hình nhận chương trình bằng <b>ăng ten thu sóng</b>.',
        'Dùng <b>điều khiển từ xa</b> để: bật, tắt nguồn; điều chỉnh âm lượng; điều chỉnh (chọn) kênh. Các bước: Bật ti vi → Điều chỉnh âm lượng → Chọn kênh → Tắt ti vi khi không xem.',
        'Xem ti vi đúng cách: ngồi <b>chính diện</b> màn hình, giữ <b>khoảng cách an toàn</b>; không đứng quá gần màn hình (hại mắt); không xem khi buồn ngủ; không ngồi sai tư thế (hại xương); không xem quá lâu.',
      ],
      questions: [
        { c: 'th-tacdung', t: 'mcq', q: 'Máy thu hình (ti vi) dùng để làm gì?', o: ['Xem các chương trình truyền hình', 'Chỉ để nghe đài', 'Làm mát căn phòng', 'Bảo quản thực phẩm'], e: 'Máy thu hình dùng để xem chương trình truyền hình: thời sự, phim, ca nhạc, quảng cáo…' },
        { c: 'th-tacdung', t: 'tf', q: 'Máy thu hình có thể dùng để xem thời sự và xem phim.', a: true, e: 'Đúng.' },
        { c: 'th-khacthuthanh', t: 'mcq', q: 'Máy thu hình khác máy thu thanh ở điểm nào?', o: ['Máy thu hình có cả hình ảnh và âm thanh', 'Máy thu hình chỉ có âm thanh', 'Máy thu thanh có màn hình', 'Không khác nhau'], e: 'Máy thu thanh chỉ phát âm thanh; máy thu hình (ti vi) có cả hình ảnh và âm thanh.' },
        { c: 'th-khacthuthanh', t: 'tf', q: 'Máy thu thanh có màn hình để xem hình ảnh giống ti vi.', a: false, e: 'Sai. Máy thu thanh chỉ phát âm thanh; ti vi (máy thu hình) mới có hình ảnh.' },
        { c: 'th-dai', t: 'mcq', q: 'Các chương trình truyền hình được sản xuất ở đâu?', o: ['Đài truyền hình', 'Đài phát thanh', 'Nhà máy sản xuất ti vi', 'Cửa hàng điện máy'], e: 'Chương trình truyền hình được sản xuất ở đài truyền hình.' },
        { c: 'th-dai', t: 'mcq', q: 'Máy thu hình thu nhận chương trình từ đài truyền hình bằng cách nào?', o: ['Dùng ăng ten thu sóng', 'Dùng quạt điện', 'Dùng loa', 'Dùng đèn học'], e: 'Máy thu hình thu nhận chương trình bằng ăng ten thu sóng.' },
        { c: 'th-dieukhien', t: 'mcq', q: 'Điều khiển từ xa của ti vi <b>không</b> dùng để làm việc nào dưới đây?', o: ['Làm mát ti vi', 'Bật, tắt nguồn', 'Điều chỉnh âm lượng', 'Chọn kênh'], e: 'Điều khiển từ xa dùng để bật, tắt nguồn, điều chỉnh âm lượng và chọn kênh.' },
        { c: 'th-dieukhien', t: 'mcq', q: 'Muốn chuyển sang kênh truyền hình khác, em dùng nút nào trên điều khiển?', o: ['Nút điều chỉnh kênh', 'Nút nguồn', 'Nút âm lượng', 'Không cần nút nào'], e: 'Dùng nút điều chỉnh kênh để chọn kênh khác.' },
        { c: 'th-buoc', t: 'mcq', q: 'Thứ tự hợp lí khi sử dụng ti vi là:', o: ['Bật ti vi → Chỉnh âm lượng → Chọn kênh → Tắt ti vi', 'Tắt ti vi → Bật ti vi → Chọn kênh → Chỉnh âm lượng', 'Chọn kênh → Tắt ti vi → Bật ti vi → Chỉnh âm lượng', 'Chỉnh âm lượng → Tắt ti vi → Chọn kênh → Bật ti vi'], e: 'Bật ti vi → Điều chỉnh âm lượng → Điều chỉnh kênh → Tắt ti vi khi không sử dụng.' },
        { c: 'th-buoc', t: 'mcq', q: 'Khi xem xong, không xem ti vi nữa, em cần làm gì?', o: ['Tắt ti vi bằng nút nguồn', 'Để ti vi chạy tiếp', 'Tăng âm lượng', 'Chuyển kênh khác'], e: 'Khi không xem nữa thì tắt ti vi bằng nút nguồn để tiết kiệm điện.' },
        { c: 'th-chuongtrinh', t: 'mcq', q: 'Chương trình truyền hình nào phù hợp với lứa tuổi của em?', o: ['Giọng hát Việt nhí', 'Thời sự kinh tế', 'Quảng cáo', 'Phim kinh dị'], e: 'Chương trình dành cho thiếu nhi như Giọng hát Việt nhí, Học cùng con… phù hợp với em.' },
        { c: 'th-chuongtrinh', t: 'mcq', q: 'Chương trình nào phù hợp với học sinh lớp 3?', o: ['Học cùng con', 'Bản tin chứng khoán', 'Phim hành động cho người lớn', 'Quảng cáo'], e: 'Các chương trình như Học cùng con, Giọng hát Việt nhí… phù hợp với lứa tuổi của em.' },
        { c: 'th-xem', t: 'mcq', q: 'Đứng hoặc ngồi <b>quá gần</b> màn hình ti vi sẽ gây hại gì?', o: ['Hại cho mắt', 'Hại cho tai', 'Làm ti vi nhanh hỏng', 'Không sao cả'], e: 'Đứng quá gần màn hình ti vi gây hại cho mắt.' },
        { c: 'th-xem', t: 'mcq', q: 'Ngồi xem ti vi <b>sai tư thế</b> (nằm, ngồi vẹo) có thể ảnh hưởng thế nào?', o: ['Gây hại cho sự phát triển của xương', 'Giúp em cao hơn', 'Giúp mắt sáng hơn', 'Không ảnh hưởng'], e: 'Ngồi sai tư thế gây hại cho sự phát triển của xương.' },
        { c: 'th-xem', t: 'tf', q: 'Xem ti vi khi đang buồn ngủ là cách xem đúng.', a: false, e: 'Sai. Xem ti vi khi buồn ngủ gây hại cho mắt và sức khỏe.' },
        { c: 'th-chongoi', t: 'mcq', q: 'Chỗ ngồi xem ti vi nào là <b>đúng cách</b>?', o: ['Ngồi chính diện màn hình, giữ khoảng cách an toàn', 'Ngồi sát màn hình', 'Nằm nghiêng nhìn lên ti vi', 'Ngồi lệch hẳn sang một bên'], e: 'Nên ngồi chính diện với màn hình và giữ khoảng cách an toàn.' },
        { c: 'th-chongoi', t: 'tf', q: 'Nên ngồi chính diện với màn hình ti vi và giữ khoảng cách an toàn.', a: true, e: 'Đúng.' },
      ],
    },

    // ================================================================ BÀI 6
    {
      id: 'cn3-b6', part: 1, no: 6, title: 'An toàn với môi trường công nghệ trong gia đình',
      summary: [
        'Tình huống <b>có thể gây điện giật</b>: chọc đồ vật vào ổ điện; chạm tay vào dây điện bị hở khi đang có điện; không ngắt điện bình nóng lạnh khi tắm.',
        'Tình huống <b>có thể gây bỏng</b>: để lửa gần bình gas; với tay lấy phích nước nóng để trên cao; để bàn là đang nóng gần người; để tay vào hơi nước trên nắp nồi đang sôi.',
        'Lưu ý khi dùng sản phẩm công nghệ: không cắm nhiều đồ dùng điện vào một ổ cắm; không dùng điện thoại trong bóng tối, thiếu sáng quá lâu; đóng tủ lạnh ngay sau khi lấy đồ; để điều hòa khoảng 26–28 °C; không ngồi gần và xem ti vi quá lâu; nghe đài âm lượng vừa đủ.',
        'Xử lí sự cố: <b>bỏng</b> — rửa vết bỏng bằng nước nguội sạch, băng lại, gọi cấp cứu <b>115</b>; <b>cháy, khói</b> — tắt điện, lấy khăn (ướt) che mũi miệng, cúi khom người di chuyển ra ngoài, báo cứu hỏa; <b>điện giật</b> — tắt điện, gọi 115; <b>đứt tay</b> do vật sắc nhọn — băng bó vết chảy máu; phát hiện <b>dây điện hở</b> — báo ngay người lớn.',
      ],
      questions: [
        { c: 'at-diengiat', t: 'mcq', q: 'Tình huống nào <b>có thể gây điện giật</b>?', o: ['Chọc đồ vật vào ổ điện', 'Đọc sách dưới đèn học', 'Lau bàn học khô ráo', 'Đóng cửa tủ lạnh'], e: 'Chọc đồ vật vào ổ điện rất dễ bị điện giật.' },
        { c: 'at-diengiat', t: 'mcq', q: 'Chạm tay vào <b>dây điện bị hở</b> khi đang có điện có thể bị:', o: ['Điện giật', 'Bỏng do hơi nước', 'Đứt tay', 'Cảm lạnh'], e: 'Dây điện bị hở đang có điện, chạm vào sẽ bị điện giật.' },
        { c: 'at-diengiat', t: 'tf', q: 'Không ngắt điện bình nóng lạnh khi tắm có thể bị điện giật.', a: true, e: 'Đúng. Cần ngắt điện bình nóng lạnh trước khi tắm.' },
        { c: 'at-bong', t: 'mcq', q: 'Tình huống nào <b>có thể gây bỏng</b>?', o: ['Để bàn là đang nóng ở gần người', 'Cất gọn kéo sau khi dùng', 'Đặt quạt trên mặt phẳng', 'Đọc truyện trên giường'], e: 'Bàn là đang nóng để gần người dễ gây bỏng.' },
        { c: 'at-bong', t: 'mcq', q: 'Với tay lấy phích nước nóng để trên cao có thể gây ra điều gì?', o: ['Bị bỏng do nước nóng đổ vào người', 'Bị điện giật', 'Bị lóa mắt', 'Không nguy hiểm'], e: 'Phích nước nóng có thể đổ vào người gây bỏng.' },
        { c: 'at-bong', t: 'mcq', q: 'Để tay vào chỗ hơi nước xì ra trên nắp nồi đang sôi sẽ bị:', o: ['Bỏng', 'Điện giật', 'Đứt tay', 'Không sao'], e: 'Hơi nước nóng gây bỏng.' },
        { c: 'at-bong', t: 'mcq', q: 'Vì sao không để lửa gần bình gas?', o: ['Dễ gây cháy nổ, bỏng', 'Bình gas sẽ lạnh đi', 'Lửa sẽ tắt', 'Gas sẽ hết nhanh'], e: 'Để lửa gần bình gas dễ gây cháy nổ, rất nguy hiểm.' },
        { c: 'at-luuy', t: 'mcq', q: 'Lưu ý nào là <b>đúng</b> khi dùng ổ cắm điện?', o: ['Không cắm nhiều đồ dùng điện vào cùng một ổ cắm', 'Cắm càng nhiều đồ dùng càng tốt', 'Dùng tay ướt cắm phích điện', 'Chọc que vào ổ điện để thử'], e: 'Cắm quá nhiều đồ dùng điện vào một ổ cắm dễ gây quá tải, cháy nổ.' },
        { c: 'at-luuy', t: 'mcq', q: 'Khi lấy đồ trong tủ lạnh xong, em nên làm gì?', o: ['Đóng cửa tủ lạnh ngay', 'Để cửa mở cho mát phòng', 'Rút điện tủ lạnh', 'Để mở đến lần lấy sau'], e: 'Đóng tủ lạnh ngay sau khi lấy đồ để tiết kiệm điện và giữ thực phẩm tươi.' },
        { c: 'at-luuy', t: 'mcq', q: 'Nên để nhiệt độ điều hòa khoảng bao nhiêu?', o: ['Từ 26 °C đến 28 °C', 'Từ 10 °C đến 15 °C', 'Từ 16 °C đến 18 °C', 'Càng thấp càng tốt'], e: 'Nên để điều hòa khoảng 26–28 °C để tốt cho sức khỏe và tiết kiệm điện.' },
        { c: 'at-luuy', t: 'tf', q: 'Dùng điện thoại di động trong bóng tối quá lâu là thói quen tốt.', a: false, e: 'Sai. Không nên dùng điện thoại trong điều kiện thiếu ánh sáng quá lâu vì hại mắt.' },
        { c: 'at-xuli-bong', t: 'mcq', q: 'Khi bị <b>bỏng</b>, việc đầu tiên nên làm là gì?', o: ['Rửa vết bỏng bằng nước nguội sạch', 'Bôi kem đánh răng lên vết bỏng', 'Dùng tay chà mạnh vào vết bỏng', 'Không làm gì cả'], e: 'Rửa vết bỏng bằng nước nguội sạch, sau đó băng lại; nặng thì gọi cấp cứu 115.' },
        { c: 'at-xuli-bong', t: 'mcq', q: 'Số điện thoại gọi <b>cấp cứu</b> là số nào?', o: ['115', '113', '114', '116'], e: 'Gọi 115 để gọi cấp cứu y tế. (113 là công an, 114 là cứu hỏa.)' },
        { c: 'at-xuli-chay', t: 'mcq', q: 'Khi có <b>khói, cháy</b> trong nhà, em nên di chuyển ra ngoài như thế nào?', o: ['Lấy khăn che mũi miệng, cúi khom người đi ra', 'Đứng thẳng chạy thật nhanh', 'Trốn vào trong tủ', 'Mở cửa sổ ngồi chờ'], e: 'Lấy khăn (tốt nhất là khăn ướt) che mũi miệng, cúi khom người di chuyển ra khỏi phòng.' },
        { c: 'at-xuli-chay', t: 'mcq', q: 'Khi phát hiện cháy, em cần báo cho ai?', o: ['Người lớn và lực lượng phòng cháy chữa cháy (114)', 'Không cần báo ai', 'Chỉ báo cho bạn cùng lớp', 'Đợi cháy hết mới báo'], e: 'Báo ngay cho người lớn và lực lượng phòng cháy chữa cháy (số 114).' },
        { c: 'at-xuli-diengiat', t: 'mcq', q: 'Khi thấy người bị <b>điện giật</b>, việc cần làm là:', o: ['Tắt điện (ngắt nguồn) rồi gọi 115', 'Dùng tay kéo người đó ra ngay', 'Dội nước vào người đó', 'Chạy đi chỗ khác'], e: 'Phải ngắt nguồn điện trước, rồi gọi cấp cứu 115. Không chạm tay trực tiếp vào người đang bị điện giật.' },
        { c: 'at-xuli-diengiat', t: 'tf', q: 'Khi thấy bạn bị điện giật, em nên dùng tay kéo bạn ra ngay.', a: false, e: 'Sai. Chạm tay vào người đang bị điện giật em cũng sẽ bị giật. Phải ngắt điện trước và gọi người lớn, gọi 115.' },
        { c: 'at-xuli-khac', t: 'mcq', q: 'Khi phát hiện dây điện bị hở, em nên làm gì?', o: ['Báo ngay cho người lớn', 'Tự lấy tay quấn lại', 'Lấy kéo cắt dây', 'Kệ nó'], e: 'Khi phát hiện dây điện bị hở, cần báo ngay cho người lớn.' },
        { c: 'at-xuli-khac', t: 'mcq', q: 'Bị đứt tay do vật sắc nhọn, em nên làm gì?', o: ['Lấy bông, băng gạc băng bó vết chảy máu', 'Để nguyên không băng', 'Bôi đất vào vết thương', 'Tiếp tục cầm vật sắc'], e: 'Dùng bông, băng gạc để băng bó vết chảy máu và báo người lớn.' },
      ],
    },

    // ================================================================ BÀI 7
    {
      id: 'cn3-b7', part: 2, no: 7, title: 'Dụng cụ và vật liệu làm thủ công',
      summary: [
        '<b>Vật liệu</b> làm thủ công: giấy, bìa, keo, băng dính, dây buộc, ống hút giấy, đất nặn, que gỗ, tấm fomex…',
        '<b>Dụng cụ</b> làm thủ công: kéo, thước, bút chì, bút màu, com pa, dao dọc giấy…',
        'Cách tạo hình cơ bản: <b>nặn</b>, <b>gấp</b>, <b>xé</b>, <b>cắt</b> (cắt đường thẳng, đường cong), <b>dán</b> (bằng băng dính, hồ dán giấy, keo sữa).',
        'Tính chất vật liệu: <b>mềm</b> (ống hút giấy, dây buộc, đất nặn), <b>cứng</b> (tấm fomex, que gỗ); giấy bìa <b>thấm nước</b>, fomex và que gỗ <b>không thấm nước</b>.',
        'Dùng dụng cụ an toàn: chọn dụng cụ phù hợp với vật liệu và vừa tay; tập trung khi sử dụng; cất gọn dụng cụ sau khi dùng.',
        'Cắt, dán hình tròn: <b>1.</b> Vẽ đường tròn bằng com pa (đặt kim ở tâm, chọn bán kính, quay com pa) → <b>2.</b> Cắt theo đường tròn bằng kéo → <b>3.</b> Dán hình tròn bằng hồ dán.',
      ],
      questions: [
        { c: 'tc-dungcu', t: 'mcq', q: 'Đâu là <b>dụng cụ</b> làm thủ công?', o: ['Kéo', 'Giấy thủ công', 'Đất nặn', 'Dây buộc'], e: 'Kéo là dụng cụ. Giấy, đất nặn, dây buộc là vật liệu.' },
        { c: 'tc-dungcu', t: 'mcq', q: 'Nhóm nào gồm toàn <b>dụng cụ</b> làm thủ công?', o: ['Kéo, thước, com pa, bút chì', 'Giấy, bìa, keo, băng dính', 'Kéo, giấy, đất nặn, thước', 'Que gỗ, fomex, dây buộc, bìa'], e: 'Kéo, thước, com pa, bút chì là dụng cụ; giấy, bìa, keo, băng dính… là vật liệu.' },
        { c: 'tc-vatlieu', t: 'mcq', q: 'Đâu là <b>vật liệu</b> làm thủ công?', o: ['Giấy bìa', 'Kéo', 'Com pa', 'Thước kẻ'], e: 'Giấy bìa là vật liệu. Kéo, com pa, thước là dụng cụ.' },
        { c: 'tc-vatlieu', t: 'tf', q: 'Đất nặn là một vật liệu làm thủ công.', a: true, e: 'Đúng. Đất nặn là vật liệu dùng để nặn.' },
        { c: 'tc-dungcu', t: 'mcq', q: 'Dụng cụ nào dùng để <b>vẽ đường tròn</b>?', o: ['Com pa', 'Kéo', 'Băng dính', 'Tẩy'], e: 'Com pa dùng để vẽ đường tròn.' },
        { c: 'tc-taohinh', t: 'mcq', q: 'Đâu là một cách <b>tạo hình cơ bản</b> với vật liệu thủ công?', o: ['Gấp', 'Nấu', 'Giặt', 'Tưới'], e: 'Các cách tạo hình cơ bản: nặn, gấp, xé, cắt, dán.' },
        { c: 'tc-taohinh', t: 'mcq', q: 'Với đất nặn, cách tạo hình phù hợp nhất là:', o: ['Nặn', 'Gấp', 'Cắt bằng kéo', 'Dán bằng băng dính'], e: 'Đất nặn mềm, thích hợp để nặn thành hình.' },
        { c: 'tc-taohinh', t: 'mcq', q: 'Có thể dán giấy bằng những vật liệu nào?', o: ['Băng dính, hồ dán giấy, keo sữa', 'Nước lã, cát, sỏi', 'Bút chì, thước kẻ', 'Kéo, com pa'], e: 'Có thể dán bằng băng dính, hồ dán giấy hoặc keo sữa.' },
        { c: 'tc-tinhchat', t: 'mcq', q: 'Vật liệu nào có tính chất <b>cứng</b>?', o: ['Que gỗ', 'Đất nặn', 'Dây buộc', 'Ống hút giấy'], e: 'Que gỗ và tấm fomex cứng; đất nặn, dây buộc, ống hút giấy mềm.' },
        { c: 'tc-tinhchat', t: 'mcq', q: 'Vật liệu nào có tính chất <b>mềm</b>?', o: ['Đất nặn', 'Que gỗ', 'Tấm fomex', 'Thước nhôm'], e: 'Đất nặn mềm, dễ nặn.' },
        { c: 'tc-tinhchat2', t: 'mcq', q: 'Vật liệu nào <b>không thấm nước</b>?', o: ['Tấm fomex', 'Giấy bìa', 'Giấy thủ công', 'Giấy báo'], e: 'Tấm fomex và que gỗ không thấm nước; các loại giấy thấm nước.' },
        { c: 'tc-tinhchat2', t: 'tf', q: 'Giấy bìa là vật liệu thấm nước.', a: true, e: 'Đúng. Giấy bìa bị thấm nước khi gặp nước.' },
        { c: 'tc-antoan', t: 'mcq', q: 'Việc làm nào giúp sử dụng dụng cụ thủ công <b>an toàn</b>?', o: ['Tập trung khi dùng và cất gọn sau khi dùng', 'Vừa cắt giấy vừa nói chuyện, đùa nghịch', 'Để kéo bừa bãi trên sàn', 'Dùng kéo to hơn tay cầm'], e: 'Cần chọn dụng cụ phù hợp, tập trung khi dùng và cất gọn sau khi dùng.' },
        { c: 'tc-antoan', t: 'mcq', q: 'Không cất gọn dụng cụ sau khi dùng có thể gây ra điều gì?', o: ['Dễ vấp phải hoặc bị thương', 'Dụng cụ bền hơn', 'Lần sau dễ tìm hơn', 'Không có gì'], e: 'Dụng cụ để bừa bãi dễ gây vấp ngã, bị thương.' },
        { c: 'tc-antoan', t: 'mcq', q: 'Chọn chiếc kéo <b>quá to</b> so với tay cầm thì:', o: ['Khó cắt, có thể không cắt được', 'Cắt nhanh hơn', 'Cắt đẹp hơn', 'An toàn hơn'], e: 'Dụng cụ quá to so với tay cầm sẽ khó sử dụng, không cắt được. Cần chọn dụng cụ vừa tay.' },
        { c: 'tc-hinhtron', t: 'mcq', q: 'Bước <b>đầu tiên</b> khi cắt, dán hình tròn là gì?', o: ['Vẽ đường tròn bằng com pa', 'Cắt hình tròn', 'Dán hình tròn', 'Tô màu hình tròn'], e: 'Các bước: 1. Vẽ đường tròn → 2. Cắt hình tròn → 3. Dán hình tròn.' },
        { c: 'tc-hinhtron', t: 'mcq', q: 'Khi vẽ đường tròn bằng com pa, em đặt <b>kim com pa</b> ở đâu?', o: ['Ở tâm của hình tròn', 'Ở mép tờ giấy', 'Ở bất kì đâu ngoài giấy', 'Không cần đặt kim'], e: 'Đặt kim com pa ở tâm, chọn độ dài bán kính rồi quay com pa để vẽ đường tròn.' },
      ],
    },

    // ================================================================ BÀI 8
    {
      id: 'cn3-b8', part: 2, no: 8, title: 'Làm đồ dùng học tập',
      summary: [
        'Một số đồ dùng học tập và tác dụng: <b>bút chì</b> (viết, vẽ), <b>thước</b> (kẻ), <b>tẩy</b> (xóa), <b>hộp bút</b> (đựng bút, thước, com pa, tẩy), <b>vở</b> (ghi chép), <b>ba lô</b> (đựng đồ dùng học tập).',
        'Đồ dùng học tập có thể làm từ nhiều vật liệu: thước bằng nhựa, nhôm; hộp đựng đồ dùng bằng bìa cứng…',
        'Thước kẻ mẫu trong bài: <b>hình chữ nhật</b>, dài <b>17 cm</b>, rộng <b>4 cm</b>, màu hồng.',
        'Vật liệu, dụng cụ làm thước kẻ: bìa, giấy thủ công, bút màu, thước kẻ, kéo, keo dán.',
        'Đánh giá thước kẻ: thước thẳng, đúng kích thước, chắc chắn, vạch chia đều nhau.',
      ],
      questions: [
        { c: 'dd-tacdung', t: 'mcq', q: 'Tẩy dùng để làm gì?', o: ['Xóa', 'Kẻ đường thẳng', 'Đựng bút', 'Ghi chép'], e: 'Tẩy dùng để xóa.' },
        { c: 'dd-tacdung', t: 'mcq', q: 'Đồ dùng nào dùng để <b>kẻ</b> đường thẳng?', o: ['Thước', 'Tẩy', 'Hộp bút', 'Ba lô'], e: 'Thước dùng để kẻ.' },
        { c: 'dd-tacdung', t: 'mcq', q: 'Hộp bút dùng để làm gì?', o: ['Đựng bút, thước, com pa, tẩy', 'Ghi chép bài', 'Xóa chữ sai', 'Đo nhiệt độ'], e: 'Hộp bút dùng để đựng bút, thước, com pa, tẩy.' },
        { c: 'dd-tacdung2', t: 'mcq', q: 'Đồ dùng nào để <b>đựng toàn bộ</b> dụng cụ học tập khi đi học?', o: ['Ba lô', 'Tẩy', 'Bút chì', 'Thước'], e: 'Ba lô dùng để đựng toàn bộ đồ dùng học tập.' },
        { c: 'dd-tacdung2', t: 'tf', q: 'Bút chì dùng để viết và vẽ.', a: true, e: 'Đúng.' },
        { c: 'dd-vatlieu', t: 'mcq', q: 'Thước kẻ có thể được làm từ những vật liệu nào?', o: ['Nhựa, nhôm', 'Nước, cát', 'Vải, len', 'Đất nặn'], e: 'Thước kẻ thường làm bằng nhựa hoặc nhôm (kim loại).' },
        { c: 'dd-vatlieu', t: 'mcq', q: 'Hộp đựng đồ dùng học tập tự làm có thể làm từ vật liệu nào?', o: ['Bìa cứng', 'Nước', 'Đá', 'Kính'], e: 'Có thể dùng bìa cứng để làm hộp đựng đồ dùng học tập.' },
        { c: 'dd-thuoc-mau', t: 'mcq', q: 'Thước kẻ mẫu trong bài có hình dạng gì?', o: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Hình vuông'], e: 'Thước kẻ mẫu có hình chữ nhật.' },
        { c: 'dd-thuoc-mau', t: 'mcq', q: 'Thước kẻ mẫu trong bài dài bao nhiêu xăng-ti-mét?', o: ['17 cm', '4 cm', '30 cm', '10 cm'], e: 'Thước kẻ mẫu dài 17 cm, rộng 4 cm.' },
        { c: 'dd-thuoc-mau', t: 'mcq', q: 'Thước kẻ mẫu trong bài rộng bao nhiêu xăng-ti-mét?', o: ['4 cm', '17 cm', '1 cm', '9 cm'], e: 'Thước kẻ mẫu rộng 4 cm (dài 17 cm).' },
        { c: 'dd-thuoc-lam', t: 'mcq', q: 'Vật liệu nào dùng làm <b>thân thước</b> cho cứng, chắc?', o: ['Bìa', 'Đất nặn', 'Dây buộc', 'Ống hút'], e: 'Dùng bìa làm thân thước, dán giấy thủ công lên để trang trí.' },
        { c: 'dd-thuoc-lam', t: 'mcq', q: 'Dụng cụ nào cần dùng để <b>cắt</b> bìa khi làm thước kẻ?', o: ['Kéo', 'Com pa', 'Tẩy', 'Hồ dán'], e: 'Dùng kéo để cắt bìa và giấy thủ công.' },
        { c: 'dd-danhgia', t: 'mcq', q: 'Yêu cầu nào <b>quan trọng</b> khi đánh giá thước kẻ tự làm?', o: ['Thước thẳng, vạch chia đều nhau', 'Thước càng cong càng đẹp', 'Vạch chia tùy ý', 'Thước mềm, dễ gập'], e: 'Thước đạt yêu cầu: thẳng, đúng kích thước, chắc chắn, vạch chia số đều nhau.' },
        { c: 'dd-danhgia', t: 'tf', q: 'Thước kẻ tự làm cần có vạch chia số đều nhau.', a: true, e: 'Đúng. Vạch chia đều thì mới đo, kẻ chính xác được.' },
      ],
    },

    // ================================================================ BÀI 9
    {
      id: 'cn3-b9', part: 2, no: 9, title: 'Làm biển báo giao thông', figure: 'signs',
      summary: [
        'Biển báo giao thông giúp <b>chỉ dẫn</b> người tham gia giao thông thực hiện đúng quy định.',
        '<b>Biển cấm</b>: hình tròn, viền đỏ (nền đỏ hoặc trắng). Ví dụ: cấm đi ngược chiều, cấm xe đạp, cấm người đi bộ.',
        '<b>Biển báo nguy hiểm</b>: hình tam giác, viền đỏ, nền vàng. Ví dụ: giao nhau với đường sắt có rào chắn, đi chậm, giao nhau với đường ưu tiên.',
        '<b>Biển chỉ dẫn</b>: hình vuông hoặc chữ nhật, màu xanh. Ví dụ: bến xe buýt, nơi đỗ xe dành cho người khuyết tật, vị trí người đi bộ sang ngang.',
        'Mô hình biển cấm đi ngược chiều gồm: <b>biển báo</b> (hình tròn nền đỏ, đường kính 6 cm, giữa có hình chữ nhật trắng dài 4 cm, rộng 1 cm), <b>cột biển báo</b> (sọc đỏ trắng xen kẽ, cao 9 cm), <b>đế biển báo</b> (có thể làm bằng đất nặn).',
        'Đánh giá sản phẩm: đúng màu sắc, đúng kích thước, chắc chắn, cân đối.',
      ],
      questions: [
        { c: 'bb-tacdung', t: 'mcq', q: 'Biển báo giao thông dùng để làm gì?', o: ['Chỉ dẫn người tham gia giao thông thực hiện đúng quy định', 'Trang trí cho đường phố đẹp hơn', 'Quảng cáo sản phẩm', 'Chiếu sáng đường'], e: 'Biển báo giao thông giúp chỉ dẫn người tham gia giao thông thực hiện theo quy định.' },
        { c: 'bb-tacdung', t: 'tf', q: 'Biển báo giao thông giúp người tham gia giao thông đi đúng quy định.', a: true, e: 'Đúng.' },
        { c: 'bb-cam', t: 'mcq', fig: 'sign-noentry', q: 'Biển báo trong hình có ý nghĩa gì?', o: ['Cấm đi ngược chiều', 'Bến xe buýt', 'Đi chậm', 'Đường dành cho người đi bộ'], e: 'Biển hình tròn nền đỏ có vạch trắng nằm ngang ở giữa là biển cấm đi ngược chiều.' },
        { c: 'bb-cam', t: 'mcq', q: 'Biển <b>cấm</b> thường có hình dạng gì?', o: ['Hình tròn', 'Hình tam giác', 'Hình vuông', 'Hình chữ nhật'], e: 'Biển cấm có hình tròn, viền đỏ.' },
        { c: 'bb-cam', t: 'mcq', q: 'Biển nào dưới đây thuộc nhóm <b>biển cấm</b>?', o: ['Cấm xe đạp', 'Đi chậm', 'Bến xe buýt', 'Giao nhau với đường ưu tiên'], e: 'Cấm xe đạp, cấm người đi bộ, cấm đi ngược chiều là biển cấm.' },
        { c: 'bb-nguyhiem', t: 'mcq', q: 'Biển báo <b>nguy hiểm</b> có hình dạng và màu sắc như thế nào?', o: ['Hình tam giác, viền đỏ, nền vàng', 'Hình tròn, nền đỏ', 'Hình vuông, màu xanh', 'Hình chữ nhật, màu xanh'], e: 'Biển báo nguy hiểm hình tam giác, viền đỏ, nền vàng.' },
        { c: 'bb-nguyhiem', t: 'mcq', fig: 'sign-warning', q: 'Biển báo trong hình thuộc nhóm biển nào?', o: ['Biển báo nguy hiểm', 'Biển cấm', 'Biển chỉ dẫn', 'Không phải biển báo'], e: 'Hình tam giác, viền đỏ, nền vàng là biển báo nguy hiểm.' },
        { c: 'bb-nguyhiem', t: 'mcq', q: 'Biển nào dưới đây là <b>biển báo nguy hiểm</b>?', o: ['Giao nhau với đường sắt có rào chắn', 'Cấm người đi bộ', 'Nơi đỗ xe dành cho người khuyết tật', 'Bến xe buýt'], e: 'Giao nhau với đường sắt có rào chắn, đi chậm, giao nhau với đường ưu tiên là biển báo nguy hiểm.' },
        { c: 'bb-chidan', t: 'mcq', q: 'Biển <b>chỉ dẫn</b> thường có màu gì?', o: ['Màu xanh', 'Màu đỏ', 'Màu vàng', 'Màu đen'], e: 'Biển chỉ dẫn có màu xanh, hình vuông hoặc chữ nhật.' },
        { c: 'bb-chidan', t: 'mcq', fig: 'sign-bus', q: 'Quan sát hình. Biển báo màu xanh này thuộc nhóm biển nào?', o: ['Biển chỉ dẫn', 'Biển cấm', 'Biển báo nguy hiểm', 'Biển hạn chế tốc độ'], e: 'Biển hình chữ nhật màu xanh là biển chỉ dẫn (ở đây là bến xe buýt).' },
        { c: 'bb-chidan', t: 'mcq', q: 'Biển nào dưới đây là <b>biển chỉ dẫn</b>?', o: ['Vị trí người đi bộ sang ngang', 'Cấm đi ngược chiều', 'Đi chậm', 'Cấm xe đạp'], e: 'Vị trí người đi bộ sang ngang, bến xe buýt, nơi đỗ xe dành cho người khuyết tật là biển chỉ dẫn.' },
        { c: 'bb-bophan', t: 'mcq', q: 'Mô hình biển báo giao thông gồm những bộ phận nào?', o: ['Biển báo, cột biển báo, đế biển báo', 'Bóng đèn, chụp đèn, đế đèn', 'Cánh quạt, lồng quạt, đế quạt', 'Thân xe, bánh xe, trục bánh'], e: 'Mô hình biển báo gồm biển báo, cột biển báo và đế biển báo.' },
        { c: 'bb-bophan', t: 'mcq', q: 'Trong bài, đế biển báo có thể làm bằng vật liệu nào?', o: ['Đất nặn', 'Giấy mỏng', 'Nước', 'Vải'], e: 'Có thể dùng đất nặn làm đế để giữ cột biển báo đứng vững.' },
        { c: 'bb-mohinh', t: 'mcq', q: 'Biển cấm đi ngược chiều mẫu trong bài có đường kính bao nhiêu?', o: ['6 cm', '9 cm', '4 cm', '17 cm'], e: 'Biển báo hình tròn đường kính 6 cm; hình chữ nhật trắng ở giữa dài 4 cm, rộng 1 cm; cột cao 9 cm.' },
        { c: 'bb-mohinh', t: 'mcq', q: 'Cột biển báo trong mô hình mẫu có màu gì?', o: ['Đỏ và trắng xen kẽ', 'Toàn màu xanh', 'Toàn màu vàng', 'Đen và trắng'], e: 'Cột biển báo có màu đỏ và trắng xen kẽ, cao 9 cm.' },
        { c: 'bb-mohinh', t: 'mcq', q: 'Để vẽ hình tròn cho biển báo, em dùng dụng cụ nào?', o: ['Com pa', 'Kéo', 'Đất nặn', 'Băng dính'], e: 'Dùng com pa vẽ hình tròn rồi dùng kéo cắt.' },
        { c: 'bb-danhgia', t: 'mcq', q: 'Yêu cầu nào dùng để đánh giá mô hình biển báo?', o: ['Đúng màu sắc, đúng kích thước, chắc chắn, cân đối', 'Càng to càng tốt', 'Càng nhiều màu càng tốt', 'Không cần đúng kích thước'], e: 'Sản phẩm cần đúng màu sắc, đúng kích thước, chắc chắn và cân đối.' },
        { c: 'bb-danhgia', t: 'tf', q: 'Mô hình biển báo tốt cần đúng màu sắc và đúng kích thước.', a: true, e: 'Đúng. Ngoài ra còn cần chắc chắn và cân đối.' },
      ],
    },

    // ================================================================ BÀI 10
    {
      id: 'cn3-b10', part: 2, no: 10, title: 'Làm đồ chơi',
      summary: [
        'Một số đồ chơi: đồ chơi lắp ráp, cờ vua, rubik, gấu bông, ô tô điều khiển, diều giấy, quả bóng đá, chong chóng, đèn ông sao…',
        'Chơi đồ chơi an toàn: không chơi dưới trời mưa, gần ao hồ; <b>không thả diều gần đường dây điện</b>; không thức quá khuya để chơi; không ném đồ chơi vào người khác.',
        'Xe đồ chơi mẫu: thân xe hình chữ nhật dài 15 cm, rộng 10 cm; trục bánh xe dài 18 cm; bánh xe đường kính 4 cm.',
        'Vật liệu: bánh xe làm bằng <b>bìa</b> (4 bánh), trục bánh xe bằng <b>que tre</b> luồn trong <b>ống hút</b>, thân xe bằng <b>tấm fomex</b>; trang trí bằng bút màu.',
        'Đánh giá xe: đúng kích thước, chắc chắn, bánh xe chuyển động được, trang trí đẹp. Muốn xe tự chạy có thể lắp thêm <b>dây cót</b>.',
        'Tính chi phí: <b>1.</b> Liệt kê tên, số lượng vật liệu, dụng cụ → <b>2.</b> Tìm giá tiền từng thứ → <b>3.</b> Tính tiền từng loại theo số lượng → <b>4.</b> Tính tổng số tiền.',
      ],
      questions: [
        { c: 'dc-ten', t: 'mcq', q: 'Đồ chơi nào thường được chơi vào dịp <b>Tết Trung thu</b>?', o: ['Đèn ông sao', 'Cờ vua', 'Rubik', 'Ô tô điều khiển'], e: 'Đèn ông sao là đồ chơi quen thuộc của Tết Trung thu.' },
        { c: 'dc-ten', t: 'mcq', q: 'Đồ chơi nào cần có <b>gió</b> để chơi?', o: ['Diều giấy', 'Gấu bông', 'Rubik', 'Đồ chơi lắp ráp'], e: 'Diều giấy (và chong chóng) cần có gió.' },
        { c: 'dc-antoan-dien', t: 'mcq', q: 'Vì sao <b>không được thả diều</b> gần đường dây điện?', o: ['Rất nguy hiểm, có thể bị điện giật', 'Diều bay không cao', 'Diều sẽ bị ướt', 'Không có lí do'], e: 'Thả diều gần đường dây điện vi phạm an toàn điện, có thể gây điện giật.' },
        { c: 'dc-antoan-dien', t: 'tf', q: 'Có thể thả diều ở gần đường dây điện.', a: false, e: 'Sai. Thả diều gần đường dây điện rất nguy hiểm.' },
        { c: 'dc-antoan', t: 'mcq', q: 'Cách chơi nào là <b>an toàn</b>?', o: ['Chơi ở nơi rộng rãi, đúng giờ giấc', 'Ném đồ chơi vào đầu bạn', 'Thức thật khuya để chơi', 'Chơi dưới trời mưa gần ao'], e: 'Nên chơi ở nơi an toàn, đúng giờ, không ném đồ chơi vào người khác, không thức khuya.' },
        { c: 'dc-antoan', t: 'mcq', q: 'Chơi đồ chơi đến quá khuya có hại gì?', o: ['Không tốt cho sức khỏe', 'Giúp học giỏi hơn', 'Giúp ngủ ngon hơn', 'Không có hại gì'], e: 'Thức quá muộn không tốt cho sức khỏe.' },
        { c: 'dc-xe-banh', t: 'mcq', q: 'Bánh xe đồ chơi trong bài được làm bằng vật liệu gì?', o: ['Bìa', 'Đất nặn', 'Nước', 'Vải'], e: 'Bánh xe làm bằng bìa, cần 4 bánh, trang trí bằng bút màu.' },
        { c: 'dc-xe-banh', t: 'mcq', q: 'Xe đồ chơi mẫu cần bao nhiêu bánh xe?', o: ['4 bánh', '2 bánh', '3 bánh', '6 bánh'], e: 'Xe đồ chơi có 4 bánh xe.' },
        { c: 'dc-xe-vatlieu', t: 'mcq', q: 'Trục bánh xe đồ chơi được làm từ gì?', o: ['Que tre và ống hút', 'Đất nặn', 'Giấy mỏng', 'Dây len'], e: 'Trục bánh xe làm bằng que tre, luồn qua ống hút gắn dưới thân xe để bánh quay được.' },
        { c: 'dc-xe-vatlieu', t: 'mcq', q: 'Thân xe đồ chơi mẫu được làm bằng vật liệu nào?', o: ['Tấm fomex', 'Que tre', 'Ống hút', 'Đất nặn'], e: 'Thân xe làm bằng tấm fomex (dài 15 cm, rộng 10 cm).' },
        { c: 'dc-xe-kichthuoc', t: 'mcq', q: 'Bánh xe đồ chơi mẫu có đường kính bao nhiêu?', o: ['4 cm', '15 cm', '10 cm', '18 cm'], e: 'Bánh xe có đường kính 4 cm; thân xe dài 15 cm, rộng 10 cm; trục dài 18 cm.' },
        { c: 'dc-xe-kichthuoc', t: 'mcq', q: 'Thân xe đồ chơi mẫu có hình gì?', o: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Hình ngôi sao'], e: 'Thân xe hình chữ nhật, dài 15 cm, rộng 10 cm.' },
        { c: 'dc-xe-danhgia', t: 'mcq', q: 'Yêu cầu nào <b>quan trọng</b> khi đánh giá xe đồ chơi?', o: ['Bánh xe chuyển động được', 'Xe càng nặng càng tốt', 'Không cần chắc chắn', 'Bánh xe không quay'], e: 'Xe cần đúng kích thước, chắc chắn, bánh xe chuyển động được, trang trí đẹp.' },
        { c: 'dc-xe-danhgia', t: 'mcq', q: 'Muốn xe đồ chơi <b>tự chuyển động</b>, có thể lắp thêm bộ phận nào?', o: ['Dây cót', 'Thêm bánh xe', 'Thêm giấy màu', 'Đất nặn'], e: 'Có thể lắp thêm dây cót để xe tự chuyển động.' },
        { c: 'dc-chiphi', t: 'mcq', q: 'Bước <b>đầu tiên</b> khi tính chi phí làm xe đồ chơi là gì?', o: ['Liệt kê tên và số lượng vật liệu, dụng cụ cần mua', 'Tính tổng số tiền', 'Tìm giá tiền từng thứ', 'Đi mua ngay'], e: 'Các bước: 1. Liệt kê tên, số lượng → 2. Tìm giá tiền từng thứ → 3. Tính tiền từng loại → 4. Tính tổng.' },
        { c: 'dc-chiphi', t: 'mcq', q: 'Bước <b>cuối cùng</b> khi tính chi phí làm xe đồ chơi là gì?', o: ['Tính tổng số tiền mua tất cả vật liệu, dụng cụ', 'Liệt kê vật liệu', 'Tìm giá tiền từng thứ', 'Tô màu xe'], e: 'Bước 4 là tính tổng số tiền để mua tất cả các vật liệu, dụng cụ.' },
        { c: 'dc-chiphi-tinh', t: 'mcq', q: 'Mua 2 que tre, mỗi que 1 000 đồng và 2 ống hút, mỗi ống 1 000 đồng. Tất cả hết bao nhiêu tiền?', o: ['4 000 đồng', '2 000 đồng', '3 000 đồng', '1 000 đồng'], e: '2 × 1 000 + 2 × 1 000 = 2 000 + 2 000 = 4 000 đồng.' },
        { c: 'dc-chiphi-tinh', t: 'mcq', q: 'Mua 4 tấm bìa, mỗi tấm 1 000 đồng và 1 tấm fomex giá 5 000 đồng. Tất cả hết bao nhiêu tiền?', o: ['9 000 đồng', '6 000 đồng', '5 000 đồng', '10 000 đồng'], e: '4 × 1 000 + 5 000 = 4 000 + 5 000 = 9 000 đồng.' },
      ],
    },
  ];

  const SUBJECT = { id: 'congnghe', grade: 3, name: 'Công nghệ', book: 'Kết nối tri thức', icon: '🔧', parts: PARTS, lessons: LESSONS };
  const api = { SUBJECT };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.ONTAP_SUBJECTS = root.ONTAP_SUBJECTS || []).push(SUBJECT);
})(typeof window !== 'undefined' ? window : globalThis);
