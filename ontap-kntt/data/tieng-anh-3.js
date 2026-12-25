/*
 * Ngân hàng câu hỏi ôn tập Tiếng Anh 3 — Global Success (bộ Kết nối tri thức với cuộc sống).
 * Mỗi unit khai báo: từ vựng (vocab), mẫu câu (pats: [câu hỏi/câu nói, câu đáp|null, nghĩa câu hỏi, nghĩa câu đáp]),
 * ghi nhớ ngữ pháp (note) và câu ngữ pháp tự soạn (gram). Câu hỏi từ vựng và mẫu câu được sinh tự động.
 */
(function (root) {
  'use strict';
  const PARTS = [
    { id: 1, short: 'phần 1', name: 'Phần 1. Me and my friends (Unit 1–5)' },
    { id: 2, short: 'phần 2', name: 'Phần 2. Me and my school (Unit 6–10)' },
    { id: 3, short: 'phần 3', name: 'Phần 3. Me and my family (Unit 11–15)' },
    { id: 4, short: 'phần 4', name: 'Phần 4. Me and the world around (Unit 16–20)' },
  ];
  // Câu ngữ pháp: [câu hỏi, đáp án đúng, 3 đáp án sai, giải thích]  hoặc  ['tf', câu, đúng/sai, giải thích]
  const UNITS = [
    { no: 1, title: 'Hello', vi: 'Xin chào',
      vocab: [['Hello', 'Xin chào'], ['Hi', 'Chào (thân mật)'], ['Goodbye', 'Tạm biệt'], ['Thank you', 'Cảm ơn'], ['Fine', 'Khoẻ'], ["I'm", 'Tôi là, tớ là']],
      pats: [["Hello, I'm Ben.", "Hi, Ben. I'm Mai.", 'Xin chào, tớ là Ben.', 'Chào Ben. Tớ là Mai.'], ['How are you?', 'Fine, thank you.', 'Bạn có khoẻ không?', 'Tớ khoẻ, cảm ơn bạn.'], ['Goodbye.', 'Bye.', 'Tạm biệt.', 'Tạm biệt nhé.']],
      note: ['<b>I\'m</b> = I am (tôi là).', 'Gặp nhau: <b>Hello! / Hi!</b> — Chia tay: <b>Goodbye! / Bye!</b>', 'Hỏi thăm: <b>How are you?</b> → <b>Fine, thank you.</b>'],
      gram: [['Hello, I ___ Mai.', 'am', ['is', 'are', 'be'], 'I đi với am: I am = I\'m.'], ['Gặp bạn ở trường buổi sáng, em nói:', 'Hello!', ['Goodbye!', 'Bye!', 'Thank you!'], 'Gặp nhau thì chào Hello / Hi.'], ['Khi chia tay bạn, em nói:', 'Goodbye!', ['Hello!', 'Hi!', 'How are you?'], 'Chia tay: Goodbye / Bye.'], ['A: How are you? — B: ___', 'Fine, thank you.', ["I'm Ben.", 'Goodbye.', 'Hello.'], 'Trả lời How are you? bằng Fine, thank you.'], ['tf', "<b>I'm</b> là cách viết ngắn của <b>I am</b>.", true, 'Đúng: I\'m = I am.']] },
    { no: 2, title: 'Our names', vi: 'Tên của chúng mình',
      vocab: [['Name', 'Tên'], ['Six', 'Số sáu'], ['Seven', 'Số bảy'], ['Eight', 'Số tám'], ['Nine', 'Số chín'], ['Ten', 'Số mười'], ['Years old', 'Tuổi'], ['Birthday cake', 'Bánh sinh nhật']],
      pats: [["What's your name?", "My name's Nam.", 'Bạn tên là gì?', 'Tớ tên là Nam.'], ['How old are you?', "I'm eight years old.", 'Bạn bao nhiêu tuổi?', 'Tớ tám tuổi.']],
      note: ["Hỏi tên: <b>What's your name?</b> → <b>My name's</b> + tên.", 'Hỏi tuổi: <b>How old are you?</b> → <b>I\'m</b> + số + <b>years old</b>.', "<b>What's</b> = What is; <b>name's</b> = name is."],
      gram: [["What's ___ name?", 'your', ['you', 'I', 'are'], 'your = của bạn.'], ["My name's = My name ___", 'is', ['are', 'am', 'be'], "name's = name is."], ["I'm nine ___ old.", 'years', ['year', 'name', 'are'], 'Nói tuổi: ... years old.'], ['Em 8 tuổi. Bạn hỏi How old are you?, em trả lời:', "I'm eight years old.", ["I'm eighteen years old.", 'My name is eight.', "It's eight."], 'eight = 8; eighteen = 18.'], ['Tên NAM đánh vần là:', 'N - A - M', ['M - A - N', 'N - M - A', 'A - N - M'], 'Đánh vần từng chữ cái theo thứ tự.']] },
    { no: 3, title: 'Our friends', vi: 'Bạn bè của chúng mình',
      vocab: [['Friend', 'Bạn'], ['This', 'Đây (ở gần)'], ['That', 'Kia (ở xa)'], ['Teacher', 'Giáo viên'], ['Mr', 'Ông, thầy (trước tên nam)'], ['Ms', 'Bà, cô (trước tên nữ)']],
      pats: [['Is this Lucy?', 'Yes, it is.', 'Đây có phải là Lucy không?', 'Đúng vậy.'], ['Is that Bill?', "No, it isn't. It's Ben.", 'Kia có phải là Bill không?', 'Không phải. Đó là Ben.'], ['This is Ben.', null, 'Đây là Ben.'], ["That's Ms Hoa.", null, 'Kia là cô Hoa.']],
      note: ['<b>This is</b> … : giới thiệu người ở <b>gần</b>. <b>That\'s</b> … (= That is): người ở <b>xa</b>.', 'Hỏi: <b>Is this/that</b> + tên? → <b>Yes, it is.</b> / <b>No, it isn\'t.</b>', '<b>Mr</b> + tên thầy, <b>Ms</b> + tên cô.'],
      gram: [['___ is Mai. (Mai đứng ngay cạnh em)', 'This', ['That', 'These', 'You'], 'Người ở gần dùng This.'], ["___ 's Mr Long. (thầy Long đứng ở xa)", 'That', ['This', 'I', 'You'], 'Người ở xa dùng That.'], ['Is that Minh? — No, it ___. It\'s Nam.', "isn't", ["aren't", "don't", 'not'], "isn't = is not."], ['Cách gọi đúng cô giáo tên Hoa:', 'Ms Hoa', ['Mr Hoa', 'Friend Hoa', 'Hoa Ms'], 'Ms đứng trước tên cô giáo.'], ['tf', "<b>That's</b> là cách viết ngắn của <b>That is</b>.", true, "Đúng: That's = That is."]] },
    { no: 4, title: 'Our bodies', vi: 'Cơ thể của chúng mình',
      vocab: [['Face', 'Khuôn mặt'], ['Hand', 'Bàn tay'], ['Ear', 'Tai'], ['Eye', 'Mắt'], ['Nose', 'Mũi'], ['Mouth', 'Miệng'], ['Hair', 'Tóc'], ['Touch', 'Chạm vào'], ['Open', 'Mở, há']],
      pats: [["What's this?", "It's a face.", 'Đây là cái gì?', 'Đây là khuôn mặt.'], ['Touch your ear!', null, 'Hãy chạm vào tai của bạn!'], ['Open your mouth!', null, 'Hãy há miệng ra!']],
      note: ["Hỏi đồ vật: <b>What's this?</b> → <b>It's a/an</b> + tên.", 'Dùng <b>an</b> trước từ bắt đầu bằng nguyên âm a, e, i, o, u: <b>an ear, an eye</b>. Còn lại dùng <b>a</b>: <b>a face, a hand, a nose</b>.', 'Ra lệnh: <b>Touch your</b> … ! <b>Open your</b> … !'],
      gram: [["It's ___ ear.", 'an', ['a', 'two', 'are'], 'ear bắt đầu bằng nguyên âm e → an.'], ["It's ___ hand.", 'a', ['an', 'are', 'am'], 'hand bắt đầu bằng phụ âm h → a.'], ["It's ___ eye.", 'an', ['a', 'is', 'my'], 'eye bắt đầu bằng nguyên âm e → an.'], ['Cô nói "Open your eyes!", em sẽ:', 'Mở mắt ra', ['Nhắm mắt lại', 'Chạm vào tai', 'Há miệng'], 'Open your eyes = Hãy mở mắt ra.'], ['tf', 'Ta nói <b>a nose</b> và <b>an ear</b>.', true, 'nose bắt đầu bằng phụ âm, ear bắt đầu bằng nguyên âm.']] },
    { no: 5, title: 'My hobbies', vi: 'Sở thích của tớ',
      vocab: [['Hobby', 'Sở thích'], ['Singing', 'Hát'], ['Dancing', 'Nhảy múa'], ['Drawing', 'Vẽ'], ['Swimming', 'Bơi lội'], ['Running', 'Chạy'], ['Painting', 'Tô màu, vẽ màu'], ['Walking', 'Đi bộ'], ['Cooking', 'Nấu ăn']],
      pats: [["What's your hobby?", "It's swimming.", 'Sở thích của bạn là gì?', 'Đó là bơi lội.'], ['My hobby is dancing.', null, 'Sở thích của tớ là nhảy múa.']],
      note: ["Hỏi sở thích: <b>What's your hobby?</b> → <b>It's</b> + hoạt động (-ing).", 'Các hoạt động có đuôi <b>-ing</b>: sing → singing, swim → swim<b>m</b>ing, run → run<b>n</b>ing, dance → danc<b>ing</b> (bỏ e).'],
      gram: [["What's your ___? — It's singing.", 'hobby', ['name', 'job', 'colour'], 'Hỏi sở thích: What\'s your hobby?'], ['My hobby is ___. (nấu ăn)', 'cooking', ['cook', 'cooks', 'cookking'], 'cook + ing = cooking.'], ["It's ___. (bơi lội)", 'swimming', ['swim', 'swiming', 'swims'], 'swim → swimming (gấp đôi m).'], ['Từ nào viết <b>đúng</b>?', 'dancing', ['danceing', 'dansing', 'dancin'], 'dance bỏ e rồi thêm ing.'], ['tf', '<b>Running</b> có hai chữ <b>n</b>.', true, 'run → running (gấp đôi n).']] },
    { no: 6, title: 'Our school', vi: 'Trường học của chúng mình',
      vocab: [['School', 'Trường học'], ['Classroom', 'Lớp học'], ['Library', 'Thư viện'], ['Playground', 'Sân chơi'], ['Computer room', 'Phòng máy tính'], ['Art room', 'Phòng mĩ thuật'], ['Music room', 'Phòng âm nhạc'], ['Gym', 'Phòng thể dục']],
      pats: [['Is this our library?', 'Yes, it is.', 'Đây có phải là thư viện của chúng ta không?', 'Đúng vậy.'], ["Let's go to the gym.", "OK, let's go.", 'Chúng mình cùng đến phòng thể dục nhé.', 'Được, đi thôi.']],
      note: ['<b>Is this our</b> + phòng? → <b>Yes, it is.</b> / <b>No, it isn\'t.</b>', "Rủ bạn: <b>Let's go to the</b> + nơi chốn. → <b>OK, let's go.</b>", "<b>Let's</b> = Let us (chúng mình hãy)."],
      gram: [["Let's go ___ the music room.", 'to', ['in', 'on', 'at'], 'go to = đi đến.'], ['Is this our classroom? — No, it ___.', "isn't", ["aren't", "don't", 'not is'], 'Trả lời phủ định: No, it isn\'t.'], ['Em muốn mượn sách, em đến:', 'the library', ['the gym', 'the playground', 'the music room'], 'library = thư viện.'], ["Let's = Let ___", 'us', ['we', 'is', 'our'], "Let's = Let us."], ['tf', '<b>Playground</b> là sân chơi.', true, 'Đúng.']] },
    { no: 7, title: 'Classroom instructions', vi: 'Lời yêu cầu trong lớp học',
      vocab: [['Open your book', 'Mở sách ra'], ['Close your book', 'Gấp sách lại'], ['Stand up', 'Đứng lên'], ['Sit down', 'Ngồi xuống'], ['Go out', 'Đi ra ngoài'], ['Speak Vietnamese', 'Nói tiếng Việt'], ['Please', 'Làm ơn, xin mời']],
      pats: [['Stand up, please!', null, 'Mời các em đứng lên!'], ['May I go out?', 'Yes, you can.', 'Em có thể ra ngoài được không ạ?', 'Được, em có thể.'], ['May I open the book?', "No, you can't.", 'Em có thể mở sách ra không ạ?', 'Không, em không được.']],
      note: ['Cô giáo yêu cầu: <b>Open/Close your book, please!</b> <b>Stand up / Sit down, please!</b>', 'Xin phép: <b>May I</b> + việc? → <b>Yes, you can.</b> / <b>No, you can\'t.</b>', "<b>can't</b> = cannot (không thể, không được)."],
      gram: [['___ I sit down?', 'May', ['Do', 'Is', 'Are'], 'Xin phép dùng May I ...?'], ['May I go out? — No, you ___.', "can't", ["don't", "isn't", "aren't"], 'May I ...? → Yes, you can / No, you can\'t.'], ['Cô nói "Sit down, please!", em sẽ:', 'Ngồi xuống', ['Đứng lên', 'Mở sách', 'Đi ra ngoài'], 'Sit down = ngồi xuống.'], ['Câu ngược nghĩa với "Open your book!" là:', 'Close your book!', ['Sit down!', 'Go out!', 'Stand up!'], 'Open (mở) ↔ Close (gấp lại).'], ['tf', 'Muốn xin ra ngoài, em hỏi: <b>May I go out?</b>', true, 'Đúng.']] },
    { no: 8, title: 'My school things', vi: 'Đồ dùng học tập của tớ',
      vocab: [['Pen', 'Bút mực'], ['Ruler', 'Thước kẻ'], ['Book', 'Quyển sách'], ['School bag', 'Cặp sách'], ['Pencil', 'Bút chì'], ['Pencil case', 'Hộp bút'], ['Notebook', 'Quyển vở'], ['Eraser', 'Cục tẩy']],
      pats: [['I have a ruler.', null, 'Tớ có một cái thước kẻ.'], ['Do you have a pencil?', 'Yes, I do.', 'Bạn có bút chì không?', 'Có, tớ có.'], ['Do you have an eraser?', "No, I don't.", 'Bạn có cục tẩy không?', 'Không, tớ không có.']],
      note: ['Nói mình có gì: <b>I have a/an</b> + đồ vật.', 'Hỏi: <b>Do you have a/an</b> + đồ vật? → <b>Yes, I do.</b> / <b>No, I don\'t.</b>', '<b>an eraser</b> (e là nguyên âm), <b>a pen, a ruler</b>.'],
      gram: [['I ___ a pen.', 'have', ['has', 'am', 'is'], 'I have = tôi có.'], ['Do you have ___ eraser?', 'an', ['a', 'two', 'is'], 'eraser bắt đầu bằng nguyên âm → an.'], ['Do you have a book? — Yes, I ___.', 'do', ['am', 'is', 'have'], 'Do you ...? → Yes, I do.'], ['Do you have a notebook? — No, I ___.', "don't", ["isn't", "can't", 'not'], "don't = do not."], ['tf', 'Ta nói <b>a pencil case</b>.', true, 'pencil bắt đầu bằng phụ âm p → a.']] },
    { no: 9, title: 'Colours', vi: 'Màu sắc',
      vocab: [['Colour', 'Màu sắc'], ['Red', 'Màu đỏ'], ['Blue', 'Màu xanh dương'], ['Yellow', 'Màu vàng'], ['Green', 'Màu xanh lá cây'], ['Orange', 'Màu cam'], ['Brown', 'Màu nâu'], ['White', 'Màu trắng'], ['Black', 'Màu đen']],
      pats: [['What colour is it?', "It's blue.", 'Nó màu gì?', 'Nó màu xanh dương.'], ['What colour are they?', "They're green.", 'Chúng màu gì?', 'Chúng màu xanh lá cây.']],
      note: ['Một đồ vật: <b>What colour is it?</b> → <b>It\'s</b> + màu.', 'Nhiều đồ vật: <b>What colour are they?</b> → <b>They\'re</b> + màu.', "<b>They're</b> = They are."],
      gram: [['What colour ___ they?', 'are', ['is', 'am', 'do'], 'they đi với are.'], ['What colour is it? — ___ red.', "It's", ["They're", "I'm", 'Is'], 'Một vật: It\'s + màu.'], ['What colour are they? — ___ black.', "They're", ["It's", "He's", 'Are'], 'Nhiều vật: They\'re + màu.'], ['Màu của lá cây non thường là:', 'green', ['red', 'black', 'white'], 'Lá cây màu xanh lá: green.'], ['tf', 'Quả cam chín có màu <b>orange</b>.', true, 'orange vừa là quả cam vừa là màu cam.']] },
    { no: 10, title: 'Break time activities', vi: 'Hoạt động giờ ra chơi',
      vocab: [['Break time', 'Giờ ra chơi'], ['Play chess', 'Chơi cờ'], ['Play volleyball', 'Chơi bóng chuyền'], ['Play basketball', 'Chơi bóng rổ'], ['Play badminton', 'Chơi cầu lông'], ['Play word puzzles', 'Chơi giải ô chữ'], ['Chat with my friends', 'Trò chuyện với các bạn'], ['Play football', 'Chơi bóng đá'], ['Play table tennis', 'Chơi bóng bàn']],
      pats: [['What do you do at break time?', 'I play football.', 'Bạn làm gì vào giờ ra chơi?', 'Tớ chơi bóng đá.'], ['I play chess at break time.', null, 'Tớ chơi cờ vào giờ ra chơi.']],
      note: ['Hỏi: <b>What do you do at break time?</b> → <b>I play</b> + trò chơi / <b>I chat with my friends</b>.', 'Chú ý: <b>at</b> break time (vào giờ ra chơi).'],
      gram: [['I ___ chess at break time.', 'play', ['plays', 'playing', 'am'], 'I + play.'], ['What do you do ___ break time?', 'at', ['in', 'on', 'to'], 'at break time.'], ['I chat ___ my friends.', 'with', ['to', 'at', 'in'], 'chat with = trò chuyện với.'], ['Trò chơi dùng vợt và quả cầu lông là:', 'badminton', ['chess', 'football', 'volleyball'], 'badminton = cầu lông.'], ['tf', 'Chơi bóng bàn là <b>play table tennis</b>.', true, 'Đúng.']] },
    { no: 11, title: 'My family', vi: 'Gia đình của tớ',
      vocab: [['Family', 'Gia đình'], ['Father', 'Bố'], ['Mother', 'Mẹ'], ['Sister', 'Chị gái, em gái'], ['Brother', 'Anh trai, em trai'], ['Eleven', 'Số mười một'], ['Twelve', 'Số mười hai'], ['Fourteen', 'Số mười bốn'], ['Eighteen', 'Số mười tám'], ['Nineteen', 'Số mười chín']],
      pats: [["Who's that?", "It's my mother.", 'Kia là ai?', 'Đó là mẹ tớ.'], ['How old is he?', "He's fourteen.", 'Anh ấy bao nhiêu tuổi?', 'Anh ấy mười bốn tuổi.']],
      note: ["Hỏi người: <b>Who's this/that?</b> → <b>It's my</b> + người thân.", "Hỏi tuổi người khác: <b>How old is he/she?</b> → <b>He's/She's</b> + số.", '<b>he</b> = bạn nam, anh ấy, ông ấy; <b>she</b> = bạn nữ, chị ấy, bà ấy.'],
      gram: [['How old is ___? — She\'s twelve.', 'she', ['he', 'you', 'they'], 'Trả lời She\'s → hỏi she.'], ["___ 's this? — It's my father.", 'Who', ['What', 'How', 'Where'], 'Hỏi người: Who.'], ['How old is he? — ___ nineteen.', "He's", ["She's", "It's", "I'm"], 'he → He\'s.'], ['Số 18 trong tiếng Anh là:', 'eighteen', ['eight', 'eighty', 'eleven'], '18 = eighteen; 8 = eight.'], ['tf', '<b>Brother</b> có thể là anh trai hoặc em trai.', true, 'Đúng.']] },
    { no: 12, title: 'Jobs', vi: 'Nghề nghiệp',
      vocab: [['Job', 'Nghề nghiệp'], ['Doctor', 'Bác sĩ'], ['Driver', 'Tài xế, lái xe'], ['Worker', 'Công nhân'], ['Cook', 'Đầu bếp'], ['Farmer', 'Nông dân'], ['Singer', 'Ca sĩ'], ['Nurse', 'Y tá']],
      pats: [["What's her job?", "She's a doctor.", 'Nghề của cô ấy là gì?', 'Cô ấy là bác sĩ.'], ['Is he a farmer?', 'Yes, he is.', 'Ông ấy có phải là nông dân không?', 'Đúng vậy.']],
      note: ["Hỏi nghề: <b>What's his/her job?</b> → <b>He's/She's a</b> + nghề.", '<b>his</b> = của anh ấy; <b>her</b> = của cô ấy.', 'Hỏi đoán nghề: <b>Is he/she a</b> + nghề? → <b>Yes, he/she is.</b> / <b>No, he/she isn\'t.</b>'],
      gram: [["What's ___ job? — He's a driver.", 'his', ['her', 'your', 'my'], 'Trả lời He\'s → hỏi his.'], ["She's ___ nurse.", 'a', ['an', 'is', 'two'], 'nurse bắt đầu bằng phụ âm → a.'], ['Is she a cook? — No, she ___.', "isn't", ["aren't", "don't", "can't"], 'Is she ...? → No, she isn\'t.'], ['Người chữa bệnh trong bệnh viện là:', 'doctor', ['farmer', 'singer', 'driver'], 'doctor = bác sĩ.'], ['tf', '<b>Farmer</b> là người làm nông nghiệp.', true, 'Đúng.']] },
    { no: 13, title: 'My house', vi: 'Ngôi nhà của tớ',
      vocab: [['House', 'Ngôi nhà'], ['Living room', 'Phòng khách'], ['Bedroom', 'Phòng ngủ'], ['Kitchen', 'Phòng bếp'], ['Bathroom', 'Phòng tắm'], ['Table', 'Cái bàn'], ['Chair', 'Cái ghế'], ['Lamp', 'Đèn bàn']],
      pats: [["Where's the kitchen?", "It's there.", 'Phòng bếp ở đâu?', 'Nó ở đằng kia.'], ['Where are the books?', "They're on the table.", 'Những quyển sách ở đâu?', 'Chúng ở trên bàn.']],
      note: ["Một vật: <b>Where's the</b> … ? → <b>It's here/there.</b>", "Nhiều vật: <b>Where are the</b> … ? → <b>They're in/on the</b> …", '<b>here</b> = ở đây, <b>there</b> = ở đằng kia; <b>in</b> = trong, <b>on</b> = trên.'],
      gram: [['Where ___ the chairs?', 'are', ['is', 'am', 'do'], 'chairs (nhiều) → are.'], ['Where ___ the bedroom?', 'is', ['are', 'am', 'do'], 'bedroom (một) → is.'], ['The lamps are ___ the table. (ở trên)', 'on', ['in', 'at', 'to'], 'on = ở trên.'], ['The chairs are ___ the living room. (ở trong)', 'in', ['on', 'at', 'to'], 'in = ở trong.'], ['tf', '<b>here</b> nghĩa là ở đây, <b>there</b> nghĩa là ở đằng kia.', true, 'Đúng.']] },
    { no: 14, title: 'My bedroom', vi: 'Phòng ngủ của tớ',
      vocab: [['Desk', 'Bàn học'], ['Bed', 'Cái giường'], ['Door', 'Cửa ra vào'], ['Window', 'Cửa sổ'], ['Big', 'To, lớn'], ['Small', 'Nhỏ, bé'], ['New', 'Mới'], ['Old', 'Cũ']],
      pats: [["There's a bed in the room.", null, 'Có một cái giường trong phòng.'], ['There are two windows in the room.', null, 'Có hai cửa sổ trong phòng.'], ['The door is big.', null, 'Cánh cửa thì to.'], ['The chairs are new.', null, 'Những cái ghế thì mới.']],
      note: ["Một vật: <b>There's a</b> … <b>in the room.</b> (There's = There is)", 'Nhiều vật: <b>There are two</b> … <b>in the room.</b>', 'Tả đồ vật: <b>The door is big.</b> — <b>The chairs are new.</b>'],
      gram: [['There ___ a desk in the room.', 'is', ['are', 'am', 'be'], 'Một vật: There is.'], ['There ___ two doors in the room.', 'are', ['is', 'am', 'be'], 'Nhiều vật: There are.'], ['The chairs ___ old.', 'are', ['is', 'am', 'be'], 'chairs (nhiều) → are.'], ['Từ ngược nghĩa với <b>big</b> là:', 'small', ['new', 'old', 'door'], 'big (to) ↔ small (nhỏ).'], ['Từ ngược nghĩa với <b>new</b> là:', 'old', ['big', 'small', 'bed'], 'new (mới) ↔ old (cũ).']] },
    { no: 15, title: 'At the dining table', vi: 'Bên bàn ăn',
      vocab: [['Beans', 'Đậu'], ['Fish', 'Cá'], ['Meat', 'Thịt'], ['Chicken', 'Thịt gà'], ['Eggs', 'Trứng'], ['Juice', 'Nước ép hoa quả'], ['Milk', 'Sữa'], ['Water', 'Nước']],
      pats: [['Would you like some fish?', 'Yes, please.', 'Bạn có muốn ăn chút cá không?', 'Có, cảm ơn.'], ['What would you like to drink?', "I'd like some milk, please.", 'Bạn muốn uống gì?', 'Tớ muốn uống chút sữa.'], ['What would you like to eat?', "I'd like some chicken, please.", 'Bạn muốn ăn gì?', 'Tớ muốn ăn chút thịt gà.']],
      note: ['Mời: <b>Would you like some</b> … ? → <b>Yes, please.</b> / <b>No, thanks.</b>', 'Hỏi muốn ăn/uống gì: <b>What would you like to eat/drink?</b> → <b>I\'d like some</b> … , please.', "<b>I'd like</b> = I would like (tớ muốn)."],
      gram: [['Would you like some juice? — No, ___.', 'thanks', ['please', 'I do', 'it is'], 'Từ chối lịch sự: No, thanks.'], ["What would you like to ___? — I'd like some water.", 'drink', ['eat', 'play', 'go'], 'water là đồ uống → drink.'], ["What would you like to ___? — I'd like some meat.", 'eat', ['drink', 'play', 'see'], 'meat là đồ ăn → eat.'], ["I'd like = I ___ like", 'would', ['will', 'do', 'am'], "I'd = I would."], ['tf', '<b>Milk</b>, <b>juice</b>, <b>water</b> đều là đồ uống.', true, 'Đúng.']] },
    { no: 16, title: 'My pets', vi: 'Thú cưng của tớ',
      vocab: [['Pet', 'Thú cưng'], ['Bird', 'Con chim'], ['Parrot', 'Con vẹt'], ['Rabbit', 'Con thỏ'], ['Cat', 'Con mèo'], ['Dog', 'Con chó'], ['Many', 'Nhiều'], ['Some', 'Một vài']],
      pats: [['Do you have any rabbits?', 'Yes, I do.', 'Bạn có con thỏ nào không?', 'Có, tớ có.'], ['How many dogs do you have?', 'I have some.', 'Bạn có bao nhiêu con chó?', 'Tớ có một vài con.']],
      note: ['Hỏi có thú cưng không: <b>Do you have any</b> + con vật (số nhiều)? → <b>Yes, I do.</b> / <b>No, I don\'t.</b>', 'Hỏi số lượng: <b>How many</b> + con vật + <b>do you have?</b> → <b>I have some/many.</b>', 'Số nhiều thêm <b>s</b>: cat → cats, dog → dogs.'],
      gram: [['Do you have any ___? (mèo)', 'cats', ['cat', 'a cat', 'cates'], 'Sau any dùng số nhiều: cats.'], ['How ___ parrots do you have?', 'many', ['old', 'much', 'are'], 'Hỏi số lượng: How many.'], ['I have ___. (nhiều)', 'many', ['some', 'any', 'a'], 'many = nhiều; some = một vài.'], ['Con vật biết nói theo người là:', 'parrot', ['rabbit', 'dog', 'cat'], 'parrot = con vẹt.'], ['tf', 'Sau <b>any</b> ta dùng danh từ số nhiều, ví dụ <b>any birds</b>.', true, 'Đúng.']] },
    { no: 17, title: 'Our toys', vi: 'Đồ chơi của chúng mình',
      vocab: [['Toy', 'Đồ chơi'], ['Car', 'Ô tô'], ['Kite', 'Con diều'], ['Train', 'Tàu hoả'], ['Plane', 'Máy bay'], ['Truck', 'Xe tải'], ['Bus', 'Xe buýt'], ['Ship', 'Tàu thuỷ'], ['Teddy bear', 'Gấu bông']],
      pats: [['He has a car.', null, 'Bạn ấy (nam) có một chiếc ô tô.'], ['She has a kite.', null, 'Bạn ấy (nữ) có một con diều.'], ['They have buses.', null, 'Các bạn ấy có những chiếc xe buýt.']],
      note: ['<b>He/She has</b> + đồ chơi. — <b>I/You/They have</b> + đồ chơi.', 'Số nhiều: train → train<b>s</b>, bus → bus<b>es</b>, teddy bear → teddy bear<b>s</b>.'],
      gram: [['He ___ a car.', 'has', ['have', 'is', 'are'], 'He/She + has.'], ['They ___ ships.', 'have', ['has', 'is', 'am'], 'They + have.'], ['She has two ___. (máy bay)', 'planes', ['plane', 'planees', 'a plane'], 'two → số nhiều planes.'], ['Số nhiều của <b>bus</b> là:', 'buses', ['buss', 'bus', 'busies'], 'bus + es = buses.'], ['tf', '<b>He</b>, <b>She</b> đi với <b>has</b>; <b>I</b>, <b>You</b>, <b>They</b> đi với <b>have</b>.', true, 'Đúng.']] },
    { no: 18, title: 'Playing and doing', vi: 'Chơi và làm',
      vocab: [['Writing', 'Đang viết'], ['Reading', 'Đang đọc sách'], ['Playing basketball', 'Đang chơi bóng rổ'], ['Drawing a picture', 'Đang vẽ tranh'], ['Watching TV', 'Đang xem ti vi'], ['Listening to music', 'Đang nghe nhạc']],
      pats: [['What are you doing?', "I'm reading.", 'Bạn đang làm gì?', 'Tớ đang đọc sách.'], ['Where are you, Mary?', "I'm in the classroom.", 'Bạn đang ở đâu thế, Mary?', 'Tớ ở trong lớp học.']],
      note: ["Hỏi bạn đang làm gì: <b>What are you doing?</b> → <b>I'm</b> + việc (-ing).", '<b>write → writing</b> (bỏ e), <b>read → reading</b>, <b>watch → watching</b>.', '<b>listening to music</b> (nhớ có <b>to</b>).'],
      gram: [["I'm ___ TV.", 'watching', ['watch', 'watchs', 'watched'], "I'm + V-ing: watching."], ['What are you ___?', 'doing', ['do', 'does', 'did'], 'What are you doing?'], ["I'm listening ___ music.", 'to', ['at', 'with', 'in'], 'listen to music.'], ['Từ nào viết <b>đúng</b>?', 'writing', ['writeing', 'writting', 'writin'], 'write bỏ e thêm ing.'], ['tf', '<b>I\'m drawing a picture.</b> nghĩa là Tớ đang vẽ tranh.', true, 'Đúng.']] },
    { no: 19, title: 'Outdoor activities', vi: 'Hoạt động ngoài trời',
      vocab: [['Outdoor', 'Ngoài trời'], ['Park', 'Công viên'], ['Skating', 'Trượt pa-tanh'], ['Cycling', 'Đạp xe'], ['Flying a kite', 'Thả diều'], ['Skipping', 'Nhảy dây']],
      pats: [["What's he doing?", "He's skating.", 'Bạn ấy (nam) đang làm gì?', 'Bạn ấy đang trượt pa-tanh.'], ["What's she doing?", "She's cycling.", 'Bạn ấy (nữ) đang làm gì?', 'Bạn ấy đang đạp xe.'], ["She's running.", null, 'Bạn ấy đang chạy.']],
      note: ["Hỏi người khác đang làm gì: <b>What's he/she doing?</b> → <b>He's/She's</b> + việc (-ing).", '<b>skip → skipping</b> (gấp đôi p), <b>skate → skating</b> (bỏ e), <b>fly a kite → flying a kite</b>.'],
      gram: [["What's she doing? — ___ cycling.", "She's", ["He's", "I'm", "It's"], 'she → She\'s.'], ["He's ___ a kite.", 'flying', ['fly', 'flys', 'flies'], "He's + V-ing."], ["What's he ___?", 'doing', ['do', 'does', 'did'], "What's he doing?"], ['Từ nào viết <b>đúng</b>?', 'skipping', ['skiping', 'skippin', 'skippeng'], 'skip → skipping (gấp đôi p).'], ['tf', '<b>Cycling</b> nghĩa là đạp xe.', true, 'Đúng.']] },
    { no: 20, title: 'At the zoo', vi: 'Ở vườn thú',
      vocab: [['Zoo', 'Vườn thú'], ['Tiger', 'Con hổ'], ['Horse', 'Con ngựa'], ['Monkey', 'Con khỉ'], ['Peacock', 'Con công'], ['Elephant', 'Con voi'], ['Count', 'Đếm'], ['Climb', 'Leo, trèo'], ['Swing', 'Đu, đung đưa']],
      pats: [['What can you see?', 'I can see a tiger.', 'Bạn có thể nhìn thấy gì?', 'Tớ có thể nhìn thấy một con hổ.'], ["What's the monkey doing?", "It's swinging.", 'Con khỉ đang làm gì?', 'Nó đang đu cây.']],
      note: ['<b>What can you see?</b> → <b>I can see a/an</b> + con vật.', "Con vật đang làm gì: <b>What's the</b> + con vật + <b>doing?</b> → <b>It's</b> + việc (-ing).", '<b>an elephant</b> (e là nguyên âm), <b>a tiger</b>.'],
      gram: [['I can ___ a horse.', 'see', ['sees', 'seeing', 'saw'], 'can + động từ nguyên mẫu.'], ["What's the tiger doing? — It's ___.", 'climbing', ['climb', 'climbs', 'climbed'], "It's + V-ing."], ['What ___ you see?', 'can', ['are', 'is', 'do'], 'What can you see?'], ['I can see ___ elephant.', 'an', ['a', 'two', 'is'], 'elephant bắt đầu bằng nguyên âm → an.'], ['tf', 'Con vật có bộ lông đuôi xoè rất đẹp là <b>peacock</b>.', true, 'peacock = con công.']] },
  ];
  const partOf = (no) => Math.ceil(no / 5);

  // Hình minh hoạ (emoji hoặc chữ số) cho từ vựng; từ khó vẽ (This, Many, Some…) để trống.
  const PIC = {
    Hello: '🙋', Hi: '😃', Goodbye: '👋', 'Thank you': '🙏', Fine: '😊', "I'm": '🧒',
    Name: '📛', Six: '6', Seven: '7', Eight: '8', Nine: '9', Ten: '10', 'Birthday cake': '🎂',
    Friend: '👫', This: '👇', That: '👉', Teacher: '🧑‍🏫', Mr: '👨', Ms: '👩',
    Face: '🙂', Hand: '✋', Ear: '👂', Eye: '👁️', Nose: '👃', Mouth: '👄', Hair: '💇', Touch: '👆', Open: '😮',
    Hobby: '⭐', Singing: '🎤', Dancing: '💃', Drawing: '✏️', Swimming: '🏊', Running: '🏃', Painting: '🎨', Walking: '🚶', Cooking: '🍳',
    School: '🏫', Classroom: '🧑‍🎓', Library: '📚', Playground: '🤸', 'Computer room': '💻', 'Art room': '🖌️', 'Music room': '🎵', Gym: '🏋️',
    'Open your book': '📖', 'Close your book': '📕', 'Stand up': '🧍', 'Sit down': '🪑', 'Go out': '🚪', 'Speak Vietnamese': '🗣️', Please: '🙏',
    Pen: '🖊️', Ruler: '📏', Book: '📘', 'School bag': '🎒', Pencil: '✏️', 'Pencil case': '👝', Notebook: '📓',
    Colour: '🌈', Red: '🔴', Blue: '🔵', Yellow: '🟡', Green: '🟢', Orange: '🟠', Brown: '🟤', White: '⚪', Black: '⚫',
    'Break time': '🔔', 'Play chess': '♟️', 'Play volleyball': '🏐', 'Play basketball': '🏀', 'Play badminton': '🏸', 'Play word puzzles': '🧩', 'Chat with my friends': '💬', 'Play football': '⚽', 'Play table tennis': '🏓',
    Family: '👨‍👩‍👧', Father: '👨', Mother: '👩', Sister: '👧', Brother: '👦', Eleven: '11', Twelve: '12', Fourteen: '14', Eighteen: '18', Nineteen: '19',
    Job: '💼', Doctor: '🩺', Driver: '🚕', Worker: '👷', Cook: '🧑‍🍳', Farmer: '🧑‍🌾', Singer: '🧑‍🎤', Nurse: '👩‍⚕️',
    House: '🏠', 'Living room': '🛋️', Bedroom: '🛏️', Kitchen: '🍽️', Bathroom: '🛁', Chair: '🪑', Lamp: '💡',
    Bed: '🛏️', Door: '🚪', Window: '🪟', Big: '🐘', Small: '🐭', New: '✨', Old: '🏚️',
    Beans: '🫘', Fish: '🐟', Meat: '🥩', Chicken: '🍗', Eggs: '🥚', Juice: '🧃', Milk: '🥛', Water: '💧',
    Pet: '🐾', Bird: '🐦', Parrot: '🦜', Rabbit: '🐰', Cat: '🐱', Dog: '🐶',
    Toy: '🪀', Car: '🚗', Kite: '🪁', Train: '🚂', Plane: '✈️', Truck: '🚚', Bus: '🚌', Ship: '🚢', 'Teddy bear': '🧸',
    Writing: '✍️', Reading: '📖', 'Playing basketball': '⛹️', 'Drawing a picture': '🖼️', 'Watching TV': '📺', 'Listening to music': '🎧',
    Outdoor: '🌳', Park: '🏞️', Skating: '🛼', Cycling: '🚴', 'Flying a kite': '🪁',
    Zoo: '🎪', Tiger: '🐯', Horse: '🐴', Monkey: '🐒', Peacock: '🦚', Elephant: '🐘', Count: '🔢', Climb: '🧗',
  };
  UNITS.forEach((u) => { u.vocab = u.vocab.map(([en, vi]) => (PIC[en] ? [en, vi, PIC[en]] : [en, vi])); });

  // ---- Sinh câu hỏi ----
  const ALL_VOCAB = UNITS.flatMap((u) => u.vocab);
  const ANSWERS = UNITS.flatMap((u) => u.pats.filter((p) => p[1]).map((p) => ({ no: u.no, a: p[1] })));
  const pick = (correct, pools, key) => {
    const out = [];
    for (const pool of pools) for (const x of pool) {
      const v = key(x);
      if (out.length < 3 && v !== correct && !out.includes(v)) out.push(v);
    }
    return [correct].concat(out);
  };
  const rot = (arr, i) => arr.slice(i).concat(arr.slice(0, i));
  const first = (s) => s.split(/[\s,.]/)[0];
  const yn = (s) => /^(Yes|No)\b/.test(s);
  const seen = new Set();
  const add = (list, q) => { const k = q.q + '|' + (q.pic || ''); if (!seen.has(k)) { seen.add(k); list.push(q); } };

  const LESSONS = UNITS.map((u, ui) => {
    const qs = [];
    const c = (x) => `u${u.no}-${x}`;
    u.vocab.forEach(([en, vi], i) => {
      const others = rot(u.vocab, i + 1);
      add(qs, { c: c('tu'), t: 'mcq', q: `<b>${en}</b> nghĩa là gì?`, o: pick(vi, [others, ALL_VOCAB], (x) => x[1]), e: `${en} = ${vi.toLowerCase()}.` });
      add(qs, { c: c('tu'), t: 'mcq', q: `"<b>${vi}</b>" trong tiếng Anh là gì?`, o: pick(en, [rot(others, 1), ALL_VOCAB], (x) => x[0]), e: `${vi} = ${en}.` });
    });
    // Câu hỏi nhìn hình
    const withPic = u.vocab.filter((v) => v[2]);
    withPic.forEach(([en, vi, pic], i) => {
      const others = rot(u.vocab, u.vocab.findIndex((v) => v[0] === en) + 1);
      add(qs, { c: c('hinh'), t: 'mcq', q: 'Hình này là từ nào?', pic, o: pick(en, [others.filter((v) => v[2]), others, ALL_VOCAB], (x) => x[0]), e: `${pic} = ${en} (${vi.toLowerCase()}).` });
      if (withPic.length >= 4) {
        const op = pick(pic, [rot(withPic, i + 1)], (x) => x[2]);
        if (op.length === 4) add(qs, { c: c('hinh'), t: 'mcq', q: `Chọn hình đúng với từ <b>${en}</b>`, picOpts: true, o: op, e: `${en} = ${vi.toLowerCase()} ${pic}` });
      }
    });
    u.pats.filter((p) => p[1]).forEach(([q, a, , va], i) => {
      const pool = rot(ANSWERS, (ui * 3 + i * 7) % ANSWERS.length).filter((x) => x.no !== u.no && first(x.a) !== first(a) && !(yn(a) && yn(x.a)));
      add(qs, { c: c('cau'), t: 'mcq', q: `Chọn câu đáp phù hợp: <b>${q}</b>`, o: pick(a, [pool], (x) => x.a), e: `${q} → ${a} (${va})` });
    });
    u.gram.forEach((g) => {
      if (g[0] === 'tf') add(qs, { c: c('np'), t: 'tf', q: g[1], a: g[2], e: g[3] });
      else add(qs, { c: c('np'), t: 'mcq', q: g[0], o: [g[1]].concat(g[2]), e: g[3] });
    });
    const sum = [`Từ mới: ${u.vocab.map((v) => `<b>${v[0]}</b> (${v[1].toLowerCase()})`).join(', ')}.`]
      .concat(u.pats.filter((p) => p[1]).map((p) => `<b>${p[0]}</b> → <b>${p[1]}</b>`))
      .concat(u.note);
    return { id: `ta3-u${u.no}`, part: partOf(u.no), no: u.no, title: `${u.title} (${u.vi})`, figure: { 4: 'face', 13: 'house' }[u.no],
      summary: sum, questions: qs, vocab: u.vocab, pats: u.pats, note: u.note };
  });

  const SUBJECT = { id: 'tienganh', grade: 3, name: 'Tiếng Anh', book: 'Global Success – Kết nối tri thức', icon: '🔤', lessonWord: 'Unit', parts: PARTS, lessons: LESSONS };
  const api = { SUBJECT };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.ONTAP_SUBJECTS = root.ONTAP_SUBJECTS || []).push(SUBJECT);
})(typeof window !== 'undefined' ? window : globalThis);
