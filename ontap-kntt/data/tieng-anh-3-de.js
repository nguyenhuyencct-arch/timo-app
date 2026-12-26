/*
 * ĐỀ KIỂM TRA ĐỊNH KÌ — Tiếng Anh 3 (Global Success – Kết nối tri thức).
 * Phạm vi mỗi đề theo phân phối chương trình thường gặp (trường có thể khác, sửa ở `lessons`).
 * Trắc nghiệm (app chấm) + tự luận (bố mẹ chấm theo gợi ý `g`): 1 câu viết theo yêu cầu
 * và 1 câu sắp xếp từ thành câu (sinh từ mẫu câu của unit).
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const SUBJ = node ? require('./tieng-anh-3.js').SUBJECT : (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tienganh');
  const FORMAT = { mcq: 20, mcqPoint: 0.5, minutes: 35, fixed: 5 }; // toàn trắc nghiệm, app chấm; câu tự luận (ESSAYS) còn lưu nhưng không đưa vào đề
  const U = (...n) => n.map((x) => 'ta3-u' + x);

  const EXAMS = [
    { id: 'gk1', name: 'Giữa học kì I', lessons: U(1, 2, 3, 4, 5) },
    { id: 'ck1', name: 'Cuối học kì I', lessons: U(1, 2, 3, 4, 5, 6, 7, 8, 9, 10) },
    { id: 'gk2', name: 'Giữa học kì II', lessons: U(11, 12, 13, 14, 15) },
    { id: 'ck2', name: 'Cuối học kì II', lessons: U(11, 12, 13, 14, 15, 16, 17, 18, 19, 20) },
  ];

  const WRITE = {
    1: ['Viết 2 câu bằng tiếng Anh: chào bạn và giới thiệu tên của em.', 'Hello! / Hi! (0,5 điểm). I\'m + tên em, ví dụ I\'m Minh. (0,5 điểm).'],
    2: ['Trả lời bằng tiếng Anh: What\'s your name? How old are you?', 'My name\'s + tên (0,5 điểm). I\'m + số tuổi + years old, ví dụ I\'m eight years old. (0,5 điểm).'],
    3: ['Viết câu giới thiệu: bạn Nam đứng cạnh em, cô Hoa đứng ở xa.', 'This is Nam. (0,5 điểm). That\'s Ms Hoa. / That is Ms Hoa. (0,5 điểm).'],
    4: ['Điền a hoặc an: It\'s ___ nose. It\'s ___ ear. It\'s ___ hand. It\'s ___ eye.', 'a nose, an ear, a hand, an eye. <br><i>Mỗi chỗ đúng: 0,25 điểm.</i>'],
    5: ['Trả lời bằng tiếng Anh: What\'s your hobby? Viết thêm 1 sở thích khác bằng tiếng Anh.', 'It\'s + sở thích (-ing), ví dụ It\'s drawing. (0,5 điểm). Một từ đúng khác: singing, swimming, cooking… (0,5 điểm).'],
    6: ['Viết tên tiếng Anh của 4 phòng trong trường: thư viện, sân chơi, phòng âm nhạc, phòng thể dục.', 'library, playground, music room, gym. <br><i>Mỗi từ đúng: 0,25 điểm.</i>'],
    7: ['Viết câu xin phép cô giáo: (a) đi ra ngoài; (b) ngồi xuống.', 'May I go out? (0,5 điểm). May I sit down? (0,5 điểm).'],
    8: ['Viết 2 câu nói em có bút chì và có cục tẩy.', 'I have a pencil. (0,5 điểm). I have an eraser. (0,5 điểm — chú ý an).'],
    9: ['Trả lời: What colour is your school bag? Kể tên tiếng Anh của 3 màu khác.', 'It\'s + màu, ví dụ It\'s blue. (0,5 điểm). 3 màu đúng (0,5 điểm).'],
    10: ['Trả lời bằng tiếng Anh: What do you do at break time?', 'I play + trò chơi / I chat with my friends. Câu đúng cấu trúc: 1 điểm; viết đúng ý nhưng sai chính tả nhỏ: 0,5 điểm.'],
    11: ['Viết tên tiếng Anh các thành viên: bố, mẹ, anh trai, em gái.', 'father, mother, brother, sister. <br><i>Mỗi từ đúng: 0,25 điểm.</i>'],
    12: ['Viết câu trả lời: What\'s his job? (anh ấy là bác sĩ) — What\'s her job? (cô ấy là y tá)', 'He\'s a doctor. (0,5 điểm). She\'s a nurse. (0,5 điểm).'],
    13: ['Viết tên tiếng Anh 4 phòng trong nhà: phòng khách, phòng ngủ, phòng bếp, phòng tắm.', 'living room, bedroom, kitchen, bathroom. <br><i>Mỗi từ đúng: 0,25 điểm.</i>'],
    14: ['Điền is hoặc are: There ___ a bed. There ___ two windows. The door ___ big. The chairs ___ old.', 'is, are, is, are. <br><i>Mỗi chỗ đúng: 0,25 điểm.</i>'],
    15: ['Viết câu trả lời: What would you like to drink? (sữa) — Would you like some fish? (không, cảm ơn)', 'I\'d like some milk, please. (0,5 điểm). No, thanks. (0,5 điểm).'],
    16: ['Trả lời bằng tiếng Anh: Do you have any cats? How many cats do you have?', 'Yes, I do. / No, I don\'t. (0,5 điểm). I have some. / I have many. (0,5 điểm).'],
    17: ['Điền has hoặc have: He ___ a kite. They ___ trucks. I ___ a teddy bear. She ___ a train.', 'has, have, have, has. <br><i>Mỗi chỗ đúng: 0,25 điểm.</i>'],
    18: ['Trả lời: What are you doing? (em đang đọc sách) — viết thêm: em đang nghe nhạc.', 'I\'m reading. (0,5 điểm). I\'m listening to music. (0,5 điểm — nhớ có to).'],
    19: ['Viết câu trả lời: What\'s he doing? (thả diều) — What\'s she doing? (nhảy dây)', 'He\'s flying a kite. (0,5 điểm). She\'s skipping. (0,5 điểm).'],
    20: ['Trả lời: What can you see? (con voi) — What\'s the monkey doing? (đang trèo)', 'I can see an elephant. (0,5 điểm — chú ý an). It\'s climbing. (0,5 điểm).'],
  };

  // Câu sắp xếp: xáo trộn cố định các từ của một mẫu câu
  const scramble = (s, seed) => {
    const end = /[?.!]$/.test(s) ? s.slice(-1) : '';
    const w = s.replace(/[?.!]$/, '').replace(/,/g, '').split(' ');
    const out = w.slice();
    for (let i = out.length - 1; i > 0; i--) { const j = (seed * 7 + i * 3) % (i + 1); [out[i], out[j]] = [out[j], out[i]]; }
    if (out.join(' ') === w.join(' ')) out.reverse();
    return out.join(' / ') + (end ? ' / ' + end : '');
  };
  const ESSAYS = {};
  if (SUBJ) for (const l of SUBJ.lessons) {
    const p = l.pats.find((x) => x[0].split(' ').length >= 3) || l.pats[0];
    ESSAYS[l.id] = [
      { q: WRITE[l.no][0], g: WRITE[l.no][1] },
      { q: `Sắp xếp các từ thành câu đúng: <b>${scramble(p[0], l.no)}</b>`, g: `<b>${p[0]}</b> (${p[2]}) <br><i>Đúng thứ tự: 1 điểm; sai một chỗ: 0,5 điểm.</i>` },
    ];
  }

  const api = { FORMAT, EXAMS, ESSAYS };
  if (node) module.exports = api;
  else if (SUBJ) { SUBJ.exams = EXAMS; SUBJ.examFormat = FORMAT; SUBJ.lessons.forEach((l) => { l.essays = ESSAYS[l.id] || []; }); }
})(typeof window !== 'undefined' ? window : globalThis);
