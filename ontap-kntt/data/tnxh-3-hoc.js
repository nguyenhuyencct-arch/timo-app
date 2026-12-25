/*
 * Phần HỌC BÀI của Tự nhiên và Xã hội 3 (Kết nối tri thức): mỗi bài chia theo các mục như trong sách.
 * Cấu trúc và khối trình bày giống data/cong-nghe-3-hoc.js.
 */
(function (root) {
  'use strict';
  const pairs = (rows) => `<div class="pairs">${rows.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
  const steps = (rows) => `<ol class="steps">${rows.map((r) => `<li>${r}</li>`).join('')}</ol>`;
  const list = (cls, rows) => `<ul class="${cls}">${rows.map((r) => `<li>${r}</li>`).join('')}</ul>`;

  const LEARN = {
    'xh3-b1': [
      { t: 'Họ nội và họ ngoại', ask: 'hh-noingoai',
        html: `${pairs([['👴 Họ nội', 'Họ hàng bên <b>bố</b>: ông bà nội, bác, chú, cô và các con của họ.'], ['👵 Họ ngoại', 'Họ hàng bên <b>mẹ</b>: ông bà ngoại, bác, cậu, dì và các con của họ.']])}` },
      { t: 'Cách xưng hô với họ hàng', ask: 'hh-xungho',
        html: `${pairs([['Anh trai của bố', 'Bác (vợ của bác là bác gái)'], ['Em trai của bố', 'Chú (vợ của chú là thím)'], ['Chị, em gái của bố', 'Bác, cô'], ['Anh, em trai của mẹ', 'Bác, cậu (vợ của cậu là mợ)'], ['Em gái của mẹ', 'Dì (chồng của dì là chú, dượng)'], ['Con của bác, chú, cô, cậu, dì', 'Anh, chị, em họ']])}
          <p class="tip">Cách gọi có thể khác nhau theo từng vùng miền.</p>` },
      { t: 'Yêu thương họ hàng', ask: 'hh-tinhcam',
        html: `${list('do', ['Hỏi thăm sức khoẻ ông bà, cô chú.', 'Chơi vui vẻ, nhường nhịn anh chị em họ.', 'Gọi điện, tặng quà, giúp đỡ khi họ hàng gặp khó khăn.'])}` },
      { t: 'Những ngày kỉ niệm của gia đình', ask: 'hh-kiniem',
        html: `<p>Ngày sinh nhật, ngày cưới của bố mẹ, ngày giỗ ông bà, ngày em bé ra đời, ngày em vào lớp 1…</p>
          <p class="tip">Những ngày kỉ niệm giúp các thành viên trong gia đình <b>gắn bó, yêu thương</b> nhau hơn.</p>` },
    ],

    'xh3-b2': [
      { t: 'Nguyên nhân gây cháy nhà', ask: 'hh-nguyennhan',
        html: `${list('dont', ['Đốt lửa gần rơm, giấy và các vật dễ cháy.', 'Dây điện hở, cắm quá nhiều đồ vào một ổ điện gây chập điện.', 'Vừa sạc vừa dùng điện thoại.', 'Trẻ em nghịch diêm, bật lửa.', 'Để xăng, dầu gần bếp lửa; quên tắt bếp, bàn là.'])}` },
      { t: 'Thiệt hại do hoả hoạn', ask: 'hh-thiethai',
        html: `${pairs([['🧑 Về người', 'Bị bỏng, bị thương, ngạt khói, có thể mất mạng.'], ['🏠 Về tài sản', 'Nhà cửa, đồ đạc bị cháy rụi.']])}` },
      { t: 'Khi có cháy em làm gì?', ask: 'hh-xuly',
        html: `${steps(['Bình tĩnh, <b>kêu cứu</b> thật to, báo ngay người lớn.', 'Gọi <b>114</b> (cứu hoả).', 'Dùng khăn ướt che mũi miệng, <b>cúi thấp người</b> để tránh khói.', 'Thoát ra ngoài bằng <b>cầu thang bộ</b>, không dùng thang máy.'])}
          <p class="warn">Trẻ em không tự dập lửa và không quay lại lấy đồ.</p>` },
      { t: 'Phòng tránh hoả hoạn', ask: 'hh-phongtranh',
        html: `${list('do', ['Tắt bếp, bàn là, đồ dùng điện khi không sử dụng.', 'Để vật dễ cháy xa nguồn lửa.', 'Để diêm, bật lửa xa tầm tay trẻ em.'])}` },
    ],

    'xh3-b3': [
      { t: 'Việc làm giữ vệ sinh xung quanh nhà', ask: 'vs-viec',
        html: `${list('do', ['Quét dọn sân, ngõ; thu gom rác vào thùng.', 'Cắt tỉa cây cho gọn, thoáng.', 'Đổ nước đọng trong xô, chum, lốp xe cũ để muỗi không đẻ trứng.', 'Vệ sinh chuồng gia súc, gia cầm.', 'Khơi thông cống rãnh thoát nước.'])}` },
      { t: 'Vì sao phải giữ vệ sinh?', ask: 'vs-loiich',
        html: `<p>Giữ vệ sinh xung quanh nhà giúp <b>phòng tránh bệnh tật</b> (ruồi, muỗi không có chỗ sinh sản), bảo vệ môi trường, nhà cửa sạch đẹp.</p>` },
      { t: 'Việc không nên làm', ask: 'vs-khongnen',
        html: `${list('dont', ['Vứt rác bừa bãi ra ngõ, ra đường.', 'Đổ nước thải ra đường.', 'Rửa xe để nước bẩn chảy ra lòng đường.'])}
          <p class="tip">Thấy bạn vứt rác bừa bãi, em nhắc bạn nhặt bỏ vào thùng rác.</p>` },
      { t: 'Em có thể làm gì?', ask: 'vs-em',
        html: `<p>Em làm những việc vừa sức cùng gia đình: quét sân, nhặt rác, tưới cây, sắp xếp đồ đạc gọn gàng.</p>` },
    ],

    'xh3-b5': [
      { t: 'Các hoạt động kết nối với cộng đồng', ask: 'kn-hoatdong',
        html: `${pairs([['🎒 Ủng hộ vùng lũ', 'Quyên góp quần áo, sách vở, đồ dùng.'], ['♻️ Đổi rác lấy cây', 'Mang rác tái chế đổi lấy cây xanh.'], ['🚦 Ngày hội an toàn giao thông', 'Học luật giao thông qua trò chơi, cuộc thi.'], ['🎖️ Đền ơn đáp nghĩa', 'Thăm hỏi gia đình thương binh, liệt sĩ.']])}` },
      { t: 'Ý nghĩa của các hoạt động', ask: 'kn-ynghia',
        html: `<p>Giúp đỡ, chia sẻ với người gặp khó khăn; bảo vệ môi trường; nâng cao ý thức; gắn bó nhà trường với cộng đồng địa phương.</p>` },
      { t: 'Em tham gia thế nào?', ask: 'kn-thamgia',
        html: `${list('do', ['Tích cực, nhiệt tình tham gia.', 'Ủng hộ đồ dùng còn tốt.', 'Rủ các bạn cùng tham gia.'])}` },
      { t: 'Giới thiệu một hoạt động', ask: 'kn-gioithieu',
        html: `${steps(['Tên hoạt động, thời gian, địa điểm.', 'Các bạn đã làm những gì.', 'Ý nghĩa của hoạt động.', 'Cảm nghĩ của em.'])}` },
    ],

    'xh3-b6': [
      { t: 'Truyền thống nhà trường gồm những gì?', ask: 'tt-noidung',
        html: `${list('pts', ['Năm thành lập, tên trường.', 'Thành tích dạy và học, văn nghệ, thể thao.', 'Những tấm gương thầy cô, học sinh tiêu biểu.', 'Truyền thống <b>hiếu học</b>, <b>tôn sư trọng đạo</b>.'])}` },
      { t: 'Tìm hiểu truyền thống trường', ask: 'tt-cachtim',
        html: `${list('pts', ['Hỏi thầy cô, cán bộ nhà trường, người lớn.', 'Tham quan phòng truyền thống.', 'Ghi lại vào <b>phiếu thu thập thông tin</b>.'])}` },
      { t: 'Chia sẻ thông tin', ask: 'tt-chiase',
        html: `<p>Giới thiệu với các bạn rõ ràng, đúng thông tin em đã thu thập được.</p>` },
      { t: 'Phát huy truyền thống', ask: 'tt-phathuy',
        html: `${list('do', ['Chăm ngoan, học tốt.', 'Tham gia các phong trào của trường.', 'Giữ gìn trường lớp sạch đẹp.', 'Tự hào về trường mình.'])}` },
    ],

    'xh3-b7': [
      { t: 'Khảo sát an toàn và vệ sinh ở trường', ask: 'at-khaosat',
        html: `${pairs([['🏫 Phòng học', 'Bàn ghế, cửa sổ, quạt trần, bảng.'], ['⚽ Sân chơi, bãi tập', 'Cây xanh, bờ tường, dụng cụ thể thao.'], ['🚻 Khu vệ sinh', 'Sạch sẽ, có nước, sàn không trơn.']])}
          <p class="tip">Sau khảo sát: báo cáo kết quả và đề xuất cách khắc phục.</p>` },
      { t: 'Những chỗ không an toàn', ask: 'at-vitri',
        html: `${list('dont', ['Dưới tán cây có cành khô, cành mục.', 'Gần bờ tường cũ, nứt vỡ.', 'Lan can, cầu thang lung lay.', 'Sàn nhà trơn trượt.'])}
          <p class="warn">Thấy chỗ không an toàn, báo ngay thầy cô; không tự sửa chữa.</p>` },
      { t: 'Vui chơi an toàn', ask: 'at-choi',
        html: `${list('dont', ['Trượt, đu bám trên lan can cầu thang.', 'Leo trèo cây, trèo tường.', 'Xô đẩy nhau khi lên xuống cầu thang.'])}` },
      { t: 'Giữ vệ sinh trường học', ask: 'at-vesinh',
        html: `${list('do', ['Bỏ rác vào thùng.', 'Giữ sạch lớp học, nhà vệ sinh.', 'Cùng các bạn làm vệ sinh, chăm sóc cây xanh.'])}` },
    ],

    'xh3-b9': [
      { t: 'Các hoạt động sản xuất nông nghiệp', ask: 'nn-hoatdong',
        photos: [{ src: 'img/tnxh/bacthang.jpg', cap: 'Ruộng lúa ở Hà Giang: hoạt động trồng trọt', by: 'Ảnh: Benjamin Smith, CC BY-SA 4.0, Wikimedia Commons' }, { src: 'img/tnxh/bo.jpg', cap: 'Chăn thả bò ở thung lũng Mường Thanh (Điện Biên): hoạt động chăn nuôi', by: 'Ảnh: Adam Jones, CC BY-SA 2.0, Wikimedia Commons' }],
        html: `${pairs([['🌾 Trồng trọt', 'Trồng lúa, rau, hoa, cây ăn quả.'], ['🐖 Chăn nuôi', 'Nuôi lợn, gà, bò, vịt.'], ['🌲 Trồng rừng', 'Trồng và chăm sóc rừng.'], ['🐟 Thuỷ sản', 'Nuôi trồng, đánh bắt tôm, cá.']])}` },
      { t: 'Sản phẩm nông nghiệp', ask: 'nn-sanpham',
        html: `<p>Lúa gạo, ngô, khoai, rau, quả (trồng trọt); thịt, trứng, sữa (chăn nuôi); gỗ (trồng rừng); tôm, cá (thuỷ sản).</p>` },
      { t: 'Ích lợi', ask: 'nn-loiich',
        html: `${list('pts', ['Cung cấp <b>lương thực, thực phẩm</b>.', 'Cung cấp nguyên liệu cho sản xuất.', 'Trao đổi, mua bán, <b>xuất khẩu</b>.', 'Hoa, cây cảnh để trang trí.'])}` },
      { t: 'Đặc sản địa phương', ask: 'nn-dacsan',
        html: `<p>Mỗi địa phương có sản phẩm nông nghiệp nổi tiếng: chè Thái Nguyên, vải thiều Bắc Giang, cà phê Tây Nguyên, gạo ST25 Sóc Trăng…</p>` },
    ],

    'xh3-b10': [
      { t: 'Sản xuất thủ công', ask: 'tc-thucong',
        photos: [{ src: 'img/tnxh/maytre.jpg', cap: 'Người thợ đan rổ, rá bằng tre: sản xuất thủ công', by: 'Ảnh: P. Hughes, CC BY 4.0, Wikimedia Commons' }, { src: 'img/tnxh/gombt.jpg', cap: 'Đồ gốm Bát Tràng (Hà Nội): sản phẩm thủ công', by: 'Ảnh: Vương Trí Bình, CC BY-SA 4.0, Wikimedia Commons' }],
        html: `<p>Làm chủ yếu <b>bằng tay</b> với dụng cụ đơn giản.</p>
          ${list('pts', ['Làm gốm: chum, bát, lọ hoa.', 'Mây tre đan: rổ, rá, giỏ.', 'Dệt vải, thêu, làm nón lá.', 'Vẽ tranh Đông Hồ.'])}` },
      { t: 'Sản xuất công nghiệp', ask: 'tc-congnghiep',
        photos: [{ src: 'img/tnxh/detmay.jpg', cap: 'Công nhân may quần áo bằng máy trong nhà máy: sản xuất công nghiệp', by: 'Ảnh: Eiali, CC BY-SA 4.0, Wikimedia Commons' }],
        html: `<p>Làm <b>bằng máy móc</b> trong nhà máy, xí nghiệp.</p>
          ${list('pts', ['Chế biến nông sản (tôm đông lạnh, sữa).', 'Sản xuất vật liệu xây dựng (sắt thép, xi măng).', 'May mặc.', 'Khai thác khoáng sản (than, dầu mỏ).'])}` },
      { t: 'Ích lợi', ask: 'tc-loiich',
        html: `<p>Tạo ra đồ dùng, thực phẩm, vật liệu… phục vụ đời sống, trao đổi, mua bán và xuất khẩu.</p>` },
      { t: 'Tiêu dùng tiết kiệm', ask: 'tc-tietkiem',
        html: `${list('do', ['Chỉ mua đồ thực sự cần thiết.', 'Dùng đồ làm từ vật liệu tự nhiên như mây tre thay túi ni-lông.', 'Giữ gìn, dùng lại đồ còn tốt.'])}` },
    ],

    'xh3-b11': [
      { t: 'Di tích lịch sử – văn hoá', ask: 'dt-phanbiet',
        html: `<p>Công trình, địa điểm có giá trị lịch sử, văn hoá: Văn Miếu – Quốc Tử Giám, Chùa Một Cột, Hoàng thành Thăng Long, Cố đô Huế…</p>
          <p class="tip">Cảnh quan thiên nhiên là nơi có cảnh đẹp tự nhiên: Vịnh Hạ Long, Phong Nha – Kẻ Bàng, Sa Pa…</p>` },
      { t: 'Văn Miếu – Quốc Tử Giám', ask: 'dt-gioithieu',
        photos: [{ src: 'img/tnxh/vanmieu.jpg', cap: 'Một cổng trong Văn Miếu – Quốc Tử Giám (Hà Nội)', by: 'Ảnh: Daderot, phạm vi công cộng, Wikimedia Commons' }, { src: 'img/tnxh/vanmieu2.jpg', cap: 'Sân và hồ nước trong khuôn viên Văn Miếu', by: 'Ảnh: Daderot, phạm vi công cộng, Wikimedia Commons' }],
        html: `<p>Ở Hà Nội, là nơi thờ Khổng Tử và là trường đại học đầu tiên của nước ta, ghi danh những người đỗ đạt trên bia tiến sĩ.</p>` },
      { t: 'Vịnh Hạ Long', ask: 'dt-halong',
        photos: [{ src: 'img/tnxh/halong.jpg', cap: 'Vịnh Hạ Long (Quảng Ninh) với những hòn đảo đá vôi', by: 'Ảnh: Balon Greyjoy, CC0, Wikimedia Commons' }],
        html: `<p>Ở Quảng Ninh, có hàng nghìn hòn đảo lớn nhỏ, nhiều hang động đẹp, nước biển xanh.</p>` },
      { t: 'Ứng xử khi tham quan', ask: 'dt-unxu',
        html: `${list('do', ['Ăn mặc lịch sự, giữ trật tự.', 'Lắng nghe hướng dẫn viên.', 'Bỏ rác đúng nơi, phân loại rác.'])}
          ${list('dont', ['Leo trèo, viết vẽ lên di tích.', 'Sờ vào hiện vật.', 'Vứt rác bừa bãi.'])}` },
    ],

    'xh3-b13': [
      { t: 'Rễ cọc và rễ chùm', ask: 'tv-recoc',
        photos: [{ src: 'img/tnxh/tapfib.jpg', cap: 'Trái: rễ cọc (có rễ cái to). Phải: rễ chùm (nhiều rễ con mọc đều)', by: 'Ảnh: Cassandra Gonzales, CC BY-SA 4.0, Wikimedia Commons' }, { src: 'img/tnxh/fibroot.jpg', cap: 'Rễ chùm của một cây cỏ nhổ lên khỏi đất', by: 'Ảnh: NishitKumar.98, CC BY-SA 4.0, Wikimedia Commons' }],
        html: `${pairs([['Rễ cọc', 'Một rễ cái to và nhiều rễ con. Ví dụ: rau dền, bưởi, cà rốt.'], ['Rễ chùm', 'Nhiều rễ con mọc đều nhau. Ví dụ: lúa, hành, cần tây.']])}` },
      { t: 'Các loại thân cây', ask: 'tv-thanmoc',
        html: `${pairs([['Thân đứng', 'Lúa, mít, ngô'], ['Thân leo', 'Mướp, mồng tơi, đậu'], ['Thân bò', 'Dưa hấu, rau má, bí đỏ']])}
          ${pairs([['Thân gỗ', 'Cứng: mít, phượng, bàng'], ['Thân thảo', 'Mềm: lúa, rau cải, cỏ']])}` },
      { t: 'Các bộ phận của lá', explore: 'leaf', ask: 'la-phien',
        html: `<p>Lá cây gồm <b>cuống lá</b>, <b>gân lá</b> và <b>phiến lá</b>.</p>` },
      { t: 'Lá cây đa dạng', ask: 'tv-la-hinh',
        html: `<p>Lá các cây khác nhau về <b>hình dạng, kích thước, màu sắc</b>: lá sen to tròn, lá lúa dài hẹp, lá huyết dụ màu đỏ, lá tía tô mặt dưới màu tím.</p>` },
    ],

    'xh3-b14': [
      { t: 'Các bộ phận của cây', explore: 'plant', ask: 'cn-re',
        html: `<p>Chạm vào từng bộ phận để xem chức năng.</p>` },
      { t: 'Thân cây vận chuyển nước', ask: 'cn-than',
        html: `<p>Cắm cành cúc héo vào lọ nước, ít lâu sau cành cúc tươi lại: <b>thân</b> đã vận chuyển nước lên lá và hoa.</p>
          <p class="tip">Thân còn <b>nâng đỡ</b> cành, lá, hoa, quả.</p>` },
      { t: 'Lá cây làm gì?', ask: 'cn-la',
        html: `${pairs([['☀️ Quang hợp', 'Dưới ánh sáng Mặt Trời: hút khí các-bô-níc, thải khí ô-xi.'], ['🌙 Hô hấp', 'Suốt ngày đêm: hút khí ô-xi, thải khí các-bô-níc.'], ['💧 Thoát hơi nước', 'Chụp túi ni-lông lên cành lá, túi sẽ bị ướt.']])}` },
      { t: 'Hoa, quả, hạt', ask: 'cn-hoaqua',
        html: `${steps(['Hạt nảy mầm thành cây con.', 'Cây lớn lên, ra hoa.', 'Hoa tạo thành quả.', 'Quả chứa hạt; hạt lại mọc thành cây mới.'])}` },
    ],

    'xh3-b15': [
      { t: 'Lớp che phủ cơ thể', ask: 'dv-chephu',
        photos: [{ src: 'img/tnxh/de.jpg', cap: 'Đàn dê: cơ thể phủ lông mao, đi bằng chân', by: 'Ảnh: Jakub Hałun, CC BY 4.0, Wikimedia Commons' }, { src: 'img/tnxh/ca.jpg', cap: 'Đàn cá: cơ thể phủ vảy, bơi bằng vây và đuôi', by: 'Ảnh: Jakub Hałun, CC BY 4.0, Wikimedia Commons' }, { src: 'img/tnxh/rua.jpg', cap: 'Con rùa: có mai cứng che chở cơ thể', by: 'Ảnh: Charles J. Sharp, CC BY-SA 4.0, Wikimedia Commons' }],
        html: `${pairs([['Lông mao', 'Chó, mèo, trâu, bò'], ['Lông vũ', 'Gà, vịt, chim'], ['Vảy', 'Cá'], ['Vỏ cứng', 'Cua, ốc, tôm']])}` },
      { t: 'Cơ quan di chuyển', ask: 'dv-dichuyen',
        html: `${pairs([['🦶 Chân', 'Chó, trâu, cua, vịt (chạy, bò, đi)'], ['🪽 Cánh', 'Chim, bướm, chuồn chuồn (bay)'], ['🐟 Vây và đuôi', 'Cá (bơi)']])}` },
      { t: 'Hình dạng và cách thở', ask: 'dv-thobo',
        html: `<p>Động vật thường có <b>đầu, mình và cơ quan di chuyển</b>. Mèo thở bằng mũi; cá thở bằng <b>mang</b>. Ếch sống được cả trên cạn và dưới nước.</p>` },
    ],

    'xh3-b16': [
      { t: 'Con người sử dụng thực vật, động vật', ask: 'sd-congdung',
        html: `${pairs([['🌿 Thực vật', 'Lương thực, rau quả, gỗ làm bàn ghế, giấy, cây cảnh.'], ['🐄 Động vật', 'Thịt, trứng, sữa, vật nuôi, sức kéo.']])}` },
      { t: 'Sử dụng hợp lí', ask: 'sd-hopli',
        html: `${list('do', ['Lấy vừa đủ, ăn hết thức ăn.', 'Đậy kín, bảo quản đồ ăn thừa trong tủ lạnh.', 'Tiết kiệm giấy, viết cả hai mặt.', 'Tái chế quần áo, đồ cũ.', 'Dùng rau, lá thừa ủ phân bón.'])}` },
      { t: 'Sử dụng không hợp lí', ask: 'sd-khonghopli',
        html: `${list('dont', ['Vứt bỏ thức ăn còn ăn được.', 'Dùng giấy lãng phí.', 'Bắt vật nuôi làm việc quá sức.', 'Nuôi gấu lấy mật, ăn thịt động vật hoang dã.', 'Khai thác cạn kiệt, trái phép.'])}` },
    ],

    'xh3-b18': [
      { t: 'Các bộ phận của cơ quan tiêu hoá', explore: 'digest', ask: 'tieu-gom',
        html: `<p>Ống tiêu hoá: miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn. Các tuyến tiêu hoá: tuyến nước bọt, gan, túi mật, tuỵ.</p>` },
      { t: 'Đường đi của thức ăn', ask: 'tieu-duongdi',
        html: `${steps(['Miệng', 'Thực quản', 'Dạ dày', 'Ruột non', 'Ruột già', 'Hậu môn'])}` },
      { t: 'Thức ăn được tiêu hoá thế nào?', ask: 'tieu-chucnang',
        html: `${pairs([['Miệng', 'Răng nghiền, lưỡi đảo, nước bọt làm mềm thức ăn.'], ['Dạ dày', 'Co bóp, nhào trộn thức ăn.'], ['Ruột non', 'Hấp thụ chất dinh dưỡng vào máu.'], ['Ruột già', 'Hấp thụ nước, tạo thành phân.']])}` },
      { t: 'Chất dinh dưỡng và chất bã', ask: 'tieu-thaibo',
        html: `<p>Thức ăn được tiêu hoá thành <b>chất dinh dưỡng</b> nuôi cơ thể; phần <b>chất bã</b> được thải ra ngoài qua hậu môn.</p>` },
    ],

    'xh3-b19': [
      { t: 'Thức ăn có lợi, không có lợi', ask: 'btieu-thucan',
        html: `${pairs([['✅ Có lợi', 'Rau xanh, hoa quả, thịt, cá, sữa, nước lọc.'], ['❌ Không có lợi', 'Đồ nhiều dầu mỡ, nước có ga, bim bim, rượu bia.']])}` },
      { t: 'Việc nên làm', ask: 'btieu-nen',
        html: `${list('do', ['Ăn chín, uống sôi; rửa sạch rau quả.', 'Rửa tay trước khi ăn, sau khi đi vệ sinh.', 'Ăn chậm, nhai kĩ, đúng bữa.', 'Đậy kín thức ăn.'])}` },
      { t: 'Việc cần tránh', ask: 'btieu-tranh',
        html: `${list('dont', ['Chạy nhảy ngay sau khi ăn no.', 'Ăn vội vàng, vừa ăn vừa đùa nghịch (dễ bị sặc).', 'Ăn đồ bán ở nơi bụi bẩn, không đảm bảo vệ sinh.'])}` },
    ],

    'xh3-b20': [
      { t: 'Các bộ phận của cơ quan tuần hoàn', explore: 'circ', ask: 'tuan-gom',
        html: `<p>Cơ quan tuần hoàn gồm <b>tim</b> và các <b>mạch máu</b>: động mạch, tĩnh mạch, mao mạch.</p>` },
      { t: 'Chức năng từng bộ phận', ask: 'tuan-bophan',
        html: `${pairs([['❤️ Tim', 'Co bóp, đẩy máu đi khắp cơ thể.'], ['Động mạch', 'Đưa máu từ tim đến các cơ quan.'], ['Tĩnh mạch', 'Đưa máu từ các cơ quan về tim.'], ['Mao mạch', 'Nối động mạch với tĩnh mạch.']])}` },
      { t: 'Chức năng của cơ quan tuần hoàn', ask: 'tuan-chucnang',
        html: `<p>Vận chuyển máu mang <b>ô-xi và chất dinh dưỡng</b> đi nuôi cơ thể; nhận <b>khí các-bô-níc và chất thải</b> để đưa ra ngoài.</p>` },
      { t: 'Đếm nhịp tim', ask: 'tuan-nhip',
        html: `<p>Đặt ngón tay lên cổ tay hoặc cổ để cảm nhận mạch đập. Đếm số nhịp trong 1 phút lúc ngồi yên và sau khi vận động.</p>
          <p class="tip">Sau khi vận động, tim đập <b>nhanh hơn</b> lúc ngồi yên.</p>` },
    ],

    'xh3-b21': [
      { t: 'Thức ăn có lợi, không có lợi', ask: 'btuan-thucan',
        html: `${pairs([['✅ Có lợi', 'Rau xanh, hoa quả, cá, trứng, sữa, các loại đậu, nước lọc.'], ['❌ Không có lợi', 'Đồ ngọt, đồ chiên rán, đồ ăn mặn, nước có ga, rượu bia.']])}` },
      { t: 'Việc nên làm', ask: 'btuan-nen',
        html: `${list('do', ['Tập thể dục, vận động vừa sức.', 'Vui chơi, sống vui vẻ.', 'Ngủ đủ giấc, ăn uống đủ chất.', 'Đi khám khi thấy tức ngực, mệt.'])}` },
      { t: 'Việc cần tránh', ask: 'btuan-tranh',
        html: `${list('dont', ['Vận động quá sức.', 'Mặc quần áo, đi giày dép quá chật.', 'Ăn mặn, dùng rượu bia, thuốc lá.', 'Ngồi lâu một chỗ, tức giận, lo lắng.'])}` },
    ],

    'xh3-b22': [
      { t: 'Các bộ phận của cơ quan thần kinh', explore: 'nerve', ask: 'tk-gom',
        html: `<p>Cơ quan thần kinh gồm <b>não</b>, <b>tuỷ sống</b> và các <b>dây thần kinh</b>.</p>` },
      { t: 'Vị trí', ask: 'tk-vitri',
        html: `${pairs([['Não', 'Nằm trong hộp sọ.'], ['Tuỷ sống', 'Nằm trong cột sống.']])}` },
      { t: 'Chức năng của não', ask: 'tk-nao-cn',
        html: `<p>Não điều khiển mọi <b>suy nghĩ, cảm xúc</b>, cách ứng xử và hoạt động: suy nghĩ làm bài, vui khi được điểm cao, chạy bộ, viết bài…</p>` },
      { t: 'Tuỷ sống và phản xạ', ask: 'tk-phanxa',
        html: `<p>Tuỷ sống điều khiển các <b>phản xạ</b>: chạm vật nóng thì rụt tay lại, bụi bay vào mắt thì nhắm mắt, bị kim đâm thì kêu đau.</p>` },
    ],

    'xh3-b23': [
      { t: 'Việc có lợi', ask: 'btk-coloi',
        html: `${list('do', ['Ngủ đủ giấc, đúng giờ.', 'Vui chơi, nghỉ ngơi điều độ; sống vui vẻ.', 'Đội mũ bảo hiểm khi ngồi xe máy, đi xe đạp.'])}` },
      { t: 'Việc có hại', ask: 'btk-cohai',
        html: `${list('dont', ['Thức khuya, thiếu ngủ, chơi điện tử quá nhiều.', 'Đùa nghịch nguy hiểm, va đập vào đầu.', 'Trêu chọc, phân biệt đối xử với bạn.', 'Căng thẳng, buồn bực kéo dài.'])}` },
      { t: 'Thức ăn tốt cho thần kinh', ask: 'btk-thucan',
        html: `${pairs([['✅ Có lợi', 'Thịt, cá, trứng, sữa, rau củ quả, các loại hạt.'], ['❌ Không có lợi', 'Nước ngọt, bim bim, đồ chiên, rượu bia.']])}` },
      { t: 'Thời gian biểu', ask: 'btk-tgbieu',
        html: `<p>Lập thời gian biểu hợp lí giữa <b>học tập, vui chơi, nghỉ ngơi</b> và ngủ đủ giấc giúp não làm việc tốt.</p>` },
    ],

    'xh3-b24': [
      { t: 'Chất có hại', ask: 'ch-chat',
        html: `<p><b>Thuốc lá, rượu bia, ma tuý</b> có thể gây nghiện, hại cơ quan tiêu hoá, tuần hoàn, thần kinh.</p>
          <p class="warn">Không thử ma tuý dù chỉ một lần. Tránh xa khói thuốc lá.</p>` },
      { t: 'Hoạt động có hại', ask: 'ch-hoatdong',
        html: `<p>Chơi trò chơi điện tử quá lâu gây hại mắt, đau đầu, mệt mỏi: hãy hạn chế thời gian chơi.</p>` },
      { t: 'Nguồn thu thập thông tin', ask: 'ch-nguon',
        html: `${list('pts', ['Sách, báo, ti vi.', 'Internet (có bố mẹ, thầy cô hướng dẫn).', 'Hỏi bố mẹ, thầy cô, nhân viên y tế.'])}` },
      { t: 'Biết từ chối', ask: 'ch-tuchoi',
        html: `<p>Khi bị rủ rê hút thuốc, uống rượu bia: <b>từ chối dứt khoát</b> và báo người lớn.</p>
          ${pairs([['Phiếu thu thập thông tin', 'Tên chất / hoạt động — Tác hại — Cách phòng tránh — Nguồn thông tin']])}` },
    ],

    'xh3-b26': [
      { t: 'Bốn phương', ask: 'ph-bon',
        html: `<p>Có bốn phương: <b>Đông, Tây, Nam, Bắc</b>.</p>` },
      { t: 'Mặt Trời mọc và lặn', ask: 'ph-mattroi',
        html: `<p>Mặt Trời <b>mọc ở phương Đông</b> (buổi sáng) và <b>lặn ở phương Tây</b> (buổi chiều).</p>` },
      { t: 'Xác định phương bằng Mặt Trời', fig: 'sunway', ask: 'ph-dangtay',
        html: `${steps(['Xác định phương Mặt Trời mọc.', 'Dang hai tay: tay phải chỉ phương Mặt Trời mọc, tay trái chỉ phương Mặt Trời lặn.', 'Trước mặt là phương <b>Bắc</b>, sau lưng là phương <b>Nam</b>.'])}` },
      { t: 'Dùng la bàn', fig: 'compass', ask: 'ph-laban',
        photos: [{ src: 'img/tnxh/compass.jpg', cap: 'Một chiếc la bàn thật: kim luôn chỉ về phương Bắc', by: 'Ảnh: Jacek Halicki, CC BY-SA 4.0, Wikimedia Commons' }],
        html: `<p>Kim màu đỏ của la bàn luôn chỉ <b>phương Bắc</b>.</p>
          ${steps(['Đặt la bàn nằm ngang trên lòng bàn tay, chờ kim dừng hẳn.', 'Xoay la bàn cho chữ B trùng với đầu đỏ của kim.', 'Đọc các phương Bắc, Nam, Đông, Tây.'])}` },
    ],

    'xh3-b27': [
      { t: 'Hình dạng Trái Đất', explore: 'globe', ask: 'tdat-hinh',
        photos: [{ src: 'img/tnxh/earth.jpg', cap: 'Trái Đất chụp từ tàu vũ trụ Apollo 17: Trái Đất có dạng hình cầu', by: 'Ảnh: NASA, phạm vi công cộng, Wikimedia Commons' }, { src: 'img/tnxh/globe.jpg', cap: 'Quả địa cầu: mô hình thu nhỏ của Trái Đất', by: 'Ảnh: Amsterdam Museum, phạm vi công cộng, Wikimedia Commons' }],
        html: `<p>Trái Đất có dạng <b>hình cầu</b>. <b>Quả địa cầu</b> là mô hình thu nhỏ của Trái Đất.</p>` },
      { t: 'Cực và đường Xích đạo', ask: 'tdat-xichdao',
        html: `<p>Hai đầu Trái Đất là <b>cực Bắc</b> và <b>cực Nam</b>. <b>Đường Xích đạo</b> chia Trái Đất thành <b>bán cầu Bắc</b> và <b>bán cầu Nam</b>.</p>` },
      { t: 'Các đới khí hậu', explore: 'zones', ask: 'kh-doi',
        html: `<p>Mỗi bán cầu có ba đới: <b>đới nóng</b> (nóng quanh năm), <b>đới ôn hoà</b> (có bốn mùa), <b>đới lạnh</b> (lạnh quanh năm). <b>Việt Nam ở đới nóng.</b></p>` },
      { t: 'Con người ở các đới khí hậu', ask: 'kh-hoatdong',
        html: `${pairs([['❄️ Đới lạnh', 'Chăn nuôi tuần lộc, câu cá trên băng.'], ['🍎 Đới ôn hoà', 'Trồng nho, táo, lúa mì; du lịch theo mùa.'], ['🐪 Đới nóng', 'Hoang mạc đi lại bằng lạc đà; vùng nóng ẩm trồng lúa, cây ăn quả.']])}` },
    ],

    'xh3-b28': [
      { t: 'Lục địa và đại dương', ask: 'bm-lucdia',
        html: `<p>Bề mặt Trái Đất gồm <b>lục địa</b> (đất liền) và <b>đại dương</b> (nước). Đại dương chiếm <b>phần lớn</b> (khoảng 70%).</p>` },
      { t: 'Châu lục và đại dương', ask: 'bm-chau',
        html: `${pairs([['6 châu lục', 'Châu Á, châu Âu, châu Phi, châu Mĩ, châu Đại Dương, châu Nam Cực.'], ['4 đại dương', 'Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương.']])}
          <p class="tip">Việt Nam ở <b>châu Á</b>, giáp Biển Đông thuộc <b>Thái Bình Dương</b>.</p>` },
      { t: 'Các dạng địa hình', ask: 'bm-diahinh',
        photos: [{ src: 'img/tnxh/fansipan.jpg', cap: 'Đỉnh Fansipan (Lào Cai): núi cao, sườn dốc', by: 'Ảnh: Vivu Vietnam, CC BY-SA 4.0, Wikimedia Commons' }, { src: 'img/tnxh/dongbang.jpg', cap: 'Đồng Tháp Mười: vùng đồng bằng thấp, bằng phẳng', by: 'Ảnh: Nhthien, CC BY-SA 3.0, Wikimedia Commons' }],
        html: `${pairs([['⛰️ Núi', 'Cao, đỉnh nhọn, sườn dốc.'], ['Đồi', 'Thấp, đỉnh tương đối tròn, sườn thoải.'], ['Cao nguyên', 'Tương đối bằng phẳng, cao hơn đồng bằng, có sườn dốc.'], ['Đồng bằng', 'Thấp, bằng phẳng.']])}
          <p>Ngoài ra còn có sông, hồ, biển.</p>` },
    ],

    'xh3-b29': [
      { t: 'Hệ Mặt Trời', ask: 'mt-hmt',
        html: `<p>Mặt Trời ở giữa, <b>8 hành tinh</b> chuyển động xung quanh. Từ Mặt Trời ra xa, Trái Đất là hành tinh <b>thứ 3</b>.</p>` },
      { t: 'Chuyển động của Trái Đất', ask: 'mt-quay',
        html: `<p>Trái Đất vừa <b>tự quay quanh mình nó</b>, vừa <b>chuyển động quanh Mặt Trời</b>, theo chiều <b>từ tây sang đông</b> (nhìn từ cực Bắc: ngược chiều kim đồng hồ).</p>` },
      { t: 'Mặt Trăng', ask: 'mt-trang',
        photos: [{ src: 'img/tnxh/moon.jpg', cap: 'Mặt Trăng tròn nhìn từ Trái Đất', by: 'Ảnh: Gregory H. Revera, CC BY-SA 3.0, Wikimedia Commons' }],
        html: `<p>Mặt Trăng chuyển động quanh Trái Đất; Mặt Trăng là <b>vệ tinh</b> của Trái Đất.</p>` },
      { t: 'Ngày và đêm', ask: 'mt-ngaydem',
        html: `<p>Trái Đất hình cầu nên Mặt Trời chỉ chiếu sáng được một nửa: phần được chiếu sáng là <b>ban ngày</b>, phần còn lại là <b>ban đêm</b>.</p>
          <p class="tip">Trái Đất tự quay nên ngày và đêm kế tiếp nhau liên tục.</p>` },
    ],
  };

  const api = { LEARN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tnxh');
    if (sub) sub.lessons.forEach((l) => { l.learn = LEARN[l.id] || []; });
  }
})(typeof window !== 'undefined' ? window : globalThis);
