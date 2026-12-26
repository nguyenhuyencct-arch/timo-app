/*
 * ĐỀ KIỂM TRA ĐỊNH KÌ — Tự nhiên và Xã hội 3 (Kết nối tri thức).
 * Phạm vi mỗi đề theo phân phối chương trình thường gặp (trường có thể khác, sửa ở `lessons`).
 * Cấu trúc giống data/cong-nghe-3-de.js: trắc nghiệm (app chấm) + tự luận (bố mẹ chấm theo gợi ý `g`).
 */
(function (root) {
  'use strict';
  const FORMAT = { mcq: 20, mcqPoint: 0.5, minutes: 35, fixed: 5 }; // toàn trắc nghiệm, app chấm; câu tự luận (ESSAYS) còn lưu nhưng không đưa vào đề
  const B = (...n) => n.map((x) => 'xh3-b' + x);

  const EXAMS = [
    { id: 'gk1', name: 'Giữa học kì I', lessons: B(1, 2, 3, 5, 6, 7) },
    { id: 'ck1', name: 'Cuối học kì I', lessons: B(1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14) },
    { id: 'gk2', name: 'Giữa học kì II', lessons: B(15, 16, 18, 19, 20, 21) },
    { id: 'ck2', name: 'Cuối học kì II', lessons: B(15, 16, 18, 19, 20, 21, 22, 23, 24, 26, 27, 28, 29) },
  ];

  const ESSAYS = {
    'xh3-b1': [
      { q: 'Em gọi anh trai của bố, em gái của mẹ và con của chú là gì?', g: 'Anh trai của bố: bác (0,25 điểm). Em gái của mẹ: dì (0,25 điểm). Con của chú: anh, chị hoặc em họ (0,5 điểm).' },
      { q: 'Kể 2 ngày kỉ niệm của gia đình em. Những ngày đó có ý nghĩa gì?', g: 'Ví dụ: sinh nhật, ngày cưới của bố mẹ, ngày giỗ (0,5 điểm). Giúp mọi người gắn bó, yêu thương nhau hơn (0,5 điểm).' },
    ],
    'xh3-b2': [
      { q: 'Nêu 2 nguyên nhân có thể gây cháy nhà.', g: 'Ví dụ: chập điện, cắm nhiều đồ vào một ổ điện, vừa sạc vừa dùng điện thoại, nghịch diêm, để xăng gần bếp. <br><i>Mỗi ý đúng: 0,5 điểm.</i>' },
      { q: 'Khi phát hiện cháy trong nhà, em sẽ làm gì?', g: 'Bình tĩnh, kêu cứu, báo người lớn, gọi 114 (0,5 điểm). Che mũi miệng bằng khăn ướt, cúi thấp, thoát bằng cầu thang bộ, không dùng thang máy, không tự dập lửa (0,5 điểm).' },
    ],
    'xh3-b3': [
      { q: 'Kể 3 việc em có thể làm để giữ vệ sinh xung quanh nhà.', g: 'Ví dụ: quét sân, nhặt rác bỏ vào thùng, đổ nước đọng, tưới cây, sắp xếp đồ gọn gàng. <br><i>Đúng 3 việc: 1 điểm.</i>' },
      { q: 'Vì sao phải đổ nước đọng trong chum, lốp xe cũ quanh nhà?', g: 'Nước đọng là nơi muỗi đẻ trứng (0,5 điểm). Đổ đi để phòng bệnh do muỗi truyền như sốt xuất huyết (0,5 điểm).' },
    ],
    'xh3-b5': [
      { q: 'Kể tên 2 hoạt động kết nối với cộng đồng mà trường em đã tổ chức. Nêu ý nghĩa của một hoạt động.', g: 'Ví dụ: ủng hộ vùng lũ, đổi rác lấy cây, ngày hội an toàn giao thông (0,5 điểm). Nêu đúng ý nghĩa (0,5 điểm).' },
    ],
    'xh3-b6': [
      { q: 'Truyền thống nhà trường gồm những nội dung nào? Em làm gì để phát huy truyền thống đó?', g: 'Năm thành lập, thành tích dạy và học, tấm gương tiêu biểu… (0,5 điểm). Chăm ngoan, học tốt, giữ gìn trường lớp (0,5 điểm).' },
    ],
    'xh3-b7': [
      { q: 'Kể 2 chỗ không an toàn ở trường. Khi phát hiện, em sẽ làm gì?', g: 'Ví dụ: dưới tán cây có cành khô, bờ tường cũ, lan can lung lay (0,5 điểm). Báo ngay thầy cô, nhắc các bạn không chơi ở đó (0,5 điểm).' },
      { q: 'Nêu 2 việc em làm để giữ vệ sinh trường học.', g: 'Ví dụ: bỏ rác vào thùng, giữ sạch nhà vệ sinh, không vẽ bậy lên bàn, tham gia làm vệ sinh lớp. <br><i>Mỗi ý: 0,5 điểm.</i>' },
    ],
    'xh3-b9': [
      { q: 'Kể tên các hoạt động sản xuất nông nghiệp. Mỗi hoạt động cho một sản phẩm.', g: 'Trồng trọt (lúa), chăn nuôi (trứng, sữa), trồng rừng (gỗ), nuôi trồng thuỷ sản (tôm, cá). <br><i>Đúng mỗi hoạt động kèm sản phẩm: 0,25 điểm.</i>' },
      { q: 'Nêu 2 ích lợi của hoạt động sản xuất nông nghiệp.', g: 'Cung cấp lương thực, thực phẩm; cung cấp nguyên liệu; xuất khẩu; làm cảnh. <br><i>Mỗi ý: 0,5 điểm.</i>' },
    ],
    'xh3-b10': [
      { q: 'Sản xuất thủ công khác sản xuất công nghiệp ở điểm nào? Cho mỗi loại một ví dụ.', g: 'Thủ công làm chủ yếu bằng tay, công nghiệp làm bằng máy móc (0,5 điểm). Ví dụ: đan nón lá / may mặc trong nhà máy (0,5 điểm).' },
    ],
    'xh3-b11': [
      { q: 'Kể tên 1 di tích lịch sử – văn hoá và 1 cảnh quan thiên nhiên của nước ta.', g: 'Di tích: Văn Miếu – Quốc Tử Giám, Chùa Một Cột… (0,5 điểm). Cảnh quan: Vịnh Hạ Long, Phong Nha – Kẻ Bàng… (0,5 điểm).' },
      { q: 'Khi đi tham quan di tích, em nên làm gì và không nên làm gì?', g: 'Nên: ăn mặc lịch sự, giữ trật tự, bỏ rác đúng nơi (0,5 điểm). Không nên: leo trèo, viết vẽ bậy, sờ vào hiện vật (0,5 điểm).' },
    ],
    'xh3-b13': [
      { q: 'Rễ cọc khác rễ chùm như thế nào? Mỗi loại kể tên một cây.', g: 'Rễ cọc có một rễ cái to và nhiều rễ con; rễ chùm có nhiều rễ con mọc đều (0,5 điểm). Ví dụ: bưởi, rau dền / lúa, hành (0,5 điểm).' },
      { q: 'Kể tên 3 loại thân cây theo cách mọc, mỗi loại một ví dụ.', g: 'Thân đứng (lúa, mít), thân leo (mướp, mồng tơi), thân bò (dưa hấu, rau má). <br><i>Mỗi loại kèm ví dụ: khoảng 0,33 điểm; đúng cả 3: 1 điểm.</i>' },
    ],
    'xh3-b14': [
      { q: 'Nêu chức năng của rễ và thân cây.', g: 'Rễ: hút nước, chất khoáng, giữ cây đứng vững (0,5 điểm). Thân: vận chuyển nước, chất dinh dưỡng, nâng đỡ cây (0,5 điểm).' },
      { q: 'Lá cây có những chức năng nào? Khi quang hợp, lá hút khí gì và thải khí gì?', g: 'Quang hợp, hô hấp, thoát hơi nước (0,5 điểm). Quang hợp: hút khí các-bô-níc, thải khí ô-xi (0,5 điểm).' },
    ],
    'xh3-b15': [
      { q: 'Phân loại các con vật sau theo lớp che phủ: chó, gà, cá, cua, chim, trâu.', g: 'Lông mao: chó, trâu. Lông vũ: gà, chim. Vảy: cá. Vỏ cứng: cua. <br><i>Đúng mỗi nhóm: 0,25 điểm.</i>' },
      { q: 'Con cá, con chim, con chó di chuyển nhờ bộ phận nào?', g: 'Cá: vây và đuôi (0,25 điểm). Chim: cánh (0,25 điểm). Chó: chân (0,25 điểm). Trình bày đúng, đủ (0,25 điểm).' },
    ],
    'xh3-b16': [
      { q: 'Nêu 2 việc em làm để sử dụng thực vật và động vật hợp lí.', g: 'Ví dụ: ăn hết thức ăn đã lấy, bảo quản đồ ăn thừa, tiết kiệm giấy, tái chế đồ cũ, không ăn thịt động vật hoang dã. <br><i>Mỗi ý: 0,5 điểm.</i>' },
      { q: 'Bạn rủ em đi ăn món thịt thú rừng. Em sẽ ứng xử thế nào? Vì sao?', g: 'Không đồng ý, khuyên bạn không ăn (0,5 điểm). Vì cần bảo vệ động vật hoang dã, ăn thịt thú rừng là tiếp tay cho săn bắt trái phép (0,5 điểm).' },
    ],
    'xh3-b18': [
      { q: 'Kể tên các bộ phận của ống tiêu hoá theo đường đi của thức ăn.', g: 'Miệng → thực quản → dạ dày → ruột non → ruột già → hậu môn. <br><i>Đúng thứ tự: 1 điểm; sai một vị trí trừ 0,25 điểm.</i>' },
      { q: 'Chất dinh dưỡng được hấp thụ ở đâu? Chất bã được thải ra ngoài qua đâu?', g: 'Ruột non hấp thụ chất dinh dưỡng vào máu (0,5 điểm). Chất bã thải ra qua hậu môn (0,5 điểm).' },
    ],
    'xh3-b19': [
      { q: 'Nêu 2 việc nên làm và 2 việc cần tránh để bảo vệ cơ quan tiêu hoá.', g: 'Nên: ăn chín uống sôi, rửa tay trước khi ăn, ăn chậm nhai kĩ (0,5 điểm). Tránh: chạy nhảy sau khi ăn, vừa ăn vừa đùa, ăn đồ bẩn (0,5 điểm).' },
    ],
    'xh3-b20': [
      { q: 'Cơ quan tuần hoàn gồm những bộ phận nào? Nêu chức năng của tim.', g: 'Tim và các mạch máu: động mạch, tĩnh mạch, mao mạch (0,5 điểm). Tim co bóp, đẩy máu đi khắp cơ thể (0,5 điểm).' },
      { q: 'Động mạch và tĩnh mạch khác nhau thế nào?', g: 'Động mạch đưa máu từ tim đến các cơ quan (0,5 điểm). Tĩnh mạch đưa máu từ các cơ quan về tim (0,5 điểm).' },
    ],
    'xh3-b21': [
      { q: 'Nêu 2 việc nên làm và 2 việc nên tránh để bảo vệ cơ quan tuần hoàn.', g: 'Nên: tập thể dục vừa sức, ngủ đủ, ăn uống đủ chất, sống vui vẻ (0,5 điểm). Tránh: vận động quá sức, mặc đồ quá chật, ăn mặn, dùng rượu bia (0,5 điểm).' },
    ],
    'xh3-b22': [
      { q: 'Cơ quan thần kinh gồm những bộ phận nào? Não và tuỷ sống nằm ở đâu?', g: 'Não, tuỷ sống, dây thần kinh (0,5 điểm). Não trong hộp sọ, tuỷ sống trong cột sống (0,5 điểm).' },
      { q: 'Khi chạm tay vào cốc nước nóng, em phản ứng thế nào? Bộ phận nào điều khiển phản ứng đó?', g: 'Rụt tay lại ngay (0,5 điểm). Tuỷ sống điều khiển (0,5 điểm).' },
    ],
    'xh3-b23': [
      { q: 'Nêu 2 việc có lợi và 2 việc có hại cho cơ quan thần kinh.', g: 'Có lợi: ngủ đủ giấc, vui chơi điều độ, sống vui vẻ (0,5 điểm). Có hại: thức khuya, chơi điện tử nhiều, va đập vào đầu, căng thẳng (0,5 điểm).' },
    ],
    'xh3-b24': [
      { q: 'Kể tên 2 chất có hại cho sức khoẻ. Em làm gì nếu có người mời em dùng thử?', g: 'Thuốc lá, rượu bia, ma tuý (0,5 điểm). Từ chối dứt khoát và báo bố mẹ, thầy cô (0,5 điểm).' },
    ],
    'xh3-b26': [
      { q: 'Mặt Trời mọc và lặn ở phương nào? Dang tay để tay phải chỉ phương Mặt Trời mọc thì trước mặt và sau lưng em là phương nào?', g: 'Mọc ở phương Đông, lặn ở phương Tây (0,5 điểm). Trước mặt là Bắc, sau lưng là Nam (0,5 điểm).' },
      { q: 'Nêu các bước xác định phương bằng la bàn.', g: 'Đặt la bàn nằm ngang, chờ kim dừng (0,25 điểm) → xoay chữ B trùng đầu đỏ của kim (0,5 điểm) → xác định các phương còn lại (0,25 điểm).' },
    ],
    'xh3-b27': [
      { q: 'Trái Đất có hình dạng gì? Kể tên các đới khí hậu. Việt Nam nằm ở đới nào?', g: 'Hình cầu (0,25 điểm). Đới nóng, đới ôn hoà, đới lạnh (0,5 điểm). Việt Nam ở đới nóng (0,25 điểm).' },
      { q: 'Nêu đặc điểm khí hậu của đới nóng và đới lạnh.', g: 'Đới nóng: nóng quanh năm (0,5 điểm). Đới lạnh: lạnh quanh năm, nhiều băng tuyết (0,5 điểm).' },
    ],
    'xh3-b28': [
      { q: 'Kể tên các châu lục và đại dương trên Trái Đất. Việt Nam ở châu lục nào?', g: '6 châu lục: Á, Âu, Phi, Mĩ, Đại Dương, Nam Cực (0,5 điểm). 4 đại dương: Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương (0,25 điểm). Việt Nam ở châu Á (0,25 điểm).' },
      { q: 'So sánh núi và đồi.', g: 'Núi: cao, đỉnh nhọn, sườn dốc (0,5 điểm). Đồi: thấp, đỉnh tương đối tròn, sườn thoải (0,5 điểm).' },
    ],
    'xh3-b29': [
      { q: 'Trái Đất là hành tinh thứ mấy tính từ Mặt Trời? Trái Đất chuyển động như thế nào?', g: 'Thứ 3 (0,25 điểm). Tự quay quanh mình nó và chuyển động quanh Mặt Trời (0,5 điểm), theo chiều từ tây sang đông (0,25 điểm).' },
      { q: 'Vì sao trên Trái Đất có ngày và đêm?', g: 'Trái Đất hình cầu nên Mặt Trời chỉ chiếu sáng một nửa: nửa sáng là ngày, nửa tối là đêm (0,5 điểm). Trái Đất tự quay nên ngày đêm kế tiếp nhau (0,5 điểm).' },
    ],
  };

  const api = { FORMAT, EXAMS, ESSAYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tnxh');
    if (sub) { sub.exams = EXAMS; sub.examFormat = FORMAT; sub.lessons.forEach((l) => { l.essays = ESSAYS[l.id] || []; }); }
  }
})(typeof window !== 'undefined' ? window : globalThis);
