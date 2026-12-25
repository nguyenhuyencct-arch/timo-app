/*
 * Câu hỏi trắc nghiệm về ĐỊNH NGHĨA, KHÁI NIỆM — Đạo đức 3 (Kết nối tri thức).
 * Mỗi khái niệm hỏi theo 2 chiều: "X là gì?" và "Định nghĩa này là của khái niệm nào?".
 * Câu hỏi được gắn k: 1 và gộp vào ngân hàng câu hỏi của từng bài.
 */
(function (root) {
  'use strict';
  const two = (c, name, def, badDefs, badNames) => [
    { c, t: 'mcq', q: `<b>${name}</b> là gì?`, o: [def].concat(badDefs), e: `${name}: ${def.charAt(0).toLowerCase() + def.slice(1)}.` },
    { c, t: 'mcq', q: `"${def}" là gì?`, o: [name].concat(badNames), e: `Đó là ${name.charAt(0).toLowerCase() + name.slice(1)}.` },
  ];

  const KN = {
    'dd3-b1': [
      ...two('dn-quochieu', 'Quốc hiệu', 'Tên chính thức của một nước', ['Lá cờ của một nước', 'Bài hát của một nước', 'Thủ đô của một nước'], ['Quốc kì', 'Quốc ca', 'Thủ đô']),
      ...two('dn-quocki', 'Quốc kì', 'Lá cờ tượng trưng cho một nước', ['Bài hát chính thức của một nước', 'Tên gọi của một nước', 'Bản đồ của một nước'], ['Quốc ca', 'Quốc hiệu', 'Quốc huy']),
      ...two('dn-quocca', 'Quốc ca', 'Bài hát chính thức của một nước, hát trong lễ chào cờ', ['Lá cờ của một nước', 'Tên của một nước', 'Bài hát ru em bé'], ['Quốc kì', 'Quốc hiệu', 'Đồng dao']),
    ],
    'dd3-b2': [
      ...two('dn-toquoc', 'Tổ quốc', 'Đất nước nơi mình sinh ra và lớn lên, gắn bó như ngôi nhà chung', ['Ngôi nhà riêng của gia đình', 'Trường học của em', 'Một nước ở xa'], ['Gia đình', 'Trường học', 'Hàng xóm']),
      ...two('dn-tuhao', 'Tự hào', 'Hãnh diện, vui sướng vì điều tốt đẹp mình có hoặc thuộc về mình', ['Buồn bã vì làm sai', 'Sợ hãi khi gặp người lạ', 'Ghen tị với người khác'], ['Xấu hổ', 'Lo lắng', 'Ghen tị']),
    ],
    'dd3-b3': [
      ...two('dn-hangxom', 'Hàng xóm láng giềng', 'Những người sống gần nhà mình', ['Những người họ hàng bên nội', 'Các bạn cùng lớp', 'Những người bán hàng'], ['Họ hàng', 'Bạn cùng lớp', 'Thầy cô']),
      ...two('dn-quantam', 'Quan tâm', 'Để ý, chăm lo, hỏi han, giúp đỡ người khác', ['Làm ngơ, không để ý', 'Trêu chọc người khác', 'Chỉ lo cho bản thân'], ['Thờ ơ', 'Ích kỉ', 'Vô tâm']),
    ],
    'dd3-b4': [
      ...two('dn-hamhoc', 'Ham học hỏi', 'Thích tìm hiểu, chịu khó học, hay hỏi để biết thêm điều mới', ['Ngại học, sợ hỏi', 'Chỉ thích chơi điện tử', 'Chép bài của bạn'], ['Lười học', 'Ngại khó', 'Tự cao']),
      ...two('dn-trangnguyen', 'Trạng nguyên', 'Người đỗ đầu trong kì thi cao nhất thời xưa', ['Người làm vua', 'Vị tướng đánh giặc', 'Người dạy học'], ['Vua', 'Tướng quân', 'Thầy đồ']),
    ],
    'dd3-b5': [
      ...two('dn-giuloihua', 'Giữ lời hứa', 'Thực hiện đúng điều mình đã hứa với người khác', ['Hứa rồi quên', 'Hứa thật nhiều điều', 'Không bao giờ hứa'], ['Thất hứa', 'Hứa xuông', 'Nói dối']),
      ...two('dn-thathua', 'Thất hứa', 'Không thực hiện điều mình đã hứa', ['Làm đúng điều đã hứa', 'Hứa điều mình làm được', 'Xin lỗi khi sai'], ['Giữ lời hứa', 'Trung thực', 'Đúng hẹn']),
    ],
    'dd3-b6': [
      ...two('dn-nhiemvu', 'Nhiệm vụ', 'Công việc được giao cho mình phải làm', ['Trò chơi mình thích', 'Món quà được tặng', 'Thời gian nghỉ ngơi'], ['Sở thích', 'Phần thưởng', 'Giờ ra chơi']),
      ...two('dn-kehoach', 'Kế hoạch', 'Những việc định làm, cách làm và thời gian làm, được sắp xếp trước', ['Kết quả sau khi làm xong', 'Lời khen của thầy cô', 'Việc làm tuỳ hứng'], ['Kết quả', 'Phần thưởng', 'Sở thích']),
    ],
    'dd3-b7': [
      ...two('dn-diemmanh', 'Điểm mạnh', 'Điều mình làm tốt, tính tốt của bản thân cần phát huy', ['Điều mình chưa làm tốt cần sửa', 'Lỗi sai của người khác', 'Điều mình không thích'], ['Điểm yếu', 'Khuyết điểm', 'Sở thích']),
      ...two('dn-diemyeu', 'Điểm yếu', 'Điều mình chưa làm tốt, cần cố gắng khắc phục', ['Điều mình làm giỏi nhất', 'Tính tốt cần phát huy', 'Món ăn mình thích'], ['Điểm mạnh', 'Ưu điểm', 'Năng khiếu']),
    ],
    'dd3-b8': [
      ...two('dn-bathoa', 'Bất hoà', 'Không hoà thuận, có mâu thuẫn, xích mích với nhau', ['Vui vẻ chơi cùng nhau', 'Giúp đỡ nhau học tập', 'Chia sẻ đồ chơi'], ['Đoàn kết', 'Hoà thuận', 'Thân thiết']),
      ...two('dn-lamhoa', 'Làm hoà', 'Xoá bỏ mâu thuẫn, vui vẻ chơi lại với nhau', ['Giận nhau mãi', 'Nói xấu sau lưng', 'Rủ bạn khác tẩy chay'], ['Giận dỗi', 'Tẩy chay', 'Tranh cãi']),
    ],
    'dd3-b9': [
      ...two('dn-viahe', 'Vỉa hè', 'Phần đường dành cho người đi bộ, cao hơn lòng đường', ['Phần đường dành cho ô tô', 'Dải đất giữa hai chiều xe', 'Đường ray tàu hoả'], ['Lòng đường', 'Dải phân cách', 'Đường ray']),
      ...two('dn-vachke', 'Vạch kẻ đường cho người đi bộ', 'Các vạch trắng song song trên lòng đường, nơi người đi bộ sang đường', ['Vạch chia hai làn xe', 'Chỗ đỗ xe máy', 'Chỗ chơi đá bóng'], ['Dải phân cách', 'Bãi đỗ xe', 'Vỉa hè']),
    ],
    'dd3-b10': [
      ...two('dn-denth', 'Đèn tín hiệu giao thông', 'Đèn có ba màu xanh, vàng, đỏ, điều khiển xe và người đi lại', ['Đèn chiếu sáng đường phố', 'Đèn pha của ô tô', 'Đèn trang trí ngày Tết'], ['Đèn đường', 'Đèn pha', 'Đèn lồng']),
      ...two('dn-mubh', 'Mũ bảo hiểm', 'Mũ cứng bảo vệ đầu khi đi xe máy, xe đạp điện', ['Mũ lưỡi trai che nắng', 'Mũ len giữ ấm', 'Mũ sinh nhật'], ['Mũ lưỡi trai', 'Mũ len', 'Nón lá']),
    ],
  };

  const api = { KN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'daoduc');
    if (sub) sub.lessons.forEach((l) => { (KN[l.id] || []).forEach((q) => l.questions.push({ ...q, k: 1 })); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
