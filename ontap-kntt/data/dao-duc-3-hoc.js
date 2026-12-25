/*
 * Phần HỌC BÀI của Đạo đức 3 (Kết nối tri thức): mỗi bài chia theo các mục như trong sách
 * (Khám phá – Luyện tập – Vận dụng). Cấu trúc giống data/tnxh-3-hoc.js.
 */
(function (root) {
  'use strict';
  const pairs = (rows) => `<div class="pairs">${rows.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
  const steps = (rows) => `<ol class="steps">${rows.map((r) => `<li>${r}</li>`).join('')}</ol>`;
  const list = (cls, rows) => `<ul class="${cls}">${rows.map((r) => `<li>${r}</li>`).join('')}</ul>`;

  const LEARN = {
    'dd3-b1': [
      { t: 'Quốc hiệu, Quốc kì, Quốc ca', ask: 'cc-quocki', fig: 'quocki',
        html: `${pairs([['🇻🇳 Quốc hiệu', 'Cộng hoà xã hội chủ nghĩa Việt Nam'], ['🚩 Quốc kì', 'Lá cờ <b>đỏ</b>, ở giữa có <b>ngôi sao vàng năm cánh</b>'], ['🎵 Quốc ca', 'Bài <b>"Tiến quân ca"</b> của nhạc sĩ <b>Văn Cao</b>']])}` },
      { t: 'Những việc cần làm khi chào cờ, hát Quốc ca', ask: 'cc-tuthe',
        html: `${steps(['Chỉnh trang phục <b>gọn gàng, ngay ngắn</b>; xếp hàng thẳng, không chen lấn.', 'Đứng <b>nghiêm trang</b>, mắt hướng về Quốc kì.', 'Hát Quốc ca <b>to, rõ ràng</b>, đúng lời.'])}
          ${list('dont', ['Cười đùa, nói chuyện, khoác vai nhau.', 'Cãi nhau, xô đẩy trong hàng.', 'Trốn không ra chào cờ.'])}` },
      { t: 'Vì sao phải nghiêm trang?', ask: 'cc-ynghia',
        html: `<p>Nghiêm trang khi chào cờ và hát Quốc ca là thể hiện <b>tình yêu Tổ quốc</b>, <b>niềm tự hào dân tộc</b> và lòng biết ơn các thế hệ cha ông đã chiến đấu bảo vệ đất nước.</p>
          <p class="tip">Thấy bạn chưa nghiêm túc khi chào cờ, em hãy nhẹ nhàng nhắc nhở bạn.</p>` },
    ],
    'dd3-b2': [
      { t: 'Vẻ đẹp của đất nước Việt Nam', ask: 'th-canhdep',
        html: `${pairs([['🏞️ Thiên nhiên', 'Vịnh Hạ Long, Phong Nha – Kẻ Bàng, ruộng bậc thang, đảo Phú Quốc, Đà Lạt…'], ['🎎 Văn hoá', 'Áo dài, Tết cổ truyền, hát quan họ, múa rối nước, các lễ hội truyền thống…']])}` },
      { t: 'Vẻ đẹp của con người Việt Nam', ask: 'th-connguoi',
        html: `${list('pts', ['<b>Yêu nước</b>, đoàn kết chống giặc ngoại xâm.', '<b>Cần cù, sáng tạo</b> trong lao động.', '<b>Nhân ái</b>, giúp đỡ nhau.', '<b>Hiếu học</b>, <b>tôn sư trọng đạo</b> (kính trọng thầy cô).', '<b>Uống nước nhớ nguồn</b>: biết ơn người đi trước.'])}` },
      { t: 'Đất nước ngày càng phát triển', ask: 'th-phattrien',
        html: `${pairs([['Trước kia', 'Đèn dầu, lớp học nhà tranh vách đất, đi phà qua sông'], ['Ngày nay', 'Điện sáng khắp nơi, trường học khang trang, cầu đường hiện đại, nhà cao tầng']])}` },
      { t: 'Thể hiện tình yêu Tổ quốc', ask: 'th-viec',
        html: `${list('do', ['Chăm chỉ học tập, rèn luyện.', 'Bảo vệ thiên nhiên, giữ gìn môi trường.', 'Tìm hiểu lịch sử dựng nước và giữ nước.', 'Biết ơn những người có công với đất nước.', 'Giữ gìn tài sản công cộng, di tích.'])}
          <p class="warn">Chỉ yêu gia đình mình là chưa đủ — cần yêu thầy cô, bạn bè, quê hương và Tổ quốc.</p>` },
    ],
    'dd3-b3': [
      { t: 'Biểu hiện quan tâm hàng xóm', ask: 'hx-bieuhien',
        html: `${list('do', ['Lễ phép chào hỏi; đưa, nhận đồ bằng hai tay.', 'Hỏi thăm khi hàng xóm ốm đau, gặp chuyện buồn.', 'Giúp đỡ việc vừa sức: xách đồ, trông em, tưới cây…', 'Sang chúc Tết, chia sẻ quà bánh.'])}
          ${list('dont', ['Vứt rác sang nhà hàng xóm.', 'Làm ồn khi người khác nghỉ ngơi.', 'Cười cợt khi người khác bị ngã, gặp nạn.'])}` },
      { t: 'Vì sao phải quan tâm hàng xóm?', ask: 'hx-visao',
        html: `<p>Hàng xóm là những người sống <b>gần gũi, gắn bó</b> với gia đình mình. Khi có việc gấp, khó khăn, hàng xóm thường là người giúp đỡ mình đầu tiên.</p>
          <p class="tip">"<b>Hàng xóm tắt lửa tối đèn có nhau.</b>"</p>
          <p>Truyện <i>Hàng xóm của cô chồn</i>: chồn mẹ ốm, sẻ, voi, sóc, chuột túi đến giúp — chồn mẹ cảm động và thấy khoẻ hơn.</p>` },
      { t: 'Xử lí tình huống', ask: 'hx-tinhhuong',
        html: `${pairs([['Bác hàng xóm ốm, các bạn chơi ồn', 'Khuyên các bạn ra chỗ khác chơi để bác nghỉ ngơi.'], ['Bác bận, nhờ trông em bé', 'Xin phép bố mẹ rồi giúp bác trông em.'], ['Em nhỏ hàng xóm bị ngã', 'Đỡ em dậy, hỏi han, đưa em về nhà.']])}` },
    ],
    'dd3-b4': [
      { t: 'Biểu hiện của ham học hỏi', ask: 'hh-bieuhien',
        html: `${list('do', ['Chú ý nghe giảng, <b>mạnh dạn đặt câu hỏi</b> khi chưa hiểu.', '<b>Ham đọc sách</b>, tìm hiểu thế giới xung quanh.', 'Thích làm việc nhóm, học hỏi từ bạn bè.', 'Quan sát, tìm tòi những điều mới lạ.'])}
          ${list('dont', ['Ngại hỏi vì sợ bạn cười.', 'Chưa làm đã sợ sai, bỏ cuộc.', 'Lười đọc sách, chép bài của bạn.'])}` },
      { t: 'Tấm gương Nguyễn Hiền', ask: 'hh-nguyenhien',
        html: `<p>Nguyễn Hiền nhà nghèo phải nghỉ học. Cậu đi chăn trâu, đứng ngoài lớp <b>nghe giảng nhờ</b>, tối mượn vở bạn về học, làm bài vào <b>lá chuối khô</b> nhờ thầy chấm.</p>
          <p>Nhờ ham học, cậu đỗ <b>Trạng nguyên năm 13 tuổi</b> — Trạng nguyên trẻ nhất nước ta.</p>` },
      { t: 'Lợi ích của ham học hỏi', ask: 'hh-loiich',
        html: `<p>Ham học hỏi giúp em <b>mở mang hiểu biết</b>, học tập <b>tiến bộ</b>, tự tin hơn.</p>
          ${list('pts', ['"Không biết thì phải hỏi, muốn giỏi phải học."', '"Học thầy không tày học bạn" — bạn bè cũng giúp mình tiến bộ.'])}` },
      { t: 'Em sẽ làm gì?', ask: 'hh-tinhhuong',
        html: `${pairs([['Chưa hiểu bài mà hết giờ', 'Gặp cô sau giờ học để hỏi.'], ['Muốn biết thêm bài toán hay', 'Mượn sách ở thư viện, hỏi thầy cô, bạn bè.']])}` },
    ],
    'dd3-b5': [
      { t: 'Biểu hiện của giữ lời hứa', ask: 'lh-bieuhien',
        html: `${list('do', ['Đến <b>đúng hẹn</b>.', 'Hoàn thành việc được giao <b>đúng thời hạn</b>.', 'Trả lại đồ mượn đúng hẹn, giữ gìn cẩn thận.', 'Làm đúng điều đã hứa với bố mẹ, thầy cô.'])}
          <p>Truyện cậu bé gác kho đạn: đã hứa gác đến khi có người thay, trời tối cậu vẫn đứng gác.</p>` },
      { t: 'Vì sao phải giữ lời hứa?', ask: 'lh-visao',
        html: `${pairs([['Người giữ lời hứa (như Ly)', 'Được mọi người <b>tin tưởng, quý mến</b>.'], ['Người hay thất hứa (như Huy)', 'Dần dần <b>không ai tin</b> nữa.']])}
          <p class="warn">Hứa với em nhỏ cũng phải giữ lời.</p>` },
      { t: 'Làm thế nào để giữ lời hứa?', ask: 'lh-cach',
        html: `${list('do', ['<b>Chỉ hứa</b> những điều mình chắc chắn làm được.', 'Cố gắng thực hiện điều đã hứa.'])}
          ${list('dont', ['Hứa xuông, hứa rồi để đấy.', 'Hứa chỉ để làm vui lòng người khác.'])}
          <p class="tip">Khi không thể thực hiện lời hứa: <b>giải thích lí do và xin lỗi</b> người mình đã hứa.</p>` },
      { t: 'Xử lí tình huống', ask: 'lh-tinhhuong',
        html: `${pairs([['Hẹn đi chơi nhưng bị ốm', 'Gọi điện báo cho bạn, giải thích và xin lỗi.'], ['Đã hứa không ăn kẹo buổi tối', 'Tự nhắc mình, cất hộp kẹo đi.']])}` },
    ],
    'dd3-b6': [
      { t: 'Biểu hiện tích cực hoàn thành nhiệm vụ', ask: 'nv-bieuhien',
        html: `${list('do', ['<b>Xung phong</b> nhận nhiệm vụ.', '<b>Chủ động</b> lập kế hoạch, phân công.', 'Nhiệt tình, sáng tạo, làm xong <b>đúng hạn</b>.'])}
          ${list('dont', ['Đùn đẩy việc cho người khác.', 'Làm qua loa cho xong.', 'Chỉ làm việc mình thích.'])}` },
      { t: 'Vì sao phải tích cực?', ask: 'nv-loiich',
        html: `${pairs([['Tích cực (như bạn Hân)', 'Mạnh dạn, <b>tự tin</b>, học tập <b>tiến bộ</b>, được tin tưởng.'], ['Không tích cực', 'Rụt rè, bỏ lỡ cơ hội rèn luyện, ảnh hưởng đến tập thể.']])}` },
      { t: 'Các bước hoàn thành tốt nhiệm vụ', ask: 'nv-buoc',
        html: `${steps(['<b>Xác định nhiệm vụ</b>: mình cần làm việc gì?', '<b>Lập kế hoạch</b>: liệt kê việc cần làm, cách làm, thời gian.', '<b>Thực hiện</b> công việc theo kế hoạch.', '<b>Đánh giá kết quả</b>: làm tốt chưa, cần rút kinh nghiệm gì?'])}
          <p class="tip">Ví dụ dọn nhà: quét nhà → lau nhà → rửa cốc chén, làm trong 20 phút, cuối cùng tự kiểm tra lại.</p>` },
      { t: 'Xử lí tình huống', ask: 'nv-tinhhuong',
        html: `${pairs([['Đến lượt trực nhật mà muốn đi chơi', 'Trực nhật xong rồi mới đi chơi.'], ['Bạn trong nhóm không làm phần việc', 'Nhắc nhở, động viên bạn cùng làm.']])}` },
    ],
    'dd3-b7': [
      { t: 'Điểm mạnh và điểm yếu', ask: 'kp-diem',
        html: `${pairs([['💪 Điểm mạnh', 'Tốt bụng, cẩn thận, hài hước, trung thực, hát hay, vẽ đẹp…'], ['🌱 Điểm yếu', 'Nhút nhát, cẩu thả, sợ nước, hay cáu…']])}
          <p class="tip">Ai cũng có điểm mạnh và điểm yếu.</p>` },
      { t: 'Khắc phục điểm yếu', ask: 'kp-khacphuc',
        html: `${pairs([['Nhút nhát', 'Mạnh dạn phát biểu, tham gia hoạt động tập thể.'], ['Sợ nước', 'Đi học bơi.'], ['Cẩu thả', 'Làm chậm lại, kiểm tra kĩ bài.']])}` },
      { t: 'Vì sao cần biết mình?', ask: 'kp-visao',
        html: `<p>Biết điểm mạnh để <b>phát huy</b>, biết điểm yếu để <b>khắc phục</b> — nhờ đó em tự tin và tiến bộ.</p>
          <p>Bạn Hà múa đẹp nhưng không nhận ra nên từ chối múa văn nghệ — Hà chưa biết điểm mạnh của mình.</p>` },
      { t: 'Cách khám phá bản thân', ask: 'kp-cach',
        html: `${list('do', ['Tự suy ngẫm, <b>viết ra</b> điểm mạnh, điểm yếu.', '<b>Hỏi ý kiến</b> bố mẹ, thầy cô, bạn bè và lắng nghe.', 'Tham gia nhiều hoạt động ở trường, lớp.', 'Tự đánh giá kết quả học tập, rèn luyện.', 'Lập kế hoạch phát huy điểm mạnh, khắc phục điểm yếu.'])}
          <p class="warn">Không chỉ nghe một người — hãy lắng nghe nhiều người để nhìn mình đúng hơn.</p>` },
    ],
    'dd3-b8': [
      { t: 'Biểu hiện bất hoà', ask: 'bh-bieuhien',
        html: `${list('dont', ['Tranh cãi, tranh giành đồ vật.', 'Tẩy chay, không chơi với bạn.', 'Áp đặt ý kiến, luôn cho mình đúng.', 'Nói xấu sau lưng, đổ lỗi cho nhau.'])}` },
      { t: 'Vì sao cần xử lí bất hoà?', ask: 'bh-loiich',
        html: `${pairs([['Không xử lí', 'Xung đột, cãi vã, tình bạn rạn nứt.'], ['Xử lí tốt', 'Thoải mái, được bạn quý, tình bạn đẹp hơn, biết lắng nghe.']])}` },
      { t: 'Cách xử lí bất hoà', ask: 'bh-cach',
        html: `${steps(['<b>Bình tĩnh</b>.', '<b>Tìm hiểu nguyên nhân</b> gây bất hoà.', '<b>Nói chuyện</b> với bạn, lắng nghe, không cắt lời.', 'Nếu mình có lỗi: <b>thành thật xin lỗi</b> (làm hỏng đồ thì đền).', 'Bắt tay, <b>vui vẻ làm hoà</b>.'])}
          ${list('dont', ['Im lặng giận dỗi.', 'Nói xấu bạn.', 'Quát tháo, đánh nhau.'])}` },
      { t: 'Giúp bạn bè làm hoà', ask: 'bh-giup',
        html: `<p>Thấy hai bạn cãi nhau, bạn Tuấn đã <b>lắng nghe</b> và giúp các bạn nhận ra đúng sai — hai bạn xin lỗi nhau.</p>
          <p class="tip">Không tự xử lí được thì nhờ <b>thầy cô</b> hoặc bạn bè giúp đỡ.</p>` },
    ],
    'dd3-b9': [
      { t: 'Quy tắc đi bộ an toàn', ask: 'db-quytac', explore: 'street',
        html: `${list('do', ['Đi trên <b>vỉa hè</b>; nơi không có vỉa hè thì đi sát <b>lề đường bên phải</b>.', 'Sang đường ở <b>vạch kẻ đường cho người đi bộ</b>, theo đèn tín hiệu.', 'Dùng <b>cầu vượt</b>, <b>hầm đi bộ</b> nếu có.', 'Quan sát kĩ; trẻ em sang đường <b>cùng người lớn</b>.'])}` },
      { t: 'Những hành vi nguy hiểm', ask: 'db-nguyhiem',
        html: `${list('dont', ['Chơi đùa, thả diều dưới lòng đường.', 'Đi dàn hàng ngang.', 'Trèo qua dải phân cách.', 'Chơi gần đường tàu hoả, chui qua rào chắn.', 'Sang đường không quan sát.'])}` },
      { t: 'Vì sao phải đi bộ an toàn?', ask: 'db-visao',
        html: `<p>Tuân thủ quy tắc khi đi bộ để <b>bảo đảm an toàn tính mạng</b> cho mình và mọi người.</p>` },
      { t: 'Em sẽ làm gì?', ask: 'db-tinhhuong',
        html: `${pairs([['Đường đông, không có người lớn', 'Nhờ người lớn giúp sang đường.'], ['Bạn rủ đi dàn hàng ngang', 'Từ chối, khuyên bạn đi sát lề.']])}` },
    ],
    'dd3-b10': [
      { t: 'Đèn tín hiệu giao thông', ask: 'pt-den', explore: 'light',
        html: `${pairs([['🔴 Đèn đỏ', 'Dừng lại'], ['🟡 Đèn vàng', 'Chuẩn bị dừng, đi chậm'], ['🟢 Đèn xanh', 'Được đi']])}` },
      { t: 'Quy tắc khi đi các phương tiện', ask: 'pt-quytac',
        html: `${pairs([['🏍️ Xe máy, xe đạp điện', 'Đội <b>mũ bảo hiểm</b>, cài quai, ngồi ngay ngắn.'], ['🚗 Ô tô', 'Thắt <b>dây an toàn</b>; không thò đầu, tay ra ngoài.'], ['⛴️ Thuyền, phà', 'Mặc <b>áo phao</b>, ngồi yên.'], ['✈️ Máy bay', 'Nghe tiếp viên hướng dẫn, thắt dây an toàn.'], ['🚌 Tàu, xe buýt', 'Xếp hàng, không chen lấn khi lên xuống.']])}` },
      { t: 'Khi đi xe đạp', ask: 'pt-xedap',
        html: `${list('do', ['Đi bên phải đường, đúng phần đường.', 'Quan sát, giơ tay xin đường khi rẽ.'])}
          ${list('dont', ['Buông hai tay, đánh võng.', 'Đi hàng ba, hàng bốn.', 'Đạp xe vụt qua đầu ô tô.'])}` },
      { t: 'Hậu quả của vi phạm', ask: 'pt-hauqua',
        html: `${list('pts', ['Vượt đèn đỏ, không đội mũ bảo hiểm → dễ gây tai nạn, chấn thương đầu.', 'Thò người ra cửa ô tô → bị xe khác va phải.', 'Không mặc áo phao → đuối nước khi rơi xuống sông.'])}
          <p class="tip">Tuân thủ quy tắc để <b>an toàn cho mình và người xung quanh</b>.</p>` },
    ],
  };

  const api = { LEARN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'daoduc');
    if (sub) sub.lessons.forEach((l) => { l.learn = LEARN[l.id] || []; });
  }
})(typeof window !== 'undefined' ? window : globalThis);
