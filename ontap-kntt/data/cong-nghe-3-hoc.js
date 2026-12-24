/*
 * Phần HỌC BÀI của Công nghệ 3 (Kết nối tri thức): mỗi bài chia theo các mục như trong sách.
 * Mỗi mục: { t: tên mục, html: nội dung, fig?: tên hình, ask?: mã ý kiến thức để hỏi nhanh 1 câu }
 * Nội dung do SaoÔn viết lại ngắn gọn cho học sinh lớp 3 dựa trên kiến thức từng bài.
 *
 * Khối trình bày dùng được trong html:
 *   <ul class="pts">  ý chính có chấm     <ol class="steps"> các bước đánh số
 *   <div class="pairs"><div><b>..</b><span>..</span></div>…</div>   thẻ "tên → tác dụng"
 *   <ul class="do"> nên làm (✅)        <ul class="dont"> không được làm (❌)
 *   <p class="tip"> Em có biết?         <p class="warn"> Lưu ý an toàn
 */
(function (root) {
  'use strict';
  const pairs = (rows) => `<div class="pairs">${rows.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
  const steps = (rows) => `<ol class="steps">${rows.map((r) => `<li>${r}</li>`).join('')}</ol>`;
  const list = (cls, rows) => `<ul class="${cls}">${rows.map((r) => `<li>${r}</li>`).join('')}</ul>`;

  const LEARN = {
    'cn3-b1': [
      { t: 'Đối tượng tự nhiên và sản phẩm công nghệ', ask: 'cn-dinhnghia',
        html: `<p>Quanh em có rất nhiều thứ. Ta chia chúng làm hai nhóm:</p>
          ${pairs([['🌳 Đối tượng tự nhiên', 'Có sẵn trong tự nhiên, <b>không do con người làm ra</b>.<br>Ví dụ: cây xanh, Mặt Trời, Mặt Trăng, đất, núi, sông.'], ['🛠️ Sản phẩm công nghệ', '<b>Do con người làm ra</b> để phục vụ cuộc sống.<br>Ví dụ: chiếc nón, hòn non bộ, đèn học, quạt, ti vi, ô tô, xe máy, máy bay, tủ quần áo.']])}
          <p class="tip">Bóng điện và Mặt Trời đều <b>chiếu sáng</b>. Nhưng bóng điện do con người làm ra (chiếu sáng <b>nhân tạo</b>), còn Mặt Trời chiếu sáng <b>tự nhiên</b>.</p>` },
      { t: 'Tác dụng của một số sản phẩm công nghệ trong gia đình', ask: 'tacdung-sp',
        html: `<p>Mỗi sản phẩm công nghệ giúp gia đình em một việc:</p>
          ${pairs([['📺 Ti vi, 📻 máy thu thanh', 'Giải trí'], ['🧊 Tủ lạnh', 'Bảo quản thực phẩm'], ['🌀 Quạt, ❄️ điều hòa', 'Làm mát'], ['💡 Bóng đèn điện', 'Chiếu sáng'], ['♨️ Lò vi sóng', 'Làm nóng thức ăn']])}
          <p class="tip">Quạt làm mát chỗ gió thổi tới, còn điều hòa làm mát <b>cả căn phòng</b>.</p>` },
      { t: 'Giữ gìn sản phẩm công nghệ trong gia đình', ask: 'giugin',
        html: `<p>Các đồ dùng trong nhà do bố mẹ vất vả mua về. Nếu không biết giữ gìn, chúng sẽ nhanh hỏng.</p>
          ${list('do', ['Sử dụng nhẹ nhàng, cẩn thận.', 'Thường xuyên lau chùi.', 'Cất gọn gàng hoặc ngắt điện (với đồ dùng điện) khi không sử dụng.'])}
          ${list('dont', ['Nô đùa, chơi thể thao trong nhà (ví dụ đá bóng vào ti vi).'])}
          <p class="tip">Giúp bố mẹ lau cánh quạt, lau ti vi là việc làm tốt, vừa giữ gìn đồ dùng vừa giúp đỡ gia đình.</p>` },
    ],

    'cn3-b2': [
      { t: 'Vai trò của đèn học', ask: 'den-congdung',
        html: `<p><b>Đèn học</b> chiếu sáng giúp em nhìn rõ khi <b>học bài, đọc sách, viết bài</b>, nhất là vào buổi tối.</p>
          <p class="tip">Đèn học có nhiều hình dáng và màu sắc khác nhau. Em có thể chọn chiếc đèn mình thích, miễn là chiếu sáng tốt và an toàn.</p>` },
      { t: 'Một số bộ phận chính của đèn học', explore: 'lamp', ask: 'den-hinh',
        html: `<p>Chạm vào từng bộ phận trên hình để xem tên. Nhớ tên và tác dụng của 6 bộ phận:</p>
          ${pairs([['① Chụp đèn', 'Bảo vệ bóng đèn, tập trung ánh sáng và chống mỏi mắt'], ['② Thân đèn', 'Điều chỉnh hướng chiếu sáng'], ['③ Dây nguồn', 'Nối đèn học với nguồn điện'], ['④ Bóng đèn', 'Phát ra ánh sáng'], ['⑤ Đế đèn', 'Giữ cho đèn đứng vững'], ['⑥ Công tắc', 'Bật và tắt đèn']])}` },
      { t: 'Sử dụng đèn học đúng cách', ask: 'den-buoc',
        html: `<p>Em làm theo 4 bước:</p>
          ${steps(['Đặt đèn ở vị trí phù hợp.', 'Bật đèn.', 'Điều chỉnh độ cao và hướng chiếu sáng của đèn.', 'Tắt đèn khi không sử dụng.'])}` },
      { t: 'Sử dụng đèn học an toàn', ask: 'den-antoan-bong',
        html: `${list('dont', ['Đặt đèn trên mặt bàn ướt: nước dẫn điện, dễ bị <b>điện giật</b>.', 'Tắt đèn bằng cách giật dây nguồn: dễ đứt dây, mất an toàn điện.', 'Sờ tay vào bóng đèn đang sáng: bóng rất nóng, gây <b>bỏng</b>.', 'Để ánh sáng chiếu thẳng vào mắt: gây <b>lóa và hại mắt</b>.'])}
          <p class="warn">Khi đèn nhấp nháy hoặc không sáng rõ, em hãy <b>báo cho người lớn</b>, không tự sửa.</p>` },
    ],

    'cn3-b3': [
      { t: 'Tác dụng của quạt điện', ask: 'quat-loai',
        html: `<p><b>Quạt điện</b> tạo ra gió để <b>làm mát</b>.</p>
          <p>Một số loại quạt điện:</p>
          ${pairs([['Quạt trần', 'Treo trên trần nhà'], ['Quạt bàn', 'Đặt trên bàn'], ['Quạt treo tường', 'Treo trên tường'], ['Quạt hộp', 'Cánh quạt nằm trong một khung hộp']])}` },
      { t: 'Một số bộ phận chính của quạt điện', explore: 'fan', ask: 'quat-hinh',
        html: `<p>Chạm vào từng bộ phận trên hình để xem tên. Nhớ 8 bộ phận:</p>
          ${pairs([['① Lồng quạt', 'Bảo vệ cánh quạt, an toàn cho người dùng'], ['② Cánh quạt', 'Tạo ra gió'], ['③ Các nút điều khiển', 'Bật, tắt, chỉnh tốc độ quay'], ['④ Đế quạt', 'Giữ cho quạt đứng vững'], ['⑤ Tuốc năng', 'Giúp thay đổi hướng gió'], ['⑥ Hộp động cơ', 'Chứa động cơ của quạt'], ['⑦ Thân quạt', 'Đỡ động cơ và cánh quạt, chỉnh được độ cao'], ['⑧ Dây nguồn', 'Nối quạt với nguồn điện']])}` },
      { t: 'Sử dụng quạt điện đúng cách', ask: 'quat-buoc',
        html: `${steps(['Đặt quạt trên bề mặt <b>bằng phẳng, chắc chắn</b>.', 'Bật quạt và chọn tốc độ quay của cánh quạt.', 'Điều chỉnh hướng gió.', 'Tắt quạt khi không sử dụng.'])}` },
      { t: 'Sử dụng quạt điện an toàn', ask: 'quat-antoan-tay',
        html: `${list('dont', ['Đặt quạt chênh vênh (trên ghế…): quạt dễ <b>đổ vào người</b>.', 'Ngồi sát quạt: tóc có thể bị <b>cuốn vào cánh quạt</b>.', 'Cho ngón tay vào lồng quạt khi quạt đang chạy: cánh quạt <b>kẹp tay</b>.', 'Tắt quạt bằng cách giật dây nguồn.'])}` },
    ],

    'cn3-b4': [
      { t: 'Tác dụng của máy thu thanh', ask: 'tt-tacdung',
        html: `<p><b>Máy thu thanh</b> (còn gọi là radio, đài) giúp em <b>nghe</b> các chương trình phát thanh:</p>
          ${list('pts', ['🎵 Nghe nhạc, hát và nhảy theo nhạc.', '📚 Học bài (chương trình giáo dục, đọc truyện).', '🌦️ Nghe tin tức, dự báo thời tiết.'])}` },
      { t: 'Đài phát thanh và máy thu thanh', fig: 'radio-chain', ask: 'tt-dai',
        html: `${pairs([['🏢 Đài phát thanh', 'Là nơi <b>sản xuất</b> các chương trình phát thanh và <b>phát tín hiệu</b> truyền thanh qua ăng ten.'], ['📻 Máy thu thanh', 'Là thiết bị <b>thu nhận</b> tín hiệu truyền thanh qua ăng ten và <b>phát ra loa</b>.']])}` },
      { t: 'Một số chương trình phát thanh', ask: 'tt-chuongtrinh',
        html: `<p>Có rất nhiều chương trình: thời sự, quảng cáo, sức khỏe, công nghệ… Các chương trình <b>phù hợp với học sinh</b>:</p>
          ${list('do', ['Ca nhạc thiếu nhi', 'Đọc truyện dài kì', 'Chương trình thiếu nhi', 'Giáo dục từ xa'])}` },
      { t: 'Sử dụng máy thu thanh', explore: 'radio', ask: 'tt-bophan',
        html: `${steps(['Bật công tắc nguồn.', 'Xoay núm điều chỉnh âm lượng để âm thanh to hoặc nhỏ.', 'Chọn kênh phát thanh.', 'Tắt nguồn khi không sử dụng.'])}
          <p class="tip">Kênh phát thanh có hai loại sóng <b>AM</b> và <b>FM</b>. Ví dụ: VOV1, VOV2, VOV Giao thông.</p>
          <p class="warn">Chỉ bật âm lượng <b>vừa đủ nghe</b>, không bật quá to.</p>` },
    ],

    'cn3-b5': [
      { t: 'Tác dụng của máy thu hình', ask: 'th-tacdung',
        html: `<p><b>Máy thu hình</b> (ti vi) giúp em <b>xem</b> các chương trình truyền hình: thời sự, phim, ca nhạc, chương trình thiếu nhi, quảng cáo…</p>
          <p class="tip">Máy thu thanh chỉ có <b>âm thanh</b>. Máy thu hình có cả <b>hình ảnh và âm thanh</b>.</p>` },
      { t: 'Đài truyền hình và máy thu hình', fig: 'tv-chain', ask: 'th-dai',
        html: `${pairs([['🏢 Đài truyền hình', 'Nơi <b>sản xuất</b> các chương trình truyền hình và phát sóng đi.'], ['📺 Máy thu hình', 'Thu nhận chương trình bằng <b>ăng ten thu sóng</b>, rồi hiện hình ảnh và phát âm thanh.']])}` },
      { t: 'Một số chương trình truyền hình', ask: 'th-chuongtrinh',
        html: `<p>Em nên chọn các chương trình <b>phù hợp với lứa tuổi</b>, ví dụ: Giọng hát Việt nhí, Bữa trưa vui vẻ, Học cùng con, Học thông qua chơi…</p>` },
      { t: 'Sử dụng điều khiển từ xa', explore: 'remote', ask: 'th-remote',
        html: `<p>Dùng <b>điều khiển từ xa</b> để:</p>
          ${steps(['Bật ti vi (nút nguồn).', 'Điều chỉnh âm lượng (nút âm lượng).', 'Điều chỉnh kênh (nút chọn kênh).', 'Tắt ti vi khi không xem (nút nguồn).'])}` },
      { t: 'Xem ti vi đúng cách', ask: 'th-xem',
        html: `${list('do', ['Ngồi <b>chính diện</b> với màn hình.', 'Giữ <b>khoảng cách an toàn</b> với màn hình.'])}
          ${list('dont', ['Đứng quá gần màn hình: <b>hại mắt</b>.', 'Xem khi đang buồn ngủ: hại mắt và sức khỏe.', 'Ngồi sai tư thế: hại cho sự phát triển của <b>xương</b>.', 'Xem ti vi quá lâu.'])}` },
    ],

    'cn3-b6': [
      { t: 'Nhận biết tình huống không an toàn', ask: 'at-diengiat',
        html: `<p>Trong nhà có những tình huống có thể gây nguy hiểm:</p>
          ${pairs([['⚡ Có thể bị điện giật', 'Chọc đồ vật vào ổ điện.<br>Chạm tay vào dây điện bị hở khi đang có điện.<br>Không ngắt điện bình nóng lạnh khi tắm.'], ['🔥 Có thể bị bỏng', 'Để lửa gần bình gas (còn dễ cháy nổ).<br>Với tay lấy phích nước nóng để trên cao.<br>Để bàn là đang nóng ở gần người.<br>Để tay vào hơi nước xì ra trên nắp nồi.'], ['🩹 Có thể bị thương', 'Dùng tay không nhặt mảnh vỡ.<br>Dùng vật nhọn làm đồ chơi.']])}` },
      { t: 'An toàn khi dùng sản phẩm công nghệ', ask: 'at-luuy',
        html: `${list('do', ['Không cắm nhiều đồ dùng điện vào cùng một ổ cắm.', 'Không dùng điện thoại trong bóng tối, thiếu ánh sáng quá lâu.', 'Đóng cửa tủ lạnh ngay sau khi lấy đồ.', 'Để điều hòa khoảng <b>26–28 °C</b>.', 'Không ngồi gần và không xem ti vi quá lâu.', 'Nghe đài với âm lượng vừa đủ.'])}
          <p class="tip">Làm như vậy vừa <b>an toàn</b> vừa <b>tiết kiệm điện</b>.</p>` },
      { t: 'Xử lí khi có sự cố', ask: 'at-xuli-bong',
        html: `${pairs([['🔥 Bị bỏng', 'Rửa vết bỏng bằng nước nguội sạch → băng lại bằng bông, băng gạc → gọi cấp cứu <b>115</b> nếu nặng.'], ['💨 Cháy, có khói', 'Tắt điện → lấy khăn (ướt) che mũi miệng → <b>cúi khom người</b> di chuyển ra ngoài → báo người lớn, báo cứu hỏa.'], ['⚡ Điện giật', '<b>Tắt điện</b> (ngắt nguồn) → gọi <b>115</b>. Không chạm tay vào người đang bị giật.'], ['🩹 Đứt tay', 'Lấy bông, băng gạc băng bó vết chảy máu.'], ['🔌 Thấy dây điện hở', 'Báo ngay cho người lớn.']])}
          <p class="tip">Số khẩn cấp: <b>115</b> cấp cứu · <b>114</b> cứu hỏa · <b>113</b> công an.</p>` },
    ],

    'cn3-b7': [
      { t: 'Vật liệu và dụng cụ làm thủ công', ask: 'tc-dungcu',
        html: `${pairs([['📄 Vật liệu', 'Giấy, bìa, keo, băng dính, dây buộc, ống hút giấy, đất nặn, que gỗ, tấm fomex…'], ['✂️ Dụng cụ', 'Kéo, thước, bút chì, bút màu, com pa, dao dọc giấy…']])}
          <p class="tip">Mẹo nhớ: <b>vật liệu</b> là thứ dùng để làm nên sản phẩm (bị cắt, gấp, dán vào); <b>dụng cụ</b> là thứ ta cầm để làm.</p>` },
      { t: 'Cách tạo hình cơ bản', ask: 'tc-taohinh',
        html: `${list('pts', ['<b>Nặn</b> (với đất nặn)', '<b>Gấp</b>, <b>xé</b> giấy', '<b>Cắt</b>: cắt đường thẳng, cắt đường cong, cắt các đoạn khác nhau', '<b>Dán</b>: bằng băng dính, hồ dán giấy hoặc keo sữa'])}` },
      { t: 'Lựa chọn vật liệu', ask: 'tc-tinhchat',
        html: `<p>Mỗi vật liệu có tính chất riêng, em chọn cho phù hợp với sản phẩm:</p>
          ${pairs([['Mềm', 'Ống hút giấy, dây buộc, đất nặn'], ['Cứng', 'Tấm fomex, que gỗ'], ['Thấm nước', 'Giấy, giấy bìa, ống hút giấy'], ['Không thấm nước', 'Tấm fomex, que gỗ']])}` },
      { t: 'Sử dụng dụng cụ an toàn', ask: 'tc-antoan',
        html: `${list('do', ['Chọn dụng cụ <b>phù hợp với vật liệu</b> (kéo nhỏ không cắt được bìa dày).', 'Chọn dụng cụ <b>vừa tay</b>.', '<b>Tập trung</b> khi sử dụng.', '<b>Cất gọn</b> dụng cụ sau khi dùng để không vấp phải.'])}` },
      { t: 'Thực hành: cắt, dán hình tròn', ask: 'tc-hinhtron',
        html: `${steps(['<b>Vẽ đường tròn</b>: đặt kim com pa ở tâm, chọn độ dài bán kính, quay com pa.', '<b>Cắt hình tròn</b>: dùng kéo cắt theo đường tròn vừa vẽ.', '<b>Dán hình tròn</b>: dùng hồ dán, dán lên tờ giấy khác.'])}` },
    ],

    'cn3-b8': [
      { t: 'Tìm hiểu về đồ dùng học tập', ask: 'dd-tacdung',
        html: `${pairs([['✏️ Bút chì', 'Viết, vẽ'], ['📏 Thước', 'Kẻ'], ['🧽 Tẩy', 'Xóa'], ['🖊️ Hộp bút', 'Đựng bút, thước, com pa, tẩy'], ['📒 Vở', 'Ghi chép'], ['🎒 Ba lô', 'Đựng toàn bộ đồ dùng học tập']])}
          <p class="tip">Đồ dùng học tập làm từ nhiều vật liệu: thước bằng <b>nhựa</b> hoặc <b>nhôm</b>, hộp đựng đồ dùng có thể làm bằng <b>bìa cứng</b>.</p>` },
      { t: 'Làm thước kẻ: quan sát mẫu', ask: 'dd-thuoc-mau',
        html: `${pairs([['Hình dáng', 'Hình chữ nhật'], ['Kích thước', 'Dài <b>17 cm</b>, rộng <b>4 cm</b>'], ['Màu sắc', 'Màu hồng (em có thể chọn màu mình thích)']])}` },
      { t: 'Làm thước kẻ: chuẩn bị và thực hiện', ask: 'dd-thuoc-lam',
        html: `<p><b>Chuẩn bị:</b> bìa, giấy thủ công màu, bút màu, thước kẻ, kéo, keo dán.</p>
          <p><b>Gợi ý cách làm:</b></p>
          ${steps(['Đo và vẽ hình chữ nhật dài 17 cm, rộng 4 cm lên bìa, rồi cắt ra.', 'Dán giấy thủ công màu lên tấm bìa.', 'Dùng thước và bút kẻ các vạch chia <b>đều nhau</b>, ghi số.', 'Trang trí thước theo ý thích.'])}` },
      { t: 'Đánh giá sản phẩm', ask: 'dd-danhgia',
        html: `<p>Thước kẻ đạt yêu cầu khi:</p>${list('do', ['Thước <b>thẳng</b>.', '<b>Đúng kích thước</b>.', '<b>Chắc chắn</b>.', 'Vạch chia số <b>đều nhau</b>.'])}` },
    ],

    'cn3-b9': [
      { t: 'Biển báo giao thông dùng để làm gì?', ask: 'bb-tacdung',
        html: `<p>Biển báo giao thông giúp <b>chỉ dẫn</b> người tham gia giao thông thực hiện đúng quy định, để đi lại an toàn.</p>` },
      { t: 'Ba nhóm biển báo', fig: 'signs', ask: 'bb-nguyhiem',
        html: `${pairs([['⛔ Biển cấm', 'Hình <b>tròn</b>, viền đỏ.<br>Ví dụ: cấm đi ngược chiều, cấm xe đạp, cấm người đi bộ.'], ['⚠️ Biển báo nguy hiểm', 'Hình <b>tam giác</b>, viền đỏ, nền vàng.<br>Ví dụ: giao nhau với đường sắt có rào chắn, đi chậm, giao nhau với đường ưu tiên.'], ['🟦 Biển chỉ dẫn', 'Hình <b>vuông hoặc chữ nhật</b>, màu xanh.<br>Ví dụ: bến xe buýt, nơi đỗ xe dành cho người khuyết tật, vị trí người đi bộ sang ngang.']])}` },
      { t: 'Làm mô hình biển cấm đi ngược chiều', fig: 'sign-noentry', ask: 'bb-mohinh',
        html: `<p>Mô hình có 3 bộ phận:</p>
          ${pairs([['Biển báo', 'Hình tròn nền đỏ, đường kính <b>6 cm</b>; giữa có hình chữ nhật trắng dài <b>4 cm</b>, rộng <b>1 cm</b>.'], ['Cột biển báo', 'Hình trụ, sọc <b>đỏ trắng</b> xen kẽ, cao <b>9 cm</b>.'], ['Đế biển báo', 'Giữ cột đứng vững, có thể làm bằng <b>đất nặn</b>.']])}
          <p><b>Chuẩn bị:</b> giấy thủ công đỏ và trắng, bìa, com pa, kéo, keo dán, que gỗ, bút màu đỏ, đất nặn.</p>
          <p class="tip">Không có com pa? Có thể dùng 2 chiếc bút chì và một chiếc ghim kẹp nhỏ: giữ một bút làm tâm, quay bút còn lại để vẽ hình tròn.</p>` },
      { t: 'Đánh giá sản phẩm', ask: 'bb-danhgia',
        html: `${list('do', ['Đúng màu sắc.', 'Đúng kích thước.', 'Chắc chắn.', 'Cân đối.'])}` },
    ],

    'cn3-b10': [
      { t: 'Thế giới đồ chơi của em', ask: 'dc-ten',
        html: `<p>Đồ chơi lắp ráp, cờ vua, rubik, gấu bông, ô tô điều khiển, diều giấy, quả bóng đá, chong chóng, đèn ông sao…</p>
          <p><b>Chơi an toàn:</b></p>
          ${list('dont', ['Chơi dưới trời mưa, gần ao hồ.', 'Thả diều gần <b>đường dây điện</b>.', 'Thức quá khuya để chơi.', 'Ném đồ chơi vào người khác.'])}` },
      { t: 'Làm xe đồ chơi: quan sát mẫu', ask: 'dc-xe-kichthuoc',
        html: `${pairs([['Thân xe', 'Hình chữ nhật, dài <b>15 cm</b>, rộng <b>10 cm</b>'], ['Trục bánh xe', 'Dài <b>18 cm</b> (2 trục)'], ['Bánh xe', '4 bánh, đường kính <b>4 cm</b>'], ['Màu sắc', 'Hài hòa, bắt mắt (xanh, đỏ…)']])}` },
      { t: 'Làm xe đồ chơi: vật liệu', ask: 'dc-xe-vatlieu',
        html: `${pairs([['Bánh xe', '4 miếng <b>bìa</b> hình tròn, trang trí bằng bút màu'], ['Trục bánh xe', '2 <b>que tre</b> luồn trong 2 <b>ống hút</b>'], ['Thân xe', '1 <b>tấm fomex</b>, trang trí bằng bút màu, gắn bằng băng dính']])}
          <p class="tip">Ống hút gắn dưới thân xe, que tre luồn qua ống hút nên bánh xe <b>quay được</b>.</p>` },
      { t: 'Đánh giá và sáng tạo', ask: 'dc-xe-danhgia',
        html: `${list('do', ['Đúng kích thước.', 'Chắc chắn.', '<b>Bánh xe chuyển động được.</b>', 'Trang trí đẹp.'])}
          <p class="tip">Muốn xe <b>tự chạy</b>, có thể lắp thêm <b>dây cót</b>. Muốn bánh xe đẹp hơn, có thể cắt giấy màu dán lên.</p>` },
      { t: 'Tính chi phí làm xe đồ chơi', ask: 'dc-chiphi',
        html: `${steps(['Liệt kê tên và số lượng vật liệu, dụng cụ cần mua.', 'Tìm giá tiền của từng thứ.', 'Tính số tiền mua từng loại theo số lượng.', 'Tính <b>tổng</b> số tiền.'])}
          <p><b>Ví dụ:</b> 2 que tre × 1 000 đ = 2 000 đ · 2 ống hút × 1 000 đ = 2 000 đ · 4 tấm bìa × 1 000 đ = 4 000 đ · 1 com pa = 15 000 đ · 1 tấm fomex = 5 000 đ.<br><b>Tổng: 28 000 đồng.</b></p>` },
    ],
  };

  const api = { LEARN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'congnghe');
    if (sub) sub.lessons.forEach((l) => { l.learn = LEARN[l.id] || []; });
  }
})(typeof window !== 'undefined' ? window : globalThis);
