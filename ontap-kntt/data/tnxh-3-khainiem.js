/*
 * Câu hỏi trắc nghiệm về ĐỊNH NGHĨA, KHÁI NIỆM — Tự nhiên và Xã hội 3 (Kết nối tri thức).
 * Mỗi khái niệm thường hỏi theo 2 chiều: "X là gì?" và "Định nghĩa này là của khái niệm nào?".
 * Câu hỏi được gắn k: 1 và gộp vào ngân hàng câu hỏi của từng bài.
 */
(function (root) {
  'use strict';
  // Hai chiều cho một khái niệm: [mã, tên, định nghĩa, 3 định nghĩa sai, 3 tên sai]
  const two = (c, name, def, badDefs, badNames) => [
    { c, t: 'mcq', q: `<b>${name}</b> là gì?`, o: [def].concat(badDefs), e: `${name}: ${def.charAt(0).toLowerCase() + def.slice(1)}.` },
    { c, t: 'mcq', q: `"${def}" là gì?`, o: [name].concat(badNames), e: `Đó là ${name.toLowerCase()}.` },
  ];

  const KN = {
    'xh3-b1': [
      ...two('dn-honoi', 'Họ nội', 'Những người họ hàng bên bố', ['Những người họ hàng bên mẹ', 'Những người hàng xóm', 'Các bạn cùng lớp'], ['Họ ngoại', 'Hàng xóm', 'Bạn bè']),
      ...two('dn-hongoai', 'Họ ngoại', 'Những người họ hàng bên mẹ', ['Những người họ hàng bên bố', 'Thầy cô giáo', 'Những người bán hàng'], ['Họ nội', 'Thầy cô', 'Đồng nghiệp của bố']),
    ],
    'xh3-b2': [
      ...two('dn-hoahoan', 'Hoả hoạn', 'Đám cháy lớn ngoài ý muốn, gây thiệt hại về người và tài sản', ['Một bữa tiệc nướng', 'Ngọn nến sinh nhật', 'Bếp đang nấu cơm'], ['Lũ lụt', 'Động đất', 'Hạn hán']),
      { c: 'dn-114', t: 'mcq', q: 'Số <b>114</b> là số điện thoại gì?', o: ['Báo cháy, cứu nạn', 'Cấp cứu y tế', 'Công an', 'Hỏi giờ'], e: '114: cứu hoả; 113: công an; 115: cấp cứu.' },
      { c: 'dn-114', t: 'tf', q: 'Khi có cháy, gọi số 115.', a: false, e: 'Sai. Gọi 114 để báo cháy; 115 là cấp cứu.' },
    ],
    'xh3-b3': [
      ...two('dn-nuocdong', 'Nước đọng', 'Nước bị giữ lại lâu ngày trong chum, lốp xe, vỏ hộp — nơi muỗi đẻ trứng', ['Nước máy sạch để uống', 'Nước mưa đang rơi', 'Nước trong bể bơi có lọc'], ['Nước sạch', 'Nước khoáng', 'Nước sôi']),
      ...two('dn-vesinh', 'Vệ sinh xung quanh nhà', 'Giữ cho sân, vườn, ngõ, cống rãnh quanh nhà sạch sẽ, thoáng mát', ['Chỉ lau bàn học của em', 'Mua thêm đồ đạc mới', 'Sơn lại cánh cửa'], ['Phòng cháy', 'Trồng trọt', 'Mua sắm']),
    ],
    'xh3-b5': [
      ...two('dn-taichebai', 'Đổi rác lấy cây', 'Ngày hội mang rác tái chế (giấy, chai nhựa) đến đổi lấy cây xanh', ['Ngày hội bán đồ ăn', 'Cuộc thi chạy', 'Buổi xem phim'], ['Ngày hội an toàn giao thông', 'Hội chợ ẩm thực', 'Hội thao']),
      ...two('dn-congdong', 'Hoạt động kết nối với cộng đồng', 'Hoạt động nhà trường tổ chức để gắn bó, giúp đỡ người dân và địa phương', ['Giờ học Toán trên lớp', 'Giờ ra chơi', 'Bài tập về nhà'], ['Giờ học trên lớp', 'Kiểm tra cuối kì', 'Giờ ngủ trưa']),
    ],
    'xh3-b6': [
      ...two('dn-truyenthong', 'Truyền thống nhà trường', 'Những thành tích, nét đẹp được nhà trường giữ gìn qua nhiều năm', ['Thời khoá biểu tuần này', 'Món ăn ở căng-tin', 'Số học sinh nghỉ học hôm nay'], ['Nội quy lớp', 'Thời khoá biểu', 'Bảng điểm']),
      ...two('dn-hieuhoc', 'Hiếu học', 'Ham học, chăm chỉ học tập', ['Thích chơi hơn học', 'Hay đi học muộn', 'Ngại phát biểu'], ['Tôn sư trọng đạo', 'Lười biếng', 'Ham chơi']),
    ],
    'xh3-b7': [
      ...two('dn-antoan', 'Vị trí không an toàn', 'Nơi dễ gây tai nạn như dưới tán cây có cành khô, gần bờ tường cũ', ['Giữa sân trống bằng phẳng', 'Thư viện yên tĩnh', 'Lớp học có cô giáo'], ['Khu vui chơi an toàn', 'Phòng học', 'Thư viện']),
      ...two('dn-khaosat', 'Khảo sát', 'Đi quan sát, tìm hiểu thực tế rồi ghi lại kết quả', ['Ngồi đoán kết quả', 'Chép bài của bạn', 'Vẽ tranh tự do'], ['Trang trí', 'Biểu diễn', 'Thi đấu']),
    ],
    'xh3-b9': [
      ...two('dn-nongnghiep', 'Sản xuất nông nghiệp', 'Hoạt động trồng trọt, chăn nuôi, trồng rừng, nuôi trồng và đánh bắt thuỷ sản', ['Hoạt động làm ra máy móc trong nhà máy', 'Hoạt động buôn bán ở chợ', 'Hoạt động dạy học'], ['Sản xuất công nghiệp', 'Sản xuất thủ công', 'Du lịch']),
      ...two('dn-trongtrot', 'Trồng trọt', 'Hoạt động trồng và chăm sóc cây để lấy sản phẩm', ['Hoạt động nuôi gà, lợn, bò', 'Hoạt động đánh bắt cá', 'Hoạt động dệt vải'], ['Chăn nuôi', 'Thuỷ sản', 'Thủ công']),
      ...two('dn-channuoi', 'Chăn nuôi', 'Hoạt động nuôi gia súc, gia cầm như lợn, bò, gà, vịt', ['Hoạt động trồng lúa', 'Hoạt động trồng rừng', 'Hoạt động làm nón'], ['Trồng trọt', 'Trồng rừng', 'May mặc']),
    ],
    'xh3-b10': [
      ...two('dn-thucong', 'Sản xuất thủ công', 'Làm ra sản phẩm chủ yếu bằng tay với dụng cụ đơn giản', ['Làm ra sản phẩm bằng máy móc hiện đại', 'Trồng cây để lấy quả', 'Nuôi cá để bán'], ['Sản xuất công nghiệp', 'Trồng trọt', 'Chăn nuôi']),
      ...two('dn-congnghiep', 'Sản xuất công nghiệp', 'Làm ra sản phẩm bằng máy móc trong nhà máy', ['Làm ra sản phẩm hoàn toàn bằng tay', 'Trồng lúa ngoài đồng', 'Nuôi gà trong vườn'], ['Sản xuất thủ công', 'Trồng trọt', 'Trồng rừng']),
    ],
    'xh3-b11': [
      ...two('dn-ditich', 'Di tích lịch sử – văn hoá', 'Công trình, địa điểm có giá trị về lịch sử, văn hoá', ['Nơi có nhiều nhà máy', 'Cửa hàng bán đồ lưu niệm', 'Một khu chợ mới'], ['Cảnh quan thiên nhiên', 'Khu công nghiệp', 'Siêu thị']),
      ...two('dn-canhquan', 'Cảnh quan thiên nhiên', 'Nơi có cảnh đẹp do tự nhiên tạo ra như núi, biển, hang động', ['Công trình do vua xây để thờ cúng', 'Bảo tàng trưng bày hiện vật', 'Nhà máy sản xuất'], ['Di tích lịch sử – văn hoá', 'Bảo tàng', 'Đình làng']),
    ],
    'xh3-b13': [
      ...two('dn-recoc', 'Rễ cọc', 'Rễ có một rễ cái to và nhiều rễ con mọc ra từ rễ cái', ['Rễ gồm nhiều rễ con mọc đều nhau', 'Rễ mọc ra từ lá', 'Rễ nằm trên mặt nước'], ['Rễ chùm', 'Thân bò', 'Cuống lá']),
      ...two('dn-rechum', 'Rễ chùm', 'Rễ gồm nhiều rễ con mọc đều nhau, không có rễ cái', ['Rễ có một rễ cái to', 'Rễ mọc trên cành', 'Thân cây bò trên đất'], ['Rễ cọc', 'Thân leo', 'Phiến lá']),
      ...two('dn-thango', 'Thân gỗ', 'Thân cây cứng, chắc như thân mít, thân phượng', ['Thân mềm, dễ gãy như thân rau', 'Thân bò trên mặt đất', 'Thân quấn vào cọc'], ['Thân thảo', 'Thân bò', 'Thân leo']),
      ...two('dn-thanleo', 'Thân leo', 'Thân cây quấn hoặc bám vào cọc, giàn để vươn lên', ['Thân mọc thẳng đứng', 'Thân bò sát mặt đất', 'Thân cứng như gỗ'], ['Thân bò', 'Thân đứng', 'Thân gỗ']),
    ],
    'xh3-b14': [
      ...two('dn-quanghop', 'Quang hợp', 'Quá trình lá cây dùng ánh sáng Mặt Trời, hút khí các-bô-níc và thải khí ô-xi', ['Quá trình rễ hút nước', 'Quá trình hoa tạo quả', 'Quá trình lá hút ô-xi suốt đêm'], ['Hô hấp', 'Thoát hơi nước', 'Nảy mầm']),
      ...two('dn-hohap', 'Hô hấp (ở cây)', 'Quá trình cây hút khí ô-xi, thải khí các-bô-níc diễn ra suốt ngày đêm', ['Quá trình chỉ diễn ra dưới ánh sáng', 'Quá trình thân vận chuyển nước', 'Quá trình rễ bám đất'], ['Quang hợp', 'Thoát hơi nước', 'Ra hoa']),
      ...two('dn-thoathoi', 'Thoát hơi nước', 'Quá trình nước trong lá bay hơi ra ngoài không khí', ['Quá trình rễ hút nước từ đất', 'Quá trình mưa rơi xuống lá', 'Quá trình tưới cây'], ['Quang hợp', 'Hô hấp', 'Hút khoáng']),
    ],
    'xh3-b15': [
      ...two('dn-longvu', 'Lông vũ', 'Lớp lông có cuống, phiến như lông gà, lông vịt, lông chim', ['Lớp lông mềm, ngắn như lông chó, mèo', 'Lớp vảy cứng trên cá', 'Lớp vỏ cứng của cua'], ['Lông mao', 'Vảy', 'Vỏ cứng']),
      ...two('dn-longmao', 'Lông mao', 'Lớp lông mềm, sợi nhỏ như lông chó, mèo, trâu', ['Lớp lông của gà, vịt, chim', 'Lớp vảy của cá', 'Lớp vỏ của ốc'], ['Lông vũ', 'Vảy', 'Mang']),
      ...two('dn-coquandc', 'Cơ quan di chuyển', 'Bộ phận giúp con vật đi lại như chân, cánh, vây', ['Bộ phận giúp con vật thở', 'Bộ phận che phủ cơ thể', 'Bộ phận giúp con vật nhìn'], ['Lớp che phủ', 'Mang', 'Mắt']),
    ],
    'xh3-b16': [
      ...two('dn-hopli', 'Sử dụng hợp lí thực vật, động vật', 'Dùng vừa đủ, tiết kiệm, không lãng phí và không gây hại cho động vật, thực vật', ['Dùng thật nhiều cho thoả thích', 'Săn bắt động vật hoang dã', 'Chặt cây bừa bãi'], ['Lãng phí', 'Khai thác cạn kiệt', 'Săn bắt trái phép']),
      ...two('dn-taiche', 'Tái chế', 'Làm đồ cũ thành đồ dùng mới có ích', ['Vứt đồ cũ vào thùng rác', 'Mua đồ mới thay đồ cũ', 'Đốt đồ cũ'], ['Lãng phí', 'Tiêu dùng', 'Khai thác']),
    ],
    'xh3-b18': [
      ...two('dn-tieuhoa', 'Cơ quan tiêu hoá', 'Cơ quan biến thức ăn thành chất dinh dưỡng nuôi cơ thể và thải chất bã ra ngoài', ['Cơ quan đẩy máu đi khắp cơ thể', 'Cơ quan điều khiển suy nghĩ', 'Cơ quan giúp hít thở'], ['Cơ quan tuần hoàn', 'Cơ quan thần kinh', 'Cơ quan hô hấp']),
      ...two('dn-thucquan', 'Thực quản', 'Ống dẫn thức ăn từ miệng xuống dạ dày', ['Nơi hấp thụ chất dinh dưỡng', 'Nơi tạo thành phân', 'Nơi tiết ra dịch mật'], ['Ruột non', 'Ruột già', 'Gan']),
    ],
    'xh3-b19': [
      ...two('dn-chatxo', 'Chất xơ', 'Chất có nhiều trong rau xanh, hoa quả, giúp tiêu hoá tốt, chống táo bón', ['Chất có nhiều trong nước ngọt có ga', 'Chất có trong rượu bia', 'Chất làm thức ăn bị ôi thiu'], ['Chất béo', 'Chất kích thích', 'Chất bảo quản']),
      ...two('dn-anchin', 'Ăn chín, uống sôi', 'Ăn thức ăn đã nấu chín, uống nước đã đun sôi', ['Ăn đồ sống cho bổ', 'Uống nước lã', 'Ăn quả không cần rửa'], ['Ăn vội vàng', 'Ăn đồ lề đường', 'Ăn quá no']),
      { c: 'dn-anchin', t: 'tf', q: 'Ăn chín, uống sôi giúp phòng các bệnh về tiêu hoá.', a: true, e: 'Đúng.' },
    ],
    'xh3-b20': [
      ...two('dn-tuanhoan', 'Cơ quan tuần hoàn', 'Cơ quan gồm tim và mạch máu, vận chuyển máu đi khắp cơ thể', ['Cơ quan biến đổi thức ăn', 'Cơ quan gồm não và tuỷ sống', 'Cơ quan giúp nhìn và nghe'], ['Cơ quan tiêu hoá', 'Cơ quan thần kinh', 'Cơ quan bài tiết']),
      ...two('dn-mach', 'Mạch đập', 'Nhịp co bóp của tim cảm nhận được ở cổ tay, cổ', ['Tiếng bụng sôi khi đói', 'Hơi thở ra từ mũi', 'Tiếng nói của em'], ['Hơi thở', 'Phản xạ', 'Tiêu hoá']),
    ],
    'xh3-b21': [
      ...two('dn-vuasuc', 'Vận động vừa sức', 'Tập luyện, vui chơi phù hợp với sức khoẻ, không quá mệt', ['Chạy đến khi kiệt sức', 'Ngồi yên cả ngày', 'Thức khuya tập luyện'], ['Vận động quá sức', 'Ngồi lâu', 'Nghỉ ngơi hoàn toàn']),
      { c: 'dn-chatkichthich', t: 'mcq', q: 'Những chất nào được gọi là <b>chất kích thích</b> có hại cho tim mạch?', o: ['Rượu, bia, thuốc lá', 'Sữa, nước lọc', 'Rau xanh, hoa quả', 'Cơm, bánh mì'], e: 'Rượu, bia, thuốc lá là chất kích thích.' },
      { c: 'dn-chatkichthich', t: 'tf', q: 'Nước lọc là một chất kích thích.', a: false, e: 'Sai.' },
    ],
    'xh3-b22': [
      ...two('dn-thankinh', 'Cơ quan thần kinh', 'Cơ quan gồm não, tuỷ sống và dây thần kinh, điều khiển mọi hoạt động của cơ thể', ['Cơ quan gồm tim và mạch máu', 'Cơ quan gồm dạ dày và ruột', 'Cơ quan gồm mũi và phổi'], ['Cơ quan tuần hoàn', 'Cơ quan tiêu hoá', 'Cơ quan hô hấp']),
      ...two('dn-phanxa', 'Phản xạ', 'Phản ứng tự nhiên, rất nhanh của cơ thể như rụt tay khi chạm vật nóng', ['Suy nghĩ kĩ trước khi làm bài', 'Học thuộc bài thơ', 'Lập thời gian biểu'], ['Suy nghĩ', 'Cảm xúc', 'Ghi nhớ']),
    ],
    'xh3-b23': [
      ...two('dn-tgb', 'Thời gian biểu', 'Bảng ghi thời gian và các việc em làm trong ngày', ['Bảng ghi điểm kiểm tra', 'Danh sách đồ chơi', 'Bảng cửu chương'], ['Thời khoá biểu của trường', 'Sổ liên lạc', 'Phiếu bài tập']),
      { c: 'dn-ngudu', t: 'mcq', q: 'Học sinh lớp 3 nên ngủ khoảng bao lâu mỗi đêm để não được nghỉ ngơi?', o: ['Khoảng 9 – 10 giờ', 'Khoảng 3 giờ', 'Không cần ngủ', 'Khoảng 15 giờ'], e: 'Trẻ em cần ngủ đủ khoảng 9 – 10 giờ mỗi đêm.' },
      { c: 'dn-ngudu', t: 'tf', q: 'Ngủ đủ giấc giúp cơ quan thần kinh được nghỉ ngơi.', a: true, e: 'Đúng.' },
    ],
    'xh3-b24': [
      ...two('dn-gaynghien', 'Gây nghiện', 'Làm người dùng khó bỏ, lúc nào cũng thèm dùng tiếp', ['Làm cơ thể khoẻ hơn', 'Giúp ngủ ngon', 'Làm học giỏi hơn'], ['Bổ dưỡng', 'Có lợi', 'An toàn']),
      ...two('dn-nguontt', 'Nguồn thu thập thông tin', 'Nơi em tìm được thông tin như sách báo, ti vi, Internet, người lớn', ['Nơi bán thuốc lá', 'Phòng chơi điện tử', 'Người lạ trên đường'], ['Phiếu học tập', 'Thời gian biểu', 'Bảng điểm']),
    ],
    'xh3-b26': [
      ...two('dn-laban', 'La bàn', 'Dụng cụ có kim màu đỏ luôn chỉ phương Bắc, dùng để xác định phương hướng', ['Dụng cụ đo thời gian', 'Dụng cụ đo nhiệt độ', 'Dụng cụ đo chiều dài'], ['Đồng hồ', 'Nhiệt kế', 'Thước kẻ']),
      ...two('dn-phuongdong', 'Phương Đông', 'Phương Mặt Trời mọc', ['Phương Mặt Trời lặn', 'Phương trước mặt khi tay phải chỉ hướng mọc', 'Phương sau lưng khi tay phải chỉ hướng mọc'], ['Phương Tây', 'Phương Bắc', 'Phương Nam']),
    ],
    'xh3-b27': [
      ...two('dn-diacau', 'Quả địa cầu', 'Mô hình thu nhỏ của Trái Đất', ['Mô hình thu nhỏ của Mặt Trăng', 'Một quả bóng đá', 'Bản đồ thành phố'], ['La bàn', 'Kính lúp', 'Đồng hồ']),
      ...two('dn-xichdao', 'Đường Xích đạo', 'Đường tưởng tượng chia Trái Đất thành bán cầu Bắc và bán cầu Nam', ['Con đường lớn nhất thế giới', 'Một dòng sông dài', 'Ranh giới giữa hai nước'], ['Cực Bắc', 'Cực Nam', 'Kinh tuyến']),
      ...two('dn-bancau', 'Bán cầu Bắc', 'Nửa Trái Đất ở phía bắc đường Xích đạo', ['Nửa Trái Đất ở phía nam Xích đạo', 'Điểm trên cùng của Trái Đất', 'Vùng lạnh nhất'], ['Bán cầu Nam', 'Cực Bắc', 'Đới lạnh']),
    ],
    'xh3-b28': [
      ...two('dn-lucdia', 'Lục địa', 'Phần đất liền rộng lớn trên bề mặt Trái Đất', ['Phần nước mặn rộng lớn', 'Một hòn đảo nhỏ', 'Một con sông'], ['Đại dương', 'Hồ', 'Biển']),
      ...two('dn-daiduong', 'Đại dương', 'Phần nước mặn rộng lớn bao quanh các lục địa', ['Phần đất liền rộng lớn', 'Hồ nước ngọt nhỏ', 'Dòng sông chảy qua làng'], ['Lục địa', 'Đồi', 'Cao nguyên']),
      ...two('dn-caonguyen', 'Cao nguyên', 'Vùng đất tương đối bằng phẳng, cao hơn đồng bằng và có sườn dốc', ['Vùng đất thấp, bằng phẳng', 'Vùng đất cao, đỉnh nhọn', 'Vùng nước rộng'], ['Đồng bằng', 'Núi', 'Biển']),
    ],
    'xh3-b29': [
      ...two('dn-hanhtinh', 'Hành tinh', 'Thiên thể chuyển động quanh Mặt Trời như Trái Đất', ['Thiên thể tự phát ra ánh sáng như Mặt Trời', 'Thiên thể quay quanh Trái Đất', 'Một đám mây'], ['Vệ tinh', 'Ngôi sao', 'Sao chổi']),
      ...two('dn-vetinh', 'Vệ tinh', 'Thiên thể chuyển động quanh một hành tinh, như Mặt Trăng quay quanh Trái Đất', ['Thiên thể ở trung tâm Hệ Mặt Trời', 'Thiên thể tự phát sáng', 'Một hành tinh lớn'], ['Hành tinh', 'Mặt Trời', 'Ngôi sao']),
    ],
  };

  const api = { KN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tnxh');
    if (sub) sub.lessons.forEach((l) => { (KN[l.id] || []).forEach((q) => l.questions.push({ ...q, k: 1 })); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
