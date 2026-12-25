/*
 * Ngân hàng câu hỏi ôn tập Tiếng Việt 3 — theo bộ sách Kết nối tri thức với cuộc sống.
 * Mỗi bài đọc: tóm tắt, kiến thức cần nhớ, từ ngữ, câu hỏi đọc hiểu, đúng/sai,
 * luyện viết – chính tả (bài Viết) và luyện từ và câu (bài Luyện tập).
 * Dữ liệu từng bài nằm trong mảng DATA bên dưới; các tệp tieng-viet-3-*.js dựng phần học,
 * khái niệm và đề kiểm tra từ đó.
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;

  const PARTS = [
    { id: 1, short: 'Tập 1 · chủ điểm 1', name: 'Tập 1 · Những trải nghiệm thú vị' },
    { id: 2, short: 'Tập 1 · chủ điểm 2', name: 'Tập 1 · Cổng trường rộng mở' },
    { id: 3, short: 'Tập 1 · chủ điểm 3', name: 'Tập 1 · Mái nhà yêu thương' },
    { id: 4, short: 'Tập 1 · chủ điểm 4', name: 'Tập 1 · Cộng đồng gắn bó' },
    { id: 5, short: 'Tập 2 · chủ điểm 1', name: 'Tập 2 · Những sắc màu thiên nhiên' },
    { id: 6, short: 'Tập 2 · chủ điểm 2', name: 'Tập 2 · Bài học từ cuộc sống' },
    { id: 7, short: 'Tập 2 · chủ điểm 3', name: 'Tập 2 · Đất nước ngàn năm' },
    { id: 8, short: 'Tập 2 · chủ điểm 4', name: 'Tập 2 · Trái Đất của chúng mình' },
  ];
  const partOf = (tap, no) => (tap - 1) * 4 + Math.min(4, Math.ceil(no / 8));

  // Đề viết đoạn văn theo chủ điểm (dùng cho tự luận của đề kiểm tra)
  const WRITE = {
    1: [['Viết đoạn văn (4–5 câu) kể về một trải nghiệm đáng nhớ của em trong mùa hè.', 'Nêu được trải nghiệm là gì, ở đâu, với ai (0,5 điểm). Kể được việc làm, cảm xúc của em; câu viết đúng, có dấu chấm cuối câu (0,5 điểm).'],
      ['Viết 3–4 câu kể về một việc em đã tự làm được (ví dụ: tập bơi, nấu ăn, tưới cây…).', 'Nêu được việc làm và các bước làm (0,5 điểm). Nói được cảm xúc của em; câu rõ ý, đúng chính tả (0,5 điểm).']],
    2: [['Viết đoạn văn (4–5 câu) nêu tình cảm, cảm xúc của em về ngôi trường hoặc lớp học của em.', 'Giới thiệu được trường/lớp (0,25 điểm). Nêu được điều em yêu thích (0,5 điểm). Bày tỏ tình cảm, câu viết đúng (0,25 điểm).'],
      ['Viết 3–4 câu kể về một thầy cô giáo mà em yêu quý.', 'Nêu được tên, đặc điểm của thầy cô (0,5 điểm). Kể việc thầy cô làm và tình cảm của em (0,5 điểm).']],
    3: [['Viết đoạn văn (4–5 câu) kể về một người thân trong gia đình em.', 'Giới thiệu người thân (0,25 điểm). Tả vài đặc điểm, việc làm của người đó (0,5 điểm). Nêu tình cảm của em (0,25 điểm).'],
      ['Viết 3–4 câu kể về một việc em đã làm để giúp đỡ ông bà hoặc bố mẹ.', 'Nêu được việc làm cụ thể (0,5 điểm). Nói được cảm xúc của em và của người thân (0,5 điểm).']],
    4: [['Viết đoạn văn (4–5 câu) nêu tình cảm, cảm xúc của em về một người lao động mà em biết (bác nông dân, cô lao công, chú bộ đội…).', 'Nêu được người đó làm nghề gì, làm những việc gì (0,5 điểm). Bày tỏ tình cảm, sự biết ơn; câu đúng (0,5 điểm).'],
      ['Viết 3–4 câu giới thiệu một đồ chơi hoặc đồ vật mà em yêu thích.', 'Nêu được tên, hình dáng, màu sắc (0,5 điểm). Nêu công dụng và tình cảm của em (0,5 điểm).']],
    5: [['Viết đoạn văn (4–5 câu) tả một cảnh vật thiên nhiên mà em yêu thích (bầu trời, cơn mưa, dòng sông…).', 'Nêu được cảnh vật (0,25 điểm). Tả được màu sắc, âm thanh, hình ảnh, có thể dùng so sánh (0,5 điểm). Nêu cảm nghĩ (0,25 điểm).'],
      ['Viết 3–4 câu tả một cây hoặc một con vật mà em yêu thích.', 'Nêu được tên và vài đặc điểm nổi bật (0,5 điểm). Nêu lợi ích hoặc tình cảm của em; câu viết đúng (0,5 điểm).']],
    6: [['Viết đoạn văn (4–5 câu) nêu một bài học em rút ra từ một câu chuyện em đã đọc.', 'Nêu được tên câu chuyện, nhân vật (0,25 điểm). Kể ngắn điều xảy ra (0,25 điểm). Nêu được bài học phù hợp (0,5 điểm).'],
      ['Viết 3–4 câu nêu ý kiến của em: Vì sao chúng ta nên tập thể dục mỗi ngày?', 'Nêu được ít nhất 2 lí do hợp lí (khoẻ mạnh, học tốt…) (0,75 điểm). Câu viết đúng, rõ ý (0,25 điểm).']],
    7: [['Viết đoạn văn (4–5 câu) giới thiệu một cảnh đẹp của quê hương, đất nước mà em biết.', 'Nêu được tên, vị trí cảnh đẹp (0,25 điểm). Tả được điều nổi bật (0,5 điểm). Bày tỏ niềm tự hào, yêu mến (0,25 điểm).'],
      ['Viết 3–4 câu kể về một nhân vật lịch sử mà em biết (Hai Bà Trưng, Bác Hồ…).', 'Nêu được tên và việc làm nổi bật của nhân vật (0,5 điểm). Nêu tình cảm, lòng biết ơn của em (0,5 điểm).']],
    8: [['Viết đoạn văn (4–5 câu) nêu những việc em có thể làm để bảo vệ Trái Đất.', 'Nêu được ít nhất 3 việc làm cụ thể (tiết kiệm điện nước, bỏ rác đúng nơi, trồng cây…) (0,75 điểm). Câu viết đúng (0,25 điểm).'],
      ['Viết 3–4 câu giới thiệu một môn thể thao hoặc một đồ vật có ích (ví dụ rô-bốt) mà em thích.', 'Nêu được tên và đặc điểm (0,5 điểm). Nêu lợi ích và tình cảm của em (0,5 điểm).']],
  };

  const DATA = [
 {
  "tap": 1,
  "no": 1,
  "title": "Ngày gặp lại",
  "kind": "truyện",
  "author": "Minh Dương",
  "story": "Hết hè, Chi mở cửa sổ đón nắng đầu thu thì Sơn đến, giơ tặng Chi một chiếc diều rất xinh. Sơn kể mùa hè về quê được theo ông bà trồng rau, câu cá và chiều chiều thả diều cùng bạn. Chi lúc đầu thấy buồn vì không được đi đâu. Nhưng Sơn nhắc Chi đã biết đi xe đạp, thế là Chi vui vẻ kể chuyện bố dạy mình đạp xe. Hai bạn thi nhau kể những trải nghiệm mùa hè.",
  "sum": [
   "Bài đọc kể về cuộc gặp lại của hai bạn Chi và Sơn sau kì nghỉ hè.",
   "Sơn về quê: trồng rau, câu cá, thả diều; Chi ở nhà được bố dạy đi xe đạp.",
   "Mỗi mùa hè đều có trải nghiệm đáng nhớ, dù đi xa hay ở nhà.",
   "Mùa hè sẽ theo các bạn vào lớp vì các bạn vẫn nhớ và kể cho nhau nghe chuyện mùa hè."
  ],
  "words": [
   [
    "trải nghiệm",
    "tự mình làm, tự mình trải qua một việc gì đó"
   ],
   [
    "đen nhẻm",
    "da đen sạm vì phơi nắng nhiều"
   ],
   [
    "bon bon",
    "(xe) chạy đều, nhanh và êm"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Ngày gặp lại</i>, Sơn mang gì đến tặng Chi?",
    "o": [
     "Một chiếc diều rất xinh",
     "Một chiếc xe đạp",
     "Một giỏ rau",
     "Một con cá"
    ],
    "e": "Sơn giơ chiếc diều rất xinh, vẫy rối rít: Cho cậu này."
   },
   {
    "q": "Trong bài <i>Ngày gặp lại</i>, câu chuyện diễn ra vào lúc nào?",
    "o": [
     "Ngày cuối hè, trước hôm khai giảng năm học mới",
     "Giữa kì nghỉ hè",
     "Ngày Tết Nguyên đán",
     "Cuối năm học"
    ],
    "e": "Thế là hết hè rồi. Ngày mai bắt đầu năm học mới."
   },
   {
    "q": "Trong bài <i>Ngày gặp lại</i>, chi tiết nào cho thấy Chi vui khi gặp Sơn?",
    "o": [
     "Chi mừng rỡ chạy ra",
     "Chi đóng cửa sổ lại",
     "Chi ngồi im trong nhà",
     "Chi đạp xe đi chơi"
    ],
    "e": "Thấy Sơn ngoài cổng, Chi mừng rỡ chạy ra."
   },
   {
    "q": "Trong bài <i>Ngày gặp lại</i>, ở quê Sơn được theo ông bà làm gì?",
    "o": [
     "Trồng rau, câu cá",
     "Đi bơi ở biển",
     "Học vẽ tranh",
     "Đi tham quan thành phố"
    ],
    "e": "Sơn kể ở quê, cậu được theo ông bà đi trồng rau, câu cá."
   },
   {
    "q": "Trong bài <i>Ngày gặp lại</i>, khi diều lên cao, Sơn làm gì?",
    "o": [
     "Nằm lăn ra bãi cỏ ngắm trời",
     "Chạy về nhà ăn cơm",
     "Cắt dây cho diều bay đi",
     "Ngồi đọc truyện"
    ],
    "e": "Khi diều lên cao, cậu nằm lăn ra bãi cỏ ngắm trời."
   },
   {
    "q": "Trong bài <i>Ngày gặp lại</i>, vì sao lúc đầu Chi thấy buồn?",
    "o": [
     "Vì Chi nghĩ mình chẳng được đi đâu",
     "Vì Chi bị ốm",
     "Vì Chi làm hỏng chiếc diều",
     "Vì Sơn không chơi với Chi"
    ],
    "e": "Chi chợt thấy buồn: Tớ chẳng được đi đâu."
   },
   {
    "q": "Trong bài <i>Ngày gặp lại</i>, mùa hè Chi đã học được điều gì?",
    "o": [
     "Đi xe đạp",
     "Bơi lội",
     "Thả diều",
     "Câu cá"
    ],
    "e": "Chi kể bố dạy Chi đi xe đạp, bây giờ Chi đã đạp xe bon bon."
   },
   {
    "q": "Trong bài <i>Ngày gặp lại</i>, vì sao mùa hè sẽ theo các bạn vào lớp?",
    "o": [
     "Vì các bạn vẫn nhớ và sẽ kể cho nhau nghe chuyện mùa hè",
     "Vì các bạn mang diều vào lớp",
     "Vì lớp học vẫn nghỉ hè",
     "Vì trời vẫn còn nóng như mùa hè"
    ],
    "e": "SGK chọn: các bạn vẫn nhớ những chuyện về mùa hè và sẽ kể cho nhau nghe."
   }
  ],
  "tf": [
   [
    "Sơn về quê từ đầu hè.",
    true,
    "Bài viết: Sơn về quê từ đầu hè."
   ],
   [
    "Chi được bố mẹ cho đi du lịch biển.",
    false,
    "Chi ở nhà tập xe đạp, bố dạy Chi đi xe."
   ],
   [
    "Sau khi biết đi xe đạp, Chi thấy con đường quen thuộc trở nên mới mẻ.",
    true,
    "Con đường quen thuộc bỗng trở nên mới mẻ."
   ]
  ],
  "viet": {
   "t": "Phân biệt c/k",
   "rule": "Viết <b>k</b> khi đứng trước <b>e, ê, i</b> (kéo, kệ, kính). Viết <b>c</b> khi đứng trước các âm còn lại (cá, cờ, cửa).",
   "qs": [
    {
     "q": "Điền <b>c</b> hay <b>k</b>: cái …éo",
     "o": [
      "k",
      "c",
      "q",
      "g"
     ],
     "e": "Trước e ta viết k: cái kéo."
    },
    {
     "q": "Từ nào viết đúng chính tả (ôn bài <i>Ngày gặp lại</i>)?",
     "o": [
      "cần câu",
      "kần câu",
      "cần kâu",
      "kần kâu"
     ],
     "e": "Trước â viết c: cần câu."
    },
    {
     "q": "Tên đồ vật nào bắt đầu bằng <b>k</b>?",
     "o": [
      "kìm",
      "cân",
      "cờ",
      "cửa"
     ],
     "e": "Kìm bắt đầu bằng k vì đứng trước i."
    },
    {
     "q": "Điền <b>c</b> hay <b>k</b>: con …iến",
     "o": [
      "k",
      "c",
      "gh",
      "ng"
     ],
     "e": "Trước i viết k: con kiến."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 2,
  "title": "Về thăm quê",
  "kind": "bài thơ",
  "author": "Xuân Hoài",
  "story": "Nghỉ hè, bạn nhỏ thích nhất là được theo mẹ về quê thăm bà. Bà mừng lắm khi thấy cháu vào ngõ. Vườn bà có nhiều cây trái, bà chẳng mấy khi ăn mà để dành cho cháu về hái. Khi cháu mồ hôi nhễ nhại, bà quạt liền tay và kể chuyện cho cháu nghe.",
  "sum": [
   "Bài thơ nói về niềm vui của bạn nhỏ khi được theo mẹ về quê thăm bà.",
   "Bà rất thương cháu: để dành quả cho cháu hái, quạt cho cháu, kể chuyện cho cháu nghe.",
   "Bạn nhỏ yêu thương bà, thấy bà mỗi năm mỗi gầy, chắc bà luôn vất vả.",
   "Hình ảnh đẹp: Từ tay bà gió đến / Thơm bao hương quả vườn."
  ],
  "words": [
   [
    "nhễ nhại",
    "(mồ hôi) ra nhiều, ướt đẫm"
   ],
   [
    "để dành",
    "giữ lại để dùng sau"
   ],
   [
    "chập chờn",
    "lúc rõ lúc không, khi có khi mất"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Về thăm quê</i>, nghỉ hè bạn nhỏ thích nhất điều gì?",
    "o": [
     "Được theo mẹ về quê",
     "Được đi biển",
     "Được ở nhà xem ti vi",
     "Được đi cắm trại"
    ],
    "e": "Nghỉ hè em thích nhất / Được theo mẹ về quê."
   },
   {
    "q": "Trong bài <i>Về thăm quê</i>, bà thế nào khi thấy cháu vào ngõ?",
    "o": [
     "Bà mừng ghê",
     "Bà ngạc nhiên",
     "Bà đang ngủ",
     "Bà đi chợ vắng"
    ],
    "e": "Bà em cũng mừng ghê / Khi thấy em vào ngõ."
   },
   {
    "q": "Trong bài <i>Về thăm quê</i>, mảnh vườn của bà có gì?",
    "o": [
     "Bao nhiêu là thứ cây",
     "Chỉ có hoa hồng",
     "Một cái ao lớn",
     "Toàn cỏ dại"
    ],
    "e": "Mảnh vườn quê bé nhỏ / Bao nhiêu là thứ cây."
   },
   {
    "q": "Trong bài <i>Về thăm quê</i>, vì sao quả trong vườn bà còn nhiều?",
    "o": [
     "Vì bà để dành cho cháu về hái",
     "Vì bà không thích ăn quả",
     "Vì quả còn xanh chưa ăn được",
     "Vì bà đem bán hết"
    ],
    "e": "Bà bảo thích để dành / Cho cháu về ra hái."
   },
   {
    "q": "Trong bài <i>Về thăm quê</i>, câu thơ Bà mỗi năm mỗi gầy / Chắc bà luôn vất vả cho thấy điều gì về bạn nhỏ?",
    "o": [
     "Bạn nhỏ rất yêu và thương bà",
     "Bạn nhỏ không thích về quê",
     "Bạn nhỏ muốn bà làm nhiều hơn",
     "Bạn nhỏ sợ bà"
    ],
    "e": "SGK: những câu thơ cho thấy bạn nhỏ rất yêu và thương bà."
   },
   {
    "q": "Trong bài <i>Về thăm quê</i>, khi cháu mồ hôi nhễ nhại, bà làm gì?",
    "o": [
     "Bà quạt liền tay",
     "Bà bảo cháu đi tắm",
     "Bà bật điều hòa",
     "Bà đưa cháu đi ngủ"
    ],
    "e": "Em mồ hôi nhễ nhại / Bà theo quạt liền tay."
   },
   {
    "q": "Trong bài <i>Về thăm quê</i>, việc nào KHÔNG phải là việc bà làm cho cháu?",
    "o": [
     "Dạy cháu đi xe đạp",
     "Để dành quả cho cháu",
     "Quạt cho cháu",
     "Kể chuyện cho cháu nghe"
    ],
    "e": "Bà để dành quả, quạt và kể chuyện cho cháu; bài không nói bà dạy đi xe đạp."
   },
   {
    "q": "Trong bài <i>Về thăm quê</i>, vì sao bạn nhỏ thấy vui trong kì nghỉ hè ở quê?",
    "o": [
     "Vì được ở bên bà, có vườn cây trái, được nghe bà kể chuyện",
     "Vì được đi học thêm",
     "Vì ở quê có nhiều đồ chơi điện tử",
     "Vì không phải gặp ai"
    ],
    "e": "Bạn được về chơi với bà, ở quê có vườn nhiều cây trái, được nghe bà kể chuyện."
   }
  ],
  "tf": [
   [
    "Bạn nhỏ về quê cùng với mẹ.",
    true,
    "Được theo mẹ về quê."
   ],
   [
    "Bà ăn hết quả trong vườn trước khi cháu về.",
    false,
    "Quả bà chẳng mấy lúc ăn, để dành cho cháu."
   ],
   [
    "Bạn nhỏ nghe bà kể chuyện trong làn gió thơm hương quả vườn.",
    true,
    "Thoáng nghe bà kể chuyện / Gió thơm say chập chờn."
   ]
  ],
  "viet": {
   "t": "Viết hoa tên riêng: Đông Anh",
   "rule": "Tên riêng chỉ địa danh phải viết hoa chữ cái đầu của mỗi tiếng, ví dụ: Đông Anh. Chữ đầu câu cũng phải viết hoa.",
   "qs": [
    {
     "q": "Tên riêng nào viết đúng (ôn bài <i>Về thăm quê</i>)?",
     "o": [
      "Đông Anh",
      "đông anh",
      "Đông anh",
      "đông Anh"
     ],
     "e": "Viết hoa chữ cái đầu mỗi tiếng: Đông Anh."
    },
    {
     "q": "Trong câu ca dao Ai về thăm huyện Đông Anh, những chữ nào phải viết hoa?",
     "o": [
      "Ai, Đông, Anh",
      "Ai, huyện",
      "về, thăm",
      "huyện, Anh"
     ],
     "e": "Viết hoa chữ đầu câu (Ai) và tên riêng (Đông Anh)."
    },
    {
     "q": "Cuối câu kể, ta đặt dấu gì?",
     "o": [
      "Dấu chấm",
      "Dấu phẩy",
      "Dấu chấm hỏi",
      "Dấu gạch ngang"
     ],
     "e": "Câu kể kết thúc bằng dấu chấm."
    },
    {
     "q": "Câu ca dao về huyện Đông Anh nhắc đến công trình nào do tiên xây?",
     "o": [
      "Loa thành",
      "Chùa Một Cột",
      "Cầu Long Biên",
      "Hồ Gươm"
     ],
     "e": "Nhớ thăm giếng Ngọc, Loa thành tiên xây."
    }
   ]
  },
  "ltvc": {
   "t": "Từ ngữ chỉ sự vật, hoạt động. Câu giới thiệu, câu nêu hoạt động",
   "rule": "Từ chỉ sự vật là từ chỉ người, con vật, đồ vật, cây cối (bác nông dân, con trâu). Từ chỉ hoạt động là từ chỉ việc làm (gặt lúa, gặm cỏ). Câu giới thiệu thường có dạng Ai là gì; câu nêu hoạt động cho biết Ai làm gì.",
   "qs": [
    {
     "q": "Từ nào là từ chỉ hoạt động?",
     "o": [
      "gặt lúa",
      "con vịt",
      "bác nông dân",
      "cánh đồng"
     ],
     "e": "Gặt lúa là việc làm của bác nông dân."
    },
    {
     "q": "Từ nào là từ chỉ con vật?",
     "o": [
      "con trâu",
      "thả diều",
      "bơi lội",
      "em bé"
     ],
     "e": "Con trâu là từ chỉ con vật."
    },
    {
     "q": "Câu nào là câu giới thiệu (ôn bài <i>Về thăm quê</i>)?",
     "o": [
      "Con trâu là đầu cơ nghiệp của nhà nông.",
      "Con trâu đang gặm cỏ.",
      "Đàn vịt bơi lội dưới ao.",
      "Em bé cưỡi trâu ra đồng."
     ],
     "e": "Câu giới thiệu có dạng Ai/cái gì là gì."
    },
    {
     "q": "Câu nào là câu nêu hoạt động (ôn bài <i>Về thăm quê</i>)?",
     "o": [
      "Các cô bác nông dân đang gặt lúa.",
      "Các cô bác nông dân là những người làm ra lúa gạo.",
      "Cánh đồng lúa rất rộng.",
      "Đây là con trâu nhà em."
     ],
     "e": "Câu nêu hoạt động cho biết ai đang làm gì: đang gặt lúa."
    },
    {
     "q": "Ghép từ ngữ để tạo câu đúng: Bầy ong …",
     "o": [
      "bay đi tìm hoa",
      "bơi dưới hồ nước",
      "gặm cỏ ngoài đồng",
      "hót trong vòm cây"
     ],
     "e": "Bầy ong bay đi tìm hoa."
    },
    {
     "q": "Trong câu Chim chóc đua nhau hót trong vòm cây, từ nào chỉ hoạt động?",
     "o": [
      "hót",
      "chim chóc",
      "vòm cây",
      "trong"
     ],
     "e": "Hót là hoạt động của chim chóc."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 3,
  "title": "Cánh rừng trong nắng",
  "kind": "bài văn miêu tả",
  "author": "Vũ Hùng",
  "story": "Bạn nhỏ sống ở một làng lưng Trường Sơn, được ông dẫn cùng mấy bạn đi thăm rừng vào một ngày nắng ráo. Trong rừng, cây cối xanh um, suối chảy róc rách, chim hót líu lo, những chú sóc nâu nhảy thoăn thoắt trên cành. Khi nắng nhạt, các bạn ra về mà thấy tiếc nuối. Trên đường về, ông kể về những cánh rừng ngày xưa có bầy vượn, đàn hươu nai và những vạt cỏ đẫm sương.",
  "sum": [
   "Bài đọc tả vẻ đẹp của cánh rừng trong nắng qua chuyến đi thăm rừng cùng ông.",
   "Âm thanh trong rừng: tiếng suối róc rách, tiếng chim hót líu lo.",
   "Cây vươn cao đón nắng, thân thẳng tắp, tán lá tròn xoe; sóc nâu cong đuôi nhảy thoăn thoắt.",
   "Các bạn nhỏ rất thích chuyến đi nên lúc về thấy tiếc nuối; cần yêu quý, bảo vệ rừng."
  ],
  "words": [
   [
    "trùng điệp",
    "nhiều lớp nối tiếp nhau không dứt"
   ],
   [
    "róc rách",
    "tiếng nước chảy nhẹ qua khe đá"
   ],
   [
    "thoăn thoắt",
    "(cử động) rất nhanh, nhẹ nhàng"
   ],
   [
    "tiếc nuối",
    "muốn còn ở lại, không muốn rời đi"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Cánh rừng trong nắng</i>, làng của bạn nhỏ ở đâu?",
    "o": [
     "Ở lưng Trường Sơn, giữa vùng núi non trùng điệp",
     "Ở ven biển",
     "Ở giữa thành phố lớn",
     "Ở bên bờ sông Hồng"
    ],
    "e": "Làng tôi ở lưng Trường Sơn, giữa vùng núi non trùng điệp."
   },
   {
    "q": "Trong bài <i>Cánh rừng trong nắng</i>, ai dẫn các bạn nhỏ đi thăm rừng?",
    "o": [
     "Ông của bạn nhỏ",
     "Cô giáo",
     "Bố của bạn nhỏ",
     "Chú kiểm lâm"
    ],
    "e": "Tôi và mấy đứa bạn được ông tôi cho đi thăm rừng."
   },
   {
    "q": "Trong bài <i>Cánh rừng trong nắng</i>, ông đưa cho mỗi bạn vật gì để che nắng?",
    "o": [
     "Một tàu lá cọ",
     "Một chiếc mũ",
     "Một cái ô",
     "Một chiếc nón lá"
    ],
    "e": "Ông đưa cho mỗi đứa một tàu lá cọ che nắng."
   },
   {
    "q": "Trong bài <i>Cánh rừng trong nắng</i>, đi trong rừng các bạn nghe thấy âm thanh gì?",
    "o": [
     "Tiếng suối róc rách và tiếng chim hót líu lo",
     "Tiếng sóng biển ầm ầm",
     "Tiếng còi xe inh ỏi",
     "Tiếng mưa rơi lộp độp"
    ],
    "e": "Nghe rất rõ tiếng suối róc rách và tiếng chim hót líu lo."
   },
   {
    "q": "Trong bài <i>Cánh rừng trong nắng</i>, cây cối được tả thế nào?",
    "o": [
     "Vươn ngọn cao tít đón nắng, thân thẳng tắp, tán lá tròn xoe",
     "Thấp lè tè, lá vàng úa",
     "Trơ trụi không còn lá",
     "Cong queo, đổ rạp xuống đất"
    ],
    "e": "Cây cối vươn ngọn lên cao tít đón nắng. Nhiều cây thân thẳng tắp, tán lá tròn xoe."
   },
   {
    "q": "Trong bài <i>Cánh rừng trong nắng</i>, những con sóc nâu làm gì khi thấy có người đi tới?",
    "o": [
     "Dừng cả lại, nhìn ngơ ngác",
     "Chạy đến xin ăn",
     "Kêu chí chóe đuổi theo",
     "Trốn xuống suối"
    ],
    "e": "Thấy có người đi tới, chúng dừng cả lại, nhìn ngơ ngác."
   },
   {
    "q": "Trong bài <i>Cánh rừng trong nắng</i>, trên đường về ông kể chuyện gì?",
    "o": [
     "Những cánh rừng thuở xưa",
     "Chuyện ông đi bộ đội",
     "Chuyện cổ tích Tấm Cám",
     "Chuyện về biển cả"
    ],
    "e": "Trên đường, ông kể về những cánh rừng thuở xưa."
   },
   {
    "q": "Trong bài <i>Cánh rừng trong nắng</i>, vì sao biết các bạn nhỏ rất thích chuyến đi?",
    "o": [
     "Vì lúc ra về các bạn thấy tiếc nuối",
     "Vì các bạn muốn về nhà sớm",
     "Vì các bạn ngủ quên trong rừng",
     "Vì các bạn mang được sóc về nhà"
    ],
    "e": "Chúng tôi ra về trong tiếc nuối."
   }
  ],
  "tf": [
   [
    "Hôm đi thăm rừng là một ngày mưa to.",
    false,
    "Hôm đó là một ngày nắng ráo."
   ],
   [
    "Ông kể ngày xưa có đàn hươu nai rủ nhau ra suối.",
    true,
    "Đàn hươu nai xinh đẹp và hiền lành rủ nhau ra suối."
   ],
   [
    "Mặt trời chiếu những luồng sáng qua kẽ lá.",
    true,
    "Câu này có trong bài đọc."
   ]
  ],
  "viet": {
   "t": "Phân biệt g/gh",
   "rule": "Viết <b>gh</b> khi đứng trước <b>e, ê, i</b> (ghế, ghi nhớ). Viết <b>g</b> trước các âm còn lại (gấu, gà gô, gậy).",
   "qs": [
    {
     "q": "Điền <b>g</b> hay <b>gh</b>: cái …ế",
     "o": [
      "gh",
      "g",
      "ng",
      "ngh"
     ],
     "e": "Trước ê viết gh: cái ghế."
    },
    {
     "q": "Từ nào viết đúng chính tả (ôn bài <i>Cánh rừng trong nắng</i>)?",
     "o": [
      "ghi nhớ",
      "gi nhớ",
      "gì nhớ",
      "ghì nhớ"
     ],
     "e": "Trước i viết gh: ghi nhớ."
    },
    {
     "q": "Tên con vật nào viết đúng?",
     "o": [
      "báo gấm",
      "báo ghấm",
      "báo ghâm",
      "báo gắm"
     ],
     "e": "Trước â viết g: báo gấm."
    },
    {
     "q": "Điền <b>g</b> hay <b>gh</b>: chống …ậy",
     "o": [
      "g",
      "gh",
      "ngh",
      "q"
     ],
     "e": "Trước â viết g: cái gậy."
    },
    {
     "q": "Trong đoạn nghe – viết, từ nào được nhắc là dễ viết sai?",
     "o": [
      "thuở xưa",
      "thủa xưa",
      "thuở sưa",
      "thủa sưa"
     ],
     "e": "Viết đúng: thuở xưa."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 4,
  "title": "Lần đầu ra biển",
  "kind": "truyện",
  "author": "Theo Nguyễn Văn Chương",
  "story": "Nghỉ hè, Thắng ở Hà Nội được bố cho vào Quy Nhơn thăm bác. Lần đầu thấy biển, Thắng reo lên và chạy ào ra bãi cát, đứng ngây ra ngắm biển rộng và xanh. Thắng thấy một con vật bé tẹo chạy rất nhanh trên cát, đó là con còng gió. Thắng làm quen với bạn Hải, được Hải dẫn đi dọc bờ biển và hẹn chiều mai lại gặp nhau.",
  "sum": [
   "Bài đọc kể lần đầu tiên Thắng được ra biển và làm quen với bạn mới là Hải.",
   "Biển hiện ra rất rộng, rất xanh, không nhìn thấy bờ bên kia.",
   "Thắng thích thú với con còng gió chạy rất nhanh; Hải thân thiện, dẫn Thắng đi chơi.",
   "Kiến thức: từ ngữ chỉ đặc điểm (màu sắc, hình dáng, kích thước, hương vị)."
  ],
  "words": [
   [
    "còng gió",
    "con vật nhỏ giống cua, sống ở bãi cát ven biển, chạy rất nhanh"
   ],
   [
    "reo toáng",
    "reo lên rất to vì vui"
   ],
   [
    "rón rén",
    "đi nhẹ nhàng, khẽ khàng để không gây tiếng động"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Lần đầu ra biển</i>, khi thấy biển Thắng đã làm gì?",
    "o": [
     "Reo toáng lên, chạy ào ra bãi cát",
     "Ngồi khóc vì sợ",
     "Quay về khách sạn",
     "Nhảy ngay xuống nước bơi"
    ],
    "e": "Thắng reo toáng lên, vượt qua bố và anh Thái chạy ào ra bãi cát."
   },
   {
    "q": "Trong bài <i>Lần đầu ra biển</i>, biển hiện ra trước mắt Thắng thế nào?",
    "o": [
     "Rộng quá, xanh quá, không thấy bờ bên kia",
     "Nhỏ như cái hồ",
     "Đục ngầu và có nhiều sóng to",
     "Toàn đá, không có cát"
    ],
    "e": "Biển rộng quá, xanh quá, chẳng nhìn thấy bờ biển kia đâu."
   },
   {
    "q": "Trong bài <i>Lần đầu ra biển</i>, Thắng chú ý đến con vật nào trên bãi biển?",
    "o": [
     "Con còng gió",
     "Con cua đá",
     "Con sao biển",
     "Con cá heo"
    ],
    "e": "Hải nói: Con còng gió, cậu không biết sao?"
   },
   {
    "q": "Trong bài <i>Lần đầu ra biển</i>, khi Thắng rón rén đến gần, con còng gió làm gì?",
    "o": [
     "Vụt một cái, biến ngay vào hang",
     "Đứng im nhìn Thắng",
     "Bò lên tay Thắng",
     "Kẹp vào chân Thắng"
    ],
    "e": "Thắng rón rén đến gần, nhưng vụt một cái, nó biến ngay vào hang."
   },
   {
    "q": "Trong bài <i>Lần đầu ra biển</i>, nhà Thắng ở đâu?",
    "o": [
     "Hà Nội",
     "Quy Nhơn",
     "Huế",
     "Đà Nẵng"
    ],
    "e": "Tớ là Thắng. Nhà tớ ở Hà Nội."
   },
   {
    "q": "Trong bài <i>Lần đầu ra biển</i>, Thắng vào Quy Nhơn để làm gì?",
    "o": [
     "Thăm bác",
     "Thăm ông bà ngoại",
     "Đi học bơi",
     "Dự thi đá bóng"
    ],
    "e": "Nghỉ hè, tớ được bố cho vào Quy Nhơn thăm bác tớ."
   },
   {
    "q": "Trong bài <i>Lần đầu ra biển</i>, Hải đã dẫn Thắng đi đâu?",
    "o": [
     "Đi dọc bờ biển, chỉ cho Thắng Mũi Én, Ghềnh Ráng",
     "Đi xem Hồ Gươm",
     "Đi câu cá trên thuyền",
     "Đi leo núi"
    ],
    "e": "Hải dẫn Thắng đi dọc bờ biển, chỉ cho bạn Mũi Én, Ghềnh Ráng."
   },
   {
    "q": "Trong bài <i>Lần đầu ra biển</i>, lúc tạm biệt, Hải hứa điều gì?",
    "o": [
     "Rủ mấy bạn ra đá bóng với Thắng và tắm biển",
     "Tặng Thắng một con còng gió",
     "Ra Hà Nội thăm Thắng ngay",
     "Dạy Thắng chèo thuyền"
    ],
    "e": "Hải hứa sẽ rủ mấy bạn ra đá bóng với Thắng và tắm biển nữa."
   }
  ],
  "tf": [
   [
    "Trước đây Thắng chưa bao giờ được thấy biển.",
    true,
    "Từ thuở bé đến giờ, Thắng đã được thấy biển bao giờ đâu."
   ],
   [
    "Thắng nói Hồ Tây rộng hơn biển.",
    false,
    "Hồ Tây rộng lắm nhưng không rộng bằng biển."
   ],
   [
    "Hai bạn hẹn chiều mai gặp lại ở bãi biển.",
    true,
    "Hai đứa hẹn chiều mai lại gặp nhau ở bãi biển này."
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ ngữ chỉ đặc điểm (màu sắc, hình dáng, kích thước, hương vị)",
   "rule": "Từ chỉ đặc điểm cho biết sự vật trông thế nào. Có từ chỉ màu sắc (vàng, trắng, nâu nhạt), từ chỉ hình dáng, kích thước (nhỏ xíu, cao nghều, dài) và từ chỉ hương vị (thơm ngát, ngọt, mặn).",
   "qs": [
    {
     "q": "Từ nào chỉ màu sắc (ôn bài <i>Lần đầu ra biển</i>)?",
     "o": [
      "nâu nhạt",
      "cao nghều",
      "thơm ngát",
      "nhỏ xíu"
     ],
     "e": "Nâu nhạt là từ chỉ màu sắc."
    },
    {
     "q": "Từ nào chỉ hình dáng, kích thước?",
     "o": [
      "cao nghều",
      "vàng ươm",
      "đắng",
      "trắng tinh"
     ],
     "e": "Cao nghều chỉ dáng cao."
    },
    {
     "q": "Từ nào chỉ hương vị?",
     "o": [
      "thơm ngát",
      "xanh ngắt",
      "lêu nghêu",
      "dài"
     ],
     "e": "Thơm ngát chỉ mùi hương."
    },
    {
     "q": "Chọn từ thích hợp: Bé chổi rơm có chiếc váy … , không ai đẹp bằng.",
     "o": [
      "vàng óng",
      "mặn chát",
      "cao nghều",
      "đen sì"
     ],
     "e": "Theo bài: Cô có chiếc váy vàng óng."
    },
    {
     "q": "Trong câu Gió lên, những cánh diều bay cao vút, từ nào chỉ đặc điểm?",
     "o": [
      "cao vút",
      "gió",
      "cánh diều",
      "bay"
     ],
     "e": "Cao vút cho biết diều bay cao thế nào."
    },
    {
     "q": "Nhóm từ nào đều chỉ hương vị?",
     "o": [
      "đắng, cay, mặn, ngọt",
      "hồng, xanh, tím, đỏ",
      "cao, thấp, to, nhỏ",
      "chạy, nhảy, bơi, hát"
     ],
     "e": "Đắng, cay, mặn, ngọt đều là vị."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 5,
  "title": "Nhật kí tập bơi",
  "kind": "nhật kí",
  "author": "Nguyễn Ngọc Mai Chi",
  "story": "Bạn nhỏ ghi nhật kí về những ngày tập bơi. Ngày đầu, mẹ đưa bạn đi bơi, bạn bị sặc nước, sợ không dám xuống nước, cuối buổi vẫn chưa thở dưới nước được nên hơi buồn. Nhờ mẹ động viên, buổi sau bạn đã quen thở dưới nước và học bơi ếch. Cuối cùng bạn đã biết bơi, thấy mình như chú cá nhỏ tung tăng trong nước.",
  "sum": [
   "Bài đọc là những trang nhật kí kể lại việc học bơi của bạn nhỏ qua từng ngày.",
   "Lúc đầu học bơi rất khó: bị sặc, sợ nước; nhờ mẹ động viên và chăm tập, bạn đã biết bơi.",
   "Bài học: kiên trì, cố gắng thì sẽ làm được việc khó.",
   "Nhật kí ghi ngày tháng ở đầu, kể việc đã làm và cảm xúc của người viết."
  ],
  "words": [
   [
    "nhật kí",
    "những trang ghi chép hằng ngày về việc mình làm, điều mình nghĩ"
   ],
   [
    "phấn khích",
    "rất vui, háo hức"
   ],
   [
    "vỗ về",
    "an ủi nhẹ nhàng cho đỡ sợ, đỡ buồn"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Nhật kí tập bơi</i>, bạn nhỏ đến bể bơi cùng ai?",
    "o": [
     "Mẹ",
     "Bố",
     "Ông",
     "Anh trai"
    ],
    "e": "Hôm nay, mẹ đưa mình đi tập bơi."
   },
   {
    "q": "Trong bài <i>Nhật kí tập bơi</i>, mẹ chuẩn bị cho bạn nhỏ những gì?",
    "o": [
     "Mũ bơi và cặp kính bơi màu hồng",
     "Phao bơi hình con vịt",
     "Một bộ quần áo mới",
     "Đôi dép và khăn tắm"
    ],
    "e": "Mẹ chuẩn bị cho một chiếc mũ bơi cùng cặp kính bơi màu hồng rất đẹp."
   },
   {
    "q": "Trong bài <i>Nhật kí tập bơi</i>, đầu tiên cô giáo dạy bạn nhỏ điều gì?",
    "o": [
     "Tập thở",
     "Bơi ếch",
     "Bơi sải",
     "Nhảy cầu"
    ],
    "e": "Đầu tiên, cô dạy mình tập thở."
   },
   {
    "q": "Trong bài <i>Nhật kí tập bơi</i>, ngày đầu bạn nhỏ cảm thấy thế nào?",
    "o": [
     "Hơi buồn vì chưa thở được dưới nước",
     "Rất tự hào vì đã biết bơi",
     "Tức giận với cô giáo",
     "Không có cảm xúc gì"
    ],
    "e": "Cuối buổi, mình vẫn chưa thở dưới nước được. Mình thấy hơi buồn."
   },
   {
    "q": "Trong bài <i>Nhật kí tập bơi</i>, khi bạn nhỏ sợ không dám xuống nước, mẹ đã làm gì?",
    "o": [
     "Vỗ về, động viên bạn mãi",
     "Mắng bạn nhát gan",
     "Đưa bạn về nhà",
     "Bắt bạn nhảy xuống nước"
    ],
    "e": "Mẹ vỗ về, động viên mình mãi. Thế là mình tiếp tục tập luyện."
   },
   {
    "q": "Trong bài <i>Nhật kí tập bơi</i>, ở buổi thứ hai bạn nhỏ học động tác gì?",
    "o": [
     "Bơi ếch",
     "Bơi bướm",
     "Bơi ngửa",
     "Lặn sâu"
    ],
    "e": "Cô dạy mình động tác bơi ếch."
   },
   {
    "q": "Trong bài <i>Nhật kí tập bơi</i>, khi đã biết bơi, bạn nhỏ thấy mình giống con gì?",
    "o": [
     "Một chú cá nhỏ tung tăng trong nước",
     "Một chú vịt con",
     "Một con rùa chậm chạp",
     "Một chú chim bay"
    ],
    "e": "Mình như một chú cá nhỏ tung tăng trong nước."
   },
   {
    "q": "Trong bài <i>Nhật kí tập bơi</i>, điều gì giúp bạn nhỏ biết bơi?",
    "o": [
     "Sự cố gắng tập luyện và lời động viên của mẹ",
     "Chiếc kính bơi màu hồng",
     "Bể bơi rất nông",
     "Bạn nhỏ đã biết bơi từ trước"
    ],
    "e": "Học bơi chẳng dễ, nhưng nhờ mẹ động viên và chăm tập, bạn đã biết bơi."
   }
  ],
  "tf": [
   [
    "Ngày đầu tập bơi, bạn nhỏ bị sặc nước.",
    true,
    "Khi thở dưới nước, mình toàn bị sặc."
   ],
   [
    "Ngay buổi đầu tiên, bạn nhỏ đã bơi được như cá.",
    false,
    "Phải đến ngày sau cùng bạn mới biết bơi."
   ],
   [
    "Cô giáo khen đồ bơi của bạn nhỏ đáng yêu.",
    true,
    "Cô giáo cũng khen đồ bơi của mình đáng yêu."
   ]
  ],
  "viet": {
   "t": "Phân biệt ng/ngh",
   "rule": "Viết <b>ngh</b> khi đứng trước <b>e, ê, i</b> (nghé, nghe, nghĩ). Viết <b>ng</b> trước các âm còn lại (ngơ ngác, người, ngẩng).",
   "qs": [
    {
     "q": "Điền <b>ng</b> hay <b>ngh</b>: Vui sao đàn …é con",
     "o": [
      "ngh",
      "ng",
      "gh",
      "g"
     ],
     "e": "Trước e viết ngh: nghé con."
    },
    {
     "q": "Điền <b>ng</b> hay <b>ngh</b>: Mắt chúng nó …ơ …ác tròn",
     "o": [
      "ng – ng",
      "ngh – ngh",
      "ng – ngh",
      "ngh – ng"
     ],
     "e": "Trước ơ và a viết ng: ngơ ngác."
    },
    {
     "q": "Từ nào viết đúng chính tả (ôn bài <i>Nhật kí tập bơi</i>)?",
     "o": [
      "ngẩng đầu",
      "nghẩng đầu",
      "ngẩng đầo",
      "nghẩng đầo"
     ],
     "e": "Trước â viết ng: ngẩng."
    },
    {
     "q": "Từ nào chỉ hoạt động và bắt đầu bằng <b>ngh</b>?",
     "o": [
      "nghĩ",
      "ngoắc tay",
      "ngủ",
      "ngồi"
     ],
     "e": "Nghĩ bắt đầu bằng ngh vì đứng trước i."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 6,
  "title": "Tập nấu ăn",
  "kind": "văn bản thông tin (hướng dẫn nấu ăn)",
  "author": "Trung Sơn",
  "story": "Một bạn nhỏ vào bếp cùng mẹ và học được cách làm món trứng đúc thịt. Bạn ghi lại nguyên liệu gồm trứng gà, thịt nạc vai, dầu ăn, nước mắm, muối, hành khô. Các bước làm là: rửa sạch thịt rồi băm hoặc xay, đập trứng trộn với thịt và gia vị rồi đánh đều, đun nóng dầu, rán vàng hai mặt, rồi bày ra đĩa. Bạn chia sẻ công thức để các bạn khác cùng làm thử.",
  "sum": [
   "Bài đọc hướng dẫn cách làm món trứng đúc thịt, gồm phần nguyên liệu và các bước thực hiện.",
   "Thứ tự: rửa và xay thịt, trộn trứng với thịt và gia vị, đun nóng dầu, rán vàng hai mặt, bày ra đĩa.",
   "Làm theo đúng thứ tự các bước thì món ăn mới ngon; trẻ em có thể vào bếp giúp bố mẹ.",
   "Kiến thức: từ chỉ hoạt động nấu ăn (kho, xào, luộc, hầm) và hoạt động di chuyển (đi, lên, xuống)."
  ],
  "words": [
   [
    "nguyên liệu",
    "những thứ cần có để làm ra món ăn"
   ],
   [
    "xay nhuyễn",
    "nghiền thật nhỏ, thật mịn"
   ],
   [
    "hỗn hợp",
    "nhiều thứ trộn lẫn với nhau"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Tập nấu ăn</i>, bạn nhỏ học làm món gì?",
    "o": [
     "Trứng đúc thịt",
     "Canh rau muống",
     "Cá kho",
     "Thịt rang"
    ],
    "e": "Mình học được công thức làm món trứng đúc thịt."
   },
   {
    "q": "Trong bài <i>Tập nấu ăn</i>, bạn nhỏ học nấu ăn cùng ai?",
    "o": [
     "Mẹ",
     "Bà",
     "Cô giáo",
     "Chị gái"
    ],
    "e": "Hôm nay, mình vào bếp cùng mẹ."
   },
   {
    "q": "Trong bài <i>Tập nấu ăn</i>, cần mấy quả trứng gà?",
    "o": [
     "3 quả",
     "1 quả",
     "5 quả",
     "10 quả"
    ],
    "e": "Nguyên liệu: Trứng gà: 3 quả."
   },
   {
    "q": "Trong bài <i>Tập nấu ăn</i>, thứ nào KHÔNG có trong phần nguyên liệu?",
    "o": [
     "Đường",
     "Thịt nạc vai",
     "Hành khô",
     "Nước mắm"
    ],
    "e": "Nguyên liệu gồm trứng, thịt nạc vai, dầu ăn, nước mắm, muối, hành khô."
   },
   {
    "q": "Trong bài <i>Tập nấu ăn</i>, bước đầu tiên cần làm gì?",
    "o": [
     "Rửa sạch thịt, băm hoặc xay nhuyễn",
     "Cho dầu vào chảo",
     "Bày ra đĩa",
     "Lật mặt trứng"
    ],
    "e": "Bước 1: Rửa sạch thịt băm hoặc xay nhuyễn."
   },
   {
    "q": "Trong bài <i>Tập nấu ăn</i>, bước thứ hai là gì?",
    "o": [
     "Đập trứng vào bát, cho thịt xay, hành, muối, nước mắm rồi đánh đều",
     "Rửa sạch thịt",
     "Rán vàng mặt dưới",
     "Bày ra đĩa"
    ],
    "e": "Tranh minh họa bước 2: đập trứng cho vào bát, cho thêm thịt xay… đánh đều."
   },
   {
    "q": "Trong bài <i>Tập nấu ăn</i>, rán mặt dưới bằng lửa nhỏ trong bao lâu?",
    "o": [
     "Từ 5 đến 7 phút",
     "Khoảng 1 phút",
     "Khoảng 30 phút",
     "Một tiếng"
    ],
    "e": "Rán vàng mặt dưới (từ 5-7 phút) với lửa nhỏ."
   },
   {
    "q": "Trong bài <i>Tập nấu ăn</i>, việc cuối cùng là gì?",
    "o": [
     "Bày ra đĩa",
     "Đun nóng dầu",
     "Đánh đều trứng",
     "Xay thịt"
    ],
    "e": "Bước cuối: Bày ra đĩa."
   }
  ],
  "tf": [
   [
    "Bạn nhỏ cho rằng món trứng đúc thịt dễ làm mà lại ngon.",
    true,
    "Món này dễ làm mà lại ngon."
   ],
   [
    "Phải rán trứng bằng lửa thật to cho nhanh chín.",
    false,
    "Bài nói rán vàng với lửa nhỏ."
   ],
   [
    "Rán xong mặt dưới thì lật mặt còn lại để rán vàng.",
    true,
    "Lật mặt còn lại, rán vàng."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa B, C",
   "rule": "Tên riêng phải viết hoa chữ cái đầu của mỗi tiếng, ví dụ: Cao Bằng, Việt Bắc. Chữ đầu dòng thơ, đầu câu cũng viết hoa.",
   "qs": [
    {
     "q": "Tên riêng nào viết đúng (ôn bài <i>Tập nấu ăn</i>)?",
     "o": [
      "Cao Bằng",
      "cao bằng",
      "Cao bằng",
      "cao Bằng"
     ],
     "e": "Viết hoa chữ đầu mỗi tiếng: Cao Bằng."
    },
    {
     "q": "Trong câu thơ Cảnh rừng Việt Bắc thật là hay, tên riêng là từ nào?",
     "o": [
      "Việt Bắc",
      "Cảnh rừng",
      "thật là",
      "hay"
     ],
     "e": "Việt Bắc là tên một vùng đất, phải viết hoa."
    },
    {
     "q": "Câu thơ Cảnh rừng Việt Bắc thật là hay / Vượn hót chim kêu suốt cả ngày là của ai?",
     "o": [
      "Hồ Chí Minh",
      "Xuân Hoài",
      "Vũ Hùng",
      "Huy Cận"
     ],
     "e": "Bài viết ghi tác giả: Hồ Chí Minh."
    },
    {
     "q": "Tên riêng nào viết đúng chính tả (ôn bài <i>Tập nấu ăn</i>)?",
     "o": [
      "Bắc Giang",
      "bắc Giang",
      "Bắc giang",
      "bắc giang"
     ],
     "e": "Viết hoa cả hai chữ cái đầu: Bắc Giang."
    }
   ]
  },
  "ltvc": {
   "t": "Từ ngữ chỉ hoạt động. Câu nêu hoạt động",
   "rule": "Từ chỉ hoạt động là từ chỉ việc làm, cử động. Có từ chỉ hoạt động di chuyển (vào, ra, lên, xuống, đi) và từ chỉ hoạt động nấu ăn (kho, xào, nướng, luộc, hầm). Câu nêu hoạt động cho biết ai đang làm gì.",
   "qs": [
    {
     "q": "Từ nào chỉ hoạt động nấu ăn?",
     "o": [
      "hầm",
      "xuống",
      "đi",
      "lên"
     ],
     "e": "Hầm là cách nấu cho thức ăn mềm nhừ."
    },
    {
     "q": "Từ nào chỉ hoạt động di chuyển?",
     "o": [
      "ra",
      "kho",
      "nướng",
      "xào"
     ],
     "e": "Ra là hoạt động di chuyển."
    },
    {
     "q": "Từ chỉ hoạt động nào kết hợp được với từ <b>cá</b>?",
     "o": [
      "kho cá",
      "hái cá",
      "xay cá",
      "gặt cá"
     ],
     "e": "Ta nói kho cá, rán cá, câu cá."
    },
    {
     "q": "Chọn từ điền vào chỗ trống: Nam … bếp giúp mẹ.",
     "o": [
      "xuống",
      "luộc",
      "hầm",
      "nướng"
     ],
     "e": "Nam xuống bếp giúp mẹ."
    },
    {
     "q": "Trong câu Mẹ rửa cá và thái thịt, những từ nào chỉ hoạt động?",
     "o": [
      "rửa, thái",
      "mẹ, cá",
      "cá, thịt",
      "mẹ, thịt"
     ],
     "e": "Rửa và thái là việc mẹ làm."
    },
    {
     "q": "Câu nào là câu nêu hoạt động (ôn bài <i>Tập nấu ăn</i>)?",
     "o": [
      "Nam nhặt rau giúp mẹ.",
      "Gian bếp nhà Nam rất rộng.",
      "Món trứng đúc thịt rất ngon.",
      "Đây là chiếc chảo mới."
     ],
     "e": "Câu nêu hoạt động cho biết ai làm gì: Nam nhặt rau."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 7,
  "title": "Mùa hè lấp lánh",
  "kind": "bài thơ",
  "author": "Nguyễn Quỳnh Mai",
  "story": "Bài thơ kể về những điều thú vị của mùa hè qua cảm nhận của một bạn nhỏ. Mùa hè, mặt trời dậy rất sớm và chiều thì mải rong chơi mãi chưa chịu lặn. Nắng giúp cây chóng lớn, hoa lá thêm màu và cho các bạn nhỏ chơi thật lâu. Mùa hè có nắng, có kem, có gió êm và những ngày dài lấp lánh niềm vui.",
  "sum": [
   "Bài thơ ca ngợi vẻ đẹp và niềm vui của mùa hè.",
   "Mặt trời mùa hè dậy sớm, lặn muộn nên ngày hè dài bất tận.",
   "Nắng làm cây chóng lớn, hoa lá thêm màu, các bạn nhỏ được chơi thật lâu.",
   "Ngày dài lấp lánh là những ngày có nhiều niềm vui."
  ],
  "words": [
   [
    "bất tận",
    "dài mãi như không có điểm kết thúc"
   ],
   [
    "đủng đỉnh",
    "thong thả, chậm rãi, không vội vàng"
   ],
   [
    "lấp lánh",
    "ánh sáng lóe lên liên tiếp, đẹp mắt"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Mùa hè lấp lánh</i>, mặt trời mùa hè có gì lạ?",
    "o": [
     "Mặt trời ưa dậy sớm",
     "Mặt trời không bao giờ mọc",
     "Mặt trời rất lạnh",
     "Mặt trời mọc lúc nửa đêm"
    ],
    "e": "Mùa hè kì lạ chưa / Mặt trời ưa dậy sớm."
   },
   {
    "q": "Trong bài <i>Mùa hè lấp lánh</i>, nắng mang lại ích lợi gì cho cây?",
    "o": [
     "Cho cây chóng lớn",
     "Làm cây héo úa",
     "Làm cây rụng lá",
     "Cho cây ngủ ngon"
    ],
    "e": "Nắng cho cây chóng lớn."
   },
   {
    "q": "Trong bài <i>Mùa hè lấp lánh</i>, nắng giúp hoa lá thế nào?",
    "o": [
     "Thêm màu",
     "Rụng hết",
     "Bay đi xa",
     "Có mùi thơm"
    ],
    "e": "Cho hoa lá thêm màu."
   },
   {
    "q": "Trong bài <i>Mùa hè lấp lánh</i>, nắng đem lại điều gì cho các bạn nhỏ?",
    "o": [
     "Được chơi thật lâu",
     "Phải ở trong nhà",
     "Được ngủ nhiều hơn",
     "Phải đi học sớm"
    ],
    "e": "Cho mình chơi thật lâu / Ngày hè dài bất tận."
   },
   {
    "q": "Trong bài <i>Mùa hè lấp lánh</i>, buổi chiều mùa hè được tả thế nào?",
    "o": [
     "Trôi thật chậm, mặt trời mải rong chơi chưa lặn",
     "Tối rất nhanh",
     "Mưa to gió lớn",
     "Lạnh buốt"
    ],
    "e": "Buổi chiều trôi thật chậm / Mặt trời mải rong chơi."
   },
   {
    "q": "Trong bài <i>Mùa hè lấp lánh</i>, vì sao bạn nhỏ thấy mùa hè thật sung sướng?",
    "o": [
     "Vì có nắng, có kem, có gió êm và ngày dài lấp lánh",
     "Vì không phải ăn cơm",
     "Vì được đi học thêm",
     "Vì trời mưa suốt ngày"
    ],
    "e": "Mùa hè thật sung sướng / Có nắng lại có kem / Có những cơn gió êm."
   },
   {
    "q": "Trong bài <i>Mùa hè lấp lánh</i>, hình ảnh ngày dài lấp lánh chỉ điều gì?",
    "o": [
     "Ngày có nhiều niềm vui",
     "Ngày có nhiều mây đen",
     "Ngày có nhiều mưa",
     "Ngày rất buồn chán"
    ],
    "e": "SGK chọn đáp án: Ngày có nhiều niềm vui."
   },
   {
    "q": "Trong bài <i>Mùa hè lấp lánh</i>, từ nào tả mặt trời thong thả ở chân trời?",
    "o": [
     "Đủng đỉnh",
     "Vội vàng",
     "Hối hả",
     "Lạnh lùng"
    ],
    "e": "Đủng đỉnh mãi chân trời / Mà vẫn chưa lặn xuống."
   }
  ],
  "tf": [
   [
    "Bài thơ nói ngày hè dài bất tận.",
    true,
    "Ngày hè dài bất tận."
   ],
   [
    "Mặt trời mùa hè lặn rất sớm.",
    false,
    "Mặt trời mải rong chơi, mãi vẫn chưa lặn xuống."
   ],
   [
    "Bài thơ có nhắc đến kem.",
    true,
    "Có nắng lại có kem."
   ]
  ],
  "viet": {
   "t": "Phân biệt ch/tr, v/d",
   "rule": "Cần nhớ cách viết các từ có <b>ch/tr</b> (chung cư, trung thành, trăng sao, chờ đợi) và <b>v/d</b> (vào ga, vẫy gọi, dài). Đọc kĩ nghĩa của từ để chọn cho đúng.",
   "qs": [
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: …ung cư",
     "o": [
      "ch",
      "tr",
      "gi",
      "d"
     ],
     "e": "Viết đúng: chung cư."
    },
    {
     "q": "Từ nào viết đúng chính tả (ôn bài <i>Mùa hè lấp lánh</i>)?",
     "o": [
      "tập trung",
      "tập chung",
      "tậpp trung",
      "tập trưng"
     ],
     "e": "Viết đúng: tập trung."
    },
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: Ơ! Ông …ời bật lửa",
     "o": [
      "tr",
      "ch",
      "gi",
      "x"
     ],
     "e": "Viết đúng: ông trời."
    },
    {
     "q": "Điền <b>v</b> hay <b>d</b>: Con tàu …ào ga",
     "o": [
      "v",
      "d",
      "gi",
      "r"
     ],
     "e": "Viết đúng: vào ga."
    },
    {
     "q": "Chọn từ viết đúng chính tả (ôn bài <i>Mùa hè lấp lánh</i>)?",
     "o": [
      "vẫy gọi",
      "dẫy gọi",
      "giẫy gọi",
      "vẩy gọi"
     ],
     "e": "Nhiều cánh tay giơ lên vẫy gọi người thân."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 8,
  "title": "Tạm biệt mùa hè",
  "kind": "truyện",
  "author": "Theo Vũ Thị Huyền Trang",
  "story": "Đêm trước ngày khai giảng, Diệu háo hức không ngủ được. Diệu nghĩ các bạn sẽ kể về những chuyến du lịch xa, còn mùa hè của mình thật đơn giản. Chiều nào Diệu cũng theo mẹ đi các vườn thu hái quả, đến trò chuyện với bà cụ Khởi bị mù ở cuối làng, và cùng mẹ ra chợ quê thân quen. Diệu yêu những trải nghiệm giản dị ấy và sẵn sàng bước vào năm học mới.",
  "sum": [
   "Bài đọc kể niềm háo hức của Diệu trước năm học mới và những kỉ niệm mùa hè giản dị.",
   "Mùa hè của Diệu: theo mẹ thu hái quả, trò chuyện với bà cụ Khởi, cùng mẹ đi chợ quê.",
   "Diệu chăm làm, biết quan tâm và yêu thương mọi người xung quanh.",
   "Kiến thức: dấu hai chấm dùng để báo hiệu phần giải thích, liệt kê."
  ],
  "words": [
   [
    "háo hức",
    "rất mong chờ, nóng lòng muốn điều gì đến nhanh"
   ],
   [
    "tỉ tê",
    "trò chuyện nhỏ nhẹ, kéo dài, thân mật"
   ],
   [
    "tảo tần",
    "chịu khó, vất vả lo toan làm ăn"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Tạm biệt mùa hè</i>, vì sao đêm trước ngày khai giảng Diệu không ngủ được?",
    "o": [
     "Vì háo hức chờ sớm mai đến lớp",
     "Vì Diệu bị ốm",
     "Vì trời quá nóng",
     "Vì Diệu sợ đi học"
    ],
    "e": "Diệu nằm mãi mà không ngủ được vì háo hức chờ sớm mai đến lớp."
   },
   {
    "q": "Trong bài <i>Tạm biệt mùa hè</i>, Diệu nghĩ các bạn sẽ kể về điều gì?",
    "o": [
     "Những chuyến du lịch kì thú: ra biển, lên núi, thăm thành phố lớn",
     "Những bài toán khó",
     "Những con vật nuôi",
     "Những bộ phim hoạt hình"
    ],
    "e": "Các bạn chắc chắn sẽ kể về những chuyến du lịch kì thú của mình."
   },
   {
    "q": "Trong bài <i>Tạm biệt mùa hè</i>, chiều nào Diệu cũng theo mẹ làm gì?",
    "o": [
     "Đi các vườn thu hái quả",
     "Đi bơi",
     "Đi học vẽ",
     "Đi thả diều"
    ],
    "e": "Chiều nào Diệu cũng theo mẹ đi các vườn thu hái quả."
   },
   {
    "q": "Trong bài <i>Tạm biệt mùa hè</i>, loại quả nào được nhắc đến?",
    "o": [
     "Chôm chôm, bơ, sầu riêng",
     "Táo, nho, lê",
     "Dưa hấu, xoài, mít",
     "Cam, quýt, bưởi"
    ],
    "e": "Hết chôm chôm lại đến bơ, sầu riêng."
   },
   {
    "q": "Trong bài <i>Tạm biệt mùa hè</i>, bà cụ Khởi có điều gì đặc biệt?",
    "o": [
     "Bà bị mù nhưng vẫn làm hết mọi việc trong nhà",
     "Bà là cô giáo của Diệu",
     "Bà bán hàng ở chợ",
     "Bà sống ở thành phố"
    ],
    "e": "Bà bị mù nhưng vẫn có thể làm hết mọi việc trong nhà."
   },
   {
    "q": "Trong bài <i>Tạm biệt mùa hè</i>, khi đến nhà bà cụ Khởi, Diệu thường làm gì?",
    "o": [
     "Tỉ tê trò chuyện với bà",
     "Giúp bà nấu cơm",
     "Đọc báo cho bà nghe",
     "Dắt bà đi chợ"
    ],
    "e": "Diệu thường tỉ tê trò chuyện với bà. Bà là cả một kho chuyện thú vị."
   },
   {
    "q": "Trong bài <i>Tạm biệt mùa hè</i>, khu chợ quê được tả thế nào?",
    "o": [
     "Giản dị mà gần gũi, thân quen",
     "To lớn và ồn ào",
     "Vắng vẻ, không có ai",
     "Hiện đại, nhiều cửa hàng"
    ],
    "e": "Khu chợ quê nghèo ấy thật giản dị mà gần gũi, thân quen."
   },
   {
    "q": "Trong bài <i>Tạm biệt mùa hè</i>, ở chợ Diệu yêu quý những ai?",
    "o": [
     "Những cô bác tảo tần bán cua, tép và những người bà dắt cháu đi chợ",
     "Những chú bảo vệ",
     "Những bạn cùng lớp",
     "Những khách du lịch nước ngoài"
    ],
    "e": "Diệu yêu những người cô, người bác tảo tần… yêu cả những người bà dắt cháu đi mua kẹo bột."
   }
  ],
  "tf": [
   [
    "Diệu đã đi du lịch ra biển trong mùa hè.",
    false,
    "Mùa hè của Diệu đơn giản: thu hái quả, thăm bà cụ Khởi, đi chợ."
   ],
   [
    "Bà cụ Khởi đi lại không cần gậy dò đường.",
    true,
    "Bà đi không cần gậy dò đường."
   ],
   [
    "Diệu thấy được đến nhiều mảnh vườn với vô vàn trái cây thật là thích.",
    true,
    "Được đến nhiều mảnh vườn… thật là thích!"
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ ngữ về mùa hè. Dấu hai chấm",
   "rule": "Có nhiều từ ngữ nói về mùa hè: thời tiết (nóng nực, oi bức), đồ ăn (kem, chè), đồ dùng (quạt, điều hòa), trang phục (áo phông, quần đùi), hoạt động (bơi, tắm biển, thả diều). Dấu hai chấm dùng để báo hiệu phần giải thích, liệt kê.",
   "qs": [
    {
     "q": "Từ nào chỉ thời tiết mùa hè?",
     "o": [
      "oi bức",
      "áo phông",
      "kem",
      "thả diều"
     ],
     "e": "Oi bức nói về thời tiết nóng nực."
    },
    {
     "q": "Từ nào chỉ trang phục mùa hè?",
     "o": [
      "áo chống nắng",
      "sữa chua",
      "điều hòa",
      "tắm biển"
     ],
     "e": "Áo chống nắng là trang phục."
    },
    {
     "q": "Từ nào chỉ hoạt động mùa hè?",
     "o": [
      "tắm biển",
      "nóng bức",
      "quạt",
      "chè"
     ],
     "e": "Tắm biển là hoạt động."
    },
    {
     "q": "Dấu hai chấm trong câu Các bạn sẽ kể về những chuyến du lịch: ra biển, lên núi… dùng để làm gì?",
     "o": [
      "Báo hiệu phần giải thích, liệt kê",
      "Trích dẫn lời nhân vật",
      "Kết thúc câu",
      "Để hỏi"
     ],
     "e": "Sau dấu hai chấm là các chuyến du lịch được liệt kê."
    },
    {
     "q": "Chọn dấu câu thích hợp: Mùa hè có rất nhiều loài hoa … hoa hồng, hoa phượng, hoa mười giờ.",
     "o": [
      "dấu hai chấm",
      "dấu chấm hỏi",
      "dấu chấm than",
      "dấu gạch ngang"
     ],
     "e": "Phía sau là phần liệt kê các loài hoa nên dùng dấu hai chấm."
    },
    {
     "q": "Câu nào dùng dấu hai chấm đúng?",
     "o": [
      "Hè này em được làm nhiều việc: đi cắm trại, đi bơi, học đàn.",
      "Hè này: em được đi cắm trại.",
      "Em: thích mùa hè.",
      "Mùa hè rất: nóng."
     ],
     "e": "Dấu hai chấm đứng trước phần liệt kê các việc."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 9,
  "title": "Đi học vui sao",
  "kind": "bài thơ",
  "author": "Phạm Anh Xuân",
  "story": "Buổi sáng, bạn nhỏ đi học trong nắng bình minh xôn xao và làn gió mát. Ở lớp, bạn lật những trang sách mới thơm tho, có nương lúa, cánh cò và bao chuyện cổ tích hay. Cô dạy múa, dạy hát, làm đồ chơi; giờ ra chơi bạn nô đùa và vẽ tranh cùng các bạn. Tan học, bạn ùa chạy qua đồng lúa chín vàng, lòng vui xốn xang.",
  "sum": [
   "Bài thơ kể về những niềm vui khi được đến trường của bạn nhỏ.",
   "Trang sách mới có nương lúa, cánh cò, chuyện cổ tích; cô dạy múa, hát, làm đồ chơi.",
   "Giờ ra chơi các bạn náo nức nô đùa, cùng nhau vẽ tranh say sưa.",
   "Tan học bạn nhỏ vui xốn xang; mỗi ngày đến trường là một ngày vui."
  ],
  "words": [
   [
    "xôn xao",
    "rộn ràng, náo động lên"
   ],
   [
    "mơn man",
    "chạm nhẹ, êm dịu trên da"
   ],
   [
    "dập dờn",
    "chuyển động lên xuống nhịp nhàng"
   ],
   [
    "xốn xang",
    "nôn nao, rộn ràng trong lòng"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Đi học vui sao</i>, bạn nhỏ đi học trong khung cảnh thế nào?",
    "o": [
     "Bình minh nắng xôn xao, gió mát trong lành",
     "Trời mưa tầm tã",
     "Đêm tối mịt mù",
     "Trời lạnh có tuyết rơi"
    ],
    "e": "Bình minh nắng xôn xao / Trong lành làn gió mát."
   },
   {
    "q": "Trong bài <i>Đi học vui sao</i>, trang sách mới được tả thế nào?",
    "o": [
     "Thơm tho",
     "Rách nát",
     "Cũ kĩ",
     "Ướt sũng"
    ],
    "e": "Lật từng trang sách mới / Chao ôi là thơm tho."
   },
   {
    "q": "Trong bài <i>Đi học vui sao</i>, trang sách có hình ảnh gì?",
    "o": [
     "Nương lúa và những cánh cò",
     "Biển xanh và con thuyền",
     "Thành phố và ô tô",
     "Núi tuyết và chim cánh cụt"
    ],
    "e": "Này đây là nương lúa / Dập dờn những cánh cò."
   },
   {
    "q": "Trong bài <i>Đi học vui sao</i>, cô giáo dạy các bạn những gì?",
    "o": [
     "Múa, hát, làm đồ chơi",
     "Bơi lội, đá bóng",
     "Nấu ăn, may vá",
     "Đi xe đạp"
    ],
    "e": "Cô dạy múa, dạy hát / Làm đồ chơi khéo tay."
   },
   {
    "q": "Trong bài <i>Đi học vui sao</i>, giờ ra chơi các bạn làm gì?",
    "o": [
     "Náo nức nô đùa, rồi túm tụm vẽ tranh",
     "Ngồi im trong lớp",
     "Về nhà ăn cơm",
     "Đi ngủ trưa"
    ],
    "e": "Em náo nức nô đùa / Khi mệt lại túm tụm / Cùng vẽ tranh say sưa."
   },
   {
    "q": "Trong bài <i>Đi học vui sao</i>, tan học bạn nhỏ thấy cảnh gì?",
    "o": [
     "Đồng quê lúa chín vàng",
     "Bãi biển đầy cát",
     "Phố xá đông đúc",
     "Rừng cây rậm rạp"
    ],
    "e": "Tan học em ùa chạy / Đồng quê lúa chín vàng."
   },
   {
    "q": "Trong bài <i>Đi học vui sao</i>, khi tan học bạn nhỏ cảm thấy thế nào?",
    "o": [
     "Lòng vui xốn xang",
     "Buồn bã",
     "Mệt mỏi, chán nản",
     "Sợ hãi"
    ],
    "e": "Nhịp chân theo nhịp hát / Lòng em vui xốn xang."
   },
   {
    "q": "Trong bài <i>Đi học vui sao</i>, sách hay có chứa điều gì?",
    "o": [
     "Bao nhiêu chuyện cổ tích",
     "Những bài toán khó",
     "Những trò chơi điện tử",
     "Những bức thư"
    ],
    "e": "Bao nhiêu chuyện cổ tích / Cũng có trong sách hay."
   }
  ],
  "tf": [
   [
    "Bạn nhỏ đi học vào buổi chiều tối.",
    false,
    "Sáng nay em đi học, lúc bình minh."
   ],
   [
    "Giờ ra chơi, các bạn cùng vẽ tranh say sưa.",
    true,
    "Cùng vẽ tranh say sưa."
   ],
   [
    "Gió mát mơn man đôi má đào của bạn nhỏ.",
    true,
    "Trong lành làn gió mát / Mơn man đôi má đào."
   ]
  ],
  "viet": {
   "t": "Phân biệt s/x",
   "rule": "Cần nhớ cách viết các từ có tiếng bắt đầu bằng <b>s</b> (dòng suối, con sóc, cửa sổ, ngôi sao) và <b>x</b> (xe máy, xô nước, cái xẻng, xôn xao).",
   "qs": [
    {
     "q": "Điền <b>s</b> hay <b>x</b>: nhà …àn",
     "o": [
      "s",
      "x",
      "th",
      "ch"
     ],
     "e": "Viết đúng: nhà sàn."
    },
    {
     "q": "Từ nào viết đúng chính tả (ôn bài <i>Đi học vui sao</i>)?",
     "o": [
      "cái xẻng",
      "cái sẻng",
      "cái xẽng",
      "cái sẽng"
     ],
     "e": "Viết đúng: cái xẻng."
    },
    {
     "q": "Điền <b>s</b> hay <b>x</b>: …ôn …ao",
     "o": [
      "x – x",
      "s – s",
      "s – x",
      "x – s"
     ],
     "e": "Viết đúng: xôn xao."
    },
    {
     "q": "Chọn từ viết đúng chính tả (ôn bài <i>Đi học vui sao</i>)?",
     "o": [
      "cửa sổ",
      "cửa xổ",
      "cửa sỗ",
      "cữa sổ"
     ],
     "e": "Viết đúng: cửa sổ."
    },
    {
     "q": "Từ nào chứa tiếng có dấu ngã?",
     "o": [
      "cối giã gạo",
      "đội mũ nón",
      "cửa sổ",
      "cái xẻng"
     ],
     "e": "Tiếng giã mang dấu ngã."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 10,
  "title": "Con đường đến trường",
  "kind": "bài văn miêu tả",
  "author": "Đỗ Đăng Dương",
  "story": "Bạn nhỏ vùng cao kể về con đường đến trường nằm vắt vẻo lưng chừng đồi, mặt đường mấp mô, hai bên có cỏ dại và cây lạc tiên. Ngày nắng, các bạn thi chạy xuống dốc, đất xốp nhẹ như bông. Mùa mưa, đường lầy lội trơn trượt, bạn phải tháo dép, bấm ngón chân xuống đất để khỏi ngã. Nhiều hôm mưa rét, cô giáo người vùng xuôi đón đường đi cùng các bạn nên bạn chẳng nghỉ buổi học nào.",
  "sum": [
   "Bài đọc tả con đường đến trường vất vả của các bạn nhỏ vùng cao.",
   "Ngày nắng đất xốp nhẹ như bông; mùa mưa đường lầy lội, trơn trượt.",
   "Cô giáo thường đón đường đi cùng học trò nên các bạn không nghỉ buổi học nào.",
   "Các bạn nhỏ rất ham học và yêu quý cô giáo. Kiến thức: từ chỉ đặc điểm (khúc khuỷu, trơn trượt, đỏ rực, râm ran)."
  ],
  "words": [
   [
    "vắt vẻo",
    "nằm cao, chênh vênh ở lưng chừng"
   ],
   [
    "mấp mô",
    "lồi lõm, không bằng phẳng"
   ],
   [
    "lầy lội",
    "nhiều bùn, ngập nước, khó đi"
   ],
   [
    "vùng xuôi",
    "vùng đồng bằng, ở dưới thấp"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Con đường đến trường</i>, con đường nằm ở đâu?",
    "o": [
     "Vắt vẻo lưng chừng đồi",
     "Ven bờ biển",
     "Giữa phố đông",
     "Bên bờ sông lớn"
    ],
    "e": "Con đường đưa tôi đến trường nằm vắt vẻo lưng chừng đồi."
   },
   {
    "q": "Trong bài <i>Con đường đến trường</i>, mặt đường thế nào?",
    "o": [
     "Mấp mô",
     "Bằng phẳng, trải nhựa",
     "Lát gạch đỏ",
     "Rộng thênh thang"
    ],
    "e": "Mặt đường mấp mô."
   },
   {
    "q": "Trong bài <i>Con đường đến trường</i>, vì sao con đường luôn phảng phất mùi lạc tiên chín?",
    "o": [
     "Vì cây lạc tiên hai bên đường ra quả quanh năm",
     "Vì có người bán lạc tiên",
     "Vì các bạn mang lạc tiên theo",
     "Vì trường trồng nhiều lạc tiên"
    ],
    "e": "Cây lạc tiên ra quả quanh năm. Vì thế, con đường luôn phảng phất mùi lạc tiên chín."
   },
   {
    "q": "Trong bài <i>Con đường đến trường</i>, ngày nắng đất dưới chân thế nào?",
    "o": [
     "Xốp nhẹ như bông",
     "Cứng như đá",
     "Lầy lội bùn",
     "Nóng bỏng như lửa"
    ],
    "e": "Đất dưới chân xốp nhẹ như bông."
   },
   {
    "q": "Trong bài <i>Con đường đến trường</i>, vào mùa mưa con đường thế nào?",
    "o": [
     "Lầy lội và trơn trượt",
     "Khô ráo, sạch sẽ",
     "Đầy hoa nở",
     "Rộng và thẳng"
    ],
    "e": "Vào mùa mưa, con đường lầy lội và trơn trượt."
   },
   {
    "q": "Trong bài <i>Con đường đến trường</i>, mùa mưa bạn nhỏ làm gì để khỏi ngã?",
    "o": [
     "Tháo dép, bấm mười đầu ngón chân xuống mặt đường",
     "Đi ủng cao su",
     "Nhờ bố cõng",
     "Nghỉ học ở nhà"
    ],
    "e": "Tôi thường tháo phăng đôi dép nhựa và bước đi bằng cách bấm mười đầu ngón chân xuống mặt đường."
   },
   {
    "q": "Trong bài <i>Con đường đến trường</i>, vì sao bạn nhỏ chẳng nghỉ buổi học nào?",
    "o": [
     "Vì nhiều hôm mưa rét cô giáo đón đường, đi cùng các bạn vào lớp",
     "Vì nhà ngay cạnh trường",
     "Vì có xe buýt đưa đón",
     "Vì trời không bao giờ mưa"
    ],
    "e": "Nhiều hôm mưa rét, cô thường đón đường, đi cùng chúng tôi vào lớp. Vì thế, tôi chẳng nghỉ buổi học nào."
   },
   {
    "q": "Trong bài <i>Con đường đến trường</i>, bài đọc giúp em hiểu điều gì về các bạn nhỏ?",
    "o": [
     "Các bạn rất ham học, vượt khó để đến lớp",
     "Các bạn không thích đi học",
     "Các bạn hay nghỉ học",
     "Các bạn đi học bằng ô tô"
    ],
    "e": "Dù đường vất vả, các bạn vẫn đến lớp đều đặn."
   }
  ],
  "tf": [
   [
    "Cô giáo của bạn nhỏ là người vùng xuôi.",
    true,
    "Cô giáo tôi là người vùng xuôi."
   ],
   [
    "Ngày nắng, các bạn thi xem ai chạy nhanh hơn.",
    true,
    "Ngày nắng, tôi và lũ bạn thường thi xem ai chạy nhanh hơn."
   ],
   [
    "Con đường đến trường hai bên có nhiều nhà cao tầng.",
    false,
    "Hai bên đường lúp xúp những bụi cây cỏ dại, cây lạc tiên."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa D, Đ",
   "rule": "Tên riêng viết hoa chữ cái đầu mỗi tiếng, ví dụ: Bình Dương. Chữ đầu mỗi dòng thơ cũng viết hoa, như Dưới, Đầu.",
   "qs": [
    {
     "q": "Tên riêng nào viết đúng (ôn bài <i>Con đường đến trường</i>)?",
     "o": [
      "Bình Dương",
      "bình dương",
      "Bình dương",
      "bình Dương"
     ],
     "e": "Viết hoa chữ đầu mỗi tiếng: Bình Dương."
    },
    {
     "q": "Câu thơ Dưới trăng quyên đã gọi hè / Đầu tường lửa lựu lập lòe đâm bông là của ai?",
     "o": [
      "Nguyễn Du",
      "Hồ Chí Minh",
      "Phạm Anh Xuân",
      "Xuân Hoài"
     ],
     "e": "Bài viết ghi tác giả: Nguyễn Du."
    },
    {
     "q": "Trong hai câu thơ của Nguyễn Du, những chữ nào được viết hoa vì đứng đầu dòng?",
     "o": [
      "Dưới, Đầu",
      "trăng, tường",
      "quyên, lựu",
      "hè, bông"
     ],
     "e": "Viết hoa chữ cái đầu câu: Dưới, Đầu."
    },
    {
     "q": "Tên riêng nào viết đúng chính tả (ôn bài <i>Con đường đến trường</i>)?",
     "o": [
      "Đà Lạt",
      "đà Lạt",
      "Đà lạt",
      "đà lạt"
     ],
     "e": "Viết hoa chữ đầu mỗi tiếng: Đà Lạt."
    }
   ]
  },
  "ltvc": {
   "t": "Từ ngữ chỉ đặc điểm",
   "rule": "Từ chỉ đặc điểm cho biết sự vật thế nào: đặc điểm con đường (khúc khuỷu, bằng phẳng, trơn trượt, ngoằn ngoèo), màu sắc (đỏ rực, xanh um), âm thanh (róc rách, râm ran, xào xạc), hương vị (đắng, cay, mặn).",
   "qs": [
    {
     "q": "Từ nào chỉ đặc điểm của con đường?",
     "o": [
      "khúc khuỷu",
      "đạp xe",
      "cây phượng",
      "học sinh"
     ],
     "e": "Khúc khuỷu tả con đường nhiều chỗ gấp khúc."
    },
    {
     "q": "Từ nào chỉ âm thanh?",
     "o": [
      "xào xạc",
      "phớt hồng",
      "đắng",
      "bằng phẳng"
     ],
     "e": "Xào xạc là tiếng lá cây."
    },
    {
     "q": "Chọn từ thích hợp: Tiếng ve kêu … giữa những tán lá sấu.",
     "o": [
      "râm ran",
      "đỏ rực",
      "bằng phẳng",
      "mặn chát"
     ],
     "e": "Tiếng ve kêu râm ran."
    },
    {
     "q": "Chọn từ thích hợp: Mấy cành phượng vĩ nở hoa … ",
     "o": [
      "đỏ rực",
      "râm ran",
      "trơn trượt",
      "vi vu"
     ],
     "e": "Hoa phượng đỏ rực."
    },
    {
     "q": "Từ nào chỉ màu sắc (ôn bài <i>Con đường đến trường</i>)?",
     "o": [
      "xanh lam",
      "lạch cạch",
      "ngoằn ngoèo",
      "cay"
     ],
     "e": "Xanh lam là một màu."
    },
    {
     "q": "Trong câu Con đường mùa mưa rất trơn trượt, từ nào chỉ đặc điểm?",
     "o": [
      "trơn trượt",
      "con đường",
      "mùa mưa",
      "rất"
     ],
     "e": "Trơn trượt cho biết con đường thế nào."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 11,
  "title": "Lời giải toán đặc biệt",
  "kind": "truyện (danh nhân)",
  "author": "Theo Kể chuyện danh nhân thế giới",
  "story": "Vích-to Huy-gô có tài thơ ca từ rất sớm. Trong giờ kiểm tra Toán cuối năm, các bạn mải miết làm bài còn Huy-gô cứ ngồi cắn bút khiến thầy giáo rất lo. Còn mười lăm phút, Huy-gô mới bắt đầu viết và nộp bài vừa kịp lúc trống báo hết giờ. Thầy ngạc nhiên reo lên vì lời giải bài toán được viết bằng thơ. Năm mười sáu tuổi, Huy-gô đoạt giải nhất cuộc thi thơ.",
  "sum": [
   "Bài đọc kể về tài năng thơ ca từ nhỏ của nhà văn Vích-to Huy-gô.",
   "Trong giờ kiểm tra Toán, Huy-gô viết lời giải bài toán bằng thơ mà đáp số vẫn đúng.",
   "Huy-gô là người học chăm, thông minh và rất có tài về thơ ca.",
   "Tên riêng nước ngoài viết có dấu gạch nối giữa các tiếng, ví dụ: Huy-gô, Tu-lu-dơ."
  ],
  "words": [
   [
    "bộc lộ",
    "để lộ ra cho mọi người thấy"
   ],
   [
    "sốt ruột",
    "lo lắng, nóng ruột, không yên lòng"
   ],
   [
    "mải miết",
    "chăm chú làm liên tục, không nghỉ"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Lời giải toán đặc biệt</i>, Huy-gô bộc lộ tài năng gì từ rất sớm?",
    "o": [
     "Tài năng thơ ca",
     "Tài năng vẽ tranh",
     "Tài năng ca hát",
     "Tài năng đá bóng"
    ],
    "e": "Vích-to Huy-gô bộc lộ tài năng thơ ca của mình từ rất sớm."
   },
   {
    "q": "Trong bài <i>Lời giải toán đặc biệt</i>, hồi tiểu học Huy-gô là học sinh thế nào?",
    "o": [
     "Học chăm, thông minh, giỏi đều các môn",
     "Lười học, hay nghỉ",
     "Chỉ giỏi môn Toán",
     "Hay nói chuyện riêng"
    ],
    "e": "Cậu học chăm, thông minh, giỏi đều các môn."
   },
   {
    "q": "Trong bài <i>Lời giải toán đặc biệt</i>, vì sao thầy giáo lo lắng cho Huy-gô?",
    "o": [
     "Vì các bạn mải miết làm bài còn Huy-gô ngồi cắn bút từ đầu giờ",
     "Vì Huy-gô bị ốm",
     "Vì Huy-gô quên mang bút",
     "Vì Huy-gô nói chuyện trong giờ"
    ],
    "e": "Trong khi các bạn mải miết làm bài thì Huy-gô lại ngồi cắn bút từ đầu giờ."
   },
   {
    "q": "Trong bài <i>Lời giải toán đặc biệt</i>, còn bao nhiêu phút thì Huy-gô bắt đầu viết?",
    "o": [
     "Mười lăm phút",
     "Hai mươi phút",
     "Năm phút",
     "Ba mươi phút"
    ],
    "e": "Còn mười lăm phút nữa. Lúc này, Huy-gô bắt đầu đặt bút viết."
   },
   {
    "q": "Trong bài <i>Lời giải toán đặc biệt</i>, Huy-gô nộp bài vào lúc nào?",
    "o": [
     "Khi tiếng trống báo hết giờ vang lên",
     "Ngay đầu giờ",
     "Sau khi cả lớp về hết",
     "Ngày hôm sau"
    ],
    "e": "Khi tiếng trống báo hết giờ vang lên thì cậu cũng viết xong đáp số và mang bài lên nộp."
   },
   {
    "q": "Trong bài <i>Lời giải toán đặc biệt</i>, vì sao thầy giáo reo lên khi xem bài?",
    "o": [
     "Vì lời giải toán được viết bằng thơ",
     "Vì Huy-gô nộp bài sớm",
     "Vì bài làm có hình vẽ",
     "Vì Huy-gô làm sai đáp số"
    ],
    "e": "SGK chọn: Vì lời giải toán được Huy-gô viết bằng thơ."
   },
   {
    "q": "Trong bài <i>Lời giải toán đặc biệt</i>, năm mười sáu tuổi Huy-gô đạt được thành tích gì?",
    "o": [
     "Giải nhất về thơ của Viện Hàn lâm Tu-lu-dơ",
     "Giải nhất cuộc thi Toán",
     "Giải nhất cuộc thi chạy",
     "Giải nhất cuộc thi vẽ"
    ],
    "e": "Năm mười sáu tuổi, Huy-gô đoạt giải nhất về thơ của Viện Hàn lâm Tu-lu-dơ."
   },
   {
    "q": "Trong bài <i>Lời giải toán đặc biệt</i>, khi ngồi cắn bút, hai tai của Huy-gô thế nào?",
    "o": [
     "Đỏ nhừ",
     "Trắng bệch",
     "Lạnh ngắt",
     "Vàng vọt"
    ],
    "e": "Huy-gô vẫn ngồi cắn bút, hai tai đỏ nhừ."
   }
  ],
  "tf": [
   [
    "Đáp số bài toán của Huy-gô là đúng.",
    true,
    "Thầy liếc nhìn bài: Đáp số đúng rồi!"
   ],
   [
    "Huy-gô làm xong bài sớm nhất lớp.",
    false,
    "Huy-gô nộp bài khi trống báo hết giờ vang lên."
   ],
   [
    "Sau cuộc thi thơ, tên tuổi Huy-gô nổi tiếng khắp trường.",
    true,
    "Tên tuổi chú bé nổi tiếng khắp trường."
   ]
  ],
  "viet": {
   "t": "Phân biệt r/d/gi, an/ang",
   "rule": "Đọc kĩ nghĩa để chọn <b>r</b>, <b>d</b> hay <b>gi</b>: giao hàng, con dao, rao bán. Phân biệt vần <b>an</b> (đàn, quả nhãn) và <b>ang</b> (màu vàng, buổi sáng). Tên riêng nước ngoài viết có gạch nối: Huy-gô.",
   "qs": [
    {
     "q": "Điền <b>gi</b>, <b>d</b> hay <b>r</b>: ca …ao",
     "o": [
      "d",
      "gi",
      "r",
      "v"
     ],
     "e": "Viết đúng: ca dao."
    },
    {
     "q": "Từ nào viết đúng chính tả (ôn bài <i>Lời giải toán đặc biệt</i>)?",
     "o": [
      "rao vặt",
      "giao vặt",
      "dao vặt",
      "dau vặt"
     ],
     "e": "Rao vặt là rao bán những món nhỏ."
    },
    {
     "q": "Điền <b>gi</b>, <b>d</b> hay <b>r</b>: …ao lưu",
     "o": [
      "gi",
      "d",
      "r",
      "x"
     ],
     "e": "Viết đúng: giao lưu."
    },
    {
     "q": "Tiếng nào có vần <b>ang</b>?",
     "o": [
      "sáng",
      "nhãn",
      "đàn",
      "bạn"
     ],
     "e": "Sáng có vần ang; nhãn, đàn, bạn có vần an."
    },
    {
     "q": "Tên riêng nước ngoài nào viết đúng?",
     "o": [
      "Huy-gô",
      "Huy gô",
      "huy-gô",
      "Huygô"
     ],
     "e": "Tên riêng nước ngoài viết hoa chữ đầu, các tiếng nối bằng gạch: Huy-gô."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 12,
  "title": "Bài tập làm văn",
  "kind": "truyện",
  "author": "Theo Pi-vô-va-rô-va",
  "story": "Cô giáo ra đề văn: Em đã làm gì để giúp đỡ mẹ? Cô-li-a loay hoay mãi vì ở nhà mẹ thường làm mọi việc, bạn ít khi giúp mẹ. Để bài văn dài hơn, Cô-li-a viết thêm cả những việc mình chưa từng làm như giặt áo sơ mi, quần áo lót. Mấy hôm sau, mẹ bảo Cô-li-a giặt áo sơ mi và quần áo lót, bạn tròn xoe mắt nhưng rồi vui vẻ nhận lời vì đó là việc mình đã viết trong bài.",
  "sum": [
   "Bài đọc kể chuyện Cô-li-a viết bài tập làm văn về việc giúp đỡ mẹ.",
   "Cô-li-a gặp khó vì ít khi giúp mẹ, nên viết thêm cả những việc chưa làm.",
   "Cô-li-a vui vẻ nhận lời giặt quần áo vì muốn làm đúng điều mình đã viết: nói phải đi đôi với làm.",
   "Kiến thức: câu hỏi là câu dùng để hỏi, cuối câu có dấu chấm hỏi."
  ],
  "words": [
   [
    "loay hoay",
    "lúng túng, xoay đi xoay lại mà chưa làm được"
   ],
   [
    "lia lịa",
    "nhanh và liên tục"
   ],
   [
    "khăn mùi soa",
    "khăn tay nhỏ bằng vải"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Bài tập làm văn</i>, cô giáo ra đề văn gì?",
    "o": [
     "Em đã làm gì để giúp đỡ mẹ?",
     "Hãy tả ngôi trường của em.",
     "Kể về một người bạn thân.",
     "Kể về kì nghỉ hè của em."
    ],
    "e": "Cô giáo ra đề văn: Em đã làm gì để giúp đỡ mẹ?"
   },
   {
    "q": "Trong bài <i>Bài tập làm văn</i>, Cô-li-a gặp khó khăn gì với đề văn?",
    "o": [
     "Bạn ấy ít khi giúp mẹ",
     "Bạn ấy không có bút",
     "Bạn ấy viết văn không tốt",
     "Bạn ấy không hiểu đề"
    ],
    "e": "SGK chọn: Bạn ấy ít khi giúp mẹ. Ở nhà, mẹ thường làm mọi việc."
   },
   {
    "q": "Trong bài <i>Bài tập làm văn</i>, vì sao mẹ thường không nhờ Cô-li-a giúp?",
    "o": [
     "Vì thấy Cô-li-a đang học",
     "Vì Cô-li-a còn quá nhỏ",
     "Vì mẹ không bận bao giờ",
     "Vì Cô-li-a hay làm hỏng việc"
    ],
    "e": "Mẹ bận, định bảo tôi giúp việc này việc kia, nhưng thấy tôi đang học, mẹ lại thôi."
   },
   {
    "q": "Trong bài <i>Bài tập làm văn</i>, Cô-li-a nhìn sang bạn nào đang viết lia lịa?",
    "o": [
     "Liu-xi-a",
     "Na-ta-sa",
     "Vích-to",
     "Mi-sa"
    ],
    "e": "Tôi nhìn sang Liu-xi-a, thấy bạn ấy đang viết lia lịa."
   },
   {
    "q": "Trong bài <i>Bài tập làm văn</i>, để bài văn dài hơn Cô-li-a đã làm gì?",
    "o": [
     "Viết thêm cả những việc mình chưa từng làm",
     "Chép bài của bạn",
     "Vẽ thêm tranh",
     "Nhờ cô giáo viết hộ"
    ],
    "e": "Cô-li-a viết thêm: Em giặt cả áo lót, áo sơ mi và quần."
   },
   {
    "q": "Trong bài <i>Bài tập làm văn</i>, Cô-li-a kết thúc bài văn bằng câu nào?",
    "o": [
     "Em muốn giúp mẹ nhiều việc hơn, để mẹ đỡ vất vả.",
     "Em không thích làm việc nhà.",
     "Em sẽ học thật giỏi.",
     "Em yêu cô giáo của em."
    ],
    "e": "Cuối cùng, tôi kết thúc bài văn: Em muốn giúp mẹ nhiều việc hơn, để mẹ đỡ vất vả."
   },
   {
    "q": "Trong bài <i>Bài tập làm văn</i>, sáng Chủ nhật mẹ bảo Cô-li-a làm gì?",
    "o": [
     "Giặt áo sơ mi và quần áo lót",
     "Quét nhà",
     "Rửa bát đĩa",
     "Đi chợ"
    ],
    "e": "Hôm nay con giặt áo sơ mi và quần áo lót đi nhé!"
   },
   {
    "q": "Trong bài <i>Bài tập làm văn</i>, vì sao Cô-li-a vui vẻ nhận lời mẹ?",
    "o": [
     "Vì đó là việc bạn đã nói trong bài tập làm văn",
     "Vì mẹ hứa cho tiền",
     "Vì bạn được nghỉ học",
     "Vì bạn sợ mẹ mắng"
    ],
    "e": "Tôi vui vẻ nhận lời, vì đó là việc làm mà tôi đã nói trong bài tập làm văn."
   }
  ],
  "tf": [
   [
    "Cô-li-a đã từng giặt bít tất của mình.",
    true,
    "Tôi bỗng nhớ có lần tôi giặt bít tất của mình."
   ],
   [
    "Ở nhà, Cô-li-a làm hết mọi việc giúp mẹ.",
    false,
    "Ở nhà, mẹ thường làm mọi việc."
   ],
   [
    "Khi mẹ nhờ giặt quần áo, Cô-li-a tròn xoe mắt.",
    true,
    "Tôi tròn xoe mắt. Nhưng rồi tôi vui vẻ nhận lời."
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ ngữ về nhà trường. Câu hỏi",
   "rule": "Từ ngữ về nhà trường gồm người (thầy giáo, bác bảo vệ), địa điểm (sân trường, lớp học), đồ vật (bảng, thước), hoạt động (dạy, học, vẽ). Câu hỏi dùng để hỏi, cuối câu có dấu chấm hỏi.",
   "qs": [
    {
     "q": "Từ nào chỉ người trong nhà trường?",
     "o": [
      "bác bảo vệ",
      "hành lang",
      "thước kẻ",
      "nhảy dây"
     ],
     "e": "Bác bảo vệ là người làm việc ở trường."
    },
    {
     "q": "Từ nào chỉ địa điểm trong trường?",
     "o": [
      "sân trường",
      "cô giáo",
      "bút chì",
      "vẽ"
     ],
     "e": "Sân trường là một địa điểm."
    },
    {
     "q": "Từ nào chỉ đồ vật ở trường?",
     "o": [
      "bảng",
      "dạy",
      "bác lao công",
      "ghế đá ngoài sân"
     ],
     "e": "Bảng là đồ vật trong lớp học."
    },
    {
     "q": "Câu nào là câu hỏi?",
     "o": [
      "Em đã làm gì để giúp đỡ mẹ?",
      "Em đã nhiều lần giúp đỡ mẹ.",
      "Hôm nay con giặt áo sơ mi đi nhé.",
      "Em quét nhà và rửa bát."
     ],
     "e": "Câu hỏi có dấu chấm hỏi ở cuối câu."
    },
    {
     "q": "Dựa vào đâu em biết một câu là câu hỏi khi viết?",
     "o": [
      "Cuối câu có dấu chấm hỏi",
      "Cuối câu có dấu chấm",
      "Đầu câu viết hoa",
      "Câu có nhiều chữ"
     ],
     "e": "Câu hỏi kết thúc bằng dấu chấm hỏi."
    },
    {
     "q": "Câu hỏi nào phù hợp để hỏi về bút chì trong hộp bút?",
     "o": [
      "Vì sao bút chì chỉ còn một mẩu?",
      "Bút chì chỉ còn một mẩu.",
      "Bút chì ơi, cố lên!",
      "Bút chì được dùng nhiều nhất."
     ],
     "e": "Câu dùng để hỏi, có từ để hỏi vì sao và dấu chấm hỏi."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 13,
  "title": "Bàn tay cô giáo",
  "kind": "bài thơ",
  "author": "Nguyễn Trọng Hoàn",
  "story": "Trong giờ thủ công, cô giáo dùng những tờ giấy màu để làm nên một bức tranh. Từ tờ giấy trắng, cô gấp thoắt cái đã xong chiếc thuyền xinh. Từ tờ giấy đỏ, cô làm ông mặt trời tỏa nắng; từ tờ giấy xanh, cô cắt thành mặt nước dập dềnh sóng lượn. Bức tranh biển biếc bình minh hiện ra như phép màu từ đôi bàn tay khéo léo của cô.",
  "sum": [
   "Bài thơ ca ngợi đôi bàn tay khéo léo, kì diệu của cô giáo.",
   "Giấy trắng thành chiếc thuyền, giấy đỏ thành mặt trời, giấy xanh thành mặt nước.",
   "Những câu thơ nói cô khéo léo: Thoắt cái đã xong, Mềm mại tay cô, Cô cắt rất nhanh.",
   "Học sinh yêu quý, khâm phục cô giáo."
  ],
  "words": [
   [
    "phô",
    "để lộ ra, bày ra"
   ],
   [
    "dập dềnh",
    "mặt nước chuyển động lên xuống nhịp nhàng"
   ],
   [
    "rì rào",
    "tiếng sóng vỗ nhỏ, êm nhẹ, đều đều liên tiếp"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Bàn tay cô giáo</i>, từ tờ giấy trắng cô làm ra gì?",
    "o": [
     "Chiếc thuyền",
     "Mặt trời",
     "Mặt nước",
     "Bông hoa"
    ],
    "e": "Một tờ giấy trắng / Cô gấp cong cong / Thoắt cái đã xong / Chiếc thuyền xinh quá!"
   },
   {
    "q": "Trong bài <i>Bàn tay cô giáo</i>, từ tờ giấy đỏ cô làm ra gì?",
    "o": [
     "Mặt trời tỏa nắng",
     "Chiếc thuyền",
     "Sóng biển",
     "Con cá"
    ],
    "e": "Một tờ giấy đỏ… Mặt trời đã phô / Nhiều tia nắng tỏa."
   },
   {
    "q": "Trong bài <i>Bàn tay cô giáo</i>, từ tờ giấy xanh cô làm ra gì?",
    "o": [
     "Mặt nước dập dềnh sóng lượn",
     "Ông mặt trời",
     "Chiếc thuyền",
     "Đám mây"
    ],
    "e": "Thêm tờ xanh nữa / Cô cắt rất nhanh / Mặt nước dập dềnh."
   },
   {
    "q": "Trong bài <i>Bàn tay cô giáo</i>, câu thơ nào cho thấy cô làm rất nhanh?",
    "o": [
     "Thoắt cái đã xong",
     "Biển biếc bình minh",
     "Hiện trước mắt em",
     "Quanh thuyền sóng lượn"
    ],
    "e": "Thoắt cái đã xong là làm rất nhanh."
   },
   {
    "q": "Trong bài <i>Bàn tay cô giáo</i>, từ <b>dập dềnh</b> có nghĩa là gì?",
    "o": [
     "Mặt nước chuyển động lên xuống nhịp nhàng",
     "Tiếng sóng vỗ êm nhẹ",
     "Để lộ ra, bày ra",
     "Mặt nước đứng yên"
    ],
    "e": "SGK giải thích: dập dềnh là mặt nước chuyển động lên xuống nhịp nhàng."
   },
   {
    "q": "Trong bài <i>Bàn tay cô giáo</i>, bức tranh cuối cùng hiện ra là cảnh gì?",
    "o": [
     "Biển biếc bình minh, rì rào sóng vỗ",
     "Cánh đồng lúa chín",
     "Khu rừng ban đêm",
     "Ngôi trường đầy hoa"
    ],
    "e": "Biển biếc bình minh / Rì rào sóng vỗ…"
   },
   {
    "q": "Trong bài <i>Bàn tay cô giáo</i>, bức tranh hiện ra được ví với điều gì?",
    "o": [
     "Phép mầu nhiệm",
     "Giấc mơ buồn",
     "Cơn mưa lớn",
     "Trò chơi khó"
    ],
    "e": "Như phép mầu nhiệm / Hiện trước mắt em."
   },
   {
    "q": "Trong bài <i>Bàn tay cô giáo</i>, từ <b>rì rào</b> tả âm thanh gì?",
    "o": [
     "Tiếng sóng vỗ nhỏ, êm nhẹ, đều đều",
     "Tiếng sấm to",
     "Tiếng chim hót",
     "Tiếng trống trường"
    ],
    "e": "Rì rào: tiếng sóng vỗ nhỏ, êm nhẹ, phát ra đều đều liên tiếp."
   }
  ],
  "tf": [
   [
    "Cô giáo dùng giấy màu để làm nên bức tranh.",
    true,
    "Cô dùng giấy trắng, giấy đỏ, giấy xanh."
   ],
   [
    "Cô làm chiếc thuyền từ tờ giấy xanh.",
    false,
    "Chiếc thuyền làm từ tờ giấy trắng; giấy xanh làm mặt nước."
   ],
   [
    "Bài thơ khen bàn tay cô mềm mại, khéo léo.",
    true,
    "Mềm mại tay cô; Cô cắt rất nhanh."
   ]
  ],
  "viet": {
   "t": "Phân biệt l/n, ăn/ăng",
   "rule": "Phân biệt <b>l</b> và <b>n</b> (lù lù, lửa, lăn, nào, nóng). Phân biệt vần <b>ăn</b> (lăn tăn) và <b>ăng</b> (mặt trăng, vằng vặc… có vần ăng ở tiếng trăng).",
   "qs": [
    {
     "q": "Điền <b>l</b> hay <b>n</b>: Trời …óng như …ửa thiêu",
     "o": [
      "n – l",
      "l – n",
      "l – l",
      "n – n"
     ],
     "e": "Viết đúng: nóng, lửa."
    },
    {
     "q": "Từ nào viết đúng chính tả (ôn bài <i>Bàn tay cô giáo</i>)?",
     "o": [
      "lăn đều đều",
      "năn đều đều",
      "lăng đều đều",
      "nắn đều đều"
     ],
     "e": "Tớ vẫn lăn đều đều."
    },
    {
     "q": "Điền vần <b>ăn</b> hay <b>ăng</b>: Những gợn sóng l… t…",
     "o": [
      "ăn – ăn",
      "ăng – ăng",
      "ăn – ăng",
      "ăng – ăn"
     ],
     "e": "Viết đúng: lăn tăn."
    },
    {
     "q": "Tiếng nào có vần <b>ăng</b>?",
     "o": [
      "trăng",
      "lăn",
      "tăn",
      "khăn"
     ],
     "e": "Trăng có vần ăng."
    },
    {
     "q": "Trong bài nghe – viết Nghe thầy đọc thơ, từ nào dễ viết sai cần chú ý?",
     "o": [
      "bâng khuâng",
      "bân khuân",
      "bâng khuân",
      "bân khuâng"
     ],
     "e": "Viết đúng: bâng khuâng."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 14,
  "title": "Cuộc họp của chữ viết",
  "kind": "truyện",
  "author": "Phỏng theo Trần Ninh Hồ",
  "story": "Tan học, các chữ cái và dấu câu ngồi lại họp để tìm cách giúp bạn Hoàng, vì Hoàng không biết chấm câu. Hoàng viết sai chỗ dấu chấm khiến câu văn thành buồn cười: chú lính đội mũ sắt dưới chân, đi giày da trên trán. Dấu chấm kể rằng Hoàng mỏi tay chỗ nào thì chấm chỗ ấy. Bác chữ A đề nghị mỗi khi Hoàng định chấm câu, anh dấu chấm sẽ yêu cầu Hoàng đọc lại câu văn một lần nữa.",
  "sum": [
   "Bài đọc kể cuộc họp của các chữ cái và dấu câu để giúp bạn Hoàng biết chấm câu.",
   "Hoàng đặt dấu chấm sai chỗ nên câu văn khó hiểu, buồn cười.",
   "Dấu câu rất quan trọng; đặt sai dấu chấm làm người đọc hiểu sai ý.",
   "Kiến thức: câu kể (giới thiệu, nêu đặc điểm, nêu hoạt động) kết thúc bằng dấu chấm; câu cảm kết thúc bằng dấu chấm than."
  ],
  "words": [
   [
    "dõng dạc",
    "(nói) rõ ràng, to, chắc chắn"
   ],
   [
    "xì xào",
    "tiếng nói nhỏ của nhiều người"
   ],
   [
    "ẩu",
    "làm cẩu thả, không cẩn thận"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Cuộc họp của chữ viết</i>, ai tham gia cuộc họp?",
    "o": [
     "Các chữ cái và dấu câu",
     "Các bạn học sinh",
     "Thầy cô giáo",
     "Các con vật"
    ],
    "e": "Các chữ cái và dấu câu đã ngồi lại họp."
   },
   {
    "q": "Trong bài <i>Cuộc họp của chữ viết</i>, ai mở đầu cuộc họp?",
    "o": [
     "Bác chữ A",
     "Dấu chấm",
     "Bạn Hoàng",
     "Dấu phẩy"
    ],
    "e": "Bác chữ A dõng dạc mở đầu."
   },
   {
    "q": "Trong bài <i>Cuộc họp của chữ viết</i>, cuộc họp bàn về chuyện gì?",
    "o": [
     "Tìm cách giúp Hoàng biết chấm câu",
     "Chọn lớp trưởng",
     "Tổ chức văn nghệ",
     "Đi tham quan"
    ],
    "e": "Chúng ta họp để tìm cách giúp đỡ em Hoàng. Hoàng hoàn toàn không biết chấm câu."
   },
   {
    "q": "Trong bài <i>Cuộc họp của chữ viết</i>, vì sao không ai hiểu câu văn Hoàng viết?",
    "o": [
     "Vì Hoàng đặt dấu chấm sai chỗ",
     "Vì Hoàng viết chữ quá nhỏ",
     "Vì Hoàng viết bằng tiếng nước ngoài",
     "Vì Hoàng quên viết hoa"
    ],
    "e": "Mỏi tay chỗ nào, cậu ta chấm chỗ ấy."
   },
   {
    "q": "Trong bài <i>Cuộc họp của chữ viết</i>, câu nào được viết lại đúng?",
    "o": [
     "Đầu chú đội chiếc mũ sắt.",
     "Đội chiếc mũ sắt dưới chân.",
     "Chú lính bước vào đầu chú.",
     "Đi đôi giày da trên trán."
    ],
    "e": "Câu đúng: Đầu chú đội chiếc mũ sắt. Dưới chân đi đôi giày da."
   },
   {
    "q": "Trong bài <i>Cuộc họp của chữ viết</i>, khi nghe chuyện, các dấu câu nói gì?",
    "o": [
     "Ẩu thế nhỉ!",
     "Giỏi quá!",
     "Hay thật!",
     "Tội nghiệp quá!"
    ],
    "e": "Cả mấy dấu câu đều lắc đầu: Ẩu thế nhỉ!"
   },
   {
    "q": "Trong bài <i>Cuộc họp của chữ viết</i>, bác chữ A đề nghị điều gì?",
    "o": [
     "Anh dấu chấm yêu cầu Hoàng đọc lại câu văn trước khi chấm câu",
     "Cho Hoàng nghỉ viết",
     "Bỏ hết dấu chấm đi",
     "Nhờ cô giáo viết hộ Hoàng"
    ],
    "e": "Anh dấu chấm cần yêu cầu Hoàng đọc lại nội dung câu văn một lần nữa đã."
   },
   {
    "q": "Trong bài <i>Cuộc họp của chữ viết</i>, thứ tự đúng các bước Hoàng cần làm là gì?",
    "o": [
     "Viết câu – đọc lại câu – chấm câu",
     "Chấm câu – viết câu – đọc lại câu",
     "Đọc lại câu – chấm câu – viết câu",
     "Chấm câu – đọc lại câu – viết câu"
    ],
    "e": "Viết câu xong, đọc lại rồi mới chấm câu."
   }
  ],
  "tf": [
   [
    "Cuộc họp diễn ra vừa lúc tan học.",
    true,
    "Vừa tan học, các chữ cái và dấu câu đã ngồi lại họp."
   ],
   [
    "Dấu chấm cho rằng Hoàng rất cẩn thận khi chấm câu.",
    false,
    "Dấu chấm nói Hoàng chẳng bao giờ để ý đến dấu câu."
   ],
   [
    "Khi nghe câu văn của Hoàng được đọc lại, mọi người cười rộ lên.",
    true,
    "Tiếng cười rộ lên."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa E, Ê",
   "rule": "Tên riêng của dân tộc như Ê-đê viết hoa chữ cái đầu và có dấu gạch nối giữa các tiếng. Chữ đầu mỗi dòng thơ viết hoa: Ước, Em.",
   "qs": [
    {
     "q": "Tên dân tộc nào viết đúng?",
     "o": [
      "Ê-đê",
      "ê-đê",
      "Ê đê",
      "Êđê"
     ],
     "e": "Viết hoa chữ Ê đầu và có gạch nối: Ê-đê."
    },
    {
     "q": "Câu thơ Ước gì em hóa thành mây / Em che cho mẹ suốt ngày bóng râm là của ai?",
     "o": [
      "Thanh Hào",
      "Nguyễn Du",
      "Hồ Chí Minh",
      "Nguyễn Trọng Hoàn"
     ],
     "e": "Bài viết ghi tác giả: Thanh Hào."
    },
    {
     "q": "Trong câu thơ của Thanh Hào, bạn nhỏ ước hóa thành gì để che cho mẹ?",
     "o": [
      "Mây",
      "Cây",
      "Mưa",
      "Gió"
     ],
     "e": "Ước gì em hóa thành mây / Em che cho mẹ suốt ngày bóng râm."
    },
    {
     "q": "Từ nào viết hoa đúng khi đứng đầu dòng thơ?",
     "o": [
      "Ước",
      "ước",
      "ƯỚc",
      "uớc"
     ],
     "e": "Chữ đầu dòng viết hoa chữ cái đầu: Ước."
    }
   ]
  },
  "ltvc": {
   "t": "Câu kể, câu cảm. Dấu chấm, dấu chấm hỏi, dấu chấm than",
   "rule": "Câu kể dùng để kể, tả, giới thiệu, kết thúc bằng dấu chấm. Câu cảm bộc lộ cảm xúc, kết thúc bằng dấu chấm than. Câu hỏi kết thúc bằng dấu chấm hỏi.",
   "qs": [
    {
     "q": "Câu nào là câu giới thiệu (ôn bài <i>Cuộc họp của chữ viết</i>)?",
     "o": [
      "Đây là bút đỏ, bạn của tớ.",
      "Tớ cao nhất hộp bút.",
      "Tớ dùng keo gắn bút đỏ.",
      "Bút nâu cao và nhọn quá!"
     ],
     "e": "Câu giới thiệu có dạng Đây là…, Tớ là…"
    },
    {
     "q": "Câu nào là câu nêu hoạt động (ôn bài <i>Cuộc họp của chữ viết</i>)?",
     "o": [
      "Bút nâu nhảy với bút vàng.",
      "Bút nâu là một người bạn tốt.",
      "Tớ là bút nâu.",
      "Bút đỏ thì chỉ còn một mẩu."
     ],
     "e": "Nhảy là hoạt động."
    },
    {
     "q": "Câu nào là câu cảm (ôn bài <i>Cuộc họp của chữ viết</i>)?",
     "o": [
      "Bút nâu thật là thân thiện!",
      "Bút nâu là một người bạn tốt.",
      "Tớ là bút nâu.",
      "Bút nâu lắng nghe ước mơ của bút tím."
     ],
     "e": "Câu cảm bộc lộ cảm xúc, có dấu chấm than."
    },
    {
     "q": "Thông tin nào đúng về câu kể?",
     "o": [
      "Dùng để kể, tả, giới thiệu và kết thúc bằng dấu chấm",
      "Dùng để hỏi, kết thúc bằng dấu chấm hỏi",
      "Luôn kết thúc bằng dấu chấm than",
      "Chỉ dùng để ra lệnh"
     ],
     "e": "SGK: câu kể dùng để kể, tả, giới thiệu; kết thúc bằng dấu chấm."
    },
    {
     "q": "Chọn dấu câu thích hợp: Tên của cậu đẹp quá …",
     "o": [
      "dấu chấm than",
      "dấu chấm hỏi",
      "dấu phẩy",
      "dấu hai chấm"
     ],
     "e": "Câu bộc lộ cảm xúc khen ngợi nên dùng dấu chấm than."
    },
    {
     "q": "Chọn dấu câu thích hợp: Cậu có muốn tham gia câu lạc bộ cờ vua cùng chúng tớ không …",
     "o": [
      "dấu chấm hỏi",
      "dấu chấm",
      "dấu chấm than",
      "dấu hai chấm"
     ],
     "e": "Đây là câu hỏi nên dùng dấu chấm hỏi."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 15,
  "title": "Thư viện",
  "kind": "truyện",
  "author": "Theo Tốt-tô-chan, cô bé bên cửa sổ",
  "story": "Sau kì nghỉ, các bạn học sinh vui sướng phát hiện một căn phòng đối diện dãy lớp học đã thành thư viện, có nhiều giá sách đủ màu, có bàn ghế để ngồi đọc. Thầy hiệu trưởng dặn các em được đọc bất kì quyển sách nào, được mượn sách về nhà nhưng đọc xong phải trả, và có thể mang sách ở nhà đến cho bạn cùng đọc. Ghế chỉ đủ cho một nửa số bạn, những bạn khác đứng đọc, trông như một toa tàu điện đông đúc. Từ đó, bạn nào đến trường cũng háo hức ghé vào thư viện.",
  "sum": [
   "Bài đọc kể niềm vui của các bạn học sinh khi trường có thư viện mới.",
   "Thầy hiệu trưởng khuyến khích các em đọc nhiều sách, mượn sách thì phải trả, chia sẻ sách với bạn.",
   "Thư viện đông vui như toa tàu điện vì người ngồi, người đứng đọc sách.",
   "Kiến thức: từ ngữ về thư viện; câu cảm thường có các từ quá, lắm, thật, thế và dấu chấm than."
  ],
  "words": [
   [
    "thư viện",
    "nơi cất giữ nhiều sách báo cho mọi người đến đọc, mượn"
   ],
   [
    "háo hức",
    "rất mong muốn, hăm hở"
   ],
   [
    "ngộ",
    "lạ mắt và buồn cười, đáng yêu"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Thư viện</i>, sau kì nghỉ các bạn phát hiện ra điều gì tuyệt vời?",
    "o": [
     "Trường có thư viện mới",
     "Trường có bể bơi mới",
     "Lớp có cô giáo mới",
     "Sân trường có cầu trượt"
    ],
    "e": "Một căn phòng mới đã biến thành thư viện."
   },
   {
    "q": "Trong bài <i>Thư viện</i>, thư viện nằm ở đâu?",
    "o": [
     "Đối diện với dãy lớp học",
     "Trên tầng thượng",
     "Ngoài cổng trường",
     "Cạnh nhà ăn"
    ],
    "e": "Đối diện với dãy lớp học, một căn phòng mới đã biến thành thư viện."
   },
   {
    "q": "Trong bài <i>Thư viện</i>, bên trong thư viện có gì?",
    "o": [
     "Nhiều giá sách đủ màu sắc, có bàn ghế để ngồi đọc",
     "Chỉ có một chiếc tủ nhỏ",
     "Nhiều đồ chơi điện tử",
     "Bể cá và cây cảnh"
    ],
    "e": "Có rất nhiều giá chất đầy những quyển sách đủ màu sắc… có cả bàn và ghế."
   },
   {
    "q": "Trong bài <i>Thư viện</i>, thầy hiệu trưởng dặn điều gì khi mượn sách về nhà?",
    "o": [
     "Đọc xong thì phải trả lại",
     "Được giữ luôn sách",
     "Chỉ được mượn một lần",
     "Phải trả tiền thuê sách"
    ],
    "e": "Các em có thể mượn sách về nhà đọc. Nhưng đọc xong thì phải trả lại nhé."
   },
   {
    "q": "Trong bài <i>Thư viện</i>, thầy khuyên làm gì với sách ở nhà muốn bạn khác cùng đọc?",
    "o": [
     "Mang đến thư viện",
     "Cất kĩ ở nhà",
     "Đem đi bán",
     "Tặng cho thầy"
    ],
    "e": "Nếu ở nhà có sách gì các em muốn bạn khác cùng đọc, hãy mang đến đây."
   },
   {
    "q": "Trong bài <i>Thư viện</i>, vì sao có bạn phải đứng đọc sách?",
    "o": [
     "Vì ghế chỉ đủ cho một nửa số học sinh",
     "Vì thầy không cho ngồi",
     "Vì ghế bị hỏng",
     "Vì các bạn thích đứng"
    ],
    "e": "Ghế chỉ đủ cho một nửa số học sinh thôi. Những bạn còn lại đành phải đứng đọc."
   },
   {
    "q": "Trong bài <i>Thư viện</i>, quang cảnh thư viện được ví như gì?",
    "o": [
     "Một toa tàu điện đông đúc",
     "Một khu chợ ồn ào",
     "Một sân bóng rộng",
     "Một khu vườn yên tĩnh"
    ],
    "e": "Quang cảnh thư viện hệt như một toa tàu điện đông đúc với những hành khách đứng ngồi."
   },
   {
    "q": "Trong bài <i>Thư viện</i>, từ hôm đó các bạn thế nào?",
    "o": [
     "Đến trường ai cũng háo hức ghé vào thư viện",
     "Không ai vào thư viện nữa",
     "Các bạn chỉ chơi ngoài sân",
     "Các bạn mang hết sách về nhà"
    ],
    "e": "Từ hôm đó, bạn nào đến trường cũng háo hức ghé vào thư viện."
   }
  ],
  "tf": [
   [
    "Các bạn được đọc bất kì quyển sách nào trong thư viện.",
    true,
    "Các em có thể đọc bất kì quyển sách nào có ở đây."
   ],
   [
    "Thư viện chỉ mở cửa cho thầy cô giáo.",
    false,
    "Thầy nói: Đây là thư viện của các em."
   ],
   [
    "Các bạn hò reo vui sướng khi thấy thư viện mới.",
    true,
    "Các bạn hò reo vui sướng khi phát hiện ra một điều tuyệt vời."
   ]
  ],
  "viet": {
   "t": "Phân biệt ch/tr, dân/dâng",
   "rule": "Phân biệt <b>ch</b> và <b>tr</b> theo nghĩa: chân thành, chân dung (ch); trân trọng, bầu trời, tới trường (tr). Phân biệt <b>dân</b> (dân làng, dân tộc) và <b>dâng</b> (trào dâng, dâng hiến).",
   "qs": [
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: …ân trọng",
     "o": [
      "tr",
      "ch",
      "gi",
      "d"
     ],
     "e": "Viết đúng: trân trọng."
    },
    {
     "q": "Từ nào viết đúng chính tả (ôn bài <i>Thư viện</i>)?",
     "o": [
      "chân dung",
      "trân dung",
      "chăn dung",
      "trăn dung"
     ],
     "e": "Chân dung là bức tranh, ảnh vẽ khuôn mặt người."
    },
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: Tới …ường cùng nhau",
     "o": [
      "tr",
      "ch",
      "x",
      "s"
     ],
     "e": "Viết đúng: tới trường."
    },
    {
     "q": "Từ nào ghép đúng với tiếng <b>dâng</b>?",
     "o": [
      "trào dâng",
      "dâng làng",
      "dâng tộc",
      "dâng số"
     ],
     "e": "Ta nói trào dâng; còn dân làng, dân tộc, dân số dùng tiếng dân."
    },
    {
     "q": "Khi viết lời nói trực tiếp của thầy hiệu trưởng, ta đặt dấu gì ở đầu dòng?",
     "o": [
      "Dấu gạch ngang",
      "Dấu chấm hỏi",
      "Dấu chấm than",
      "Dấu phẩy"
     ],
     "e": "Lời nói trực tiếp được ghi sau dấu gạch ngang đầu dòng."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 16,
  "title": "Ngày em vào Đội",
  "kind": "bài thơ",
  "author": "Xuân Quỳnh",
  "story": "Bài thơ là lời người chị nói với em trong ngày em được kết nạp vào Đội. Chị đã qua tuổi Đoàn, còn em hôm nay mới vào Đội, màu khăn đỏ dắt em bước qua thời thơ dại. Chị nói màu khăn tuổi thiếu niên sẽ tươi thắm mãi, gắn bó như lời ru. Trước mắt em là trời xanh, cánh buồm, mặt biển, dòng sông và con tàu đất nước đưa em tới bến xa.",
  "sum": [
   "Bài thơ là lời người chị nhắn nhủ em trong ngày em vào Đội.",
   "Màu khăn đỏ dắt em bước qua thời thơ dại: em sẽ trưởng thành hơn khi vào Đội.",
   "Khăn quàng gắn bó thân thương như lời ru vời vợi, chẳng bao giờ cách xa.",
   "Những hình ảnh trời xanh, cánh buồm, con tàu nói về ước mơ rộng lớn của người đội viên."
  ],
  "words": [
   [
    "thơ dại",
    "lúc còn nhỏ, chưa hiểu biết nhiều"
   ],
   [
    "vời vợi",
    "cao, xa, dài mãi"
   ],
   [
    "khao khát",
    "mong muốn rất nhiều, rất tha thiết"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Ngày em vào Đội</i>, ai là người nói với em?",
    "o": [
     "Người chị",
     "Cô giáo",
     "Người mẹ",
     "Bạn cùng lớp"
    ],
    "e": "Chị đã qua tuổi Đoàn / Em hôm nay vào Đội."
   },
   {
    "q": "Trong bài <i>Ngày em vào Đội</i>, hai dòng Màu khăn đỏ dắt em / Bước qua thời thơ dại muốn nói gì?",
    "o": [
     "Em sẽ trưởng thành hơn khi được kết nạp vào Đội",
     "Em sẽ được đi chơi xa",
     "Khăn đỏ giúp em học giỏi Toán",
     "Em không còn phải đi học"
    ],
    "e": "SGK chọn ý: Em sẽ trưởng thành hơn khi được kết nạp vào Đội."
   },
   {
    "q": "Trong bài <i>Ngày em vào Đội</i>, màu khăn tuổi thiếu niên được tả thế nào?",
    "o": [
     "Suốt đời tươi thắm mãi",
     "Nhanh phai màu",
     "Cũ kĩ, sờn rách",
     "Xanh như lá cây"
    ],
    "e": "Màu khăn tuổi thiếu niên / Suốt đời tươi thắm mãi."
   },
   {
    "q": "Trong bài <i>Ngày em vào Đội</i>, chi tiết nào cho thấy khăn quàng gắn bó thân thương với đội viên?",
    "o": [
     "Như lời ru vời vợi / Chẳng bao giờ cách xa",
     "Nắng vườn trưa mênh mông",
     "Bướm bay như lời hát",
     "Chị đã qua tuổi Đoàn"
    ],
    "e": "Khăn quàng được so sánh với lời ru, thân thương và gắn bó."
   },
   {
    "q": "Trong bài <i>Ngày em vào Đội</i>, hình ảnh nào được ví là tiếng gọi?",
    "o": [
     "Cánh buồm",
     "Con tàu",
     "Mặt trời",
     "Lời ru"
    ],
    "e": "Cánh buồm là tiếng gọi / Mặt biển và dòng sông."
   },
   {
    "q": "Trong bài <i>Ngày em vào Đội</i>, con tàu được ví với gì?",
    "o": [
     "Đất nước",
     "Ngôi trường",
     "Gia đình",
     "Dòng sông"
    ],
    "e": "Con tàu là đất nước / Đưa ta tới bến xa."
   },
   {
    "q": "Trong bài <i>Ngày em vào Đội</i>, bướm bay được so sánh với gì?",
    "o": [
     "Lời hát",
     "Cánh buồm",
     "Chiếc khăn",
     "Ngọn lửa"
    ],
    "e": "Nắng vườn trưa mênh mông / Bướm bay như lời hát."
   },
   {
    "q": "Trong bài <i>Ngày em vào Đội</i>, khổ thơ cuối nhắn nhủ em điều gì?",
    "o": [
     "Em tiếp bước chị, khao khát ước mơ bắt đầu từ màu khăn đỏ",
     "Em hãy quên những ngày đã qua",
     "Em đừng đeo khăn quàng nữa",
     "Em hãy ở nhà chơi"
    ],
    "e": "Những ngày chị đi qua / Những ngày em đang tới / Khao khát lại bắt đầu / Từ màu khăn đỏ chói."
   }
  ],
  "tf": [
   [
    "Bài thơ do nhà thơ Xuân Quỳnh viết.",
    true,
    "Tác giả: Xuân Quỳnh."
   ],
   [
    "Người chị và người em cùng vào Đội một ngày.",
    false,
    "Chị đã qua tuổi Đoàn, em hôm nay mới vào Đội."
   ],
   [
    "Bài thơ nhắc đến mặt biển và dòng sông.",
    true,
    "Cánh buồm là tiếng gọi / Mặt biển và dòng sông."
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ ngữ về thư viện. Câu cảm",
   "rule": "Từ ngữ về thư viện: người (thủ thư, người đọc, người mượn), đồ vật (thẻ thư viện, phiếu mượn sách, giá sách), hoạt động (mượn, đọc, trả, tìm sách). Câu cảm dùng để bộc lộ cảm xúc, thường có các từ quá, lắm, thật, thế và kết thúc bằng dấu chấm than.",
   "qs": [
    {
     "q": "Từ nào chỉ người làm việc ở thư viện?",
     "o": [
      "thủ thư",
      "giá sách",
      "mượn",
      "phiếu mượn sách"
     ],
     "e": "Thủ thư là người trông coi, quản lí sách ở thư viện."
    },
    {
     "q": "Từ nào chỉ đồ vật trong thư viện?",
     "o": [
      "thẻ thư viện",
      "người đọc",
      "trả sách",
      "tìm sách"
     ],
     "e": "Thẻ thư viện là đồ vật."
    },
    {
     "q": "Từ nào chỉ hoạt động ở thư viện?",
     "o": [
      "mượn",
      "báo",
      "thủ thư",
      "giá sách"
     ],
     "e": "Mượn là hoạt động."
    },
    {
     "q": "Câu nào là câu cảm (ôn bài <i>Ngày em vào Đội</i>)?",
     "o": [
      "Thư viện trường mình rộng thật!",
      "Thư viện trường mình rộng.",
      "Thư viện ở đâu?",
      "Em đến thư viện."
     ],
     "e": "Câu cảm có từ thật và dấu chấm than."
    },
    {
     "q": "Chuyển thành câu cảm: Bạn ấy đọc nhiều sách.",
     "o": [
      "Bạn ấy đọc nhiều sách lắm!",
      "Bạn ấy đọc nhiều sách không?",
      "Bạn ấy có đọc sách.",
      "Bạn ấy đọc sách gì?"
     ],
     "e": "Thêm từ lắm và dấu chấm than: Bạn ấy đọc nhiều sách lắm!"
    },
    {
     "q": "Các từ quá, lắm, thế ở cuối câu cảm bổ sung điều gì cho câu?",
     "o": [
      "Cảm xúc của người nói",
      "Thời gian",
      "Địa điểm",
      "Số lượng"
     ],
     "e": "SGK: các từ này bổ sung cảm xúc của người nói."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 17,
  "title": "Ngưỡng cửa",
  "kind": "bài thơ",
  "author": "Vũ Quần Phương",
  "story": "Bài thơ nói về ngưỡng cửa của ngôi nhà. Ngưỡng cửa là nơi bạn nhỏ tập đi khi còn được bà, mẹ dắt tay. Đó cũng là nơi bố mẹ vội vã đi qua mỗi ngày, nơi bạn bè chạy tới vui chơi. Ngưỡng cửa đã đưa bạn nhỏ đến lớp buổi đầu tiên và vẫn ở bên khi bạn ngủ dưới ánh đèn khuya của mẹ.",
  "sum": [
   "“Nơi ấy” trong bài thơ chính là ngưỡng cửa nhà.",
   "Ngưỡng cửa chứng kiến bạn nhỏ tập đi, chơi với bạn bè và đi học buổi đầu tiên.",
   "Hình ảnh “con đường xa tắp” cho thấy còn nhiều điều mới mẻ chờ đón bạn nhỏ ở phía trước.",
   "Bài thơ thể hiện tình yêu ngôi nhà và những người thân: bà, mẹ, bố, bạn bè."
  ],
  "words": [
   [
    "ngưỡng cửa",
    "thanh gỗ hoặc bậc nằm ngang ở dưới khung cửa ra vào"
   ],
   [
    "đi men",
    "đi chậm, men theo, bám vào vật bên cạnh khi mới tập đi"
   ],
   [
    "xa tắp",
    "rất xa, nhìn mãi không thấy điểm cuối"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài thơ <i>Ngưỡng cửa</i>, “nơi ấy” chỉ cái gì?",
    "o": [
     "Ngưỡng cửa nhà",
     "Sân trường",
     "Con đường làng",
     "Khu vườn nhỏ"
    ],
    "e": "“Nơi ấy” trong bài thơ chính là ngưỡng cửa của ngôi nhà."
   },
   {
    "q": "Trong bài <i>Ngưỡng cửa</i>, khi còn tấm bé, bạn nhỏ được ai dắt đi men?",
    "o": [
     "Bà và mẹ",
     "Bố và anh",
     "Cô giáo",
     "Bạn bè"
    ],
    "e": "Bài thơ viết: “Khi tay bà, tay mẹ / Còn dắt vòng đi men.”"
   },
   {
    "q": "Trong bài <i>Ngưỡng cửa</i>, bố mẹ đi qua ngưỡng cửa như thế nào?",
    "o": [
     "Lúc nào qua cũng vội",
     "Đi thật chậm rãi",
     "Vừa đi vừa hát",
     "Chỉ đi qua vào ngày nghỉ"
    ],
    "e": "“Nơi bố mẹ ngày đêm / Lúc nào qua cũng vội” vì bố mẹ bận rộn công việc."
   },
   {
    "q": "Trong bài <i>Ngưỡng cửa</i>, bạn bè chạy tới ngưỡng cửa thường như thế nào?",
    "o": [
     "Lúc nào cũng vui",
     "Lúc nào cũng buồn",
     "Lúc nào cũng vội",
     "Lúc nào cũng sợ"
    ],
    "e": "“Nơi bạn bè chạy tới / Thường lúc nào cũng vui.”"
   },
   {
    "q": "Trong bài <i>Ngưỡng cửa</i>, ngưỡng cửa đã đưa bạn nhỏ đi đâu vào buổi đầu tiên?",
    "o": [
     "Đến lớp học",
     "Về quê ngoại",
     "Đi chợ với mẹ",
     "Ra công viên"
    ],
    "e": "“Nơi ấy đã đưa tôi / Buổi đầu tiên đến lớp.”"
   },
   {
    "q": "Trong bài <i>Ngưỡng cửa</i>, hình ảnh “con đường xa tắp” muốn nói điều gì?",
    "o": [
     "Còn nhiều điều mới mẻ chờ đón em ở phía trước",
     "Đường từ nhà đến trường rất xấu",
     "Bạn nhỏ sắp chuyển nhà đi xa",
     "Bạn nhỏ không muốn đi học"
    ],
    "e": "Theo lời giải, “con đường xa tắp” nói còn nhiều điều mới mẻ chờ đón em phía trước."
   },
   {
    "q": "Trong bài <i>Ngưỡng cửa</i>, cái gì soi vào trong giấc ngủ của bạn nhỏ?",
    "o": [
     "Ngôi sao khuya",
     "Ánh mặt trời",
     "Chiếc đèn lồng",
     "Ánh trăng rằm"
    ],
    "e": "“Nơi ấy ngôi sao khuya / Soi vào trong giấc ngủ.”"
   },
   {
    "q": "Qua bài <i>Ngưỡng cửa</i>, bạn nhỏ cảm nhận bố mẹ là người như thế nào?",
    "o": [
     "Bận bịu, vất vả với công việc",
     "Rảnh rỗi, ít việc",
     "Hay đi du lịch xa",
     "Thích ngồi chơi ở cửa"
    ],
    "e": "Bố mẹ “ngày đêm, lúc nào qua cũng vội” cho thấy bố mẹ bận bịu với công việc."
   }
  ],
  "tf": [
   [
    "Ngưỡng cửa đã chứng kiến bạn nhỏ chập chững tập đi.",
    true,
    "Bà và mẹ dắt bạn nhỏ đi men qua ngưỡng cửa."
   ],
   [
    "Bạn bè chạy tới ngưỡng cửa lúc nào cũng buồn bã.",
    false,
    "Bài thơ viết bạn bè chạy tới “thường lúc nào cũng vui”."
   ],
   [
    "Bài thơ <i>Ngưỡng cửa</i> là của tác giả Vũ Quần Phương.",
    true,
    "Cuối bài ghi tên tác giả Vũ Quần Phương."
   ]
  ],
  "viet": {
   "t": "Nghe – viết: Đồ đạc trong nhà. Vần iêu/ươu, en/eng",
   "rule": "Thơ lục bát: dòng 6 chữ lùi vào, dòng 8 chữ lùi ra; viết hoa chữ đầu mỗi dòng. Chú ý phân biệt vần <b>iêu</b> – <b>ươu</b> (thả diều, con hươu) và <b>en</b> – <b>eng</b> (hoa loa kèn, kêu reng reng).",
   "qs": [
    {
     "q": "Từ nào chứa tiếng có vần <b>ươu</b>?",
     "o": [
      "chim khướu",
      "đà điểu",
      "thả diều",
      "buổi chiều"
     ],
     "e": "“khướu” có vần ươu; các từ còn lại có vần iêu."
    },
    {
     "q": "Điền <b>en</b> hay <b>eng</b>: bác thợ r…",
     "o": [
      "rèn",
      "rèng",
      "rền",
      "rên"
     ],
     "e": "Viết đúng là “bác thợ rèn”."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "kêu reng reng",
      "kêu ren ren",
      "kêu rêng rêng",
      "kêu riêng riêng"
     ],
     "e": "Tiếng chuông kêu “reng reng” có vần eng."
    },
    {
     "q": "Điền <b>en</b> hay <b>eng</b>: ch… chúc",
     "o": [
      "chen chúc",
      "cheng chúc",
      "chên chúc",
      "chênh chúc"
     ],
     "e": "Viết đúng là “chen chúc” – đông người, chật chội."
    },
    {
     "q": "Trong bài <i>Đồ đạc trong nhà</i>, đồ vật nào “kể chuyện rừng xanh”?",
     "o": [
      "Cái bàn",
      "Quạt nan",
      "Đồng hồ",
      "Ngọn đèn"
     ],
     "e": "“Cái bàn kể chuyện rừng xanh.”"
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 18,
  "title": "Món quà đặc biệt",
  "kind": "truyện",
  "author": "Phong Điệp",
  "story": "Hai chị em hì hụi cả chiều làm tấm thiệp sinh nhật tặng bố. Trong thiệp, hai chị em viết nhiều điều về bố, có cả dòng “Nấu ăn không ngon” mà quên xóa đi. Khi bố đọc, người chị rơm rớm nước mắt vì sợ bố buồn. Nhưng bố ôm hai con, cảm ơn và nói đây là món quà đặc biệt nhất, bố còn thêm một ý: bố rất yêu các con. Cả nhà cười vang.",
  "sum": [
   "Hai chị em tự làm tấm thiệp sinh nhật tặng bố, ghi những điều về bố.",
   "Chị rơm rớm nước mắt vì quên xóa dòng “Nấu ăn không ngon”.",
   "Bố không buồn mà còn vui, thêm ý “Bố rất yêu các con”.",
   "Món quà tự tay làm bằng tình yêu thương là món quà quý nhất. Bài học câu kể, câu cảm, câu khiến."
  ],
  "words": [
   [
    "hì hụi",
    "chăm chú, cặm cụi làm việc gì đó một cách vất vả"
   ],
   [
    "đăm chiêu",
    "vẻ mặt đang suy nghĩ, lo lắng điều gì"
   ],
   [
    "rơm rớm",
    "nước mắt ứa ra, sắp khóc"
   ],
   [
    "giòn giã",
    "(tiếng cười) to, vang và vui vẻ"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Món quà đặc biệt</i>, hai chị em chuẩn bị quà gì cho bố?",
    "o": [
     "Tấm thiệp chúc mừng sinh nhật",
     "Chiếc bánh kem",
     "Một bó hoa",
     "Chiếc áo mới"
    ],
    "e": "Tấm thiệp đặc biệt được chị nắn nót viết để tặng bố."
   },
   {
    "q": "Trong bài <i>Món quà đặc biệt</i>, điều nào KHÔNG được viết trong tấm thiệp?",
    "o": [
     "Bố hát rất hay",
     "Bố tính rất hiền",
     "Bố ghét nói dối",
     "Bố rất đẹp trai"
    ],
    "e": "Thiệp viết: tính rất hiền, nói rất to, ngủ rất nhanh, ghét nói dối, nấu ăn không ngon, yêu mẹ, rất đẹp trai."
   },
   {
    "q": "Trong bài <i>Món quà đặc biệt</i>, khi hai chị em tặng quà, bố đang làm gì?",
    "o": [
     "Ngồi trước máy tính, mặt đăm chiêu",
     "Đang nấu cơm trong bếp",
     "Đang đọc báo ngoài sân",
     "Đang ngủ trưa"
    ],
    "e": "Bố đang ngồi trước máy tính, mặt đăm chiêu."
   },
   {
    "q": "Trong bài <i>Món quà đặc biệt</i>, từ nào thể hiện cảm xúc của bố khi nhận quà?",
    "o": [
     "ngạc nhiên",
     "tức giận",
     "buồn bã",
     "sợ hãi"
    ],
    "e": "Bố ngạc nhiên mở quà, đọc chăm chú."
   },
   {
    "q": "Trong bài <i>Món quà đặc biệt</i>, vì sao người chị rơm rớm nước mắt?",
    "o": [
     "Vì quên xóa dòng “Nấu ăn không ngon”",
     "Vì bố không nhận quà",
     "Vì tấm thiệp bị rách",
     "Vì em làm hỏng thiệp"
    ],
    "e": "Chị sợ bố buồn vì quên xóa dòng chữ nói điều chưa tốt của bố."
   },
   {
    "q": "Trong bài <i>Món quà đặc biệt</i>, bố đã làm gì khiến hai chị em vui?",
    "o": [
     "Ôm hai con và nói thêm ý “Bố rất yêu các con”",
     "Mắng hai con vì viết sai",
     "Mua quà tặng lại hai con",
     "Xé tấm thiệp đi"
    ],
    "e": "Bố choàng tay ôm hai chị em, cảm ơn và thêm ý: Bố rất yêu các con."
   },
   {
    "q": "Trong bài <i>Món quà đặc biệt</i>, bố gọi tấm thiệp là gì?",
    "o": [
     "Món quà đặc biệt nhất bố được nhận",
     "Món quà bình thường",
     "Món quà làm bố buồn",
     "Món quà bố không thích"
    ],
    "e": "Bố nói: “Đây là món quà đặc biệt nhất bố được nhận đấy.”"
   },
   {
    "q": "Câu chuyện <i>Món quà đặc biệt</i> kết thúc như thế nào?",
    "o": [
     "Ba bố con cười vang cả nhà",
     "Hai chị em khóc òa",
     "Bố đi ra ngoài",
     "Mẹ về và mắng hai chị em"
    ],
    "e": "Cuối truyện: “Ba bố con cười vang cả nhà.”"
   }
  ],
  "tf": [
   [
    "Hai chị em đã kịp xóa dòng “Nấu ăn không ngon” trước khi tặng bố.",
    false,
    "Hai chị em quên xóa dòng đó nên bố đã đọc được."
   ],
   [
    "Bố cười giòn giã khi đọc tấm thiệp.",
    true,
    "Bố đọc chăm chú rồi cười giòn giã."
   ],
   [
    "Bố buồn và giận hai chị em.",
    false,
    "Bố cảm ơn và ôm hai con vào lòng."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa G, H",
   "rule": "Tên riêng chỉ địa danh như <b>Hà Giang</b> phải viết hoa chữ cái đầu của mỗi tiếng. Chú ý phân biệt gi/r, s/x khi viết câu.",
   "qs": [
    {
     "q": "Tên riêng nào viết đúng?",
     "o": [
      "Hà Giang",
      "Hà giang",
      "hà Giang",
      "Hà Dang"
     ],
     "e": "Viết hoa chữ cái đầu mỗi tiếng: Hà Giang."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "sương giăng",
      "xương giăng",
      "sương răng",
      "xương dăng"
     ],
     "e": "Câu thơ: “Kìa Hà Giang đó sương giăng trắng.”"
    },
    {
     "q": "Câu thơ “Hoa gạo bừng lên, sông hiện ra.” có dấu câu nào ở giữa?",
     "o": [
      "Dấu phẩy",
      "Dấu chấm hỏi",
      "Dấu hai chấm",
      "Dấu chấm than"
     ],
     "e": "Giữa “bừng lên” và “sông hiện ra” là dấu phẩy."
    },
    {
     "q": "Tên địa danh nào viết đúng chữ hoa?",
     "o": [
      "Hải Phòng",
      "Hải phòng",
      "hải Phòng",
      "hải phòng"
     ],
     "e": "Tên riêng địa danh viết hoa chữ cái đầu mỗi tiếng."
    }
   ]
  },
  "ltvc": {
   "t": "Từ chỉ đặc điểm. Câu kể, câu cảm, câu khiến",
   "rule": "Câu kể dùng để kể, tả, giới thiệu. Câu cảm bộc lộ cảm xúc, thường có từ <i>a, ôi, quá</i> và dấu chấm than. Câu khiến dùng để yêu cầu, đề nghị, thường có từ <i>hãy, đừng, chớ, đi, thôi, nào, nhé</i>.",
   "qs": [
    {
     "q": "Trong đoạn thơ “Ai cũng nghĩ đến mẹ mình / Dịu dàng, đảm đang, tần tảo”, từ nào chỉ đặc điểm?",
     "o": [
      "đảm đang",
      "nghĩ",
      "mẹ",
      "mình"
     ],
     "e": "“đảm đang” là từ chỉ đặc điểm (phẩm chất) của mẹ."
    },
    {
     "q": "Câu “Chị cắm cúi viết thêm vào tấm thiệp.” thuộc kiểu câu nào?",
     "o": [
      "Câu kể",
      "Câu cảm",
      "Câu khiến",
      "Câu hỏi"
     ],
     "e": "Câu kể lại hoạt động của chị."
    },
    {
     "q": "Câu “A, bố rất đẹp trai nữa ạ!” thuộc kiểu câu nào?",
     "o": [
      "Câu cảm",
      "Câu kể",
      "Câu khiến",
      "Câu hỏi"
     ],
     "e": "Câu có từ “A” và dấu chấm than, bộc lộ cảm xúc."
    },
    {
     "q": "Câu nào là câu khiến?",
     "o": [
      "Bố mua cho con cuốn truyện kia đi!",
      "Bố đang đọc truyện.",
      "Ôi, cuốn truyện đẹp quá!",
      "Cuốn truyện này của ai?"
     ],
     "e": "Câu có từ “đi”, mang ý đề nghị nên là câu khiến."
    },
    {
     "q": "Từ nào thường dùng trong câu khiến?",
     "o": [
      "hãy",
      "rất",
      "đang",
      "và"
     ],
     "e": "Câu khiến thường có các từ hãy, đừng, chớ, đi, thôi, nào, nhé."
    },
    {
     "q": "Muốn các em nhỏ trật tự xem phim, em nói câu khiến nào?",
     "o": [
      "Các em trật tự một chút nào!",
      "Các em đang xem phim.",
      "Ôi, phim hay quá!",
      "Các em xem phim gì thế?"
     ],
     "e": "Câu có từ “nào”, đề nghị các em trật tự."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 19,
  "title": "Khi cả nhà bé tí",
  "kind": "bài thơ",
  "author": "Huỳnh Mai Liên",
  "story": "Bạn nhỏ tò mò tự hỏi: khi còn bé tí, mỗi người trong nhà như thế nào? Bà có nghịch không, ông có nghiêm như bây giờ không, bố có thích lái ô tô, mẹ có mải cắm hoa không? Cuối cùng, bạn nhỏ nhìn lại mình: khi còn bé tí, con chẳng đọc sách, chẳng dọn dẹp mà cả ngày chỉ đùa nghịch.",
  "sum": [
   "Bạn nhỏ hỏi về tuổi thơ của bà, ông, bố, mẹ và chính mình.",
   "Bạn nhỏ thắc mắc: mọi người như thế nào khi còn bé?",
   "Mỗi người hiện lên với thói quen riêng: bà chăm dọn dẹp, ông nghiêm và thích chơi cờ, bố say mê sửa đồ, mẹ thích cắm hoa, đọc sách.",
   "Bài thơ có nhiều câu hỏi, dấu chấm hỏi đặt ở cuối mỗi khổ thơ."
  ],
  "words": [
   [
    "bé tí",
    "còn rất nhỏ"
   ],
   [
    "chau mặt",
    "nhíu mày, nét mặt tập trung suy nghĩ"
   ],
   [
    "say mê",
    "rất thích, dồn hết tâm trí vào việc gì"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Khi cả nhà bé tí</i>, bạn nhỏ hỏi về những ai?",
    "o": [
     "Bà, ông, bố, mẹ và chính mình",
     "Thầy cô và bạn bè",
     "Hàng xóm quanh nhà",
     "Chỉ hỏi về anh chị"
    ],
    "e": "Bạn nhỏ hỏi về tuổi thơ của bà, ông, bố, mẹ và con."
   },
   {
    "q": "Trong bài <i>Khi cả nhà bé tí</i>, bạn nhỏ thắc mắc điều gì?",
    "o": [
     "Mọi người như thế nào khi còn bé",
     "Bạn ấy sẽ thế nào khi lớn lên",
     "Ai trong nhà cao nhất",
     "Ai nấu ăn ngon nhất"
    ],
    "e": "Theo lời giải, bạn nhỏ thắc mắc mọi người như thế nào khi còn bé."
   },
   {
    "q": "Trong bài <i>Khi cả nhà bé tí</i>, bạn nhỏ hỏi bà có chăm làm việc gì không?",
    "o": [
     "Quét nhà dọn dẹp",
     "Lái ô tô",
     "Xem bóng đá",
     "Chơi cờ"
    ],
    "e": "“Dáng đi có hơi còng / Chăm quét nhà dọn dẹp?”"
   },
   {
    "q": "Trong bài <i>Khi cả nhà bé tí</i>, ông có thói quen gì vào buổi sáng?",
    "o": [
     "Uống trà",
     "Đi chợ",
     "Cắm hoa",
     "Sửa đồ"
    ],
    "e": "“Có chau mặt chơi cờ / Có uống trà buổi sáng?”"
   },
   {
    "q": "Trong bài <i>Khi cả nhà bé tí</i>, điều nào KHÔNG phải câu bạn nhỏ hỏi về bố?",
    "o": [
     "Có mải ngồi cắm hoa",
     "Có thích lái ô tô",
     "Có say mê sửa đồ",
     "Có hay xem bóng đá"
    ],
    "e": "“Mải ngồi cắm hoa” là câu hỏi về mẹ."
   },
   {
    "q": "Trong bài <i>Khi cả nhà bé tí</i>, mẹ hay ôm cuốn sách vào lúc nào?",
    "o": [
     "Tối khuya",
     "Sáng sớm",
     "Buổi trưa",
     "Giờ ăn cơm"
    ],
    "e": "“Thích ra chợ gần nhà / Tối khuya ôm cuốn sách?”"
   },
   {
    "q": "Trong bài <i>Khi cả nhà bé tí</i>, khi còn bé tí, con làm gì cả ngày?",
    "o": [
     "Đùa nghịch",
     "Đọc sách",
     "Dọn dẹp nhà",
     "Chữa đồ"
    ],
    "e": "“Chẳng dọn dẹp, chữa đồ / Cả ngày con đùa nghịch.”"
   },
   {
    "q": "Trong bài <i>Khi cả nhà bé tí</i>, ông hiện lên trong suy nghĩ của bạn nhỏ là người thế nào?",
    "o": [
     "Nghiêm túc, thích chơi cờ, uống trà",
     "Hay nghịch ngợm, chạy nhảy",
     "Thích lái ô tô",
     "Hay đi chợ"
    ],
    "e": "Bạn nhỏ hỏi ông có nghiêm như bây giờ, có chau mặt chơi cờ, uống trà buổi sáng."
   }
  ],
  "tf": [
   [
    "Bạn nhỏ hỏi mẹ có thích ra chợ gần nhà không.",
    true,
    "Khổ thơ về mẹ: “Thích ra chợ gần nhà”."
   ],
   [
    "Khi còn bé tí, con rất chăm đọc sách và chơi cờ.",
    false,
    "Bài thơ viết: “Chẳng đọc sách, chơi cờ… Cả ngày con đùa nghịch.”"
   ],
   [
    "Bài thơ có 5 khổ, mỗi khổ nói về một người trong nhà.",
    true,
    "Các khổ thơ lần lượt nói về bà, ông, bố, mẹ và con."
   ]
  ],
  "viet": {
   "t": "Nghe – viết: Khi cả nhà bé tí. Phân biệt iu/ưu, iên/iêng",
   "rule": "Chú ý vần <b>iu</b> (địu bé, líu lo, trĩu quả) và <b>ưu</b> (cây lựu). Phân biệt <b>iên</b> – <b>iêng</b>: biến, cùng tiến (iên); lười biếng, tiếng kêu (iêng).",
   "qs": [
    {
     "q": "Điền <b>iu</b> hay <b>ưu</b>: Mẹ đ… bé lên nương.",
     "o": [
      "địu",
      "đựu",
      "đìu",
      "đửu"
     ],
     "e": "Viết đúng: “Mẹ địu bé lên nương.”"
    },
    {
     "q": "Nào, từ nào viết đúng chính tả?",
     "o": [
      "cây lựu",
      "cây lịu",
      "cây lựu lo",
      "cây liệu"
     ],
     "e": "Quả lựu – cây lựu có vần ưu."
    },
    {
     "q": "Điền vào chỗ trống: Đàn chim hót l… lo.",
     "o": [
      "líu",
      "lứu",
      "lếu",
      "liêu"
     ],
     "e": "Viết đúng: “hót líu lo”."
    },
    {
     "q": "Chọn tiếng đúng: Mẹ bảo Duy không nên lười …",
     "o": [
      "biếng",
      "biến",
      "bến",
      "bướng"
     ],
     "e": "Viết đúng: “lười biếng” có vần iêng."
    },
    {
     "q": "Chọn tiếng đúng: Mai và Hà là đôi bạn cùng …",
     "o": [
      "tiến",
      "tiếng",
      "tiềng",
      "tến"
     ],
     "e": "“cùng tiến” nghĩa là cùng tiến bộ; “tiếng” là âm thanh."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 20,
  "title": "Trò chuyện cùng mẹ",
  "kind": "truyện",
  "author": "Diệu Thúy",
  "story": "Thời gian vui nhất buổi tối của hai chị em Thư và Hân là trước khi đi ngủ. Ba mẹ con cùng đọc sách rồi thủ thỉ chuyện trò. Mẹ kể về công việc, về ngày mẹ còn bé; Hân kể chuyện lớp mẫu giáo, Thư kể chuyện ở trường. Chuyện nối chuyện không dứt nên năm phút cứ được cộng thêm mãi.",
  "sum": [
   "Trước khi ngủ, ba mẹ con Thư đọc sách và trò chuyện cùng nhau.",
   "Mẹ kể về công việc của mẹ và ngày mẹ còn bé; hai chị em kể chuyện ở lớp, ở trường.",
   "Ba mẹ con “rúc rích mãi không chán”, thời gian trò chuyện cứ được cộng thêm.",
   "Câu chuyện cho thấy gia đình yêu thương, hay chia sẻ với nhau. Bài học từ chỉ người thân và dấu hai chấm."
  ],
  "words": [
   [
    "thủ thỉ",
    "nói nhỏ nhẹ, tâm tình"
   ],
   [
    "nấn ná",
    "cố kéo dài thêm một chút thời gian"
   ],
   [
    "cười như nắc nẻ",
    "cười giòn, liên tục không dứt"
   ],
   [
    "rúc rích",
    "tiếng cười nhỏ, vui vẻ liên tục"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Trò chuyện cùng mẹ</i>, thời gian vui nhất buổi tối của Thư và Hân là khi nào?",
    "o": [
     "Trước khi đi ngủ",
     "Lúc ăn cơm tối",
     "Lúc xem ti vi",
     "Lúc làm bài tập"
    ],
    "e": "“Thời gian vui nhất trong buổi tối của Thư và Hân là trước khi đi ngủ.”"
   },
   {
    "q": "Trong bài <i>Trò chuyện cùng mẹ</i>, trước khi ngủ ba mẹ con thường làm gì?",
    "o": [
     "Đọc sách rồi thủ thỉ chuyện trò",
     "Chơi cờ cá ngựa",
     "Hát karaoke",
     "Vẽ tranh"
    ],
    "e": "Ba mẹ con sẽ đọc sách, rồi thủ thỉ chuyện trò."
   },
   {
    "q": "Trong bài <i>Trò chuyện cùng mẹ</i>, vì sao thời gian trò chuyện cứ được cộng thêm mãi?",
    "o": [
     "Vì chuyện của ba mẹ con nối nhau không dứt, rất vui",
     "Vì mẹ quên xem đồng hồ",
     "Vì hai chị em không buồn ngủ do uống nước ngọt",
     "Vì đồng hồ trong nhà bị hỏng"
    ],
    "e": "Những câu chuyện nối vào nhau không dứt, mẹ cũng nấn ná nghe chuyện của con."
   },
   {
    "q": "Trong bài <i>Trò chuyện cùng mẹ</i>, mẹ đã kể cho hai chị em nghe chuyện gì?",
    "o": [
     "Công việc của mẹ và ngày mẹ còn bé",
     "Chuyện cổ tích về nàng tiên",
     "Chuyện đi du lịch nước ngoài",
     "Chuyện bố đi công tác"
    ],
    "e": "Hôm thì mẹ kể về công việc, có hôm mẹ kể về ngày mẹ còn bé."
   },
   {
    "q": "Trong bài <i>Trò chuyện cùng mẹ</i>, ai bao giờ cũng tranh kể trước?",
    "o": [
     "Em Hân",
     "Chị Thư",
     "Mẹ",
     "Bố"
    ],
    "e": "“Em Hân bao giờ cũng tranh kể trước.”"
   },
   {
    "q": "Trong bài <i>Trò chuyện cùng mẹ</i>, Hân hay kể về điều gì?",
    "o": [
     "Các bạn ở lớp mẫu giáo và món quà chiều",
     "Bài văn được đọc trước lớp",
     "Bài toán đố trong giờ ra chơi",
     "Công việc ở cơ quan"
    ],
    "e": "Hân kể về các bạn lớp mẫu giáo, trò chơi được cô dạy, món quà chiều."
   },
   {
    "q": "Trong bài <i>Trò chuyện cùng mẹ</i>, Thư kể cho mẹ nghe chuyện gì?",
    "o": [
     "Được cô giáo mời đọc bài văn trước cả lớp",
     "Được đi chơi công viên",
     "Bị bạn trêu ở lớp",
     "Được cô dạy trò chơi mới ở mẫu giáo"
    ],
    "e": "Thư kể chuyện được cô mời đọc bài văn trước lớp và các bài toán đố."
   },
   {
    "q": "Chi tiết nào trong bài <i>Trò chuyện cùng mẹ</i> cho thấy ba mẹ con rất thích trò chuyện?",
    "o": [
     "Ba mẹ con rúc rích mãi không chán",
     "Mẹ đi ngủ sớm",
     "Hai chị em cãi nhau",
     "Mẹ chỉ cho nói năm phút"
    ],
    "e": "“Ba mẹ con rúc rích mãi không chán. Chỉ là đến giờ ngủ thì phải ngủ thôi.”"
   }
  ],
  "tf": [
   [
    "Đôi khi chính mẹ nấn ná nghe chuyện của con.",
    true,
    "Bài viết: đôi khi chính mẹ nấn ná nghe chuyện của con."
   ],
   [
    "Thư đang học lớp mẫu giáo.",
    false,
    "Hân mới là em học lớp mẫu giáo; Thư kể chuyện cô giáo mời đọc bài văn."
   ],
   [
    "Mẹ thỉnh thoảng pha trò khiến hai chị em cười như nắc nẻ.",
    true,
    "Bài đọc có chi tiết này."
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ ngữ chỉ người thân. Dấu hai chấm",
   "rule": "Người thân bên nội: ông nội, bà nội, chú, bác, cô, thím. Người thân bên ngoại: ông ngoại, bà ngoại, cậu, mợ, dì. Dấu hai chấm dùng để báo hiệu phần giải thích hoặc phần liệt kê.",
   "qs": [
    {
     "q": "Từ nào chỉ người thân bên ngoại?",
     "o": [
      "cậu",
      "chú",
      "thím",
      "cô"
     ],
     "e": "Cậu là anh hoặc em trai của mẹ – người thân bên ngoại."
    },
    {
     "q": "Từ nào chỉ người thân bên nội?",
     "o": [
      "bác",
      "dì",
      "mợ",
      "bà ngoại"
     ],
     "e": "Bác (anh của bố) là người thân bên nội."
    },
    {
     "q": "Trong câu “…vì chính lòng tôi đang có sự thay đổi lớn: hôm nay tôi đi học.”, dấu hai chấm dùng để làm gì?",
     "o": [
      "Báo hiệu phần giải thích",
      "Báo hiệu phần liệt kê",
      "Báo hiệu lời nói trực tiếp",
      "Kết thúc câu"
     ],
     "e": "Phần sau dấu hai chấm giải thích sự thay đổi lớn là gì."
    },
    {
     "q": "Trong câu “Trong túi vải của bà có đủ thứ quà: nhãn tháng Sáu, na tháng Bảy, gương sen mùa thu.”, dấu hai chấm dùng để làm gì?",
     "o": [
      "Báo hiệu phần liệt kê",
      "Báo hiệu phần giải thích",
      "Báo hiệu lời nói trực tiếp",
      "Ngăn cách hai câu"
     ],
     "e": "Sau dấu hai chấm là các thứ quà được kể ra."
    },
    {
     "q": "Trong câu “Hoa giấy có một đặc điểm khác: hoa rụng mà vẫn còn tươi nguyên.”, dấu hai chấm báo hiệu điều gì?",
     "o": [
      "Phần giải thích",
      "Phần liệt kê",
      "Lời nói của nhân vật",
      "Câu hỏi"
     ],
     "e": "Phần sau giải thích đặc điểm khác của hoa giấy."
    },
    {
     "q": "Nhóm từ nào gồm toàn từ chỉ người thân?",
     "o": [
      "ông nội, cậu, dì",
      "ông nội, cô giáo, bạn",
      "bác sĩ, dì, mợ",
      "chú bộ đội, cậu, thím"
     ],
     "e": "Ông nội, cậu, dì đều là người thân trong gia đình."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 21,
  "title": "Tia nắng bé nhỏ",
  "kind": "truyện",
  "author": "Theo Hà Yên",
  "story": "Bà nội của Na đã già yếu, đi lại khó khăn. Bà rất thích nắng nhưng nắng không lọt vào phòng bà. Một buổi sáng, Na thấy nắng nhảy nhót trên vạt áo nên định “bắt nắng” mang về cho bà. Khi Na xổ vạt áo ra thì chẳng có tia nắng nào, nhưng bà trìu mến nói nắng long lanh trong mắt và rực lên trên tóc cháu. Từ đó, mỗi sáng Na đều chạy vào phòng để đem nắng cho bà.",
  "sum": [
   "Bà nội già yếu, phòng bà ở phía không có nắng nên bà khó thấy nắng.",
   "Na nghĩ ra cách bắt nắng trên vạt áo mang vào cho bà.",
   "Na không bắt được nắng, nhưng bà hiểu tình cảm của Na và rất vui.",
   "Bài học: tình yêu thương, sự quan tâm của cháu chính là “tia nắng” sưởi ấm lòng bà."
  ],
  "words": [
   [
    "vạt áo",
    "phần dưới của thân áo"
   ],
   [
    "trìu mến",
    "đầy yêu thương, gần gũi"
   ],
   [
    "xổ",
    "mở tung ra, thả ra"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Tia nắng bé nhỏ</i>, vì sao bà nội của Na khó thấy được nắng?",
    "o": [
     "Bà già yếu, đi lại khó khăn, phòng bà không có nắng",
     "Bà không thích nắng",
     "Nhà Na ở nơi không bao giờ có nắng",
     "Bà bị đau mắt"
    ],
    "e": "Bà già yếu, đi lại khó khăn và nắng không lọt vào phòng bà."
   },
   {
    "q": "Trong bài <i>Tia nắng bé nhỏ</i>, ngôi nhà của Na nằm ở đâu?",
    "o": [
     "Trên một ngọn đồi",
     "Bên bờ biển",
     "Giữa thành phố",
     "Cạnh dòng sông"
    ],
    "e": "“Ngôi nhà của Na nằm trên một ngọn đồi.”"
   },
   {
    "q": "Trong bài <i>Tia nắng bé nhỏ</i>, Na nghĩ ra cách gì để mang nắng cho bà?",
    "o": [
     "Bắt nắng trên vạt áo mang về",
     "Hái hoa hướng dương tặng bà",
     "Mở rộng cửa sổ phòng bà",
     "Vẽ một bức tranh mặt trời"
    ],
    "e": "Na reo lên: “Mình sẽ bắt nắng trên vạt áo mang về cho bà!”"
   },
   {
    "q": "Trong bài <i>Tia nắng bé nhỏ</i>, Na có mang được nắng cho bà không?",
    "o": [
     "Không, vì nắng không thể bắt được",
     "Có, nắng đầy vạt áo",
     "Có, nhưng chỉ một chút",
     "Không, vì Na làm rơi mất"
    ],
    "e": "Na xổ vạt áo ra nhưng chẳng có tia nắng nào, vì nắng không thể “bắt” được."
   },
   {
    "q": "Trong bài <i>Tia nắng bé nhỏ</i>, bà nói nắng ở đâu?",
    "o": [
     "Long lanh trong ánh mắt và rực lên trên mái tóc của Na",
     "Trong vạt áo của Na",
     "Ngoài cửa sổ",
     "Trên tán lá trong vườn"
    ],
    "e": "Bà nói: “Kìa, nắng long lanh trong ánh mắt cháu đấy, và rực lên trên mái tóc của cháu đây này!”"
   },
   {
    "q": "Trong bài <i>Tia nắng bé nhỏ</i>, câu nói của bà cho em biết điều gì?",
    "o": [
     "Bà hiểu tình cảm của Na",
     "Bà muốn trách Na",
     "Bà không thích nắng",
     "Bà muốn Na đi chơi xa"
    ],
    "e": "Bà hiểu tấm lòng yêu thương, trong sáng của cháu."
   },
   {
    "q": "Trong bài <i>Tia nắng bé nhỏ</i>, Na cảm thấy thế nào khi bà vui?",
    "o": [
     "Rất mừng",
     "Rất buồn",
     "Rất sợ",
     "Rất giận"
    ],
    "e": "Na không hiểu vì sao nắng chiếu từ mắt mình nhưng rất mừng vì làm cho bà vui."
   },
   {
    "q": "Trong bài <i>Tia nắng bé nhỏ</i>, sau đó mỗi sáng Na làm gì?",
    "o": [
     "Dạo chơi trong vườn rồi chạy vào phòng đem nắng cho bà",
     "Ngủ dậy muộn",
     "Đi học thật sớm",
     "Ra đồng cỏ chơi đến tối"
    ],
    "e": "Mỗi sáng, Na dạo chơi trong vườn rồi chạy vào phòng để đem nắng cho bà."
   }
  ],
  "tf": [
   [
    "Bà nội của Na rất thích nắng.",
    true,
    "Bài viết: “Bà nội rất thích nắng.”"
   ],
   [
    "Phòng của bà có rất nhiều nắng chiếu vào.",
    false,
    "Phòng ngủ của mọi người ở phía không có nắng, nắng không lọt vào phòng bà."
   ],
   [
    "Na mang được rất nhiều nắng trong vạt áo về cho bà.",
    false,
    "Khi xổ vạt áo ra chẳng có tia nắng nào."
   ]
  ],
  "viet": {
   "t": "Nghe – viết: Kho sách của ông bà. Phân biệt s/x, uôn/uông",
   "rule": "Hết câu có dấu chấm, chữ đầu câu viết hoa. Phân biệt <b>s</b> – <b>x</b>: sôi nổi, xôi gấc, siêu nhân, liêu xiêu. Phân biệt <b>uôn</b> – <b>uông</b>: cuồn cuộn, cuốn phăng; rau muống, vào chuồng.",
   "qs": [
    {
     "q": "Thử tài nhé: từ nào viết đúng chính tả?",
     "o": [
      "xôi gấc",
      "sôi gấc",
      "xôi gấp",
      "sôi gấp"
     ],
     "e": "Món ăn là “xôi gấc”, viết bằng x."
    },
    {
     "q": "Điền <b>s</b> hay <b>x</b>: Các bạn phát biểu rất …ôi nổi.",
     "o": [
      "sôi nổi",
      "xôi nổi",
      "sổi nổi",
      "xồi nổi"
     ],
     "e": "“sôi nổi” nghĩa là hăng hái, náo nhiệt."
    },
    {
     "q": "Điền <b>uôn</b> hay <b>uông</b>: rau m…",
     "o": [
      "rau muống",
      "rau muốn",
      "rau muông",
      "rau mướn"
     ],
     "e": "Viết đúng: rau muống."
    },
    {
     "q": "Từ nào chứa tiếng có vần <b>uôn</b>?",
     "o": [
      "cuồn cuộn",
      "vào chuồng",
      "cuống quýt",
      "rau muống"
     ],
     "e": "“cuồn cuộn” có vần uôn; các từ khác có vần uông."
    },
    {
     "q": "Trong bài <i>Kho sách của ông bà</i>, bà có kho sách ở đâu?",
     "o": [
      "Trong trí nhớ",
      "Trên giá sách đầy ắp",
      "Trong thư viện",
      "Dưới gầm giường"
     ],
     "e": "Bà có cả một kho sách trong trí nhớ."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 22,
  "title": "Để cháu nắm tay ông",
  "kind": "truyện",
  "author": "Dương Thụy",
  "story": "Hè năm nay, Dương đi du lịch Nha Trang cùng bố mẹ và ông ngoại. Ở tháp Bà Pô-na-ga, ông đứng trầm ngâm ngắm những bức chạm trổ và rớt lại phía sau đoàn. Dương chạy lại nắm tay ông và lần đầu nhận ra ông đã già, không còn nhanh nhẹn như trước. Dương ôm ông, nói “cháu yêu ông nhiều lắm” và nghĩ từ nay mình sẽ là người đưa tay cho ông nắm.",
  "sum": [
   "Điểm tham quan cuối cùng của gia đình Dương là tháp Bà Pô-na-ga ở Nha Trang.",
   "Ông ngắm ngôi đền rất kĩ: đứng trầm ngâm, tay run run chạm vào cột đá.",
   "Dương nhận ra ông đã già yếu, từ nay Dương sẽ dắt tay, bảo vệ ông.",
   "Bài học: biết yêu thương, chăm sóc ông bà khi ông bà già yếu. Ôn câu kể: câu giới thiệu, câu nêu hoạt động, câu nêu đặc điểm."
  ],
  "words": [
   [
    "trầm ngâm",
    "im lặng, suy nghĩ sâu"
   ],
   [
    "chạm trổ",
    "khắc, đục hình trang trí trên gỗ, đá"
   ],
   [
    "tinh xảo",
    "khéo léo, tỉ mỉ đến từng chi tiết"
   ],
   [
    "chần chừ",
    "còn do dự, chưa muốn làm ngay"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Để cháu nắm tay ông</i>, Dương đi du lịch ở đâu?",
    "o": [
     "Nha Trang",
     "Hạ Long",
     "Đà Lạt",
     "Sa Pa"
    ],
    "e": "Hè năm nay, Dương được đi du lịch ở Nha Trang."
   },
   {
    "q": "Trong bài <i>Để cháu nắm tay ông</i>, điểm tham quan cuối cùng của đoàn là ở đâu?",
    "o": [
     "Tháp Bà Pô-na-ga",
     "Vịnh Hạ Long",
     "Chùa Một Cột",
     "Phố cổ Hội An"
    ],
    "e": "Tháp Bà Pô-na-ga là địa điểm tham quan cuối cùng của đoàn."
   },
   {
    "q": "Trong bài <i>Để cháu nắm tay ông</i>, chi tiết nào cho thấy ông ngắm ngôi đền rất xúc động?",
    "o": [
     "Bàn tay ông run run khi chạm vào các cột đá",
     "Ông chạy nhanh lên phía trước",
     "Ông ngồi nghỉ dưới gốc cây",
     "Ông chụp ảnh liên tục"
    ],
    "e": "Ông đứng trầm ngâm, bàn tay run run khi chạm vào các cột đá nhuốm màu thời gian."
   },
   {
    "q": "Trong bài <i>Để cháu nắm tay ông</i>, vì sao ông rớt lại phía sau đoàn?",
    "o": [
     "Ông chần chừ chưa muốn rời đi",
     "Ông bị lạc đường",
     "Ông đi mua quà",
     "Ông bị đau chân phải ngồi nghỉ"
    ],
    "e": "Ông ngoại chần chừ chưa muốn đi nên rớt lại phía sau."
   },
   {
    "q": "Trong bài <i>Để cháu nắm tay ông</i>, thường ngày Dương nghĩ ông là người thế nào?",
    "o": [
     "Rất nhanh nhẹn",
     "Rất chậm chạp",
     "Rất nghiêm khắc",
     "Rất ít nói"
    ],
    "e": "Thường ngày, Dương luôn nghĩ ông rất nhanh nhẹn."
   },
   {
    "q": "Trong bài <i>Để cháu nắm tay ông</i>, việc nào ông thường làm với Dương?",
    "o": [
     "Đưa Dương đi học khi bố mẹ bận",
     "Dạy Dương bơi ở biển",
     "Nấu cơm cho Dương",
     "Đưa Dương đi xem phim"
    ],
    "e": "Ông đưa nó đi học mỗi khi bố mẹ bận rộn, chơi cá ngựa cùng nó."
   },
   {
    "q": "Trong bài <i>Để cháu nắm tay ông</i>, Dương đã nói gì với ông?",
    "o": [
     "Ông ngoại ơi, cháu yêu ông nhiều lắm!",
     "Ông ơi, mình về thôi!",
     "Ông đi nhanh lên ạ!",
     "Ông ơi, cháu đói rồi!"
    ],
    "e": "Dương choàng tay ôm ông, thủ thỉ: “Ông ngoại ơi, cháu yêu ông nhiều lắm!”"
   },
   {
    "q": "Trong bài <i>Để cháu nắm tay ông</i>, vì sao Dương nghĩ từ nay mình mới là người đưa tay cho ông nắm?",
    "o": [
     "Vì ông đang già đi, còn Dương mạnh mẽ hơn",
     "Vì ông không thích nắm tay",
     "Vì bố mẹ dặn Dương",
     "Vì Dương muốn đi trước"
    ],
    "e": "Mỗi ngày ông già đi, còn Dương sẽ mạnh mẽ hơn, Dương sẽ dắt và bảo vệ ông."
   }
  ],
  "tf": [
   [
    "Dương đi du lịch cùng bố mẹ và ông ngoại.",
    true,
    "Dương đi Nha Trang cùng bố mẹ và ông ngoại."
   ],
   [
    "Ông ngoại thường chơi trò cá ngựa cùng Dương.",
    true,
    "Ông hào hứng chơi trò cá ngựa cùng nó."
   ],
   [
    "Dương đã biết ông già yếu từ lâu trước chuyến đi.",
    false,
    "Đây là lần đầu tiên Dương nhận ra ông không còn khỏe như trước."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa I, K",
   "rule": "Tên riêng địa danh <b>Khánh Hòa</b> viết hoa chữ cái đầu mỗi tiếng (K, H). Thơ lục bát: dòng 6 lùi vào, dòng 8 lùi ra, viết hoa chữ đầu mỗi dòng.",
   "qs": [
    {
     "q": "Tên riêng nào viết đúng?",
     "o": [
      "Khánh Hòa",
      "khánh Hòa",
      "Khánh hòa",
      "Khán Hòa"
     ],
     "e": "Viết hoa chữ cái đầu mỗi tiếng: Khánh Hòa."
    },
    {
     "q": "Câu ca dao: “Khánh Hòa là xứ … hương”. Từ còn thiếu là gì?",
     "o": [
      "trầm",
      "chầm",
      "trâm",
      "chằm"
     ],
     "e": "“Khánh Hòa là xứ trầm hương.”"
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "non xanh nước biếc",
      "non sanh nước biếc",
      "non xanh nướt biếc",
      "non xanh nước biết"
     ],
     "e": "“Non xanh nước biếc người thương đi về.”"
    },
    {
     "q": "Trong thể thơ lục bát, dòng 8 chữ được trình bày thế nào?",
     "o": [
      "Lùi ra, thẳng lề hơn dòng 6 chữ",
      "Lùi vào sâu hơn dòng 6 chữ",
      "Viết liền với dòng 6 chữ",
      "Viết ở giữa trang"
     ],
     "e": "Dòng 6 chữ lùi vào, dòng 8 chữ tiến ra lề."
    }
   ]
  },
  "ltvc": {
   "t": "Từ chỉ hoạt động, từ chỉ đặc điểm. Câu kể: câu giới thiệu, câu nêu hoạt động, câu nêu đặc điểm",
   "rule": "Từ chỉ hoạt động: đẩy, đi, quay, làm… Từ chỉ đặc điểm: dài, thẳng, rộng, khỏe… Câu kể gồm câu giới thiệu sự vật (Ai là gì?), câu nêu hoạt động (Ai làm gì?), câu nêu đặc điểm (Ai thế nào?).",
   "qs": [
    {
     "q": "Từ nào là từ chỉ hoạt động?",
     "o": [
      "đẩy",
      "thẳng",
      "rộng",
      "khỏe"
     ],
     "e": "“đẩy” chỉ hoạt động; các từ còn lại chỉ đặc điểm."
    },
    {
     "q": "Từ nào là từ chỉ đặc điểm?",
     "o": [
      "dài",
      "quay",
      "đi về",
      "làm"
     ],
     "e": "“dài” chỉ đặc điểm."
    },
    {
     "q": "Câu “Tháp Bà Pô-na-ga là một địa điểm du lịch nổi tiếng ở Nha Trang.” là kiểu câu nào?",
     "o": [
      "Câu giới thiệu sự vật",
      "Câu nêu hoạt động",
      "Câu nêu đặc điểm",
      "Câu khiến"
     ],
     "e": "Câu có mẫu “… là …”, giới thiệu sự vật."
    },
    {
     "q": "Câu nào là câu nêu hoạt động?",
     "o": [
      "Ông ngoại đưa đón Dương đi học mỗi khi bố mẹ bận rộn.",
      "Tháp Bà Pô-na-ga là một ngôi đền cổ.",
      "Ngôi đền vàng rực.",
      "Ông ngoại ơi, cháu yêu ông nhiều lắm!"
     ],
     "e": "“đưa đón” là hoạt động của ông ngoại."
    },
    {
     "q": "Câu “Mỗi một ngày trôi qua, ông đang già đi, còn nó mạnh mẽ hơn.” là kiểu câu nào?",
     "o": [
      "Câu nêu đặc điểm",
      "Câu giới thiệu sự vật",
      "Câu nêu hoạt động",
      "Câu hỏi"
     ],
     "e": "Câu nêu đặc điểm: già đi, mạnh mẽ hơn."
    },
    {
     "q": "Câu nào thể hiện cảm xúc với người thân?",
     "o": [
      "Dương nhìn ông, lòng trào lên cảm xúc yêu thương khó tả.",
      "Ông đưa đón nó đi học mỗi khi bố mẹ bận rộn.",
      "Thường ngày, Dương luôn nghĩ ông rất nhanh nhẹn.",
      "Tiếng hướng dẫn viên giục đoàn rời điểm tham quan."
     ],
     "e": "Câu có “cảm xúc yêu thương khó tả” thể hiện tình cảm với ông."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 23,
  "title": "Tôi yêu em tôi",
  "kind": "bài thơ",
  "author": "Phạm Hổ",
  "story": "Bài thơ là lời của một bạn nhỏ kể về cô em gái đáng yêu. Em cười rúc rích mỗi khi được chị đùa, mắt đen ngời, miệng nói như khướu hót, thích nhặt hoa lan, hoa lí cài đầu. Khi chị đi đâu lâu, em mong, em nhắc, rồi nấp sau cây òa ra ôm chặt. Em thích vẽ thỏ có đôi vì sợ thỏ một mình không có bạn chơi.",
  "sum": [
   "Bạn nhỏ rất yêu em gái: yêu nụ cười, đôi mắt, giọng nói của em.",
   "Em gái cũng rất yêu quý chị: chị đi lâu thì mong, nhắc, òa ra ôm chặt.",
   "Bạn nhỏ hiểu sở thích, tính tình của em: thích cài hoa, thích vẽ thỏ có đôi.",
   "Anh chị em trong nhà cần yêu thương, đùm bọc, thấu hiểu nhau. Bài thơ có hình ảnh so sánh: mắt trong veo như nước, nói như khướu hót."
  ],
  "words": [
   [
    "rúc rích",
    "tiếng cười nhỏ, liên tục, vui vẻ"
   ],
   [
    "đen ngời",
    "đen và sáng long lanh"
   ],
   [
    "khướu",
    "loài chim hót hay, có thể bắt chước nhiều tiếng"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Tôi yêu em tôi</i>, khổ thơ đầu cho biết bạn nhỏ yêu em về điều gì?",
    "o": [
     "Nụ cười và sự vui thích khi chơi cùng chị",
     "Em học giỏi nhất lớp",
     "Em biết nấu ăn",
     "Em hay giúp mẹ quét nhà"
    ],
    "e": "“Nó cười rúc rích / Mỗi khi tôi đùa / Nó vui, nó thích.”"
   },
   {
    "q": "Trong bài <i>Tôi yêu em tôi</i>, mắt của em được tả như thế nào?",
    "o": [
     "Đen ngời, trong veo như nước",
     "Nâu và to tròn",
     "Xanh như bầu trời",
     "Híp lại như sợi chỉ"
    ],
    "e": "“Mắt nó đen ngời / Trong veo như nước.”"
   },
   {
    "q": "Trong bài <i>Tôi yêu em tôi</i>, em nói giống như cái gì?",
    "o": [
     "Như khướu hót",
     "Như chuông reo",
     "Như suối chảy",
     "Như gió thổi"
    ],
    "e": "“Miệng nó tươi hồng / Nói như khướu hót.”"
   },
   {
    "q": "Trong bài <i>Tôi yêu em tôi</i>, em nhặt hoa gì cài đầu?",
    "o": [
     "Hoa lan, hoa lí",
     "Hoa hồng, hoa cúc",
     "Hoa sen, hoa súng",
     "Hoa mai, hoa đào"
    ],
    "e": "“Hoa lan, hoa lí / Nó nhặt cài đầu.”"
   },
   {
    "q": "Trong bài <i>Tôi yêu em tôi</i>, khổ thơ nào cho thấy bạn nhỏ được em gái rất yêu quý?",
    "o": [
     "Khổ thơ thứ 4: “Tôi đi đâu lâu / Nó mong, nó nhắc…”",
     "Khổ thơ thứ 1",
     "Khổ thơ thứ 2",
     "Khổ thơ thứ 3"
    ],
    "e": "Chị đi lâu thì em mong, em nhắc, nấp sau cây òa ra ôm chặt."
   },
   {
    "q": "Trong bài <i>Tôi yêu em tôi</i>, vì sao em thích vẽ thỏ có đôi?",
    "o": [
     "Vì em sợ thỏ một mình không có bạn chơi",
     "Vì cô giáo bảo vẽ hai con",
     "Vì em có hai con thỏ ở nhà",
     "Vì thỏ đôi dễ vẽ hơn"
    ],
    "e": "“Nó sợ thỏ một / Không có bạn chơi.”"
   },
   {
    "q": "Trong bài <i>Tôi yêu em tôi</i>, khi chị đi đâu lâu về, em làm gì?",
    "o": [
     "Nấp sau cây rồi òa ra ôm chặt",
     "Giận dỗi không nói",
     "Chạy đi chơi với bạn",
     "Ngồi khóc một mình"
    ],
    "e": "“Nó nấp sau cây / Òa ra ôm chặt.”"
   },
   {
    "q": "Ở khổ cuối bài <i>Tôi yêu em tôi</i>, em đang làm gì khi ở trường về?",
    "o": [
     "Cùng bạn bắt bướm, cười dưới hàng tre",
     "Ngồi học bài",
     "Vẽ tranh con thỏ",
     "Hái hoa lan cài đầu"
    ],
    "e": "“Cùng bạn bắt bướm / Cười dưới hàng tre…”"
   }
  ],
  "tf": [
   [
    "Em gái trong bài rất thích vẽ.",
    true,
    "“Nó thích vẽ lắm / Vẽ thỏ có đôi.”"
   ],
   [
    "Khi chị đi vắng lâu, em gái chẳng nhớ gì đến chị.",
    false,
    "Em mong, em nhắc chị."
   ],
   [
    "Bài thơ <i>Tôi yêu em tôi</i> là của nhà thơ Phạm Hổ.",
    true,
    "Cuối bài ghi tác giả Phạm Hổ."
   ]
  ],
  "viet": {
   "t": "Nghe – viết: Tôi yêu em tôi. Phân biệt r/d/gi, ươn/ương",
   "rule": "Thơ 5 chữ: mỗi dòng 5 chữ, viết hoa chữ đầu dòng, hết khổ có dấu chấm. Phân biệt <b>r</b> – <b>d</b> – <b>gi</b>: hàng rào, quả dứa, giàn mướp. Phân biệt <b>ươn</b> – <b>ương</b>: vườn rau, con lươn; con đường, hoa hướng dương.",
   "qs": [
    {
     "q": "Câu hỏi nhanh: từ nào viết đúng chính tả?",
     "o": [
      "hàng rào",
      "hàng dào",
      "hàng giào",
      "hàng ràu"
     ],
     "e": "Viết đúng: hàng rào."
    },
    {
     "q": "Điền <b>r</b>, <b>d</b> hay <b>gi</b>: …àn mướp",
     "o": [
      "giàn mướp",
      "ràn mướp",
      "dàn mướp tơ",
      "dàng mướp"
     ],
     "e": "Viết đúng: giàn mướp."
    },
    {
     "q": "Từ nào chứa tiếng có vần <b>ươn</b>?",
     "o": [
      "vườn rau",
      "con đường",
      "hướng dương",
      "khúc xương"
     ],
     "e": "“vườn” có vần ươn; các từ còn lại có vần ương."
    },
    {
     "q": "Điền <b>ươn</b> hay <b>ương</b>: hoa h… dương",
     "o": [
      "hướng",
      "hướn",
      "hưởng",
      "hườn"
     ],
     "e": "Viết đúng: hoa hướng dương."
    },
    {
     "q": "Chú ý nhé: từ nào viết đúng chính tả?",
     "o": [
      "chiếc giường",
      "chiếc dường",
      "chiếc rường",
      "chiếc giừng"
     ],
     "e": "Viết đúng: chiếc giường."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 24,
  "title": "Bạn nhỏ trong nhà",
  "kind": "truyện",
  "author": "Theo Trần Đức Tiến",
  "story": "Bạn nhỏ nhớ mãi ngày đầu tiên nhà có một chú chó con lông trắng, khoang đen, mắt tròn xoe. Bạn đặt tên nó là Cúp. Cúp biết lấy trái banh, đem khăn lau nhà, đưa chân cho bạn bắt và rất thích nghe đọc truyện. Mỗi khi bạn nhỏ đi học về, Cúp chạy vọt ra mừng rỡ, hai bạn ngày ngày quấn quýt bên nhau.",
  "sum": [
   "Ngày đầu về nhà, chú chó con tuyệt xinh: lông trắng, khoang đen, mắt tròn xoe và loáng ướt.",
   "Chú chó tên Cúp, biết lấy trái banh, đem khăn lau nhà, đưa hai chân trước cho bắt tay.",
   "Cúp thích nghe đọc truyện, nằm khoanh tròn trên lòng bạn nhỏ rồi ngủ khò.",
   "Bạn nhỏ và Cúp rất thân thiết, quấn quýt. Ôn từ ngữ về bạn trong nhà và hình ảnh so sánh."
  ],
  "words": [
   [
    "khoang",
    "mảng màu khác hẳn trên lông con vật"
   ],
   [
    "làm nũng",
    "tỏ vẻ đòi được chiều chuộng, vỗ về"
   ],
   [
    "quấn quýt",
    "luôn ở bên nhau, không muốn rời"
   ],
   [
    "chồm",
    "vươn mạnh người lên phía trước"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Bạn nhỏ trong nhà</i>, ngày đầu tiên chú chó trông như thế nào?",
    "o": [
     "Lông trắng, khoang đen, mắt tròn xoe và loáng ướt",
     "Lông vàng, tai dài",
     "Lông đen tuyền, mắt xanh",
     "Lông xám, đuôi to"
    ],
    "e": "Nó tuyệt xinh: lông trắng, khoang đen, đôi mắt tròn xoe và loáng ướt."
   },
   {
    "q": "Trong bài <i>Bạn nhỏ trong nhà</i>, buổi sáng hôm đó bạn nhỏ nghe thấy tiếng gì?",
    "o": [
     "Tiếng cào khẽ vào cửa phòng",
     "Tiếng chó sủa to",
     "Tiếng chuông cửa",
     "Tiếng mẹ gọi"
    ],
    "e": "Tôi nghe tiếng cào khẽ vào cửa phòng."
   },
   {
    "q": "Trong bài <i>Bạn nhỏ trong nhà</i>, chú chó được đặt tên là gì?",
    "o": [
     "Cúp",
     "Vàng",
     "Mực",
     "Bông"
    ],
    "e": "“Tôi đặt tên nó là Cúp.”"
   },
   {
    "q": "Trong bài <i>Bạn nhỏ trong nhà</i>, việc nào Cúp KHÔNG được nhắc là biết làm?",
    "o": [
     "Làm xiếc đi trên dây",
     "Chui vào gầm giường lấy trái banh",
     "Đem chiếc khăn lau nhà",
     "Đưa hai chân trước cho bắt tay"
    ],
    "e": "Bạn nhỏ nói: “Tôi chưa dạy Cúp những chuyện tài giỏi như làm xiếc.”"
   },
   {
    "q": "Trong bài <i>Bạn nhỏ trong nhà</i>, Cúp rất thích điều gì?",
    "o": [
     "Nghe bạn nhỏ đọc truyện",
     "Xem ti vi",
     "Tắm mưa",
     "Đi dạo phố"
    ],
    "e": "Cúp còn rất thích nghe tôi đọc truyện."
   },
   {
    "q": "Trong bài <i>Bạn nhỏ trong nhà</i>, khi nghe đọc truyện xong, Cúp thế nào?",
    "o": [
     "Đã ngủ khò từ lúc nào",
     "Chạy đi tìm banh",
     "Sủa vang nhà",
     "Đòi đọc tiếp"
    ],
    "e": "Lúc đọc xong, gấp sách lại, đã thấy cu cậu ngủ khò từ lúc nào."
   },
   {
    "q": "Trong bài <i>Bạn nhỏ trong nhà</i>, khi bạn nhỏ đi học về, Cúp làm gì?",
    "o": [
     "Chạy vọt ra, chồm hai chân trước lên mừng rỡ",
     "Nằm im trong ổ",
     "Chạy trốn dưới gầm giường",
     "Sủa ầm ĩ đòi ăn"
    ],
    "e": "Cúp chạy vọt ra, chồm hai chân trước lên mừng rỡ."
   },
   {
    "q": "Trong bài <i>Bạn nhỏ trong nhà</i>, chú chó con rúc vào chân bạn nhỏ được so sánh với gì?",
    "o": [
     "Một đứa trẻ làm nũng mẹ",
     "Một chú mèo con",
     "Một cục bông",
     "Một chú gấu bông"
    ],
    "e": "Cái đuôi ngoáy tít, “hệt như một đứa trẻ làm nũng mẹ”."
   }
  ],
  "tf": [
   [
    "Bạn nhỏ đã dạy Cúp làm xiếc rất giỏi.",
    false,
    "Bạn nhỏ chưa dạy Cúp làm xiếc."
   ],
   [
    "Cúp nằm khoanh tròn trên lòng bạn nhỏ khi nghe đọc truyện.",
    true,
    "Bài viết có chi tiết này."
   ],
   [
    "Cúp dụi cái mõm ươn ướt vào chân bạn nhỏ.",
    true,
    "Nó âu yếm dụi cái mõm ươn ướt, mềm mềm vào chân tôi."
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ ngữ về bạn trong nhà (vật nuôi, đồ đạc). Hình ảnh so sánh",
   "rule": "Bạn trong nhà gồm vật nuôi (chó, mèo, cá vàng…) và đồ đạc (quạt điện, đồng hồ, bàn ghế…). So sánh là đối chiếu sự vật này với sự vật khác có nét giống nhau, thường dùng từ <i>như, giống như, tựa như, là</i>, giúp câu văn sinh động hơn.",
   "qs": [
    {
     "q": "Từ nào chỉ vật nuôi trong nhà?",
     "o": [
      "cá vàng",
      "đồng hồ",
      "bàn ghế",
      "quạt điện"
     ],
     "e": "Cá vàng là vật nuôi; các từ khác là đồ đạc."
    },
    {
     "q": "Từ nào chỉ đồ đạc trong nhà?",
     "o": [
      "chiếc gương",
      "con thỏ",
      "con gà",
      "con mèo"
     ],
     "e": "Chiếc gương là đồ đạc."
    },
    {
     "q": "Trong câu “Mỗi cánh buồm nổi trên dòng sông, nom cứ như là một con bướm nhỏ.”, cánh buồm được so sánh với gì?",
     "o": [
      "Con bướm nhỏ",
      "Dòng sông",
      "Ngôi sao",
      "Đám mây"
     ],
     "e": "Cánh buồm được so sánh với con bướm nhỏ."
    },
    {
     "q": "Trong câu “Nước sông nhấp nháy như sao bay.”, nước sông được ví với gì?",
     "o": [
      "Sao bay",
      "Con bướm",
      "Cánh buồm",
      "Mây hồng"
     ],
     "e": "Nước sông nhấp nháy được ví với sao bay."
    },
    {
     "q": "Câu nào có hình ảnh so sánh?",
     "o": [
      "Hai cái kim đồng hồ sáng lóe lên như đom đóm.",
      "Đồng hồ nhà tôi màu trắng.",
      "Đồng hồ treo trên tường.",
      "Mỗi sáng đồng hồ reo vang."
     ],
     "e": "Kim đồng hồ được so sánh với đom đóm nhờ từ “như”."
    },
    {
     "q": "Trong hình ảnh “trăng tròn như cái đĩa”, từ nào dùng để so sánh?",
     "o": [
      "như",
      "trăng",
      "tròn",
      "cái đĩa"
     ],
     "e": "Từ “như” nối hai sự vật được so sánh."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 25,
  "title": "Những bậc đá chạm mây",
  "kind": "truyện",
  "author": "Theo Nguyễn Đổng Chi",
  "story": "Ngày xưa, dưới chân núi Hồng Lĩnh có một xóm chài. Một trận bão cuốn mất hết thuyền bè, dân xóm phải lên núi kiếm củi nhưng đường vòng rất xa. Cố Đương bàn ghép đá thành bậc thang vượt núi, ai cũng bảo khó, nhưng ông vẫn quyết tâm làm, có vượn mang quả, chim hót động viên, rồi dân làng cùng giúp. Sau năm năm, con đường hoàn thành; dân làng gọi ông là cố Ghép, con đường là Truông Ghép.",
  "sum": [
   "Bão cuốn mất thuyền bè, chài lưới nên dân xóm phải lên núi kiếm củi.",
   "Cố Đương ghép đá làm bậc thang để mọi người có đường lên núi ngắn, đỡ vất vả.",
   "Công việc nặng nhọc kéo dài năm năm, sau có nhiều người tình nguyện làm cùng.",
   "Bài học: kiên trì, không ngại khó, làm việc tốt vì mọi người. Tên người như cố Đương phải viết hoa."
  ],
  "words": [
   [
    "đảm đương",
    "nhận lấy và gánh vác công việc"
   ],
   [
    "truông",
    "con đường đi qua vùng núi, đồi"
   ],
   [
    "sờn lòng",
    "nản chí, không muốn tiếp tục"
   ],
   [
    "tình nguyện",
    "tự mình muốn làm, không ai bắt buộc"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Những bậc đá chạm mây</i>, ngày xưa người dân dưới chân núi Hồng Lĩnh sống bằng nghề gì?",
    "o": [
     "Đánh cá",
     "Trồng lúa",
     "Làm gốm",
     "Dệt vải"
    ],
    "e": "Người dân xóm nhỏ sống bằng nghề đánh cá."
   },
   {
    "q": "Trong bài <i>Những bậc đá chạm mây</i>, vì sao dân xóm phải bỏ nghề đánh cá, lên núi kiếm củi?",
    "o": [
     "Vì thuyền bè, chài lưới bị bão cuốn mất",
     "Vì kiếm củi đỡ vất vả hơn",
     "Vì biển không còn cá",
     "Vì họ thích sống trên núi"
    ],
    "e": "Một trận bão khủng khiếp cuốn đi tất cả thuyền bè."
   },
   {
    "q": "Trong bài <i>Những bậc đá chạm mây</i>, vì sao ông lão được gọi là cố Đương?",
    "o": [
     "Vì hễ gặp việc khó, ông đều đảm đương gánh vác",
     "Vì ông sống bên đường",
     "Vì ông có nhiều con cháu",
     "Vì ông làm nghề bán củi"
    ],
    "e": "Hễ gặp việc gì khó, ông đều đảm đương gánh vác."
   },
   {
    "q": "Trong bài <i>Những bậc đá chạm mây</i>, vì sao cố Đương muốn ghép đá thành bậc thang?",
    "o": [
     "Để mọi người có đường lên núi ngắn, đỡ đi xa vất vả",
     "Để làm nhà ở trên núi",
     "Để ngắm cảnh biển",
     "Để bán đá lấy tiền"
    ],
    "e": "Thấy lên núi phải đi đường vòng, ông muốn có con đường ngắn hơn."
   },
   {
    "q": "Trong bài <i>Những bậc đá chạm mây</i>, khi nghe cố Đương bàn, mọi người thế nào?",
    "o": [
     "Lắc đầu bảo việc ấy khó, không làm được",
     "Vui vẻ cùng làm ngay",
     "Bỏ đi nơi khác",
     "Cười chê ông"
    ],
    "e": "Ai nấy đều lắc đầu bảo việc ấy khó lắm, không làm được."
   },
   {
    "q": "Trong bài <i>Những bậc đá chạm mây</i>, con vật nào mang hoa quả đến cho cố Đương?",
    "o": [
     "Những con vượn",
     "Những con hươu",
     "Những con chim",
     "Những con sóc"
    ],
    "e": "Thấy ông đói, những con vượn mang hoa quả đến; chim chóc ca hát để ông quên mệt."
   },
   {
    "q": "Trong bài <i>Những bậc đá chạm mây</i>, con đường lên núi làm xong sau bao lâu?",
    "o": [
     "Năm năm",
     "Một năm",
     "Ba tháng",
     "Mười năm"
    ],
    "e": "Sau năm lần sim ra quả, con đường lên núi đã hoàn thành."
   },
   {
    "q": "Trong bài <i>Những bậc đá chạm mây</i>, dân xóm tặng cố Đương tên mới là gì?",
    "o": [
     "Cố Ghép",
     "Cố Đá",
     "Cố Núi",
     "Cố Hồng"
    ],
    "e": "Dân xóm biết ơn, tặng ông tên mới là cố Ghép; con đường gọi là Truông Ghép."
   }
  ],
  "tf": [
   [
    "Ngay từ đầu, tất cả dân xóm đều cùng cố Đương làm đường.",
    false,
    "Lúc đầu ai cũng lắc đầu; về sau mới có nhiều người tình nguyện làm cùng."
   ],
   [
    "Con đường Truông Ghép vẫn còn ở phía nam dãy núi Hồng Lĩnh.",
    true,
    "Bài viết: ngày nay con đường vẫn còn ở phía nam dãy núi Hồng Lĩnh."
   ],
   [
    "Công việc nặng nhọc không làm cố Đương sờn lòng.",
    true,
    "Bài viết có chi tiết này."
   ]
  ],
  "viet": {
   "t": "Nghe – viết: Những bậc đá chạm mây. Phân biệt ch/tr, ăn/ăng",
   "rule": "Tên người viết hoa: cố Đương. Phân biệt <b>ch</b> – <b>tr</b>: gà trống, mặt trời, chào, chẳng. Phân biệt <b>ăn</b> – <b>ăng</b>: con rắn, con trăn; búp măng, tung tăng.",
   "qs": [
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: Gà …ống gọi đấy",
     "o": [
      "trống",
      "chống",
      "trốn",
      "chốn"
     ],
     "e": "Viết đúng: gà trống."
    },
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: Đỏ xinh câu …ào",
     "o": [
      "chào",
      "trào",
      "chàu",
      "tràu"
     ],
     "e": "Viết đúng: câu chào."
    },
    {
     "q": "Từ nào chứa tiếng có vần <b>ăng</b>?",
     "o": [
      "búp măng",
      "con rắn",
      "con trăn",
      "thằn lằn"
     ],
     "e": "“măng” có vần ăng; các từ còn lại có vần ăn."
    },
    {
     "q": "Cùng luyện: từ nào viết đúng chính tả?",
     "o": [
      "thằn lằn",
      "thằng lằng",
      "thằn lằng",
      "thằng lằn"
     ],
     "e": "Viết đúng: thằn lằn."
    },
    {
     "q": "Em hãy chọn: từ nào viết đúng chính tả?",
     "o": [
      "che chở",
      "tre chở",
      "che trở",
      "tre trở"
     ],
     "e": "Viết đúng: che chở."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 26,
  "title": "Đi tìm mặt trời",
  "kind": "truyện",
  "author": "Theo Vũ Tú Nam",
  "story": "Ngày xưa, muôn loài sống trong rừng già tối tăm, ẩm ướt. Gõ kiến đi hỏi ai có thể đi tìm mặt trời, nhưng công mải múa, liếu điếu bận cãi nhau, chích chòe mải hót; chỉ có gà trống nhận lời. Gà trống bay qua rừng nứa, rừng lim, lên cây chò cao nhất, chịu gió lạnh và kêu to ba tiếng gọi mặt trời. Mặt trời hiện ra, tặng gà trống một cụm lửa hồng, từ đó gà gáy là mặt trời lên.",
  "sum": [
   "Gõ kiến được giao nhiệm vụ tìm người đi tìm mặt trời vì muôn loài sống trong tối tăm, ẩm ướt.",
   "Chỉ có gà trống nhận lời; hành trình: bụi mây → rừng nứa → rừng lim → rừng chò.",
   "Gà trống kêu ba tiếng: sương tan, sao lặn, mặt trời hiện ra và tặng gà một cụm lửa hồng.",
   "Câu chuyện ca ngợi những việc làm cao đẹp vì cộng đồng. Ôn cặp từ trái nghĩa và câu khiến."
  ],
  "words": [
   [
    "bồng bềnh",
    "trôi nhẹ nhàng, lơ lửng"
   ],
   [
    "rít ù ù",
    "(gió) thổi mạnh, phát ra tiếng kêu to liên tục"
   ],
   [
    "ửng sáng",
    "bắt đầu sáng lên"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Đi tìm mặt trời</i>, ngày xưa muôn loài sống ở đâu?",
    "o": [
     "Trong rừng già tối tăm, ẩm ướt",
     "Trên đồng cỏ đầy nắng",
     "Bên bờ biển",
     "Trong thành phố"
    ],
    "e": "Muôn loài sống trong rừng già tối tăm, ẩm ướt."
   },
   {
    "q": "Trong bài <i>Đi tìm mặt trời</i>, ai được giao nhiệm vụ đi hỏi xem ai có thể tìm mặt trời?",
    "o": [
     "Gõ kiến",
     "Gà trống",
     "Chích chòe",
     "Công"
    ],
    "e": "Gõ kiến được giao nhiệm vụ đến các nhà hỏi."
   },
   {
    "q": "Trong bài <i>Đi tìm mặt trời</i>, khi gõ kiến đến, công đang làm gì?",
    "o": [
     "Mải múa",
     "Mải hót",
     "Bận cãi nhau",
     "Đang ngủ"
    ],
    "e": "Gõ cửa nhà công, công mải múa."
   },
   {
    "q": "Trong bài <i>Đi tìm mặt trời</i>, ai đã nhận lời đi tìm mặt trời?",
    "o": [
     "Gà trống",
     "Liếu điếu",
     "Chích chòe",
     "Công"
    ],
    "e": "Chỉ có gà trống nhận lời đi tìm mặt trời."
   },
   {
    "q": "Trong bài <i>Đi tìm mặt trời</i>, gà trống đậu ở đâu để chờ mặt trời?",
    "o": [
     "Cây chò cao nhất",
     "Cây lim già",
     "Bụi mây",
     "Rừng nứa"
    ],
    "e": "Gà trống bay đến cây chò cao nhất, đậu ở đấy chờ mặt trời."
   },
   {
    "q": "Trong bài <i>Đi tìm mặt trời</i>, khi gà trống dứt tiếng kêu thứ hai thì điều gì xảy ra?",
    "o": [
     "Sao lặn",
     "Sương tan",
     "Mặt trời hiện ra",
     "Gió ngừng thổi"
    ],
    "e": "Tiếng thứ nhất sương tan, tiếng thứ hai sao lặn, tiếng thứ ba mặt trời hiện ra."
   },
   {
    "q": "Trong bài <i>Đi tìm mặt trời</i>, mặt trời tặng gà trống món quà gì?",
    "o": [
     "Một cụm lửa hồng đính lên đầu",
     "Một chiếc lông vàng",
     "Một hạt thóc thần",
     "Một chiếc đuôi dài"
    ],
    "e": "Mặt trời đính lên đầu gà trống một cụm lửa hồng."
   },
   {
    "q": "Câu chuyện <i>Đi tìm mặt trời</i> muốn nói điều gì?",
    "o": [
     "Ca ngợi những việc làm cao đẹp vì cộng đồng",
     "Khuyên mọi người nên múa hát nhiều",
     "Kể chuyện gà trống đi chơi xa",
     "Khuyên không nên ra khỏi nhà"
    ],
    "e": "Gà trống dũng cảm làm việc khó vì muôn loài."
   }
  ],
  "tf": [
   [
    "Gà trống đấm ngực kêu to vì thương các bạn sống trong tối tăm.",
    true,
    "“Nghĩ thương các bạn sống trong tối tăm, ẩm ướt, gà trống đấm ngực kêu to.”"
   ],
   [
    "Liếu điếu nhận lời đi tìm mặt trời cùng gà trống.",
    false,
    "Liếu điếu bận cãi nhau, không nhận lời."
   ],
   [
    "Gà trống bay tới đâu, ánh sáng theo đến đấy.",
    true,
    "Bài viết có chi tiết này."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa L",
   "rule": "Tên riêng địa danh (Lam Sơn), tên người (Lê Lợi) phải viết hoa chữ cái đầu mỗi tiếng. Thơ lục bát: dòng 6 lùi vào, dòng 8 lùi ra.",
   "qs": [
    {
     "q": "Nào, tên riêng nào viết đúng?",
     "o": [
      "Lam Sơn",
      "Lam sơn",
      "lam Sơn",
      "Lâm Sơn"
     ],
     "e": "Viết hoa chữ cái đầu mỗi tiếng: Lam Sơn."
    },
    {
     "q": "Tên người anh hùng nào viết đúng?",
     "o": [
      "Lê Lợi",
      "Lê lợi",
      "lê Lợi",
      "Lê Lơi"
     ],
     "e": "Tên người viết hoa chữ cái đầu mỗi tiếng."
    },
    {
     "q": "Câu ca dao: “Cao nhất là núi Lam Sơn / Có ông Lê Lợi … đường giặc Minh.” Từ còn thiếu là gì?",
     "o": [
      "chặn",
      "trặn",
      "chẳn",
      "chận"
     ],
     "e": "“Có ông Lê Lợi chặn đường giặc Minh.”"
    },
    {
     "q": "Chữ hoa nào là chữ cái đầu của cả “Lam Sơn” và “Lê Lợi”?",
     "o": [
      "L",
      "S",
      "M",
      "N"
     ],
     "e": "Bài ôn chữ viết hoa L."
    }
   ]
  },
  "ltvc": {
   "t": "Từ có nghĩa trái ngược nhau. Câu khiến",
   "rule": "Từ trái nghĩa là những từ có nghĩa trái ngược nhau, ví dụ: vui – buồn, nóng – lạnh, nhanh – chậm. Câu khiến dùng để nhờ, đề nghị, yêu cầu, thường có từ <i>hãy, đi, nhé, xin</i> và kết thúc bằng dấu chấm than.",
   "qs": [
    {
     "q": "Từ nào trái nghĩa với “đẹp”?",
     "o": [
      "xấu",
      "xinh",
      "tươi",
      "sáng"
     ],
     "e": "Cặp từ trái nghĩa: đẹp – xấu."
    },
    {
     "q": "Cặp từ nào có nghĩa trái ngược nhau?",
     "o": [
      "nóng – lạnh",
      "to – lớn",
      "vui – mừng",
      "xanh – biếc"
     ],
     "e": "Nóng và lạnh có nghĩa trái ngược."
    },
    {
     "q": "Từ nào trái nghĩa với “cao”?",
     "o": [
      "thấp",
      "dài",
      "to",
      "rộng"
     ],
     "e": "Cặp từ trái nghĩa: cao – thấp."
    },
    {
     "q": "Cặp từ chỉ đặc điểm nào trái nghĩa?",
     "o": [
      "ngắn – dài",
      "nhỏ – bé",
      "nhanh – lẹ",
      "đẹp – xinh"
     ],
     "e": "Ngắn và dài có nghĩa trái ngược."
    },
    {
     "q": "Đóng vai gõ kiến nhờ chích chòe, câu nào là câu khiến?",
     "o": [
      "Anh chích chòe ơi, anh hãy đi tìm mặt trời đi!",
      "Chích chòe đang hót trên cành.",
      "Chích chòe hót hay quá!",
      "Chích chòe có đi tìm mặt trời không?"
     ],
     "e": "Câu có từ “hãy… đi” và dấu chấm than, mang ý nhờ cậy."
    },
    {
     "q": "Đóng vai gà trống đề nghị mặt trời, em chọn câu nào?",
     "o": [
      "Xin mặt trời hãy về với rừng già!",
      "Mặt trời ở rất xa.",
      "Ôi, mặt trời đẹp quá!",
      "Mặt trời ở đâu nhỉ?"
     ],
     "e": "Câu có “xin… hãy” mang ý đề nghị – là câu khiến."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 27,
  "title": "Những chiếc áo ấm",
  "kind": "truyện",
  "author": "Theo Võ Quảng",
  "story": "Mùa đông, thỏ quấn tấm vải cho đỡ rét thì gió thổi vải bay xuống ao. Nhím giúp thỏ khều vải lên và nghĩ ra sáng kiến may áo. Hai bạn đi nhờ chị tằm cho tơ làm chỉ, bọ ngựa cắt vải, ốc sên kẻ đường vạch, chim ổ dộc luồn kim may áo. Xưởng may được dựng lên và mùa đông năm ấy, trong rừng ai cũng có áo ấm.",
  "sum": [
   "Thỏ quấn tấm vải chống rét nhưng gió thổi vải bay xuống ao.",
   "Nhím nảy ra sáng kiến may áo ấm, rút lông nhọn làm kim.",
   "Mỗi bạn góp một việc: tằm xe chỉ, bọ ngựa cắt vải, ốc sên kẻ vạch, chim ổ dộc may áo.",
   "Bài học: biết yêu thương, đoàn kết, giúp đỡ nhau thì việc khó cũng thành công."
  ],
  "words": [
   [
    "khều",
    "dùng que hoặc vật dài kéo vật ở xa lại gần"
   ],
   [
    "xe chỉ",
    "xoắn sợi tơ lại thành sợi chỉ"
   ],
   [
    "biệt tài",
    "tài năng đặc biệt, hơn hẳn người khác"
   ],
   [
    "dùi lỗ",
    "dùng vật nhọn chọc thủng thành lỗ"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Những chiếc áo ấm</i>, mùa đông đến, thỏ chống rét bằng cách nào?",
    "o": [
     "Quấn tấm vải lên người",
     "Đốt lửa sưởi ấm",
     "Nằm trong hang",
     "Mặc áo len"
    ],
    "e": "Thỏ quấn tấm vải lên người cho đỡ rét."
   },
   {
    "q": "Trong bài <i>Những chiếc áo ấm</i>, vì sao nhím nảy ra sáng kiến may áo ấm?",
    "o": [
     "Vì thấy tấm vải của thỏ bị gió thổi bay xuống ao",
     "Vì nhím muốn đi bán áo",
     "Vì nhím bị rét quá",
     "Vì bọ ngựa nhờ nhím"
    ],
    "e": "Gió thổi tấm vải bay xuống ao, nhím nói: “Phải may thành áo mới được.”"
   },
   {
    "q": "Trong bài <i>Những chiếc áo ấm</i>, nhím dùng gì để làm kim?",
    "o": [
     "Chiếc lông nhọn trên lưng",
     "Cái gai cây",
     "Mỏ của chim",
     "Chiếc lá kim"
    ],
    "e": "Nhím xù lông, rút một chiếc kim định khâu áo."
   },
   {
    "q": "Trong bài <i>Những chiếc áo ấm</i>, ai cho tơ để làm chỉ?",
    "o": [
     "Chị tằm",
     "Chị nhện",
     "Ốc sên",
     "Bọ ngựa"
    ],
    "e": "Hai bạn đi tìm chị tằm, xin một ít tơ làm chỉ."
   },
   {
    "q": "Trong bài <i>Những chiếc áo ấm</i>, ai cắt vải?",
    "o": [
     "Bọ ngựa",
     "Ốc sên",
     "Chim ổ dộc",
     "Thỏ"
    ],
    "e": "Bọ ngựa vung kiếm cắt vải theo vạch."
   },
   {
    "q": "Trong bài <i>Những chiếc áo ấm</i>, vì sao nhím mời ốc sên?",
    "o": [
     "Vì ốc sên bò đến đâu để lại đường vạch đến đó",
     "Vì ốc sên khâu vá rất giỏi",
     "Vì ốc sên có nhiều vải",
     "Vì ốc sên biết cắt vải"
    ],
    "e": "Mỗi quãng, ốc sên lại để lại phía sau một đường vạch."
   },
   {
    "q": "Trong bài <i>Những chiếc áo ấm</i>, ai có biệt tài khâu vá?",
    "o": [
     "Chim ổ dộc",
     "Chị tằm",
     "Bọ ngựa",
     "Nhím"
    ],
    "e": "Tất cả đi tìm chim ổ dộc có biệt tài khâu vá."
   },
   {
    "q": "Câu chuyện <i>Những chiếc áo ấm</i> kết thúc như thế nào?",
    "o": [
     "Mùa đông năm ấy, trong rừng ai cũng có áo ấm",
     "Thỏ vẫn bị rét",
     "Xưởng may bị đóng cửa",
     "Tấm vải bị gió thổi mất"
    ],
    "e": "“Mùa đông năm ấy, trong rừng ai cũng có áo ấm để mặc.”"
   }
  ],
  "tf": [
   [
    "Nhím đã giúp thỏ khều tấm vải vào bờ.",
    true,
    "Nhím giúp thỏ khều tấm vải vào bờ."
   ],
   [
    "Bọ ngựa từ chối giúp cắt vải.",
    false,
    "Bọ ngựa đồng ý và vung kiếm cắt vải."
   ],
   [
    "Trong xưởng may, nhím chắp vải và dùi lỗ.",
    true,
    "“Nhím chắp vải, dùi lỗ.”"
   ]
  ],
  "viet": {
   "t": "Nghe – viết: Trong vườn. Phân biệt l/n, lặng/nặng",
   "rule": "Chú ý từ dễ viết sai: la đà, chan hòa, rối rít, xôn xao. Phân biệt <b>l</b> – <b>n</b>: im <b>l</b>ặng, <b>n</b>ặng nề; nói nhau <b>n</b>ặng lời, đất <b>l</b>ầy.",
   "qs": [
    {
     "q": "Điền <b>lặng</b> hay <b>nặng</b>: Người khôn ai nỡ nói nhau … lời.",
     "o": [
      "nặng",
      "lặng",
      "nạng",
      "lạng"
     ],
     "e": "Ca dao: “Người khôn ai nỡ nói nhau nặng lời.”"
    },
    {
     "q": "Mời em: từ nào viết đúng chính tả?",
     "o": [
      "im lặng",
      "im nặng",
      "im lạng",
      "im nạng"
     ],
     "e": "Viết đúng: im lặng."
    },
    {
     "q": "Chọn từ đúng: Đất … cấy lúa, đất khô làm vườn.",
     "o": [
      "lầy",
      "nầy",
      "lẫy",
      "nẩy"
     ],
     "e": "“Đất lầy cấy lúa, đất khô làm vườn.”"
    },
    {
     "q": "Chọn từ đúng: Lúa mọc trùng trùng sáng cả đồi …",
     "o": [
      "nương",
      "lương",
      "lưng",
      "nường"
     ],
     "e": "“Lúa mọc trùng trùng sáng cả đồi nương.”"
    },
    {
     "q": "Suy nghĩ nhé: từ nào viết đúng chính tả?",
     "o": [
      "la đà",
      "na đà",
      "la đàng",
      "na đàng"
     ],
     "e": "Viết đúng: la đà (là là, sà thấp)."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 28,
  "title": "Con đường của bé",
  "kind": "bài thơ",
  "author": "Thanh Thảo",
  "story": "Bài thơ kể về những con đường của mỗi người. Đường của chú phi công lẫn trong mây cao, đường của chú hải quân mênh mông trên biển cả, đường sắt là của bác lái tàu. Bạn nhỏ còn kể về công việc của bố mẹ mình. Còn con đường của bé là con đường tới trường và con đường trên trang sách.",
  "sum": [
   "Ba khổ đầu nhắc đến chú phi công, chú hải quân, bác lái tàu và con đường của họ.",
   "Bố làm việc trên giàn giáo cao dựng nhà mới; mẹ làm việc trên cánh đồng trồng lúa.",
   "Qua hình ảnh những con đường, tác giả nói về các nghề nghiệp.",
   "“Con đường trên trang sách” là con đường học tập, khám phá kiến thức. Ôn từ ngữ chỉ nghề nghiệp và câu hỏi."
  ],
  "words": [
   [
    "phi công",
    "người lái máy bay"
   ],
   [
    "hải quân",
    "bộ đội bảo vệ vùng biển, đảo của đất nước"
   ],
   [
    "song hành",
    "đi song song, cùng nhau"
   ],
   [
    "chi chít",
    "nhiều và dày đặc"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Con đường của bé</i>, đường của chú phi công ở đâu?",
    "o": [
     "Lẫn trong mây cao tít",
     "Mênh mông trên biển cả",
     "Chạy dài theo đất nước",
     "Trên cánh đồng lúa"
    ],
    "e": "“Đường của chú phi công / Lẫn trong mây cao tít.”"
   },
   {
    "q": "Trong bài <i>Con đường của bé</i>, đường của chú hải quân như thế nào?",
    "o": [
     "Mênh mông trên biển cả",
     "Lẫn trong mây cao",
     "Làm bằng sắt",
     "Đi tới trường"
    ],
    "e": "“Đường của chú hải quân / Mênh mông trên biển cả.”"
   },
   {
    "q": "Trong bài <i>Con đường của bé</i>, con đường làm bằng sắt là của ai?",
    "o": [
     "Bác lái tàu",
     "Chú phi công",
     "Chú hải quân",
     "Bác nông dân"
    ],
    "e": "“Con đường làm bằng sắt / Là của bác lái tàu.”"
   },
   {
    "q": "Trong bài <i>Con đường của bé</i>, công việc của chú phi công là gì?",
    "o": [
     "Lái máy bay trên bầu trời",
     "Lái tàu hỏa",
     "Bảo vệ biển đảo",
     "Trồng lúa"
    ],
    "e": "Chú phi công lái máy bay khắp những vùng trời xa."
   },
   {
    "q": "Trong bài <i>Con đường của bé</i>, mẹ của bạn nhỏ làm công việc gì?",
    "o": [
     "Làm việc trên cánh đồng, trồng lúa",
     "Lái máy bay",
     "Dạy học",
     "Bán hàng ở chợ"
    ],
    "e": "Theo lời giải, mẹ làm việc trên cánh đồng, trồng lúa."
   },
   {
    "q": "Trong bài <i>Con đường của bé</i>, bà bảo đường của bé đi tới đâu?",
    "o": [
     "Tới trường",
     "Tới chợ",
     "Ra biển",
     "Lên núi"
    ],
    "e": "“Bà bảo đường của bé / Chỉ đi tới trường thôi.”"
   },
   {
    "q": "Qua hình ảnh những con đường trong bài <i>Con đường của bé</i>, tác giả muốn nói về điều gì?",
    "o": [
     "Nghề nghiệp",
     "Cảnh đẹp thiên nhiên",
     "Các loại phương tiện giao thông",
     "Các trò chơi"
    ],
    "e": "Mỗi con đường gắn với một nghề nghiệp."
   },
   {
    "q": "Trong bài <i>Con đường của bé</i>, “con đường trên trang sách” có nghĩa là gì?",
    "o": [
     "Con đường khám phá kiến thức",
     "Con đường được vẽ trong sách",
     "Con đường ta đi lại hằng ngày",
     "Con đường ra biển"
    ],
    "e": "Đó là con đường học tập, khám phá kiến thức."
   }
  ],
  "tf": [
   [
    "Đường của chú hải quân tới những vùng đảo xa.",
    true,
    "“Tới những vùng đảo xa / Và những bờ bến lạ.”"
   ],
   [
    "Con đường làm bằng sắt là của chú phi công.",
    false,
    "Con đường làm bằng sắt là của bác lái tàu."
   ],
   [
    "Bé tìm con đường trên trang sách mỗi sớm mai.",
    true,
    "“Bé tìm mỗi sớm mai / Con đường trên trang sách.”"
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ ngữ về nghề nghiệp. Câu hỏi",
   "rule": "Mỗi nghề có người làm nghề và công việc riêng: nghề y – bác sĩ – chữa bệnh; nghề giáo – giáo viên – dạy học; nghề nông – nông dân – làm ruộng. Câu hỏi thường có từ để hỏi như <i>gì, vì sao, à, mấy giờ, chưa, có… không, bao giờ</i> và kết thúc bằng dấu chấm hỏi.",
   "qs": [
    {
     "q": "Người làm nghề y có công việc chữa bệnh gọi là gì?",
     "o": [
      "Bác sĩ",
      "Nông dân",
      "Giáo viên",
      "Thợ xây"
     ],
     "e": "Nghề y – bác sĩ – chữa bệnh."
    },
    {
     "q": "Công việc của giáo viên là gì?",
     "o": [
      "Dạy học",
      "Làm ruộng",
      "Chữa bệnh",
      "Lái tàu"
     ],
     "e": "Nghề giáo – giáo viên – dạy học."
    },
    {
     "q": "Người làm nghề nông được gọi là gì?",
     "o": [
      "Nông dân",
      "Điều dưỡng",
      "Phi công",
      "Hải quân"
     ],
     "e": "Nghề nông – nông dân – làm ruộng."
    },
    {
     "q": "Câu nào là câu hỏi?",
     "o": [
      "Cô giáo vào lớp chưa?",
      "Cô giáo vào lớp.",
      "Cô giáo ơi, mời cô vào lớp!",
      "Ôi, cô giáo đến rồi!"
     ],
     "e": "Câu có từ “chưa” và dấu chấm hỏi."
    },
    {
     "q": "Trong câu “Vì sao bạn thích nghề bác sĩ?”, từ dùng để hỏi là gì?",
     "o": [
      "vì sao",
      "bạn",
      "thích",
      "nghề"
     ],
     "e": "Từ để hỏi là “vì sao”."
    },
    {
     "q": "Chuyển câu kể “Trời mưa.” thành câu hỏi, câu nào đúng?",
     "o": [
      "Trời có mưa không?",
      "Trời mưa to quá!",
      "Trời mưa rồi.",
      "Mưa ơi, đừng rơi nữa!"
     ],
     "e": "Dùng cặp từ “có… không” và dấu chấm hỏi để tạo câu hỏi."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 29,
  "title": "Ngôi nhà trong cỏ",
  "kind": "truyện",
  "author": "Theo Lý Lan",
  "story": "Sáng sớm, cào cào và nhái bén đang tập nhảy xa thì nghe tiếng hát “re re re” rất hay. Cùng chuồn chuồn, hai bạn đi tìm tiếng hát và phát hiện dế than vừa xây nhà vừa hát say sưa dưới lớp cỏ. Các bạn vỗ tay, giới thiệu mình và khen dế than hát hay. Rồi cả ba cùng xúm vào giúp, chỉ chốc lát ngôi nhà đất xinh xắn của dế than đã xong.",
  "sum": [
   "Tiếng hát “re re re” làm cào cào, nhái bén, chuồn chuồn chú ý.",
   "Các bạn phát hiện dế than đang xây nhà và hát say sưa dưới lớp cỏ.",
   "Cuộc gặp gỡ thân mật: vỗ tay, giới thiệu, khen ngợi; các bạn giúp dế than dựng nhà.",
   "Bài học: tình hàng xóm láng giềng, biết giúp đỡ lẫn nhau."
  ],
  "words": [
   [
    "nghển đầu",
    "vươn cổ, ngẩng đầu lên cao để nghe, nhìn"
   ],
   [
    "láng giềng",
    "người ở gần nhà, hàng xóm"
   ],
   [
    "ngượng ngùng",
    "hơi xấu hổ, e thẹn"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Ngôi nhà trong cỏ</i>, sáng sớm cào cào và nhái bén đang làm gì?",
    "o": [
     "Tập nhảy xa",
     "Tập hát",
     "Đi kiếm ăn",
     "Xây nhà"
    ],
    "e": "Sáng sớm, cào cào và nhái bén đang tập nhảy xa."
   },
   {
    "q": "Trong bài <i>Ngôi nhà trong cỏ</i>, điều gì khiến các bạn chú ý?",
    "o": [
     "Một tràng tiếng hát “re re re” vang lên",
     "Một cơn mưa to",
     "Tiếng chim hót",
     "Tiếng sấm nổ"
    ],
    "e": "Chợt một tràng “re re re” vang lên."
   },
   {
    "q": "Trong bài <i>Ngôi nhà trong cỏ</i>, chuồn chuồn đậu ở đâu?",
    "o": [
     "Trên nhánh cỏ may",
     "Trên cây nấm",
     "Trên bông hoa",
     "Trên mặt nước"
    ],
    "e": "Chuồn chuồn đậu trên nhánh cỏ may, đôi cánh rung nhè nhẹ."
   },
   {
    "q": "Trong bài <i>Ngôi nhà trong cỏ</i>, ai là người hát?",
    "o": [
     "Dế than",
     "Cào cào",
     "Nhái bén",
     "Chuồn chuồn"
    ],
    "e": "Dế than đang xây nhà, chốc chốc dừng lại cất tiếng hát say sưa."
   },
   {
    "q": "Trong bài <i>Ngôi nhà trong cỏ</i>, các bạn phát hiện dế than đang làm gì?",
    "o": [
     "Xây nhà dưới lớp cỏ",
     "Ngủ trong hang",
     "Tập nhảy xa",
     "Đi tìm bạn"
    ],
    "e": "Dưới lớp cỏ xanh rì, mặt đất đen ẩm ướt, dế than đang xây nhà."
   },
   {
    "q": "Trong bài <i>Ngôi nhà trong cỏ</i>, dế than tự giới thiệu mình thế nào?",
    "o": [
     "Tớ chỉ là thợ đào đất thôi",
     "Tớ là ca sĩ nổi tiếng",
     "Tớ là vua của đồng cỏ",
     "Tớ là thợ may"
    ],
    "e": "Dế than ngượng ngùng: “Ôi, tớ chỉ là thợ đào đất thôi.”"
   },
   {
    "q": "Trong bài <i>Ngôi nhà trong cỏ</i>, chi tiết nào cho thấy cuộc gặp gỡ rất thân mật?",
    "o": [
     "Các bạn vỗ tay, giới thiệu mình và khen dế than hát hay",
     "Các bạn chê dế than hát dở",
     "Các bạn bỏ đi chỗ khác",
     "Dế than đuổi các bạn về"
    ],
    "e": "Tràng pháo tay lộp bộp, lời giới thiệu và lời khen cho thấy sự thân mật."
   },
   {
    "q": "Trong bài <i>Ngôi nhà trong cỏ</i>, ngôi nhà của dế than được xây xong ở đâu?",
    "o": [
     "Dưới ô nấm giữa vùng cỏ xanh tươi",
     "Trên ngọn cây cao",
     "Bên bờ ao",
     "Trong hốc đá"
    ],
    "e": "Ngôi nhà xinh xắn bằng đất được xây xong dưới ô nấm giữa vùng cỏ xanh tươi."
   }
  ],
  "tf": [
   [
    "Cào cào là người đã hát “re re re”.",
    false,
    "Cào cào lắc đầu; người hát là dế than."
   ],
   [
    "Cào cào, nhái bén, chuồn chuồn cùng giúp dế than dựng nhà.",
    true,
    "Các bạn cùng xúm vào giúp dế than."
   ],
   [
    "Ngôi nhà của dế than làm bằng đất.",
    true,
    "Ngôi nhà xinh xắn bằng đất."
   ]
  ],
  "viet": {
   "t": "Nghe – viết: Gió. Phân biệt s/x, ao/au",
   "rule": "Chú ý từ dễ sai: hiền lành, phong cầm, lá mầm, sẵn sàng, vi vút. Phân biệt <b>s</b> – <b>x</b>: ngôi sao – xao xuyến, yến sào – xào xạc. Phân biệt <b>ao</b> – <b>au</b>: trên cao, chải vào; tàu dừa, hạt sau.",
   "qs": [
    {
     "q": "Điền <b>s</b> hay <b>x</b>: Không …ô đẩy nhau",
     "o": [
      "xô",
      "sô",
      "xồ",
      "sồ"
     ],
     "e": "Viết đúng: xô đẩy."
    },
    {
     "q": "Điền <b>s</b> hay <b>x</b>: Mưa rơi trắng …óa",
     "o": [
      "xóa",
      "sóa",
      "xoá xoà",
      "soà"
     ],
     "e": "Viết đúng: trắng xóa."
    },
    {
     "q": "Chọn đáp án: từ nào viết đúng chính tả?",
     "o": [
      "lá cây xào xạc",
      "lá cây sào sạc",
      "lá cây xào sạc",
      "lá cây sào xạc"
     ],
     "e": "Viết đúng: xào xạc."
    },
    {
     "q": "Điền <b>ao</b> hay <b>au</b>: Cây dừa xanh tỏa nhiều t…",
     "o": [
      "tàu",
      "tào",
      "tầu",
      "tạo"
     ],
     "e": "“Cây dừa xanh tỏa nhiều tàu.”"
    },
    {
     "q": "Trong bài <i>Gió</i>, bạn trúc xanh tặng gió cái gì?",
     "o": [
      "Chiếc sáo",
      "Chiếc phong cầm",
      "Nhiều bài hát",
      "Nhiều loại đàn"
     ],
     "e": "“Có bạn trúc xanh / Tốt bụng hiền lành / Tặng gió chiếc sáo.”"
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 30,
  "title": "Những ngọn hải đăng",
  "kind": "văn bản thông tin",
  "author": "Sơn Tùng",
  "story": "Hải đăng là ngọn tháp có hệ thống đèn chiếu sáng, giúp tàu thuyền định hướng giữa đại dương. Hải đăng được thắp sáng bằng điện năng lượng mặt trời, khi năng lượng yếu thì thay bằng máy phát điện. Người canh giữ hải đăng phải thay phiên kiểm tra, bảo dưỡng, có đêm mưa gió phải buộc dây bảo hiểm trèo lên đỉnh cột đèn. Nhờ họ, ngọn đèn biển không bao giờ tắt trong đêm.",
  "sum": [
   "Hải đăng (đèn biển) giúp tàu thuyền định hướng đi lại giữa đại dương.",
   "Hải đăng thắp sáng bằng điện năng lượng mặt trời; khi năng lượng yếu thì dùng máy phát điện.",
   "Người canh giữ hải đăng làm việc rất vất vả, bất kể ngày đêm, mưa nắng, bão tố.",
   "Bài đọc ca ngợi những người canh giữ hải đăng yêu nghề, yêu biển đảo quê hương."
  ],
  "words": [
   [
    "hải đăng",
    "ngọn tháp có đèn chiếu sáng để chỉ đường cho tàu thuyền trên biển"
   ],
   [
    "định hướng",
    "xác định đúng hướng để đi"
   ],
   [
    "bảo dưỡng",
    "chăm sóc, sửa chữa máy móc để luôn chạy tốt"
   ],
   [
    "khắc phục",
    "sửa chữa, vượt qua sự cố, khó khăn"
   ]
  ],
  "doc": [
   {
    "q": "Theo bài <i>Những ngọn hải đăng</i>, hải đăng còn được gọi là gì?",
    "o": [
     "Đèn biển",
     "Đèn đường",
     "Đèn pin",
     "Đèn lồng"
    ],
    "e": "“Hải đăng hay đèn biển, là ngọn tháp…”"
   },
   {
    "q": "Theo bài <i>Những ngọn hải đăng</i>, lợi ích của hải đăng là gì?",
    "o": [
     "Giúp tàu thuyền định hướng đi lại giữa đại dương",
     "Giúp bắt được nhiều cá",
     "Giúp chống bão",
     "Giúp trang trí bờ biển"
    ],
    "e": "Hải đăng giúp tàu thuyền định hướng đi lại giữa đại dương."
   },
   {
    "q": "Theo bài <i>Những ngọn hải đăng</i>, nhìn thấy ánh sáng hải đăng, người đi biển cảm thấy thế nào?",
    "o": [
     "Yên tâm, không lo lạc đường",
     "Lo lắng, sợ hãi",
     "Buồn ngủ",
     "Muốn quay về"
    ],
    "e": "Người đi biển sẽ cảm thấy yên tâm, không lo lạc đường."
   },
   {
    "q": "Theo bài <i>Những ngọn hải đăng</i>, hải đăng được thắp sáng bằng gì?",
    "o": [
     "Điện năng lượng mặt trời",
     "Dầu hỏa",
     "Nến",
     "Củi"
    ],
    "e": "Hải đăng thắp sáng bằng điện năng lượng mặt trời."
   },
   {
    "q": "Theo bài <i>Những ngọn hải đăng</i>, khi năng lượng mặt trời yếu thì phải làm gì?",
    "o": [
     "Lập tức thay bằng máy phát điện",
     "Tắt đèn đi ngủ",
     "Chờ đến sáng hôm sau",
     "Thắp nến thay thế"
    ],
    "e": "Khi năng lượng yếu thì phải lập tức thay thế bằng máy phát điện."
   },
   {
    "q": "Theo bài <i>Những ngọn hải đăng</i>, những đêm mưa gió, người canh giữ hải đăng phải làm gì?",
    "o": [
     "Buộc dây bảo hiểm, trèo lên đỉnh cột đèn xem xét",
     "Ở yên trong nhà",
     "Đi thuyền vào bờ",
     "Tắt đèn để tiết kiệm điện"
    ],
    "e": "Họ phải buộc dây bảo hiểm quanh người, trèo lên đỉnh cột đèn xem xét."
   },
   {
    "q": "Theo bài <i>Những ngọn hải đăng</i>, nhờ đâu ngọn đèn biển không bao giờ tắt trong đêm?",
    "o": [
     "Nhờ công sức của những người canh giữ hải đăng",
     "Nhờ ánh trăng",
     "Nhờ tàu thuyền đi qua",
     "Nhờ gió biển"
    ],
    "e": "Ngọn đèn biển không bao giờ tắt là nhờ công sức của người canh giữ hải đăng."
   },
   {
    "q": "Thứ tự các ý trong bài <i>Những ngọn hải đăng</i> là gì?",
    "o": [
     "Vai trò hải đăng – công việc người canh giữ – ca ngợi người canh giữ",
     "Ca ngợi người canh giữ – vai trò hải đăng – công việc",
     "Công việc – ca ngợi – vai trò hải đăng",
     "Vai trò hải đăng – ca ngợi – công việc"
    ],
    "e": "Bài đọc lần lượt nói vai trò, công việc, rồi ca ngợi người canh giữ hải đăng."
   }
  ],
  "tf": [
   [
    "Người canh giữ hải đăng chỉ làm việc vào những ngày trời đẹp.",
    false,
    "Bất kể ngày đêm, mưa nắng, dông tố bão bùng, họ luôn sẵn sàng."
   ],
   [
    "Người canh giữ hải đăng góp sức bảo vệ vùng biển, vùng trời của Tổ quốc.",
    true,
    "Bài viết nêu rõ điều này."
   ],
   [
    "Hải đăng là ngọn tháp được thiết kế để chiếu sáng bằng hệ thống đèn.",
    true,
    "Đây là câu mở đầu bài đọc."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa M, N",
   "rule": "Tên riêng địa danh viết hoa chữ cái đầu mỗi tiếng: <b>Mũi Né</b>, <b>Tháp Mười</b>. Chữ đầu câu cũng phải viết hoa.",
   "qs": [
    {
     "q": "Thử tài nhé: tên riêng nào viết đúng?",
     "o": [
      "Mũi Né",
      "Mũi né",
      "mũi Né",
      "Mũi Nẻ"
     ],
     "e": "Viết hoa chữ cái đầu mỗi tiếng: Mũi Né."
    },
    {
     "q": "Tên địa danh nào viết đúng?",
     "o": [
      "Đồng Tháp Mười",
      "Đồng tháp mười",
      "Đồng Tháp mười",
      "đồng Tháp Mười"
     ],
     "e": "Tên riêng Tháp Mười viết hoa chữ cái đầu mỗi tiếng."
    },
    {
     "q": "Câu ca dao: “Đồng Tháp Mười cò bay thẳng …”. Từ còn thiếu là gì?",
     "o": [
      "cánh",
      "cảnh",
      "cành",
      "cạnh"
     ],
     "e": "“Đồng Tháp Mười cò bay thẳng cánh.”"
    },
    {
     "q": "Tên riêng nào bắt đầu bằng chữ hoa N?",
     "o": [
      "Nha Trang",
      "Mũi Né",
      "Huế",
      "Lạng Sơn"
     ],
     "e": "Nha Trang bắt đầu bằng chữ N."
    }
   ]
  },
  "ltvc": {
   "t": "Từ ngữ chỉ sự vật, hoạt động. Hỏi – đáp về sự vật, hoạt động. Viết thư",
   "rule": "Từ chỉ sự vật: biển, sóng, đèn biển, sương, đoàn tàu… Từ chỉ hoạt động: thức dậy, cõng, đứng… Hỏi về sự vật dùng “Cái gì…?”, hỏi về hoạt động dùng “… làm gì?”. Một bức thư có: địa điểm, thời gian, lời xưng hô, lời hỏi thăm, kể chuyện, lời chúc.",
   "qs": [
    {
     "q": "Từ nào là từ chỉ sự vật?",
     "o": [
      "đèn biển",
      "thức dậy",
      "cõng",
      "đứng"
     ],
     "e": "“đèn biển” là sự vật; các từ khác chỉ hoạt động."
    },
    {
     "q": "Từ nào là từ chỉ hoạt động?",
     "o": [
      "cõng",
      "sóng",
      "sương",
      "đoàn tàu"
     ],
     "e": "“cõng” là hoạt động."
    },
    {
     "q": "Để hỏi về sự vật trong câu “Dã tràng cõng nắng lon xon”, em hỏi thế nào?",
     "o": [
      "Cái gì cõng nắng lon xon?",
      "Dã tràng làm gì?",
      "Dã tràng thế nào?",
      "Vì sao dã tràng cõng nắng?"
     ],
     "e": "Hỏi về sự vật dùng “Cái gì…?”."
    },
    {
     "q": "Câu hỏi nào dùng để hỏi về hoạt động?",
     "o": [
      "Đoàn tàu làm gì?",
      "Cái gì thả chuỗi còi?",
      "Đoàn tàu ở đâu?",
      "Đoàn tàu màu gì?"
     ],
     "e": "Hỏi về hoạt động dùng “… làm gì?”."
    },
    {
     "q": "Trong bức thư, Nga viết thư cho ai?",
     "o": [
      "Chú Thành",
      "Bác Nam",
      "Cô giáo",
      "Bạn Mai"
     ],
     "e": "Nga viết thư cho chú Thành."
    },
    {
     "q": "Dòng đầu của một bức thư thường ghi gì?",
     "o": [
      "Địa điểm, thời gian viết thư",
      "Lời chúc cuối thư",
      "Chữ kí người viết",
      "Tên bài thơ"
     ],
     "e": "Dòng đầu thư ghi địa điểm và thời gian viết thư."
    }
   ]
  }
 },
 {
  "tap": 1,
  "no": 31,
  "title": "Người làm đồ chơi",
  "kind": "truyện",
  "author": "Xuân Quỳnh (rút gọn)",
  "story": "Bác Nhân, hàng xóm của bạn nhỏ, làm đồ chơi bằng bột màu: rồng đang múa, vịt ngây thơ, gà tinh nhanh. Mấy năm gần đây, có nhiều đồ chơi bằng nhựa nên đồ chơi của bác ít người mua, bác định về quê làm ruộng. Bạn nhỏ đập con lợn đất, chia tiền nhờ các bạn trong lớp mua giúp đồ chơi của bác. Hôm ấy bác bán hết hàng, rất vui và nói về quê bác cũng sẽ nặn đồ chơi để bán.",
  "sum": [
   "Bác Nhân làm đồ chơi bằng bột màu, trẻ con rất thích và xúm lại mỗi khi bác dựng sào nứa.",
   "Bác muốn về quê vì trẻ con ít mua đồ chơi của bác, do có nhiều đồ chơi bằng nhựa.",
   "Bạn nhỏ bí mật đập lợn đất, nhờ các bạn mua giúp đồ chơi của bác.",
   "Bạn nhỏ là người tốt bụng, yêu quý bác Nhân, biết giúp đỡ người khác một cách tế nhị."
  ],
  "words": [
   [
    "sào nứa",
    "cây gậy dài làm bằng cây nứa"
   ],
   [
    "thô nháp",
    "(tay) ráp, sần sùi, không mịn"
   ],
   [
    "đắt hàng",
    "bán được nhiều, nhiều người mua"
   ],
   [
    "bột màu",
    "bột được nhuộm màu để nặn thành đồ chơi"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Người làm đồ chơi</i>, bác Nhân làm nghề gì?",
    "o": [
     "Làm đồ chơi bằng bột màu",
     "Làm ruộng",
     "Bán đồ chơi bằng nhựa",
     "Làm bánh"
    ],
    "e": "Bác Nhân là một người làm đồ chơi bằng bột màu."
   },
   {
    "q": "Trong bài <i>Người làm đồ chơi</i>, chi tiết nào cho thấy trẻ con rất thích đồ chơi của bác Nhân?",
    "o": [
     "Sào nứa của bác dựng chỗ nào là các bạn nhỏ xúm lại chỗ ấy",
     "Các bạn nhỏ chạy đi chỗ khác",
     "Bác phải đi từng nhà mời mua",
     "Các bạn chỉ đứng nhìn"
    ],
    "e": "Cái sào nứa cắm đồ chơi dựng chỗ nào là chỗ ấy các bạn nhỏ xúm lại."
   },
   {
    "q": "Trong bài <i>Người làm đồ chơi</i>, bác Nhân nặn được những con gì?",
    "o": [
     "Rồng đang múa, vịt ngây thơ, gà tinh nhanh",
     "Mèo, chó, thỏ",
     "Hổ, voi, sư tử",
     "Cá, tôm, cua"
    ],
    "e": "Hiện ra những con rồng đang múa, những con vịt ngây thơ, những con gà tinh nhanh."
   },
   {
    "q": "Trong bài <i>Người làm đồ chơi</i>, vì sao bác Nhân muốn về quê?",
    "o": [
     "Vì trẻ con ít mua đồ chơi của bác",
     "Vì bác không muốn làm đồ chơi nữa",
     "Vì bác bị ốm",
     "Vì nhà bác ở quê bị hỏng"
    ],
    "e": "Mấy năm gần đây, đồ chơi của bác không được đắt hàng như trước."
   },
   {
    "q": "Trong bài <i>Người làm đồ chơi</i>, ở cổng công viên có thêm những hàng gì?",
    "o": [
     "Hàng đồ chơi bằng nhựa",
     "Hàng bánh kẹo",
     "Hàng sách báo",
     "Hàng hoa quả"
    ],
    "e": "Ở cổng công viên, có thêm mấy hàng đồ chơi bằng nhựa."
   },
   {
    "q": "Trong bài <i>Người làm đồ chơi</i>, bạn nhỏ đã bí mật làm gì?",
    "o": [
     "Đập lợn đất, nhờ các bạn mua giúp đồ chơi của bác",
     "Xin mẹ tiền mua hết đồ chơi",
     "Viết thư mời bác ở lại",
     "Tự nặn đồ chơi để bán"
    ],
    "e": "Bạn nhỏ đập con lợn đất, chia nhỏ tiền nhờ mấy bạn trong lớp mua giúp."
   },
   {
    "q": "Trong bài <i>Người làm đồ chơi</i>, buổi bán hàng cuối cùng của bác Nhân thế nào?",
    "o": [
     "Bác bán hết hàng và rất vui",
     "Bác không bán được gì",
     "Bác chỉ bán được một con",
     "Bác bị mưa nên nghỉ bán"
    ],
    "e": "Bác kể: “Hôm nay, bác bán hết hàng.”"
   },
   {
    "q": "Theo em, bạn nhỏ trong bài <i>Người làm đồ chơi</i> là người thế nào?",
    "o": [
     "Tốt bụng, yêu quý bác Nhân",
     "Ích kỉ, chỉ nghĩ cho mình",
     "Lười biếng",
     "Hay nói dối để trêu bác"
    ],
    "e": "Bạn nhỏ rất tốt bụng và rất yêu quý bác Nhân."
   }
  ],
  "tf": [
   [
    "Ngón tay của bác Nhân đen sạm và thô nháp.",
    true,
    "Bài viết: “những ngón tay đen sạm và thô nháp của bác Nhân”."
   ],
   [
    "Bác Nhân biết bạn nhỏ đã nhờ các bạn mua đồ chơi.",
    false,
    "Bạn nhỏ làm việc này bí mật, bác nghĩ vẫn còn nhiều bạn nhỏ thích đồ chơi của bác."
   ],
   [
    "Về quê, bác Nhân cũng sẽ nặn đồ chơi để bán.",
    true,
    "Bác nói: “Về quê, bác cũng sẽ nặn đồ chơi để bán.”"
   ]
  ],
  "viet": {
   "t": "Nghe – viết: Người làm đồ chơi. Phiếu mượn sách",
   "rule": "Chú ý từ dễ viết sai: <b>s</b>ào nứa, <b>x</b>úm lại, đen <b>s</b>ạm, thô nháp, chậm chạp, <b>ch</b>ăm <b>ch</b>ỉ. Phiếu mượn sách ghi: họ tên người mượn, địa chỉ, tên sách, tác giả.",
   "qs": [
    {
     "q": "Thêm một câu: từ nào viết đúng chính tả?",
     "o": [
      "sào nứa",
      "xào nứa",
      "sào lứa",
      "xào lứa"
     ],
     "e": "Viết đúng: sào nứa."
    },
    {
     "q": "Điền <b>s</b> hay <b>x</b>: các bạn …úm lại",
     "o": [
      "xúm",
      "súm",
      "xụm",
      "sụm"
     ],
     "e": "Viết đúng: xúm lại."
    },
    {
     "q": "Luyện tiếp: từ nào viết đúng chính tả?",
     "o": [
      "chậm chạp",
      "chậm trạp",
      "trậm chạp",
      "trậm trạp"
     ],
     "e": "Viết đúng: chậm chạp."
    },
    {
     "q": "Cố lên: từ nào viết đúng chính tả?",
     "o": [
      "đen sạm",
      "đen xạm",
      "đen sạmm",
      "đen xạmm"
     ],
     "e": "Viết đúng: đen sạm."
    },
    {
     "q": "Thông tin nào KHÔNG cần ghi trong phiếu mượn sách?",
     "o": [
      "Món ăn em thích",
      "Họ tên người mượn sách",
      "Tên sách",
      "Tác giả"
     ],
     "e": "Phiếu mượn sách ghi họ tên, địa chỉ, tên sách, tác giả."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 1,
  "no": 32,
  "title": "Cây bút thần",
  "kind": "truyện cổ tích",
  "author": "Theo Truyện cổ tích Trung Quốc",
  "story": "Mã Lương là em bé thông minh, rất thích vẽ và vẽ giỏi nhưng không có bút. Một đêm, em mơ thấy cụ già tóc bạc tặng cây bút sáng lấp lánh, tỉnh dậy bút vẫn trong tay; vẽ gì thì vật ấy thành thật. Mã Lương vẽ cày, cuốc cho người nghèo. Phú ông tham lam bắt em vẽ theo ý hắn, em không chịu, bị nhốt nhưng em vẽ bánh để ăn, vẽ thang để trốn ra, rồi cưỡi ngựa đi khắp nơi giúp người nghèo.",
  "sum": [
   "Mã Lương rất thích vẽ, vẽ giỏi: vẽ chim tưởng nghe chim hót, vẽ cá tưởng thấy cá bơi.",
   "Cụ già tóc bạc phơ tặng Mã Lương cây bút thần: vẽ gì thành thật nấy.",
   "Mã Lương dùng bút giúp người nghèo, không chịu vẽ cho phú ông tham lam.",
   "Bài học: dùng tài năng để giúp đỡ người nghèo khổ, không khuất phục kẻ xấu. Ôn từ chỉ sự vật, đặc điểm ở thành thị, nông thôn; so sánh âm thanh."
  ],
  "words": [
   [
    "phú ông",
    "người đàn ông giàu có ngày xưa"
   ],
   [
    "đầy tớ",
    "người làm thuê, hầu hạ cho nhà giàu"
   ],
   [
    "ao ước",
    "mong muốn tha thiết"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Cây bút thần</i>, chi tiết nào cho thấy Mã Lương rất thích vẽ?",
    "o": [
     "Khi kiếm củi hay cắt cỏ, em đều tập vẽ trên đất, trên đá",
     "Em mua rất nhiều bút màu",
     "Em đi học vẽ ở thành phố",
     "Em vẽ suốt đêm trên giấy"
    ],
    "e": "Khi kiếm củi trên núi hay cắt cỏ ven sông, em đều tập vẽ trên đất, trên đá."
   },
   {
    "q": "Trong bài <i>Cây bút thần</i>, chi tiết nào cho thấy Mã Lương vẽ rất giỏi?",
    "o": [
     "Vẽ chim tưởng như sắp nghe chim hót, vẽ cá tưởng thấy cá bơi",
     "Vẽ được rất nhanh",
     "Vẽ được rất nhiều màu",
     "Được thầy giáo khen"
    ],
    "e": "Em vẽ chim, tưởng như sắp được nghe chim hót; vẽ cá, tưởng được trông thấy cá bơi."
   },
   {
    "q": "Trong bài <i>Cây bút thần</i>, ai tặng Mã Lương cây bút thần?",
    "o": [
     "Một cụ già tóc bạc phơ",
     "Phú ông trong làng",
     "Người mẹ",
     "Một bạn nhỏ"
    ],
    "e": "Mã Lương mơ thấy một cụ già tóc bạc phơ đưa cho em cây bút."
   },
   {
    "q": "Trong bài <i>Cây bút thần</i>, cây bút có gì lạ?",
    "o": [
     "Vẽ con gì, vật gì thì thành thật",
     "Tự viết chữ được",
     "Không bao giờ hết mực",
     "Biết nói chuyện"
    ],
    "e": "Vẽ chim, chim tung cánh bay; vẽ cá, cá vẫy đuôi trườn xuống sông."
   },
   {
    "q": "Trong bài <i>Cây bút thần</i>, Mã Lương dùng bút thần vẽ gì cho người nghèo?",
    "o": [
     "Cày, cuốc",
     "Vàng bạc",
     "Lâu đài",
     "Quần áo đẹp"
    ],
    "e": "Nhà nào không có cày, em vẽ cho cày; không có cuốc, em vẽ cho cuốc."
   },
   {
    "q": "Trong bài <i>Cây bút thần</i>, vì sao Mã Lương không chịu làm theo ý phú ông?",
    "o": [
     "Vì phú ông đã giàu có lại còn tham lam",
     "Vì Mã Lương mệt",
     "Vì bút thần bị hỏng",
     "Vì Mã Lương không biết vẽ"
    ],
    "e": "Theo lời giải, vì phú ông đã giàu có lại còn tham lam."
   },
   {
    "q": "Trong bài <i>Cây bút thần</i>, khi bị nhốt và bỏ đói, Mã Lương làm gì?",
    "o": [
     "Vẽ bánh để ăn, vẽ lò sưởi để sưởi",
     "Khóc lóc xin tha",
     "Đồng ý vẽ cho phú ông",
     "Ngủ suốt ngày"
    ],
    "e": "Mã Lương vẽ bánh để ăn, vẽ lò sưởi để sưởi."
   },
   {
    "q": "Trong bài <i>Cây bút thần</i>, Mã Lương thoát ra ngoài bằng cách nào?",
    "o": [
     "Bằng chiếc thang vẽ trên tường",
     "Đào hầm chui ra",
     "Nhờ người làng cứu",
     "Phá cửa chuồng ngựa"
    ],
    "e": "Mã Lương vượt ra ngoài bằng chiếc thang vẽ trên tường."
   }
  ],
  "tf": [
   [
    "Phú ông đã nhốt Mã Lương vào chuồng ngựa.",
    true,
    "Hắn nhốt em vào chuồng ngựa, bỏ đói, bỏ rét."
   ],
   [
    "Mã Lương vẽ theo ý muốn của phú ông.",
    false,
    "Mã Lương không chịu vẽ theo ý phú ông."
   ],
   [
    "Cuối truyện, Mã Lương vẽ một con ngựa đi khắp nơi giúp người nghèo.",
    true,
    "Mã Lương vẽ một con ngựa, đi khắp đó đây giúp đỡ người nghèo khổ."
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ ngữ chỉ sự vật, đặc điểm ở thành thị và nông thôn. So sánh âm thanh với âm thanh. Viết thư",
   "rule": "Thành thị: đường phố, chung cư cao tầng, trung tâm thương mại (rộng lớn, hiện đại). Nông thôn: cánh đồng, vườn rau, đường làng (gập ghềnh). So sánh âm thanh: âm thanh được so sánh + đặc điểm + từ so sánh (như) + âm thanh dùng để so sánh, ví dụ: Tiếng suối trong như tiếng hát xa.",
   "qs": [
    {
     "q": "Sự vật nào thường thấy ở nông thôn?",
     "o": [
      "cánh đồng",
      "chung cư cao tầng",
      "trung tâm thương mại",
      "xe buýt"
     ],
     "e": "Cánh đồng là sự vật thường thấy ở nông thôn."
    },
    {
     "q": "Sự vật nào thường thấy ở thành thị?",
     "o": [
      "đường phố",
      "vườn rau",
      "xe bò",
      "đường làng"
     ],
     "e": "Đường phố là sự vật thường thấy ở thành thị."
    },
    {
     "q": "Từ nào chỉ đặc điểm của trung tâm thương mại?",
     "o": [
      "hiện đại",
      "gập ghềnh",
      "thô sơ",
      "đơn sơ"
     ],
     "e": "Trung tâm thương mại rộng lớn, hiện đại."
    },
    {
     "q": "Câu nào có so sánh âm thanh với âm thanh?",
     "o": [
      "Tiếng suối trong như tiếng hát xa.",
      "Dòng suối chảy qua làng.",
      "Suối nước rất mát.",
      "Em ra suối chơi."
     ],
     "e": "Tiếng suối được so sánh với tiếng hát xa bằng từ “như”."
    },
    {
     "q": "Tiếng chim sáo ríu ran được so sánh với âm thanh nào?",
     "o": [
      "Một cái chợ vừa mở",
      "Tiếng thác đổ",
      "Tiếng sấm rền",
      "Tiếng còi tàu"
     ],
     "e": "Tiếng chim sáo ríu ran như một cái chợ vừa mở, như lớp học vừa tan."
    },
    {
     "q": "Trong câu “Tiếng đàn tơ-rưng trầm hùng như tiếng thác đổ.”, từ nào là từ so sánh?",
     "o": [
      "như",
      "trầm hùng",
      "tiếng đàn",
      "thác đổ"
     ],
     "e": "Từ so sánh là “như”."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 1,
  "title": "Bầu trời",
  "kind": "văn bản thông tin",
  "author": "",
  "story": "Bài đọc kể cho em nghe những gì có thể thấy khi nhìn lên bầu trời: chim bay, vòm cây xanh, tia nắng xuyên qua mây trắng, có khi cả giọt mưa hay đàn bướm. Bầu trời ban ngày thường xanh lơ, ban đêm màu đen, và đổi màu theo thời tiết. Bầu trời bao quanh Trái Đất, cung cấp không khí cho con người, loài vật và cây cối. Vì vậy, giữ bầu trời trong lành là giữ sự sống cho muôn loài.",
  "sum": [
   "Bài có 3 đoạn: những sự vật trên bầu trời, màu sắc của bầu trời, tầm quan trọng của bầu trời.",
   "Bầu trời ban ngày thường có màu xanh lơ, ban đêm màu đen; tùy thời tiết mà đổi sắc màu.",
   "Bầu trời bao quanh Trái Đất và cung cấp không khí cho mọi sự sống.",
   "Bài học: cần giữ cho bầu trời luôn trong lành."
  ],
  "words": [
   [
    "xanh lơ",
    "màu xanh nhạt, như màu trời quang"
   ],
   [
    "trắng buốt",
    "trắng tinh, rất trắng"
   ],
   [
    "trong lành",
    "sạch sẽ, không bị ô nhiễm"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Bầu trời</i> thuộc loại văn bản nào?",
    "o": [
     "Văn bản thông tin",
     "Bài thơ",
     "Truyện cổ tích",
     "Lá thư"
    ],
    "e": "Bài cung cấp hiểu biết về bầu trời nên là văn bản thông tin."
   },
   {
    "q": "Theo bài <i>Bầu trời</i>, nhìn lên bầu trời có thể thấy gì?",
    "o": [
     "Chim bay, vòm cây xanh, tia nắng xuyên qua mây",
     "Đàn cá bơi lội tung tăng",
     "Những ngọn núi phủ tuyết",
     "Con đường làng quanh co"
    ],
    "e": "Bài kể: những con chim đang bay, những vòm cây xanh biếc, những tia nắng xuyên qua đám mây."
   },
   {
    "q": "Trong bài <i>Bầu trời</i>, đám mây được tả như thế nào?",
    "o": [
     "Trắng buốt như bông",
     "Đen kịt như mực",
     "Đỏ rực như lửa",
     "Vàng óng như mật"
    ],
    "e": "Tia nắng xuyên qua đám mây trắng buốt như bông."
   },
   {
    "q": "Theo bài <i>Bầu trời</i>, ban ngày bầu trời thường có màu gì?",
    "o": [
     "Xanh lơ",
     "Đen",
     "Tím",
     "Đỏ cam"
    ],
    "e": "Bầu trời thường có màu xanh lơ vào ban ngày."
   },
   {
    "q": "Theo bài <i>Bầu trời</i>, ban đêm bầu trời có màu gì?",
    "o": [
     "Màu đen",
     "Màu xanh lơ",
     "Màu trắng",
     "Màu hồng"
    ],
    "e": "Bầu trời có màu đen vào ban đêm."
   },
   {
    "q": "Theo bài <i>Bầu trời</i>, vì sao bầu trời có những sắc màu khác nhau?",
    "o": [
     "Vì tùy vào thời tiết",
     "Vì có người tô màu",
     "Vì cây cối đổi màu",
     "Vì mặt trăng thay đổi"
    ],
    "e": "Tùy vào thời tiết mà bầu trời có những sắc màu khác nhau."
   },
   {
    "q": "Bài <i>Bầu trời</i> cho biết bầu trời quan trọng thế nào?",
    "o": [
     "Bao quanh Trái Đất, cung cấp không khí cho sự sống",
     "Giúp cây cối ra hoa quanh năm",
     "Làm cho biển có nhiều cá",
     "Giúp con người đi lại nhanh hơn"
    ],
    "e": "Bầu trời bao quanh Trái Đất và cung cấp không khí cho con người, loài vật và cây cối."
   },
   {
    "q": "Đoạn 3 của bài <i>Bầu trời</i> nói về điều gì?",
    "o": [
     "Tầm quan trọng của bầu trời",
     "Màu sắc của bầu trời",
     "Những sự vật trên bầu trời",
     "Cách vẽ bầu trời"
    ],
    "e": "Đoạn 1: sự vật trên trời; đoạn 2: màu sắc; đoạn 3: tầm quan trọng."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Bầu trời</i>, có khi ta thấy cả đàn bướm dập dờn trong gió nhẹ.",
    true,
    "Bài kể đôi khi còn thấy đàn bướm dập dờn trong gió nhẹ."
   ],
   [
    "Theo bài <i>Bầu trời</i>, bầu trời lúc nào cũng chỉ có một màu xanh.",
    false,
    "Ban đêm trời màu đen, và màu trời thay đổi theo thời tiết."
   ],
   [
    "Bài <i>Bầu trời</i> nhắc ta giữ bầu trời trong lành để duy trì sự sống.",
    true,
    "Giữ bầu trời trong lành là góp phần duy trì sự sống cho muôn loài."
   ]
  ],
  "viet": {
   "t": "Phân biệt truyền/chuyền, ch/tr, ac/at",
   "rule": "<b>Truyền</b> là đưa, trao lại cho người khác (truyền tin, truyền hình); <b>chuyền</b> là đưa qua đưa lại, nối tiếp nhau (bóng chuyền, chuyền cành). Nhớ phân biệt <b>ch/tr</b> và vần <b>ac/at</b>.",
   "qs": [
    {
     "q": "Điền <b>truyền</b> hay <b>chuyền</b>: ti vi đang phát chương trình … hình",
     "o": [
      "truyền",
      "chuyền",
      "truyện",
      "chuyện"
     ],
     "e": "Truyền hình: đưa hình ảnh đi xa đến người xem."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "bóng chuyền",
      "bóng truyền",
      "bóng chiền",
      "bóng truền"
     ],
     "e": "Bóng chuyền: chuyền bóng qua lại cho nhau."
    },
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: …ân cầu vồng",
     "o": [
      "ch",
      "tr",
      "gi",
      "s"
     ],
     "e": "Viết là <b>chân</b> cầu vồng."
    },
    {
     "q": "Điền <b>ac</b> hay <b>at</b>: th… nước đổ trắng xóa",
     "o": [
      "thác",
      "thát",
      "thắc",
      "thạc"
     ],
     "e": "Thác nước: dòng nước đổ từ trên cao xuống."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "khát nước",
      "khác nước",
      "khắt nước",
      "khạc nước"
     ],
     "e": "Khát nước: muốn uống nước."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 2,
  "title": "Mưa",
  "kind": "bài thơ",
  "author": "Trần Đăng Khoa",
  "story": "Bài thơ tả một cơn mưa từ lúc bắt đầu đến khi mưa to. Trước mưa, mây đen lũ lượt kéo về, mặt trời lật đật chui vào trong mây. Khi mưa, cây lá xòe tay hứng nước mát, gió reo gió hát, chớp dồn tiếng sấm. Buổi chiều mưa, cả nhà quây quần ấm áp: bà xỏ kim khâu, mẹ làm bánh khoai, chị ngồi học bài.",
  "sum": [
   "Bài thơ tả cảnh trước và trong cơn mưa rất sinh động.",
   "Cảnh vật được tả như con người: mặt trời lật đật, cây lá xòe tay, gió reo gió hát.",
   "Ngoài trời mưa gió nhưng trong nhà ấm áp: bà khâu, mẹ làm bánh khoai, chị học bài.",
   "Luyện từ và câu: từ chỉ hiện tượng tự nhiên, từ chỉ đặc điểm; câu cảm và câu khiến."
  ],
  "words": [
   [
    "lũ lượt",
    "nối tiếp nhau kéo đi rất đông"
   ],
   [
    "lật đật",
    "vội vàng, hấp tấp"
   ],
   [
    "chớp",
    "ánh sáng lóe lên trên trời khi có giông"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Mưa</i> là một bài gì?",
    "o": [
     "Bài thơ",
     "Câu chuyện cổ tích",
     "Văn bản thông tin",
     "Lá thư"
    ],
    "e": "Bài được viết thành các khổ thơ, phải học thuộc 4 khổ đầu."
   },
   {
    "q": "Trong bài <i>Mưa</i>, trước lúc mưa, mây đen thế nào?",
    "o": [
     "Lũ lượt kéo về",
     "Tan biến hết",
     "Đứng yên một chỗ",
     "Bay về phía biển"
    ],
    "e": "Mây đen lũ lượt kéo về."
   },
   {
    "q": "Trong bài <i>Mưa</i>, mặt trời làm gì trước cơn mưa?",
    "o": [
     "Lật đật chui vào trong mây",
     "Chiếu nắng chang chang",
     "Lặn xuống núi",
     "Mỉm cười rực rỡ"
    ],
    "e": "Mặt trời lật đật chui vào trong mây."
   },
   {
    "q": "Trong bài <i>Mưa</i>, cây lá làm gì khi trời mưa?",
    "o": [
     "Xòe tay hứng nước mát",
     "Rụng hết xuống đất",
     "Khô héo vì lạnh",
     "Nằm im ngủ say"
    ],
    "e": "Cây lá xòe tay hứng nước mát."
   },
   {
    "q": "Trong bài <i>Mưa</i>, gió được tả như thế nào?",
    "o": [
     "Gió reo, gió hát",
     "Gió im bặt",
     "Gió khóc than",
     "Gió ngủ say"
    ],
    "e": "Khổ thơ tả: gió reo gió hát."
   },
   {
    "q": "Trong bài <i>Mưa</i>, buổi chiều mưa, bà làm gì?",
    "o": [
     "Xỏ kim khâu",
     "Làm bánh khoai",
     "Ngồi học bài",
     "Đi cấy lúa"
    ],
    "e": "Bà xỏ kim khâu, mẹ làm bánh khoai, chị ngồi học."
   },
   {
    "q": "Trong bài <i>Mưa</i>, mẹ làm gì trong buổi chiều mưa?",
    "o": [
     "Làm bánh khoai",
     "Xỏ kim khâu",
     "Ngồi đọc sách",
     "Quét sân"
    ],
    "e": "Mẹ làm bánh khoai."
   },
   {
    "q": "Khổ thơ tả cả nhà trong bài <i>Mưa</i> cho thấy điều gì?",
    "o": [
     "Ngoài trời mưa gió nhưng trong nhà ấm áp",
     "Cả nhà đang rất lo sợ",
     "Mọi người đều đi vắng",
     "Trong nhà rất ồn ào, cãi nhau"
    ],
    "e": "Khung cảnh gia đình bình dị, ấm áp giữa trời mưa gió."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Mưa</i>, chớp dồn tiếng sấm khi trời mưa.",
    true,
    "Bài tả: chớp dồn tiếng sấm."
   ],
   [
    "Trong bài <i>Mưa</i>, chị đi chơi ngoài trời khi mưa.",
    false,
    "Chị ngồi học trong nhà."
   ],
   [
    "Bài <i>Mưa</i> tả cây lá, gió như những con người biết làm việc, biết hát.",
    true,
    "Cây lá xòe tay, gió reo gió hát: sự vật được tả như người."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa O, Ô, Ơ",
   "rule": "Viết hoa chữ cái đầu câu và đầu mỗi tiếng của tên riêng, ví dụ: sông <b>Ông Đốc</b>. Chữ <b>Ô</b> có dấu mũ, chữ <b>Ơ</b> có dấu râu.",
   "qs": [
    {
     "q": "Tên dòng sông nào viết đúng?",
     "o": [
      "sông Ông Đốc",
      "sông ông đốc",
      "Sông ông Đốc",
      "sông Ông đốc"
     ],
     "e": "Tên riêng Ông Đốc viết hoa cả hai tiếng: Ô và Đ."
    },
    {
     "q": "Trong câu ca dao <i>Ơn trời mưa nắng phải thì</i>, chữ nào phải viết hoa?",
     "o": [
      "Ơn",
      "trời",
      "mưa",
      "nắng"
     ],
     "e": "Viết hoa chữ cái đầu câu: Ơn."
    },
    {
     "q": "Dòng ca dao về mưa nắng nào viết đúng?",
     "o": [
      "Nơi thì bừa cạn, nơi thì cày sâu.",
      "nơi thì bừa cạn, nơi thì cày sâu.",
      "Nơi thì Bừa cạn, nơi thì cày sâu.",
      "Nơi thì bừa cạn, Nơi thì cày sâu."
     ],
     "e": "Chỉ viết hoa chữ đầu câu, cuối câu có dấu chấm."
    },
    {
     "q": "Chữ hoa nào có dấu râu?",
     "o": [
      "Ơ",
      "Ô",
      "O",
      "Đ"
     ],
     "e": "Chữ Ơ có dấu râu, chữ Ô có dấu mũ."
    }
   ]
  },
  "ltvc": {
   "t": "Từ ngữ chỉ hiện tượng tự nhiên, đặc điểm. Câu cảm, câu khiến",
   "rule": "Từ chỉ hiện tượng tự nhiên: mưa, nắng, gió, bão, lũ… Từ chỉ đặc điểm: nóng, lạnh, chói chang, xối xả… <b>Câu cảm</b> bộc lộ cảm xúc (thường có <i>quá, ơi</i>), <b>câu khiến</b> dùng để đề nghị, yêu cầu (thường có <i>hãy, đi</i>); cả hai thường kết thúc bằng dấu chấm than.",
   "qs": [
    {
     "q": "Từ nào chỉ hiện tượng tự nhiên?",
     "o": [
      "hạn hán",
      "mát rượi",
      "chói chang",
      "nứt nẻ"
     ],
     "e": "Hạn hán là hiện tượng tự nhiên; các từ còn lại chỉ đặc điểm."
    },
    {
     "q": "Từ nào chỉ đặc điểm?",
     "o": [
      "xối xả",
      "bão",
      "lũ",
      "gió"
     ],
     "e": "Xối xả tả đặc điểm của mưa; bão, lũ, gió là hiện tượng tự nhiên."
    },
    {
     "q": "Ghép thẻ chữ: tên nào là một loại mưa?",
     "o": [
      "mưa phùn",
      "mưa heo may",
      "mưa đông bắc",
      "mưa lốc xoáy biển"
     ],
     "e": "Có mưa phùn, mưa rào, mưa bóng mây; còn heo may, mùa đông bắc là tên các loại gió."
    },
    {
     "q": "Câu nào là câu cảm?",
     "o": [
      "Gió thổi mát quá!",
      "Hãy đội mũ khi ra ngoài trời nắng!",
      "Con cất quần áo đi!",
      "Hôm nay trời có mưa không?"
     ],
     "e": "Câu bộc lộ cảm xúc, có từ <i>quá</i>."
    },
    {
     "q": "Câu nào là câu khiến?",
     "o": [
      "Sắp mưa rồi, con cất quần áo đi!",
      "Trời ơi! Nóng quá!",
      "Gió thổi mát quá!",
      "Mưa rào thật to."
     ],
     "e": "Câu nêu yêu cầu, đề nghị, có từ <i>đi</i>."
    },
    {
     "q": "Từ nào là tên một loại gió?",
     "o": [
      "gió heo may",
      "gió phùn",
      "gió bóng mây",
      "gió rào"
     ],
     "e": "Gió heo may là gió nhẹ, hơi lạnh và khô vào mùa thu."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 3,
  "title": "Cóc kiện Trời",
  "kind": "truyện cổ tích",
  "author": "Truyện cổ tích Việt Nam",
  "story": "Có một năm trời nắng hạn rất lâu, ruộng đồng nứt nẻ, cây cỏ trụi trơ, chim muông khát khô cả họng. Cóc quyết lên thiên đình kiện Trời; trên đường đi, cua, gấu, cọp, cáo và ong xin đi theo. Đến cửa nhà Trời, cóc sắp xếp đội hình thật khéo nên đánh thắng quân nhà Trời. Trời phải mời cóc vào và hứa cho mưa xuống. Từ đó, hễ cóc nghiến răng là trời đổ mưa.",
  "sum": [
   "Vì trần gian hạn hán lâu ngày, cóc lên thiên đình kiện Trời.",
   "Cóc nhỏ bé nhưng dũng cảm, thông minh, biết đoàn kết với các bạn nên đã thắng.",
   "Câu chuyện giải thích vì sao hễ cóc nghiến răng là trời đổ mưa.",
   "Truyện có 3 đoạn: nguyên nhân cóc kiện Trời, diễn biến cuộc đấu, kết quả cuộc đấu."
  ],
  "words": [
   [
    "thiên đình",
    "nơi ở của Trời theo truyện cổ"
   ],
   [
    "nắng hạn",
    "nắng kéo dài, không có mưa"
   ],
   [
    "túng thế",
    "lâm vào thế bí, không còn cách nào"
   ]
  ],
  "doc": [
   {
    "q": "Trong truyện <i>Cóc kiện Trời</i>, vì sao cóc lên thiên đình kiện Trời?",
    "o": [
     "Vì trời nắng hạn rất lâu, không có mưa",
     "Vì Trời lấy mất nhà của cóc",
     "Vì cóc muốn làm vua",
     "Vì cóc bị các bạn bắt nạt"
    ],
    "e": "Một năm trời nắng hạn rất lâu, ruộng đồng nứt nẻ, chim muông khát khô cả họng."
   },
   {
    "q": "Trong truyện <i>Cóc kiện Trời</i>, những con vật nào xin đi theo cóc?",
    "o": [
     "Cua, gấu, cọp, cáo, ong",
     "Gà, vịt, chó, mèo, chuột",
     "Voi, khỉ, hươu, nai, thỏ",
     "Rùa, ếch, cá, tôm, ốc"
    ],
    "e": "Trên đường đi, cóc gặp cua, gấu, cọp, cáo và ong."
   },
   {
    "q": "Trong truyện <i>Cóc kiện Trời</i>, cóc sắp xếp cho cua ở đâu?",
    "o": [
     "Trong chum nước",
     "Sau cánh cửa",
     "Nấp hai bên cửa",
     "Trên mái nhà"
    ],
    "e": "Cua bò vào chum nước, ong đợi sau cánh cửa, cáo, gấu, cọp nấp hai bên."
   },
   {
    "q": "Trong truyện <i>Cóc kiện Trời</i>, ong được giao đợi ở đâu?",
    "o": [
     "Sau cánh cửa",
     "Trong chum nước",
     "Dưới gốc cây",
     "Trên lưng cọp"
    ],
    "e": "Ong đợi sau cánh cửa."
   },
   {
    "q": "Trong truyện <i>Cóc kiện Trời</i>, khi Trời sai chó ra bắt cáo thì chuyện gì xảy ra?",
    "o": [
     "Gấu quật chó chết tươi",
     "Cọp vồ chó",
     "Ong đốt chó",
     "Cua kẹp chó"
    ],
    "e": "Trời sai chó bắt cáo, gấu quật chó chết tươi."
   },
   {
    "q": "Trong truyện <i>Cóc kiện Trời</i>, Thần Sét nhảy vào chum nước thì bị gì?",
    "o": [
     "Bị cua giơ càng kẹp",
     "Bị ong đốt",
     "Bị gấu quật",
     "Bị cáo cắn"
    ],
    "e": "Thần nhảy vào chum nước, cua giơ càng ra kẹp; thần nhảy ra thì bị cọp vồ."
   },
   {
    "q": "Trong truyện <i>Cóc kiện Trời</i>, vì sao Trời thay đổi thái độ với cóc?",
    "o": [
     "Vì quân nhà Trời thua, Trời túng thế",
     "Vì cóc tặng quà cho Trời",
     "Vì Trời thương cóc từ trước",
     "Vì cóc khóc lóc van xin"
    ],
    "e": "Đội quân nhà Trời thua, Trời túng thế đành mời cóc vào."
   },
   {
    "q": "Kết thúc truyện <i>Cóc kiện Trời</i>, điều gì xảy ra?",
    "o": [
     "Hễ cóc nghiến răng là trời đổ mưa",
     "Cóc ở lại thiên đình làm vua",
     "Trần gian không bao giờ có mưa",
     "Cóc bị Trời phạt"
    ],
    "e": "Từ đó hễ cóc nghiến răng là trời đổ mưa."
   }
  ],
  "tf": [
   [
    "Trong truyện <i>Cóc kiện Trời</i>, cáo, gấu, cọp nấp ở hai bên cửa nhà Trời.",
    true,
    "Đúng như cách sắp xếp đội hình của cóc."
   ],
   [
    "Trong truyện <i>Cóc kiện Trời</i>, cóc đi kiện Trời một mình, không ai đi cùng.",
    false,
    "Cua, gấu, cọp, cáo và ong đều xin đi theo."
   ],
   [
    "Truyện <i>Cóc kiện Trời</i> cho thấy cóc tuy nhỏ bé nhưng thông minh, dũng cảm.",
    true,
    "Nhờ sắp xếp đội hình khéo léo, cóc đã thắng quân nhà Trời."
   ]
  ],
  "viet": {
   "t": "Phân biệt s/x, ăt/ăc",
   "rule": "Chú ý các từ láy viết <b>s</b>: sinh sôi, san sẻ, sáng sủa; từ láy viết <b>x</b>: xào xạc. Phân biệt vần <b>ăt</b> (gặt lúa, giặt áo) và <b>ăc</b> (mắc cạn).",
   "qs": [
    {
     "q": "Điền <b>s</b> hay <b>x</b>: lá rơi …ào …ạc",
     "o": [
      "x",
      "s",
      "ch",
      "tr"
     ],
     "e": "Viết là <b>xào xạc</b>."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "san sẻ",
      "xan xẻ",
      "san xẻ",
      "xan sẻ"
     ],
     "e": "San sẻ: chia cho nhau."
    },
    {
     "q": "Từ nào có vần <b>ăt</b> chỉ hoạt động thu hoạch lúa?",
     "o": [
      "gặt",
      "gặc",
      "ngặt",
      "cắt cỏ"
     ],
     "e": "Gặt lúa là thu hoạch lúa."
    },
    {
     "q": "Tàu thuyền vướng chỗ cạn không đi được gọi là gì?",
     "o": [
      "mắc cạn",
      "mắt cạn",
      "mặc cạn",
      "mặt cạn"
     ],
     "e": "Mắc cạn viết với vần ăc."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "giặt quần áo",
      "giặc quần áo",
      "giắt quần áo",
      "giắc quần áo"
     ],
     "e": "Giặt: vò, giũ quần áo trong nước cho sạch."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 4,
  "title": "Những cái tên đáng yêu",
  "kind": "truyện",
  "author": "",
  "story": "Trên bãi cỏ xanh mướt mọc lên một cây nấm mập mạp. Buổi sáng, giun đất đến uống sương trên tán nấm và gọi nấm là chiếc bàn xinh xắn. Buổi trưa, kiến ngủ dưới chân nấm và gọi nấm là mái nhà xinh đẹp; buổi chiều, hai chú bướm gọi nấm là chiếc mũ kì lạ. Tối đến, ếch cốm ngồi nghỉ trên tán nấm và gọi nấm là ghế nhỏ. Nấm thấy thật thú vị, bật cười khúc khích.",
  "sum": [
   "Mỗi con vật thấy cây nấm có hình dáng khác nhau nên gọi nấm bằng một tên khác nhau.",
   "Giun đất gọi là chiếc bàn, kiến gọi là mái nhà, bướm gọi là chiếc mũ, ếch gọi là ghế nhỏ.",
   "Cây nấm có ích cho nhiều con vật và rất vui khi có nhiều cái tên đáng yêu.",
   "Luyện từ và câu: từ có nghĩa giống nhau; hỏi đáp với câu hỏi Khi nào?"
  ],
  "words": [
   [
    "mập mạp",
    "to, tròn, trông béo khỏe"
   ],
   [
    "tán nấm",
    "phần mũ tròn xòe ra ở trên cây nấm"
   ],
   [
    "khúc khích",
    "tiếng cười nhỏ, liên tục, vẻ thích thú"
   ]
  ],
  "doc": [
   {
    "q": "Trong truyện <i>Những cái tên đáng yêu</i>, cây nấm mọc ở đâu?",
    "o": [
     "Trên bãi cỏ xanh mướt",
     "Trên cành cây cao",
     "Dưới đáy ao",
     "Trên mái nhà"
    ],
    "e": "Trên bãi cỏ xanh mướt mọc lên một cây nấm mập mạp."
   },
   {
    "q": "Trong truyện <i>Những cái tên đáng yêu</i>, giun đất gọi cây nấm là gì?",
    "o": [
     "Chiếc bàn xinh xắn",
     "Mái nhà xinh đẹp",
     "Chiếc mũ kì lạ",
     "Ghế nhỏ"
    ],
    "e": "Giun đất nói: Chiếc bàn xinh xắn ơi, thức uống ở đây thật ngon!"
   },
   {
    "q": "Trong truyện <i>Những cái tên đáng yêu</i>, kiến làm gì bên cây nấm?",
    "o": [
     "Ngủ trưa dưới chân cây nấm",
     "Uống sương trên tán nấm",
     "Ngắm nghía cây nấm",
     "Nhảy lên tán nấm ngồi nghỉ"
    ],
    "e": "Kiến ngủ trưa dưới chân nấm và gọi nấm là mái nhà xinh đẹp."
   },
   {
    "q": "Trong truyện <i>Những cái tên đáng yêu</i>, hai chú bướm gọi nấm là gì?",
    "o": [
     "Chiếc mũ kì lạ",
     "Chiếc bàn xinh xắn",
     "Ghế nhỏ",
     "Chiếc ô xanh"
    ],
    "e": "Bướm hỏi: Sao chiếc mũ nay lại có chân nhỉ?"
   },
   {
    "q": "Trong truyện <i>Những cái tên đáng yêu</i>, con vật nào gọi nấm là ghế nhỏ?",
    "o": [
     "Ếch cốm",
     "Giun đất",
     "Kiến",
     "Bướm"
    ],
    "e": "Ếch nhảy lên tán nấm ngồi nghỉ và gọi: Ghế nhỏ ơi…"
   },
   {
    "q": "Trong truyện <i>Những cái tên đáng yêu</i>, giun đất đến bên cây nấm vào lúc nào?",
    "o": [
     "Buổi sáng",
     "Buổi trưa",
     "Buổi chiều",
     "Buổi tối"
    ],
    "e": "Buổi sáng giun đất, buổi trưa kiến, buổi chiều bướm, tối đến ếch cốm."
   },
   {
    "q": "Trong truyện <i>Những cái tên đáng yêu</i>, vì sao các con vật gọi nấm bằng những tên khác nhau?",
    "o": [
     "Vì mỗi con thấy nấm có hình dáng khác nhau",
     "Vì nấm tự đặt nhiều tên",
     "Vì các con vật trêu chọc nấm",
     "Vì nấm đổi màu liên tục"
    ],
    "e": "Các con vật không biết tên nấm, mỗi con thấy nấm giống một đồ vật khác nhau."
   },
   {
    "q": "Trong truyện <i>Những cái tên đáng yêu</i>, nấm cảm thấy thế nào khi có nhiều tên gọi?",
    "o": [
     "Rất thú vị, bật cười khúc khích",
     "Buồn bã và tức giận",
     "Sợ hãi, muốn trốn đi",
     "Không quan tâm"
    ],
    "e": "Nấm cảm thấy rất thú vị, liền bật cười khúc khích."
   }
  ],
  "tf": [
   [
    "Trong truyện <i>Những cái tên đáng yêu</i>, giun đất uống những giọt sương đọng trên tán nấm.",
    true,
    "Giun đất uống những giọt sương mát lành trên tán nấm."
   ],
   [
    "Trong truyện <i>Những cái tên đáng yêu</i>, nấm buồn vì bị gọi sai tên.",
    false,
    "Nấm thấy thú vị và cười khúc khích."
   ],
   [
    "Trong truyện <i>Những cái tên đáng yêu</i>, ếch cốm đi dạo vào buổi tối.",
    true,
    "Tối đến, ếch cốm đi dạo và nhìn thấy cây nấm."
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ có nghĩa giống nhau. Câu hỏi Khi nào?",
   "rule": "Từ có nghĩa giống nhau là những từ cùng chỉ một ý, có thể thay cho nhau, ví dụ: <i>hiền lành – hiền hậu</i>. Câu hỏi <b>Khi nào?</b> dùng để hỏi về thời gian; câu trả lời nêu thời gian như <i>buổi sáng, buổi trưa, tối đến</i>.",
   "qs": [
    {
     "q": "Từ nào có nghĩa giống với <i>hiền lành</i>?",
     "o": [
      "hiền hậu",
      "dữ dằn",
      "gọn gàng",
      "xa xôi"
     ],
     "e": "Hiền lành – hiền hậu là cặp từ có nghĩa giống nhau."
    },
    {
     "q": "Từ nào có nghĩa giống với <i>trắng tinh</i>?",
     "o": [
      "trắng phau",
      "đen nhánh",
      "xanh mướt",
      "đỏ tươi"
     ],
     "e": "Trắng tinh – trắng phau đều chỉ màu rất trắng."
    },
    {
     "q": "Từ nào có nghĩa giống với <i>gọn ghẽ</i>?",
     "o": [
      "gọn gàng",
      "bừa bộn",
      "lộn xộn",
      "to lớn"
     ],
     "e": "Gọn ghẽ – gọn gàng có nghĩa giống nhau."
    },
    {
     "q": "Trong câu <i>Hai chú bướm gọi nấm là chiếc mũ kì lạ</i>, từ <b>kì lạ</b> có nghĩa giống từ nào?",
     "o": [
      "khác thường",
      "bình thường",
      "quen thuộc",
      "nhỏ bé"
     ],
     "e": "Kì lạ nghĩa là khác thường."
    },
    {
     "q": "Câu nào là câu hỏi về thời gian?",
     "o": [
      "Khi nào kiến bò đến chân cây nấm?",
      "Kiến bò đến đâu?",
      "Kiến gọi nấm là gì?",
      "Vì sao kiến thích cây nấm?"
     ],
     "e": "Câu hỏi <b>Khi nào?</b> dùng để hỏi thời gian."
    },
    {
     "q": "Trả lời câu hỏi <i>Khi nào hai chú bướm bay lượn quanh cây nấm?</i>",
     "o": [
      "Buổi chiều, hai chú bướm bay lượn quanh cây nấm.",
      "Hai chú bướm bay lượn trên bãi cỏ.",
      "Hai chú bướm gọi nấm là chiếc mũ.",
      "Vì hai chú bướm thích cây nấm."
     ],
     "e": "Câu trả lời cần nêu thời gian: buổi chiều."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 5,
  "title": "Ngày hội rừng xanh",
  "kind": "bài thơ",
  "author": "Huy Cận",
  "story": "Sáng sớm, chim gõ kiến nổi mõ, gà rừng gọi vòng quanh để đánh thức cả khu rừng đi hội. Tre trúc thổi nhạc sáo, khe suối gảy nhạc đàn, cọn nước chơi đu quay, nấm mang ô đi hội. Công dẫn đầu đội múa, khướu lĩnh xướng dàn ca, kì nhông diễn ảo thuật thay đổi màu da. Ngày hội rừng xanh thật vui tươi, nhộn nhịp.",
  "sum": [
   "Bài thơ tả ngày hội vui tươi của cây cối và muông thú trong rừng.",
   "Mỗi con vật một việc: gõ kiến nổi mõ, công dẫn đầu đội múa, khướu lĩnh xướng, kì nhông diễn ảo thuật.",
   "Âm thanh mõ đánh thức rừng; nhạc sáo, nhạc đàn làm ngày hội rộn ràng.",
   "Cây cối, sự vật được tả như con người: tre trúc thổi sáo, suối gảy đàn, nấm mang ô."
  ],
  "words": [
   [
    "mõ",
    "đồ gõ bằng tre hoặc gỗ, gõ để báo hiệu"
   ],
   [
    "lĩnh xướng",
    "hát đơn ca, dẫn dắt cả dàn đồng ca"
   ],
   [
    "cọn nước",
    "guồng quay bằng tre để đưa nước lên ruộng"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài thơ <i>Ngày hội rừng xanh</i>, chim gõ kiến làm gì?",
    "o": [
     "Nổi mõ",
     "Dẫn đầu đội múa",
     "Lĩnh xướng dàn ca",
     "Diễn ảo thuật"
    ],
    "e": "Chim gõ kiến nổi mõ để đánh thức khu rừng."
   },
   {
    "q": "Trong bài thơ <i>Ngày hội rừng xanh</i>, con vật nào dẫn đầu đội múa?",
    "o": [
     "Công",
     "Khướu",
     "Gà rừng",
     "Kì nhông"
    ],
    "e": "Công dẫn đầu đội múa."
   },
   {
    "q": "Trong bài thơ <i>Ngày hội rừng xanh</i>, khướu làm gì?",
    "o": [
     "Lĩnh xướng dàn ca",
     "Nổi mõ",
     "Gọi vòng quanh",
     "Thổi sáo"
    ],
    "e": "Khướu lĩnh xướng dàn ca."
   },
   {
    "q": "Trong bài thơ <i>Ngày hội rừng xanh</i>, kì nhông làm gì trong ngày hội?",
    "o": [
     "Diễn ảo thuật, thay đổi màu da",
     "Gảy nhạc đàn",
     "Mang ô đi hội",
     "Chơi đu quay"
    ],
    "e": "Kì nhông diễn ảo thuật, thay đổi hoài màu da."
   },
   {
    "q": "Trong bài thơ <i>Ngày hội rừng xanh</i>, tre, trúc tham gia ngày hội như thế nào?",
    "o": [
     "Thổi nhạc sáo",
     "Gảy nhạc đàn",
     "Chơi đu quay",
     "Mang ô đi hội"
    ],
    "e": "Tre, trúc thổi nhạc sáo."
   },
   {
    "q": "Trong bài thơ <i>Ngày hội rừng xanh</i>, cọn nước làm gì?",
    "o": [
     "Chơi trò đu quay",
     "Thổi nhạc sáo",
     "Nổi mõ",
     "Múa hát"
    ],
    "e": "Cọn nước chơi trò đu quay."
   },
   {
    "q": "Trong bài thơ <i>Ngày hội rừng xanh</i>, tiếng mõ có tác dụng gì?",
    "o": [
     "Đánh thức khu rừng dậy",
     "Ru các con vật ngủ",
     "Báo hiệu trời mưa",
     "Gọi mọi người về nhà"
    ],
    "e": "Mõ để đánh thức khu rừng dậy đi hội."
   },
   {
    "q": "Không khí trong bài thơ <i>Ngày hội rừng xanh</i> như thế nào?",
    "o": [
     "Vui tươi, nhộn nhịp, rộn ràng",
     "Buồn bã, lặng lẽ",
     "Sợ hãi, căng thẳng",
     "Yên tĩnh, vắng vẻ"
    ],
    "e": "Nhạc đàn, nhạc sáo tạo không khí vui tươi, rộn ràng cho ngày hội."
   }
  ],
  "tf": [
   [
    "Trong bài thơ <i>Ngày hội rừng xanh</i>, nấm mang ô đi hội.",
    true,
    "Bài thơ có hình ảnh nấm mang ô đi hội."
   ],
   [
    "Trong bài thơ <i>Ngày hội rừng xanh</i>, khe suối thổi nhạc sáo.",
    false,
    "Khe suối gảy nhạc đàn; tre trúc mới thổi sáo."
   ],
   [
    "Trong bài thơ <i>Ngày hội rừng xanh</i>, gà rừng gọi vòng quanh.",
    true,
    "Gà rừng gọi vòng quanh để mọi người đi hội."
   ]
  ],
  "viet": {
   "t": "Viết hoa địa danh. Phân biệt iêu/ươu, ât/âc",
   "rule": "Tên địa danh phải viết hoa chữ cái đầu mỗi tiếng: <b>Cúc Phương, Ninh Bình, Thanh Hóa</b>. Chú ý vần <b>ươu</b> (hươu, khướu) và vần <b>iêu</b> (chiếu, chiều); vần <b>ât</b> (mặt đất, đôi tất) và <b>âc</b> (quả gấc, bậc thềm).",
   "qs": [
    {
     "q": "Tên địa danh nào viết đúng?",
     "o": [
      "Vườn Quốc gia Cúc Phương",
      "vườn quốc gia cúc phương",
      "Vườn Quốc gia cúc Phương",
      "Vườn Quốc gia Cúc phương"
     ],
     "e": "Tên riêng Cúc Phương viết hoa cả hai tiếng."
    },
    {
     "q": "Tên tỉnh nào viết đúng?",
     "o": [
      "Ninh Bình",
      "Ninh bình",
      "ninh Bình",
      "ninh bình"
     ],
     "e": "Viết hoa chữ cái đầu mỗi tiếng: N, B."
    },
    {
     "q": "Điền <b>iêu</b> hay <b>ươu</b>: bầy h… rủ nhau ra suối uống nước",
     "o": [
      "hươu",
      "hiêu",
      "hiu",
      "hưu"
     ],
     "e": "Con hươu viết vần ươu."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "chim khướu",
      "chim khiếu",
      "chim khứu",
      "chim khưu"
     ],
     "e": "Chim khướu là loài chim hót hay, viết vần ươu."
    },
    {
     "q": "Từ nào chứa tiếng có vần <b>âc</b>?",
     "o": [
      "quả gấc",
      "đôi tất",
      "lật đật",
      "mặt đất"
     ],
     "e": "Gấc có vần âc; tất, đật, đất có vần ât."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 6,
  "title": "Cây gạo",
  "kind": "bài văn miêu tả",
  "author": "Theo Vũ Tú Nam",
  "story": "Mùa xuân, cây gạo sừng sững như một tháp đèn khổng lồ. Hàng ngàn bông hoa là hàng ngàn ngọn lửa hồng tươi, hàng ngàn búp nõn là hàng ngàn ánh nến trong xanh, tất cả lóng lánh, lung linh trong nắng. Chào mào, sáo sậu, sáo đen đàn đàn lũ lượt bay đến, gọi nhau, trò chuyện, trêu ghẹo, ồn ã vui không thể tưởng được. Hết mùa hoa, cây gạo lại trở về với dáng vẻ xanh mát, trầm tư.",
  "sum": [
   "Bài văn tả vẻ đẹp rực rỡ của cây gạo vào mùa hoa.",
   "Hoa gạo như ngọn lửa hồng, búp nõn như ánh nến trong xanh; cây gạo như tháp đèn khổng lồ.",
   "Chim chóc kéo đến làm nên ngày hội mùa xuân tưng bừng trên cây gạo.",
   "Luyện từ và câu: hình ảnh so sánh (sự vật 1 – từ so sánh – sự vật 2) và câu hỏi Ở đâu?"
  ],
  "words": [
   [
    "sừng sững",
    "cao lớn, đứng thẳng, vững chãi"
   ],
   [
    "búp nõn",
    "búp lá non mới nhú"
   ],
   [
    "trầm tư",
    "lặng lẽ như đang suy nghĩ"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Cây gạo</i> tả cây gạo đẹp nhất vào mùa nào?",
    "o": [
     "Mùa xuân",
     "Mùa hè",
     "Mùa thu",
     "Mùa đông"
    ],
    "e": "Bài tả vẻ đẹp của cây gạo vào mùa xuân, mùa hoa."
   },
   {
    "q": "Trong bài <i>Cây gạo</i>, hàng ngàn bông hoa gạo được so sánh với gì?",
    "o": [
     "Hàng ngàn ngọn lửa hồng tươi",
     "Hàng ngàn ánh nến trong xanh",
     "Hàng ngàn ngôi sao",
     "Hàng ngàn chiếc ô"
    ],
    "e": "Hàng ngàn bông hoa là hàng ngàn ngọn lửa hồng tươi."
   },
   {
    "q": "Trong bài <i>Cây gạo</i>, hàng ngàn búp nõn được so sánh với gì?",
    "o": [
     "Hàng ngàn ánh nến trong xanh",
     "Hàng ngàn ngọn lửa hồng",
     "Hàng ngàn hạt ngọc",
     "Hàng ngàn chiếc lá"
    ],
    "e": "Hàng ngàn búp nõn là hàng ngàn ánh nến trong xanh."
   },
   {
    "q": "Trong bài <i>Cây gạo</i>, cây gạo được so sánh với gì?",
    "o": [
     "Một tháp đèn khổng lồ",
     "Một chiếc ô lớn",
     "Một ngọn núi",
     "Một người lính gác"
    ],
    "e": "Cây gạo sừng sững như một tháp đèn khổng lồ."
   },
   {
    "q": "Trong bài <i>Cây gạo</i>, những loài chim nào bay đến cây gạo?",
    "o": [
     "Chào mào, sáo sậu, sáo đen",
     "Đại bàng, cú mèo, diều hâu",
     "Cò, vạc, bồ nông",
     "Chim cánh cụt, đà điểu"
    ],
    "e": "Chào mào, sáo sậu, sáo đen… đàn đàn lũ lượt bay đi bay về."
   },
   {
    "q": "Trong bài <i>Cây gạo</i>, các loài chim làm gì trên cây gạo?",
    "o": [
     "Gọi nhau, trò chuyện, trêu ghẹo, ồn và vui",
     "Ngủ im lặng suốt ngày",
     "Làm tổ rồi bay đi mãi",
     "Đánh nhau giành chỗ"
    ],
    "e": "Chúng gọi nhau, trò chuyện, trêu ghẹo và tranh cãi nhau, ồn và vui không thể tưởng được."
   },
   {
    "q": "Vì sao trên cây gạo trong bài <i>Cây gạo</i> lại có ngày hội mùa xuân?",
    "o": [
     "Vì hoa nở rực rỡ và chim chóc kéo về vui vẻ",
     "Vì người dân tổ chức lễ hội dưới gốc",
     "Vì trời mưa to",
     "Vì cây gạo rụng hết lá"
    ],
    "e": "Hoa gạo nở rộ, lung linh trong nắng, thu hút muôn chim tưng bừng."
   },
   {
    "q": "Trong bài <i>Cây gạo</i>, hết mùa hoa cây gạo trông thế nào?",
    "o": [
     "Xanh mát, trầm tư",
     "Đỏ rực như lửa",
     "Trơ trụi, khô héo",
     "Ồn ào, náo nhiệt"
    ],
    "e": "Hết mùa hoa, cây gạo trở về với dáng vẻ xanh mát, trầm tư."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Cây gạo</i>, mọi thứ lóng lánh, lung linh trong nắng vào mùa hoa.",
    true,
    "Tất cả đều lóng lánh, lung linh trong nắng."
   ],
   [
    "Trong bài <i>Cây gạo</i>, cây gạo vẫn ồn ã, tưng bừng cả khi hết mùa hoa.",
    false,
    "Hết mùa hoa, cây gạo chấm dứt những ngày tưng bừng, trở về dáng vẻ trầm tư."
   ],
   [
    "Bài <i>Cây gạo</i> dùng nhiều hình ảnh so sánh để tả cây.",
    true,
    "Cây gạo như tháp đèn, hoa như lửa hồng, búp nõn như ánh nến."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa P, Q",
   "rule": "Tên riêng viết hoa chữ cái đầu mỗi tiếng: <b>Phú Quốc</b>. Đầu mỗi dòng thơ, đầu câu cũng viết hoa.",
   "qs": [
    {
     "q": "Tên hòn đảo nào viết đúng?",
     "o": [
      "Phú Quốc",
      "Phú quốc",
      "phú Quốc",
      "phú quốc"
     ],
     "e": "Phú Quốc là tên hòn đảo, viết hoa P và Q."
    },
    {
     "q": "Trong câu <i>Phú Quốc – đảo ngọc xanh xanh</i>, những chữ nào viết hoa?",
     "o": [
      "Phú, Quốc",
      "Phú, đảo",
      "đảo, ngọc",
      "ngọc, xanh"
     ],
     "e": "Viết hoa tên riêng Phú Quốc."
    },
    {
     "q": "Câu thơ về đảo ngọc nào viết đúng?",
     "o": [
      "Trời mây non nước, đất lành trời Nam",
      "trời mây non nước, đất lành trời nam",
      "Trời Mây non nước, đất lành trời Nam",
      "Trời mây Non Nước, đất lành trời nam"
     ],
     "e": "Viết hoa chữ đầu dòng thơ và tên riêng Nam."
    },
    {
     "q": "Chữ hoa nào có nét đuôi kéo dài xuống dưới?",
     "o": [
      "Q",
      "P",
      "O",
      "Ơ"
     ],
     "e": "Chữ hoa Q có nét lượn đuôi ở dưới."
    }
   ]
  },
  "ltvc": {
   "t": "Hình ảnh so sánh. Câu hỏi Ở đâu?",
   "rule": "Câu so sánh gồm: <b>sự vật 1 – từ so sánh – sự vật 2</b>, ví dụ: <i>Mắt mèo tròn như hòn bi ve</i>. Từ so sánh thường dùng: <i>như, là</i>. Câu hỏi <b>Ở đâu?</b> dùng để hỏi về địa điểm.",
   "qs": [
    {
     "q": "Câu nào có hình ảnh so sánh?",
     "o": [
      "Cây nấm xòe như chiếc ô nhỏ.",
      "Cây nấm mọc trên bãi cỏ.",
      "Cây nấm rất mập mạp.",
      "Em hái một cây nấm."
     ],
     "e": "Cây nấm được so sánh với chiếc ô nhỏ bằng từ <i>như</i>."
    },
    {
     "q": "Trong câu <i>Cây gạo sừng sững như một tháp đèn khổng lồ</i>, từ so sánh là từ nào?",
     "o": [
      "như",
      "sừng sững",
      "cây gạo",
      "khổng lồ"
     ],
     "e": "Từ so sánh là <i>như</i>."
    },
    {
     "q": "Cây gạo và tháp đèn được so sánh với nhau ở đặc điểm gì?",
     "o": [
      "sừng sững",
      "đỏ rực",
      "nhỏ bé",
      "thơm ngát"
     ],
     "e": "Cả hai đều sừng sững, cao lớn."
    },
    {
     "q": "Chọn từ điền vào chỗ trống để có câu so sánh: Trăng tròn … quả bưởi vàng.",
     "o": [
      "như",
      "và",
      "ở",
      "vì"
     ],
     "e": "Trăng tròn như quả bưởi vàng."
    },
    {
     "q": "Câu nào trả lời cho câu hỏi <i>Ở đâu?</i>",
     "o": [
      "Lũ chim sẻ trò chuyện trên vòm cây.",
      "Lũ chim sẻ trò chuyện ríu rít.",
      "Lũ chim sẻ trò chuyện buổi sáng.",
      "Lũ chim sẻ rất đáng yêu."
     ],
     "e": "<i>Trên vòm cây</i> chỉ địa điểm."
    },
    {
     "q": "Đặt câu hỏi cho bộ phận in đậm: Tấm mành che đung đưa <b>trước hiên nhà</b>.",
     "o": [
      "Tấm mành che đung đưa ở đâu?",
      "Tấm mành che đung đưa khi nào?",
      "Tấm mành che làm gì?",
      "Vì sao tấm mành che đung đưa?"
     ],
     "e": "Bộ phận <i>trước hiên nhà</i> chỉ địa điểm nên hỏi bằng <i>ở đâu?</i>"
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 7,
  "title": "Mặt trời xanh của tôi",
  "kind": "bài thơ",
  "author": "Nguyễn Viết Bình",
  "story": "Bài thơ tả vẻ đẹp của rừng cọ quê hương. Tiếng mưa trong rừng cọ như tiếng thác dội về, như ào ào trận gió. Trưa hè, được gối đầu lên thảm cỏ, nhìn trời xanh qua lá cọ che. Rừng cọ nở hoa vàng như hoa cau, lá cọ xòe ra như những tia nắng, giống hệt mặt trời. Vì thế, tác giả gọi lá cọ là mặt trời xanh của mình.",
  "sum": [
   "Bài thơ ca ngợi vẻ đẹp của rừng cọ và tình yêu của tác giả với rừng cọ.",
   "Lá cọ xòe ra to, tròn như mặt trời, lại có màu xanh nên được gọi là mặt trời xanh.",
   "Tác giả cảm nhận rừng cọ bằng nhiều giác quan: nghe tiếng mưa, nhìn hoa lá, cảm thấy gió ấm.",
   "Hình ảnh so sánh: tiếng mưa như tiếng thác, hoa cọ vàng như hoa cau."
  ],
  "words": [
   [
    "cọ",
    "cây họ dừa, cao, lá to xòe ra như cái quạt"
   ],
   [
    "hoa cau",
    "hoa của cây cau, màu vàng nhạt"
   ],
   [
    "thảm cỏ",
    "lớp cỏ mọc dày, êm như tấm thảm"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Mặt trời xanh của tôi</i>, tiếng mưa trong rừng cọ được tả như thế nào?",
    "o": [
     "Như tiếng thác dội về, như ào ào trận gió",
     "Như tiếng chim hót líu lo",
     "Như tiếng trống trường",
     "Lặng lẽ, không nghe thấy gì"
    ],
    "e": "Tiếng mưa trong rừng cọ như tiếng thác dội về, như ào ào trận gió."
   },
   {
    "q": "Trong bài <i>Mặt trời xanh của tôi</i>, buổi trưa hè ở rừng cọ có gì thú vị?",
    "o": [
     "Gối đầu lên thảm cỏ, nhìn trời xanh, lá che",
     "Được tắm suối mát",
     "Được hái quả chín",
     "Được thả diều trên đồi"
    ],
    "e": "Giữa trưa hè, gối đầu lên thảm cỏ, nhìn trời xanh, lá che."
   },
   {
    "q": "Trong bài <i>Mặt trời xanh của tôi</i>, hoa cọ có màu gì?",
    "o": [
     "Vàng như hoa cau",
     "Đỏ như lửa",
     "Trắng như bông",
     "Tím như hoa sim"
    ],
    "e": "Rừng cọ nở hoa vàng như hoa cau."
   },
   {
    "q": "Trong bài <i>Mặt trời xanh của tôi</i>, lá cọ được tả ra sao?",
    "o": [
     "Xòe từng tia nắng, giống hệt mặt trời",
     "Nhỏ xíu như chiếc kim",
     "Tròn như hạt đậu",
     "Dài như dải lụa"
    ],
    "e": "Lá xòe từng tia nắng, giống hệt như mặt trời."
   },
   {
    "q": "Vì sao trong bài <i>Mặt trời xanh của tôi</i>, lá cọ được gọi là mặt trời xanh?",
    "o": [
     "Vì lá cọ xòe tròn như mặt trời và có màu xanh",
     "Vì lá cọ phát sáng ban đêm",
     "Vì lá cọ mọc trên trời",
     "Vì lá cọ nóng như mặt trời"
    ],
    "e": "Lá cọ xòe ra to, tròn giống mặt trời, lại màu xanh."
   },
   {
    "q": "Trong bài <i>Mặt trời xanh của tôi</i>, tác giả cảm nhận rừng cọ bằng những giác quan nào?",
    "o": [
     "Nghe, nhìn và cảm nhận bằng da (gió ấm)",
     "Chỉ bằng mũi ngửi",
     "Chỉ bằng lưỡi nếm",
     "Không dùng giác quan nào"
    ],
    "e": "Tác giả dùng thính giác, thị giác và xúc giác."
   },
   {
    "q": "Bài <i>Mặt trời xanh của tôi</i> thể hiện tình cảm gì của tác giả?",
    "o": [
     "Yêu quý, tự hào về rừng cọ",
     "Sợ hãi rừng cọ",
     "Chán ghét rừng cọ",
     "Không thích quê hương"
    ],
    "e": "Tác giả gọi lá cọ là mặt trời xanh của tôi, thể hiện tình yêu rừng cọ."
   },
   {
    "q": "Trong bài <i>Mặt trời xanh của tôi</i>, gió ấm thổi đến từ khi nào?",
    "o": [
     "Từ khi rừng cọ nở hoa",
     "Từ khi trời mưa to",
     "Từ khi mặt trời lặn",
     "Từ khi mùa đông tới"
    ],
    "e": "Đã ai biết gió ấm / Thổi đến tự khi nào / Từ khi rừng cọ nở."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Mặt trời xanh của tôi</i>, mặt trời xanh chính là lá cọ.",
    true,
    "Lá cọ giống hệt như mặt trời, màu xanh."
   ],
   [
    "Bài <i>Mặt trời xanh của tôi</i> tả một khu rừng thông.",
    false,
    "Bài tả rừng cọ."
   ],
   [
    "Trong bài <i>Mặt trời xanh của tôi</i>, tiếng mưa rừng cọ được so sánh với tiếng thác.",
    true,
    "Như tiếng thác dội về."
   ]
  ],
  "viet": {
   "t": "Phân biệt r/d/gi, in/inh",
   "rule": "Chú ý các tiếng dễ lẫn: <b>rong</b> (rong biển, rong chơi) – <b>dong</b> (dong dỏng, thong dong); <b>rứt</b> (bứt rứt, rấm rứt) – <b>dứt</b> (dứt khoát, day dứt). Phân biệt vần <b>in</b> (máy in, tin học) và <b>inh</b> (xinh xắn, tinh nhanh).",
   "qs": [
    {
     "q": "Điền <b>rong</b> hay <b>dong</b>: các bạn đi … chơi ngày hè",
     "o": [
      "rong",
      "dong",
      "giong",
      "rông"
     ],
     "e": "Rong chơi: đi chơi đây đó."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "dứt khoát",
      "rứt khoát",
      "giứt khoát",
      "dức khoát"
     ],
     "e": "Dứt khoát: rõ ràng, không do dự."
    },
    {
     "q": "Điền <b>r</b>, <b>d</b> hay <b>gi</b>: sầu …iêng là loại trái quý của miền Nam",
     "o": [
      "r",
      "d",
      "gi",
      "v"
     ],
     "e": "Viết là <b>sầu riêng</b>."
    },
    {
     "q": "Điền <b>r</b>, <b>d</b> hay <b>gi</b>: cây thược …ược mới ra hoa",
     "o": [
      "d",
      "r",
      "gi",
      "nh"
     ],
     "e": "Viết là <b>thược dược</b>."
    },
    {
     "q": "Từ nào chứa tiếng có vần <b>inh</b>?",
     "o": [
      "xinh xắn",
      "máy in",
      "cục pin",
      "tin nhắn"
     ],
     "e": "Xinh có vần inh; in, pin, tin có vần in."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 8,
  "title": "Bầy voi rừng Trường Sơn",
  "kind": "văn bản thông tin",
  "author": "",
  "story": "Dãy Trường Sơn chạy dọc miền Trung nước ta, có nhiều cánh rừng hoang vu, cây mọc tầng tầng lớp lớp, sương phủ quanh năm. Ở đó có những bầy voi rất đông. Voi ăn rất khỏe, khoảng 150 ki-lô-gam cây cỏ mỗi ngày, nên phải đi liên tục để tìm thức ăn. Trưa chúng trú nắng trong rừng rậm, chiều đi tắm ở quãng sông vắng, rạng sáng và chiều tà thì rống vang. Voi là loài vật thông minh và tình nghĩa.",
  "sum": [
   "Bài có 3 đoạn: nơi ở của loài voi, hoạt động thường ngày của voi, cảm nghĩ về loài voi.",
   "Rừng Trường Sơn hoang vu, cây mọc tầng tầng lớp lớp, có suối không bao giờ cạn.",
   "Voi sống thành bầy đông, ăn rất khỏe (khoảng 150 ki-lô-gam cây cỏ mỗi ngày).",
   "Voi là loài vật thông minh, tình nghĩa, cần được yêu quý và bảo vệ."
  ],
  "words": [
   [
    "tầng tầng lớp lớp",
    "cây mọc rậm rạp, cây cao cây thấp"
   ],
   [
    "rống",
    "kêu to, vang, kéo dài (nói về một số loài thú)"
   ],
   [
    "hoang vu",
    "vắng vẻ, chưa có người ở"
   ]
  ],
  "doc": [
   {
    "q": "Theo bài <i>Bầy voi rừng Trường Sơn</i>, dãy Trường Sơn nằm ở đâu?",
    "o": [
     "Chạy dọc miền Trung nước ta",
     "Ở giữa biển Đông",
     "Ở đồng bằng Nam Bộ",
     "Ở nước ngoài"
    ],
    "e": "Dãy Trường Sơn chạy dọc miền Trung nước ta."
   },
   {
    "q": "Trong bài <i>Bầy voi rừng Trường Sơn</i>, cây trong rừng mọc như thế nào?",
    "o": [
     "Tầng tầng lớp lớp",
     "Thưa thớt vài cây",
     "Thẳng hàng như trong vườn",
     "Chỉ toàn cỏ thấp"
    ],
    "e": "Trong rừng, cây mọc tầng tầng lớp lớp, sương phủ quanh năm."
   },
   {
    "q": "Theo bài <i>Bầy voi rừng Trường Sơn</i>, mỗi ngày voi ăn khoảng bao nhiêu cây cỏ?",
    "o": [
     "Khoảng 150 ki-lô-gam",
     "Khoảng 15 ki-lô-gam",
     "Khoảng 1 ki-lô-gam",
     "Khoảng 1500 ki-lô-gam"
    ],
    "e": "Voi ăn khoảng 150 ki-lô-gam cây cỏ mỗi ngày."
   },
   {
    "q": "Theo bài <i>Bầy voi rừng Trường Sơn</i>, vì sao voi phải đi liên tục?",
    "o": [
     "Để tìm cái ăn",
     "Để trốn thợ săn",
     "Để đi chơi xa",
     "Để tìm chỗ ngủ"
    ],
    "e": "Chúng phải đi liên tục để tìm cái ăn."
   },
   {
    "q": "Theo bài <i>Bầy voi rừng Trường Sơn</i>, buổi trưa bầy voi làm gì?",
    "o": [
     "Trú nắng trong cánh rừng rậm",
     "Đi tắm ở sông",
     "Rống vang cả rừng",
     "Ngủ trên đồng cỏ trống"
    ],
    "e": "Buổi trưa chúng trú nắng trong cánh rừng rậm."
   },
   {
    "q": "Theo bài <i>Bầy voi rừng Trường Sơn</i>, buổi chiều bầy voi đi đâu?",
    "o": [
     "Đi tắm ở những quãng sông vắng",
     "Lên núi ngủ",
     "Vào làng chơi",
     "Ra biển bơi"
    ],
    "e": "Buổi chiều chúng đi tắm ở những quãng sông vắng."
   },
   {
    "q": "Theo bài <i>Bầy voi rừng Trường Sơn</i>, voi rống rền vang vào lúc nào?",
    "o": [
     "Lúc rạng sáng và chiều tà",
     "Lúc giữa trưa",
     "Lúc nửa đêm",
     "Lúc trời mưa"
    ],
    "e": "Vào lúc rạng sáng và chiều tà, chúng rống rền vang."
   },
   {
    "q": "Bài <i>Bầy voi rừng Trường Sơn</i> cho biết voi là loài vật thế nào?",
    "o": [
     "Thông minh và tình nghĩa",
     "Hung dữ và độc ác",
     "Nhút nhát, hay trốn",
     "Lười biếng, ít ăn"
    ],
    "e": "Bài bày tỏ cảm nhận voi là loài vật thông minh, tình nghĩa."
   }
  ],
  "tf": [
   [
    "Theo bài <i>Bầy voi rừng Trường Sơn</i>, voi sống thành từng bầy rất đông.",
    true,
    "Voi sống thành từng bầy rất đông."
   ],
   [
    "Theo bài <i>Bầy voi rừng Trường Sơn</i>, voi ăn rất ít nên không cần đi tìm thức ăn.",
    false,
    "Voi ăn rất khỏe và phải đi liên tục tìm cái ăn."
   ],
   [
    "Trong bài <i>Bầy voi rừng Trường Sơn</i>, rừng có những nguồn suối không bao giờ cạn.",
    true,
    "Nơi đó có những nguồn suối không bao giờ cạn."
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Từ chỉ sự vật, từ chỉ đặc điểm. Câu hỏi Ở đâu?, Khi nào?",
   "rule": "Từ chỉ sự vật gọi tên cảnh vật: <i>thác nước, suối, rừng, ruộng bậc thang</i>. Từ chỉ đặc điểm tả cảnh vật: <i>mênh mông, uốn lượn, quanh co, gập ghềnh</i>. Câu hỏi <b>Ở đâu?</b> hỏi địa điểm, câu hỏi <b>Khi nào?</b> hỏi thời gian.",
   "qs": [
    {
     "q": "Từ nào là từ chỉ sự vật?",
     "o": [
      "ruộng bậc thang",
      "mênh mông",
      "ngoằn ngoèo",
      "gập ghềnh"
     ],
     "e": "Ruộng bậc thang là tên một cảnh vật."
    },
    {
     "q": "Từ nào là từ chỉ đặc điểm?",
     "o": [
      "quanh co",
      "thác nước",
      "suối",
      "rừng"
     ],
     "e": "Quanh co tả đặc điểm con đường, dòng suối."
    },
    {
     "q": "Câu nào dùng từ chỉ đặc điểm <i>trắng xóa</i>?",
     "o": [
      "Thác nước chảy trắng xóa một vùng.",
      "Thác nước ở trên núi.",
      "Em đi xem thác nước.",
      "Thác nước có nhiều cá."
     ],
     "e": "Trắng xóa tả đặc điểm của thác nước."
    },
    {
     "q": "Câu nào trả lời cho câu hỏi <i>Cú mèo làm tổ ở đâu?</i>",
     "o": [
      "Cú mèo làm tổ trong hốc cây.",
      "Cú mèo làm tổ vào mùa xuân.",
      "Cú mèo làm tổ rất khéo.",
      "Cú mèo làm tổ để đẻ trứng."
     ],
     "e": "<i>Trong hốc cây</i> chỉ địa điểm."
    },
    {
     "q": "Đặt câu hỏi cho bộ phận in đậm: Hai chú sóc đùa nghịch <b>trên cành cây</b>.",
     "o": [
      "Hai chú sóc đùa nghịch ở đâu?",
      "Hai chú sóc đùa nghịch khi nào?",
      "Hai chú sóc làm gì?",
      "Hai chú sóc thế nào?"
     ],
     "e": "Trên cành cây chỉ địa điểm."
    },
    {
     "q": "Câu nào trả lời cho câu hỏi <i>Rùa về tới cửa khi nào?</i>",
     "o": [
      "Rùa về tới cửa khi trời vừa sang đông.",
      "Rùa về tới cửa nhà mình.",
      "Rùa về tới cửa rất chậm.",
      "Rùa về tới cửa vì nhớ nhà."
     ],
     "e": "<i>Khi trời vừa sang đông</i> chỉ thời gian."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 9,
  "title": "Lời kêu gọi toàn dân tập thể dục",
  "kind": "lời kêu gọi",
  "author": "Hồ Chí Minh",
  "story": "Đây là lời Bác Hồ kêu gọi mọi người dân cả nước tập thể dục. Bác nói giữ gìn dân chủ, xây dựng nước nhà, việc gì cũng cần có sức khỏe mới làm thành công. Mỗi người dân yếu ớt là cả nước yếu ớt, mỗi người dân mạnh khỏe là cả nước mạnh khỏe. Tập thể dục mỗi ngày giúp khí huyết lưu thông, tinh thần đầy đủ. Bác nêu gương: Tự tôi, ngày nào tôi cũng tập.",
  "sum": [
   "Bài có 3 đoạn: sự cần thiết của sức khỏe, lợi ích của tập thể dục, kêu gọi toàn dân tập thể dục.",
   "Luyện tập thể dục, bồi bổ sức khỏe là bổn phận của mỗi người yêu nước.",
   "Bác Hồ là tấm gương tập thể dục: Tự tôi, ngày nào tôi cũng tập.",
   "Mỗi người dân khỏe mạnh thì cả nước khỏe mạnh."
  ],
  "words": [
   [
    "bồi bổ",
    "làm cho khỏe mạnh hơn"
   ],
   [
    "bổn phận",
    "việc phải làm"
   ],
   [
    "khí huyết",
    "hơi sức và máu, tạo nên sức sống của con người"
   ],
   [
    "lưu thông",
    "thông suốt, không bị ứ đọng"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Lời kêu gọi toàn dân tập thể dục</i> là lời kêu gọi của ai?",
    "o": [
     "Chủ tịch Hồ Chí Minh",
     "Thầy giáo dạy thể dục",
     "Một vận động viên",
     "Một bác sĩ"
    ],
    "e": "Đây là lời Bác Hồ kêu gọi toàn dân tập thể dục."
   },
   {
    "q": "Theo bài <i>Lời kêu gọi toàn dân tập thể dục</i>, việc gì cũng cần có gì mới làm thành công?",
    "o": [
     "Sức khỏe",
     "Tiền bạc",
     "Nhiều bạn bè",
     "Đồ chơi đẹp"
    ],
    "e": "Việc gì cũng cần có sức khỏe mới làm thành công."
   },
   {
    "q": "Theo bài <i>Lời kêu gọi toàn dân tập thể dục</i>, mỗi một người dân yếu ớt thì sao?",
    "o": [
     "Cả nước yếu ớt",
     "Cả nước mạnh khỏe",
     "Không ảnh hưởng gì",
     "Chỉ gia đình người đó yếu"
    ],
    "e": "Mỗi một người dân yếu ớt tức là cả nước yếu ớt."
   },
   {
    "q": "Theo bài <i>Lời kêu gọi toàn dân tập thể dục</i>, để có sức khỏe, mỗi người dân cần làm gì?",
    "o": [
     "Luyện tập thể dục",
     "Ngủ thật nhiều",
     "Ăn thật nhiều đồ ngọt",
     "Ngồi xem ti vi"
    ],
    "e": "Để có sức khỏe, mỗi người cần luyện tập thể dục."
   },
   {
    "q": "Câu nào trong bài <i>Lời kêu gọi toàn dân tập thể dục</i> cho thấy tấm gương tập thể dục của Bác?",
    "o": [
     "Tự tôi, ngày nào tôi cũng tập.",
     "Việc gì cũng cần có sức khỏe.",
     "Mỗi người dân mạnh khỏe là cả nước mạnh khỏe.",
     "Giữ gìn dân chủ, xây dựng nước nhà."
    ],
    "e": "Bác nói: Tự tôi, ngày nào tôi cũng tập."
   },
   {
    "q": "Theo bài <i>Lời kêu gọi toàn dân tập thể dục</i>, luyện tập thể dục, bồi bổ sức khỏe là gì?",
    "o": [
     "Bổn phận của mỗi người yêu nước",
     "Việc chỉ dành cho người lớn",
     "Việc không cần thiết",
     "Trò chơi cho vui"
    ],
    "e": "Luyện tập thể dục, bồi bổ sức khỏe là bổn phận của mỗi một người yêu nước."
   },
   {
    "q": "Theo bài <i>Lời kêu gọi toàn dân tập thể dục</i>, tập thể dục mỗi ngày giúp gì cho cơ thể?",
    "o": [
     "Khí huyết lưu thông, tinh thần đầy đủ",
     "Làm cơ thể mệt mỏi",
     "Làm mắt kém đi",
     "Làm ta ngủ suốt ngày"
    ],
    "e": "Đoạn 2 nói về lợi ích của tập thể dục: khí huyết lưu thông, tinh thần đầy đủ."
   },
   {
    "q": "Đoạn 3 của bài <i>Lời kêu gọi toàn dân tập thể dục</i> có nội dung gì?",
    "o": [
     "Kêu gọi toàn dân tập thể dục",
     "Sự cần thiết của sức khỏe",
     "Lợi ích của tập thể dục",
     "Kể chuyện một trận bóng đá"
    ],
    "e": "Đoạn 1: sức khỏe cần thiết; đoạn 2: lợi ích; đoạn 3: kêu gọi."
   }
  ],
  "tf": [
   [
    "Theo bài <i>Lời kêu gọi toàn dân tập thể dục</i>, mỗi người dân mạnh khỏe là cả nước mạnh khỏe.",
    true,
    "Bác viết đúng như vậy."
   ],
   [
    "Trong bài <i>Lời kêu gọi toàn dân tập thể dục</i>, Bác Hồ nói Bác không có thời gian tập thể dục.",
    false,
    "Bác nói: Tự tôi, ngày nào tôi cũng tập."
   ],
   [
    "Bài <i>Lời kêu gọi toàn dân tập thể dục</i> cho rằng sức khỏe cần cho việc xây dựng nước nhà.",
    true,
    "Xây dựng nước nhà, việc gì cũng cần có sức khỏe."
   ]
  ],
  "viet": {
   "t": "Phân biệt l/n, dấu hỏi/dấu ngã",
   "rule": "Chú ý phân biệt âm đầu <b>l</b> (lựu, lưu li, lộc vừng) và <b>n</b> (nở, nắng, năm). Các từ láy thường có dấu đi cặp: <b>hỏi – sắc – không</b> (khỏe khoắn, phẳng phiu) hoặc <b>ngã – nặng – huyền</b> (bụ bẫm, vẫy vùng).",
   "qs": [
    {
     "q": "Điền <b>l</b> hay <b>n</b>: bông …ựu thắp lửa đỏ hoa ngày hè",
     "o": [
      "l",
      "n",
      "nh",
      "d"
     ],
     "e": "Viết là bông <b>lựu</b>."
    },
    {
     "q": "Điền <b>l</b> hay <b>n</b>: mùa hoa liễu …ở",
     "o": [
      "n",
      "l",
      "nh",
      "r"
     ],
     "e": "Viết là hoa <b>nở</b>."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "bụ bẫm",
      "bụ bẩm",
      "bụ bậm",
      "bụ bấm"
     ],
     "e": "Bụ bẫm: béo tròn, mập mạp; viết dấu ngã."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "khỏe khoắn",
      "khoẻ khoẳn",
      "khõe khoắn",
      "khỏe khoẵn"
     ],
     "e": "Khỏe khoắn viết dấu hỏi ở tiếng khỏe."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "nghĩ ngợi",
      "nghỉ ngợi",
      "nghĩ ngởi",
      "nghị ngợi"
     ],
     "e": "Nghĩ ngợi: suy nghĩ nhiều; tiếng nghĩ viết dấu ngã."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 10,
  "title": "Quả hồng của thỏ con",
  "kind": "truyện",
  "author": "",
  "story": "Thỏ con thấy một cây hồng có quả còn xanh, liền nghĩ chờ hồng chín sẽ thưởng thức vị ngọt lịm của nó. Hằng ngày, thỏ chăm chỉ tưới nước cho cây; quả hồng ngả vàng rồi đỏ. Thỏ không biết trèo cây nên kiên nhẫn đứng đợi quả rơi, thì một đàn chim đói lả bay đến xin ăn. Thỏ nhường quả hồng cho đàn chim. Hôm sau, đàn chim dẫn thỏ đến một cây hồng lúc lỉu quả và mổ những quả chín mọng xuống cho thỏ ăn.",
  "sum": [
   "Thỏ con chăm chỉ tưới cây, kiên nhẫn chờ quả hồng chín.",
   "Thỏ tốt bụng nhường quả hồng duy nhất cho đàn chim đang đói lả.",
   "Đàn chim biết ơn, dẫn thỏ đến cây hồng sai quả để đền đáp.",
   "Bài học: biết chia sẻ, giúp đỡ người khó khăn hơn mình thì sẽ được đền đáp."
  ],
  "words": [
   [
    "cầu khẩn",
    "tha thiết xin người khác điều gì đó"
   ],
   [
    "đói lả",
    "đói đến mức không đứng lên được"
   ],
   [
    "lúc lỉu",
    "(chùm quả) sai trĩu xuống"
   ],
   [
    "tíu tít",
    "vẻ bận rộn, tất bật của nhiều người"
   ]
  ],
  "doc": [
   {
    "q": "Trong truyện <i>Quả hồng của thỏ con</i>, khi thấy cây hồng có quả xanh, thỏ nghĩ gì?",
    "o": [
     "Chờ hồng chín sẽ thưởng thức vị ngọt lịm của nó",
     "Hái ngay quả xanh để ăn",
     "Chặt cây hồng đi",
     "Mang quả về tặng mẹ"
    ],
    "e": "Thỏ nghĩ: Chờ hồng chín, mình sẽ thưởng thức vị ngọt lịm của nó."
   },
   {
    "q": "Trong truyện <i>Quả hồng của thỏ con</i>, hằng ngày thỏ làm gì cho cây hồng?",
    "o": [
     "Chăm chỉ tưới nước",
     "Bón phân và cắt lá",
     "Rào cây lại",
     "Hát cho cây nghe"
    ],
    "e": "Hằng ngày, thỏ chăm chỉ tưới nước cho cây."
   },
   {
    "q": "Trong truyện <i>Quả hồng của thỏ con</i>, vì sao thỏ phải đứng đợi quả hồng rơi xuống?",
    "o": [
     "Vì thỏ không biết trèo cây",
     "Vì thỏ đang bị ốm",
     "Vì cây hồng quá thấp",
     "Vì thỏ sợ đàn chim"
    ],
    "e": "Thỏ kiên nhẫn đứng đợi quả rơi xuống, vì nó không biết trèo cây."
   },
   {
    "q": "Trong truyện <i>Quả hồng của thỏ con</i>, chuyện gì xảy ra khi thỏ đứng đợi quả hồng?",
    "o": [
     "Một đàn chim bay đến định ăn quả hồng",
     "Trời đổ mưa to",
     "Quả hồng bị sâu ăn",
     "Một bác gấu đến hái mất"
    ],
    "e": "Vừa lúc đó, có đàn chim bay đến, định ăn quả hồng."
   },
   {
    "q": "Trong truyện <i>Quả hồng của thỏ con</i>, vì sao thỏ nhường quả hồng cho đàn chim?",
    "o": [
     "Vì đàn chim đói lả và thỏ muốn cả đàn được no bụng",
     "Vì thỏ không thích ăn hồng",
     "Vì đàn chim dọa thỏ",
     "Vì quả hồng còn xanh"
    ],
    "e": "Đàn chim cầu khẩn vì đói lả, thỏ muốn cả đàn chim được no bụng."
   },
   {
    "q": "Trong truyện <i>Quả hồng của thỏ con</i>, đàn chim ngạc nhiên khi biết điều gì?",
    "o": [
     "Thỏ chưa được ăn hồng bao giờ",
     "Thỏ biết bay",
     "Thỏ có nhiều cây hồng",
     "Thỏ không thích chim"
    ],
    "e": "Đàn chim ngạc nhiên khi thấy thỏ chưa được ăn hồng bao giờ."
   },
   {
    "q": "Trong truyện <i>Quả hồng của thỏ con</i>, đàn chim đã đền đáp thỏ như thế nào?",
    "o": [
     "Dẫn thỏ đến cây hồng lúc lỉu quả, mổ quả chín cho thỏ",
     "Tặng thỏ một chiếc tổ chim",
     "Dạy thỏ cách bay",
     "Hát cho thỏ nghe suốt ngày"
    ],
    "e": "Đàn chim tìm cây hồng lúc lỉu quả và tíu tít mổ quả chín xuống cho thỏ ăn."
   },
   {
    "q": "Truyện <i>Quả hồng của thỏ con</i> muốn nói với em điều gì?",
    "o": [
     "Hãy biết chia sẻ, giúp đỡ người khó khăn hơn mình",
     "Không nên trồng cây",
     "Phải giữ đồ của mình cho riêng mình",
     "Không nên chơi với chim"
    ],
    "e": "Câu chuyện khuyên ta biết chia sẻ, giúp đỡ người có hoàn cảnh khó khăn hơn."
   }
  ],
  "tf": [
   [
    "Trong truyện <i>Quả hồng của thỏ con</i>, quả hồng ngả vàng rồi đỏ.",
    true,
    "Ít lâu sau, quả hồng ngả vàng, rồi đỏ."
   ],
   [
    "Trong truyện <i>Quả hồng của thỏ con</i>, thỏ trèo lên cây hái quả hồng.",
    false,
    "Thỏ không biết trèo cây nên đứng đợi quả rơi."
   ],
   [
    "Trong truyện <i>Quả hồng của thỏ con</i>, đàn chim xúc động trước tấm lòng của thỏ.",
    true,
    "Đàn chim xúc động khi thấy thỏ muốn cả đàn được no bụng."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa R, S",
   "rule": "Tên riêng địa danh viết hoa chữ cái đầu mỗi tiếng: <b>Ghềnh Ráng</b>, <b>Tiên Sa</b>, <b>Bình Định</b>. Đầu dòng thơ viết hoa.",
   "qs": [
    {
     "q": "Tên thắng cảnh ở Bình Định nào viết đúng?",
     "o": [
      "Ghềnh Ráng",
      "Ghềnh ráng",
      "ghềnh Ráng",
      "ghềnh ráng"
     ],
     "e": "Ghềnh Ráng viết hoa chữ G và R."
    },
    {
     "q": "Trong câu <i>Về thăm Bình Định quê ta</i>, những chữ nào viết hoa?",
     "o": [
      "Về, Bình, Định",
      "Về, quê, ta",
      "thăm, Bình",
      "Định, quê"
     ],
     "e": "Viết hoa chữ đầu câu (Về) và tên riêng Bình Định."
    },
    {
     "q": "Câu thơ về Bình Định nào viết đúng?",
     "o": [
      "Không quên Ghềnh Ráng Tiên Sa hữu tình.",
      "không quên Ghềnh Ráng Tiên Sa hữu tình.",
      "Không quên ghềnh ráng tiên sa hữu tình.",
      "Không quên Ghềnh Ráng tiên sa hữu tình."
     ],
     "e": "Viết hoa chữ đầu câu và các tên riêng Ghềnh Ráng, Tiên Sa."
    },
    {
     "q": "Tên riêng nào bắt đầu bằng chữ hoa <b>S</b>?",
     "o": [
      "Tiên Sa",
      "Ghềnh Ráng",
      "Bình Định",
      "Phú Quốc"
     ],
     "e": "Tiên Sa có chữ hoa S."
    }
   ]
  },
  "ltvc": {
   "t": "Từ có nghĩa giống nhau, từ chỉ màu sắc. Dấu câu đánh dấu lời nói",
   "rule": "Từ có nghĩa giống nhau: <i>chăm chỉ – siêng năng, kiên nhẫn – kiên trì</i>. Từ chỉ màu xanh: <i>xanh biếc, xanh thẳm, xanh rì</i>. Lời nói của nhân vật thường đặt sau <b>dấu hai chấm</b> và bắt đầu bằng <b>dấu gạch ngang</b> ở đầu dòng.",
   "qs": [
    {
     "q": "Trong câu <i>Hằng ngày, thỏ chăm chỉ tưới nước cho cây</i>, từ nào có nghĩa giống <b>chăm chỉ</b>?",
     "o": [
      "siêng năng",
      "lười biếng",
      "nhanh nhẹn",
      "vui vẻ"
     ],
     "e": "Chăm chỉ – siêng năng có nghĩa giống nhau."
    },
    {
     "q": "Từ nào có nghĩa giống với <b>kiên nhẫn</b>?",
     "o": [
      "kiên trì",
      "nóng vội",
      "hấp tấp",
      "bỏ cuộc"
     ],
     "e": "Kiên nhẫn – kiên trì: bền bỉ, không nản."
    },
    {
     "q": "Từ nào chỉ màu xanh?",
     "o": [
      "xanh thẳm",
      "đỏ thắm",
      "vàng óng",
      "trắng tinh"
     ],
     "e": "Xanh thẳm: xanh đậm và sâu, như bầu trời."
    },
    {
     "q": "Câu nào dùng đúng từ chỉ màu xanh?",
     "o": [
      "Mặt biển xanh biếc.",
      "Mặt biển đỏ rực.",
      "Mặt biển vàng óng.",
      "Mặt biển tím ngắt."
     ],
     "e": "Xanh biếc là màu xanh tươi, trong của biển."
    },
    {
     "q": "Trong đoạn văn, lời nói của thỏ <i>Hồng của tớ!</i> được đặt sau dấu câu nào?",
     "o": [
      "Dấu hai chấm",
      "Dấu phẩy",
      "Dấu chấm hỏi",
      "Dấu ngoặc đơn"
     ],
     "e": "Thỏ hốt hoảng kêu lên: (dấu hai chấm), xuống dòng rồi mới đến lời nói."
    },
    {
     "q": "Lời nói của đàn chim bắt đầu bằng dấu câu nào ở đầu dòng?",
     "o": [
      "Dấu gạch ngang",
      "Dấu chấm",
      "Dấu chấm than",
      "Dấu phẩy"
     ],
     "e": "Lời nhân vật xuống dòng, bắt đầu bằng dấu gạch ngang."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 11,
  "title": "Chuyện bên cửa sổ",
  "kind": "truyện",
  "author": "",
  "story": "Nơi ngày xưa là khu rừng, nay đã thành những ngôi nhà tầng có sân thượng. Nhà xây đã lâu mới thấp thoáng mấy con chim sẻ bay đến, rụt rè sà xuống chậu cây cảnh và làm tổ trong hốc tường. Lần đầu thấy bầy chim, cậu bé lên sân thượng cầm sỏi ném, khiến lũ sẻ bay sang nhà khác. Vài tuần sau, cậu bị ốm, ngồi bên cửa sổ thấy đàn sẻ vui đùa léo nhéo ở sân thượng nhà bên. Cậu ngẩn người nghĩ: Đáng lẽ những chú chim ấy đã ở trên sân thượng nhà mình, và cậu rất hối hận.",
  "sum": [
   "Khu rừng ngày xưa nay đã thành những ngôi nhà tầng có sân thượng.",
   "Cậu bé ném sỏi làm đàn chim sẻ sợ hãi bay sang nhà khác.",
   "Khi bị ốm, nhìn đàn chim vui đùa ở nhà bên, cậu bé hiểu mình đã sai và hối hận.",
   "Bài học: yêu quý, bảo vệ các loài chim, không trêu chọc, làm hại chúng."
  ],
  "words": [
   [
    "lách chách",
    "tiếng chim kêu khẽ, cách quãng, đều đều"
   ],
   [
    "bẵng",
    "im bặt, vắng bặt (bẵng đi: một thời gian trôi qua)"
   ],
   [
    "léo nhéo",
    "tiếng gọi nhau từ xa, không rõ nhưng liên tiếp"
   ],
   [
    "nhộn",
    "rất vui"
   ]
  ],
  "doc": [
   {
    "q": "Trong truyện <i>Chuyện bên cửa sổ</i>, nơi ngày xưa là khu rừng bây giờ đã thay đổi thế nào?",
    "o": [
     "Thành những ngôi nhà tầng có sân thượng",
     "Thành một cánh đồng lúa",
     "Thành một hồ nước lớn",
     "Vẫn là khu rừng rậm"
    ],
    "e": "Nơi ngày xưa là khu rừng, bây giờ là những ngôi nhà tầng có sân thượng."
   },
   {
    "q": "Trong truyện <i>Chuyện bên cửa sổ</i>, loài chim nào bay đến khu nhà tầng?",
    "o": [
     "Chim sẻ",
     "Chim công",
     "Chim đại bàng",
     "Chim cánh cụt"
    ],
    "e": "Mấy con chim sẻ lách chách bay đến."
   },
   {
    "q": "Trong truyện <i>Chuyện bên cửa sổ</i>, đàn chim làm tổ ở đâu?",
    "o": [
     "Trong hốc tường, lỗ thông hơi, cửa ngách",
     "Trên ngọn cây cao trong rừng",
     "Dưới gầm giường",
     "Trong chiếc lồng sắt"
    ],
    "e": "Chúng ẩn vào các hốc tường, lỗ thông hơi, cửa ngách để trú chân làm tổ."
   },
   {
    "q": "Trong truyện <i>Chuyện bên cửa sổ</i>, lần đầu thấy bầy chim sẻ, cậu bé đã làm gì?",
    "o": [
     "Lên sân thượng cầm sỏi ném lũ sẻ",
     "Mang thóc cho chim ăn",
     "Làm tổ cho chim",
     "Chụp ảnh đàn chim"
    ],
    "e": "Cậu bé lên sân thượng cầm sỏi ném lũ sẻ."
   },
   {
    "q": "Trong truyện <i>Chuyện bên cửa sổ</i>, kết quả việc làm của cậu bé là gì?",
    "o": [
     "Đàn chim bay sang nhà khác",
     "Đàn chim ở lại vui vẻ",
     "Đàn chim làm tổ trong phòng cậu",
     "Đàn chim bay về rừng già"
    ],
    "e": "Đàn chim nối nhau bay sang nhà khác."
   },
   {
    "q": "Trong truyện <i>Chuyện bên cửa sổ</i>, vì sao cậu bé phải ở nhà một mình?",
    "o": [
     "Vì cậu bị ốm",
     "Vì cậu bị phạt",
     "Vì trời mưa bão",
     "Vì cậu được nghỉ hè"
    ],
    "e": "Bẵng đi một vài tuần, chẳng may cậu bé bị ốm."
   },
   {
    "q": "Trong truyện <i>Chuyện bên cửa sổ</i>, ngồi bên cửa sổ, cậu bé thấy gì ở sân thượng nhà bên?",
    "o": [
     "Đàn chim sẻ léo nhéo vui đùa",
     "Một con mèo đang ngủ",
     "Các bạn đang đá bóng",
     "Một vườn hoa rực rỡ"
    ],
    "e": "Cậu thấy đàn chim sẻ léo nhéo đến là nhộn: con bay, con nhảy, mổ đùa nhau."
   },
   {
    "q": "Cuối truyện <i>Chuyện bên cửa sổ</i>, cậu bé hiểu ra điều gì?",
    "o": [
     "Việc ném sỏi đuổi chim là sai, cậu rất hối hận",
     "Chim sẻ là loài vật xấu",
     "Nhà bên có nhiều thức ăn hơn",
     "Cậu nên ném sỏi mạnh hơn"
    ],
    "e": "Cậu nghĩ đáng lẽ chú chim ấy đã ở sân thượng nhà mình, cậu hiểu mình đã sai."
   }
  ],
  "tf": [
   [
    "Trong truyện <i>Chuyện bên cửa sổ</i>, bầy chim rụt rè sà xuống những chậu cây cảnh.",
    true,
    "Bầy chim rụt rè sà xuống những chậu cây cảnh."
   ],
   [
    "Trong truyện <i>Chuyện bên cửa sổ</i>, cậu bé cho chim ăn ngay từ lần đầu gặp.",
    false,
    "Lần đầu gặp, cậu bé cầm sỏi ném lũ sẻ."
   ],
   [
    "Trong truyện <i>Chuyện bên cửa sổ</i>, cậu bé thấy hối hận khi nhìn đàn chim ở nhà bên.",
    true,
    "Cậu ngẩn người nghĩ đáng lẽ chim đã ở nhà mình."
   ]
  ],
  "viet": {
   "t": "Phân biệt iu/ưu, iêm/im",
   "rule": "Phân biệt vần <b>iu</b> (hiu hiu, liu riu) và <b>ưu</b> (lưu luyến, sưu tập). Phân biệt vần <b>iêm</b> (tiêm phòng, lưỡi liềm, dừa xiêm) và <b>im</b> (bàn phím, lim dim).",
   "qs": [
    {
     "q": "Điền <b>iu</b> hay <b>ưu</b>: gió h… h… thổi",
     "o": [
      "hiu hiu",
      "hưu hưu",
      "hiêu hiêu",
      "hiếu hiếu"
     ],
     "e": "Gió hiu hiu: gió thổi nhẹ."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "bộ sưu tập",
      "bộ siu tập",
      "bộ sưo tập",
      "bộ xưu tập"
     ],
     "e": "Sưu tập viết vần ưu."
    },
    {
     "q": "Điền <b>iu</b> hay <b>ưu</b>: chúng em l… luyến chia tay cô giáo",
     "o": [
      "lưu",
      "liu",
      "liêu",
      "lươu"
     ],
     "e": "Lưu luyến: không muốn rời xa."
    },
    {
     "q": "Từ nào chứa tiếng có vần <b>iêm</b>?",
     "o": [
      "lưỡi liềm",
      "lim dim",
      "bàn phím",
      "quả sim"
     ],
     "e": "Liềm có vần iêm; dim, phím, sim có vần im."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "tiêm phòng",
      "tim phòng",
      "tiêng phòng",
      "tiếm phòng"
     ],
     "e": "Tiêm phòng: tiêm thuốc để phòng bệnh."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 12,
  "title": "Tay trái và tay phải",
  "kind": "truyện",
  "author": "",
  "story": "Tay trái và tay phải là đôi bạn thân. Một lần xách chiếc túi nặng, tay phải mệt quá liền trách tay trái sướng, chẳng phải làm việc gì nặng nhọc. Tay trái buồn và giận, không giúp tay phải nữa. Sáng hôm sau, tay phải đánh răng không cầm được cốc nước, cài khuy áo phải loay hoay, vẽ tranh không có tay giữ giấy. Tay phải hối hận xin lỗi, thế là hai bạn lại cùng nhau làm việc thật nhanh chóng.",
  "sum": [
   "Tay phải trách tay trái không phải làm việc nặng nhọc, làm tay trái buồn giận.",
   "Thiếu tay trái, tay phải gặp nhiều khó khăn khi đánh răng, cài khuy áo, vẽ tranh.",
   "Tay phải nhận ra cả hai tay đều quan trọng như nhau.",
   "Bài học: ai cũng có vị trí quan trọng; cần đoàn kết, hợp tác, giúp đỡ nhau."
  ],
  "words": [
   [
    "khuy áo",
    "cúc áo"
   ],
   [
    "loay hoay",
    "làm việc gì đó khó khăn, chật vật, mất nhiều thời gian"
   ],
   [
    "nặng nhọc",
    "vất vả, tốn nhiều sức"
   ]
  ],
  "doc": [
   {
    "q": "Trong truyện <i>Tay trái và tay phải</i>, tay phải trách tay trái chuyện gì?",
    "o": [
     "Tay trái sướng, chẳng phải làm việc nặng nhọc",
     "Tay trái làm vỡ cốc",
     "Tay trái viết chữ xấu",
     "Tay trái hay đánh bạn"
    ],
    "e": "Tay phải trách tay trái thật sướng, chẳng phải làm việc gì nặng nhọc."
   },
   {
    "q": "Trong truyện <i>Tay trái và tay phải</i>, tay phải trách tay trái khi đang làm gì?",
    "o": [
     "Xách một chiếc túi nặng",
     "Đang vẽ tranh",
     "Đang đánh răng",
     "Đang ăn cơm"
    ],
    "e": "Tay phải xách một chiếc túi nặng, mệt quá nên trách tay trái."
   },
   {
    "q": "Trong truyện <i>Tay trái và tay phải</i>, khi nghe tay phải trách, tay trái cảm thấy thế nào?",
    "o": [
     "Buồn và giận",
     "Vui sướng",
     "Tự hào",
     "Không quan tâm"
    ],
    "e": "Tay trái rất buồn và giận, tự nhủ sẽ không giúp nữa."
   },
   {
    "q": "Trong truyện <i>Tay trái và tay phải</i>, khi đánh răng một mình, tay phải gặp khó khăn gì?",
    "o": [
     "Bận cầm bàn chải nên không cầm được cốc nước",
     "Không tìm thấy kem đánh răng",
     "Bị đau răng",
     "Làm rơi bàn chải"
    ],
    "e": "Tay phải bận cầm bàn chải nên không sao cầm được cốc nước."
   },
   {
    "q": "Trong truyện <i>Tay trái và tay phải</i>, khi cài khuy áo, tay phải thế nào?",
    "o": [
     "Loay hoay khó khăn với một tay",
     "Cài rất nhanh",
     "Nhờ mẹ cài giúp",
     "Không mặc áo nữa"
    ],
    "e": "Đến lúc cài khuy áo, cũng thật khó khăn, cứ phải loay hoay với một tay."
   },
   {
    "q": "Trong truyện <i>Tay trái và tay phải</i>, khi vẽ tranh, vì sao tay phải hết chịu nổi?",
    "o": [
     "Không có tay nào để giữ giấy",
     "Hết bút màu",
     "Giấy bị rách",
     "Không biết vẽ gì"
    ],
    "e": "Chỉ có một tay cầm bút màu, không có tay nào để giữ giấy."
   },
   {
    "q": "Trong truyện <i>Tay trái và tay phải</i>, tay phải nhận ra điều gì?",
    "o": [
     "Cả hai tay đều quan trọng như nhau",
     "Tay phải giỏi hơn tay trái",
     "Tay trái không có ích gì",
     "Chỉ cần một tay là đủ"
    ],
    "e": "Tay phải nhận ra cả hai đều quan trọng như nhau."
   },
   {
    "q": "Truyện <i>Tay trái và tay phải</i> muốn nói với chúng ta điều gì?",
    "o": [
     "Cần đoàn kết, hợp tác, giúp đỡ lẫn nhau",
     "Nên làm mọi việc một mình",
     "Không nên xách túi nặng",
     "Chỉ dùng tay phải để làm việc"
    ],
    "e": "Ai cũng có vị trí quan trọng, phải biết hợp tác, giúp đỡ nhau."
   }
  ],
  "tf": [
   [
    "Trong truyện <i>Tay trái và tay phải</i>, tay phải đã xin lỗi tay trái.",
    true,
    "Tay phải hối hận, liền xin lỗi tay trái."
   ],
   [
    "Trong truyện <i>Tay trái và tay phải</i>, tay phải làm một mình mọi việc vẫn dễ dàng.",
    false,
    "Không có tay trái, tay phải gặp rất nhiều khó khăn."
   ],
   [
    "Cuối truyện <i>Tay trái và tay phải</i>, hai tay cùng làm việc và hoàn thành nhanh chóng.",
    true,
    "Hai bạn lại cùng nhau làm việc và hoàn thành nhanh chóng."
   ]
  ],
  "viet": null,
  "ltvc": {
   "t": "Dấu câu đánh dấu lời đối thoại. Câu hỏi Bằng gì?",
   "rule": "Lời đối thoại của nhân vật có thể được đặt sau <b>dấu hai chấm</b> và trong <b>dấu ngoặc kép</b>. Câu hỏi <b>Bằng gì?</b> dùng để hỏi về chất liệu (cái túi làm bằng giấy) hoặc công cụ, phương tiện (đánh răng bằng bàn chải).",
   "qs": [
    {
     "q": "Trong bài tập trang 54, lời đối thoại của nhân vật được đánh dấu bằng những dấu câu nào?",
     "o": [
      "Dấu hai chấm và dấu ngoặc kép",
      "Dấu phẩy và dấu chấm hỏi",
      "Dấu chấm và dấu chấm phẩy",
      "Dấu ngoặc đơn và dấu ba chấm"
     ],
     "e": "Lời đối thoại được đánh dấu bằng dấu hai chấm và dấu ngoặc kép."
    },
    {
     "q": "Câu nào dùng đúng dấu câu để ghi lời nhân vật?",
     "o": [
      "Tay phải nói: “Tớ xin lỗi cậu.”",
      "Tay phải nói, tớ xin lỗi cậu.",
      "Tay phải nói. tớ xin lỗi cậu.",
      "Tay phải nói? Tớ xin lỗi cậu"
     ],
     "e": "Lời nhân vật đặt sau dấu hai chấm, trong dấu ngoặc kép."
    },
    {
     "q": "Câu nào hỏi về chất liệu?",
     "o": [
      "Cái khăn quàng cổ được làm bằng gì?",
      "Cái khăn quàng cổ ở đâu?",
      "Khi nào em quàng khăn?",
      "Vì sao em quàng khăn?"
     ],
     "e": "Câu hỏi <b>bằng gì?</b> hỏi về chất liệu."
    },
    {
     "q": "Trả lời câu hỏi: <i>Cái quạt được làm bằng gì?</i>",
     "o": [
      "Cái quạt được làm bằng nan tre.",
      "Cái quạt ở trên bàn.",
      "Cái quạt rất mát.",
      "Em dùng quạt vào mùa hè."
     ],
     "e": "Câu trả lời cần nêu chất liệu: nan tre."
    },
    {
     "q": "Câu nào hỏi về công cụ?",
     "o": [
      "Bạn nhỏ viết lên bảng bằng gì?",
      "Bạn nhỏ viết lên bảng lúc nào?",
      "Bạn nhỏ viết lên bảng ở đâu?",
      "Bạn nhỏ là ai?"
     ],
     "e": "Hỏi viết bằng gì là hỏi về công cụ."
    },
    {
     "q": "Trong câu <i>Bạn nhỏ vẽ tranh bằng cọ</i>, bộ phận nào trả lời cho câu hỏi <i>Bằng gì?</i>",
     "o": [
      "bằng cọ",
      "bạn nhỏ",
      "vẽ tranh",
      "bạn nhỏ vẽ"
     ],
     "e": "<i>Bằng cọ</i> chỉ công cụ dùng để vẽ."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 13,
  "title": "Mèo đi câu cá",
  "kind": "bài thơ",
  "author": "",
  "story": "Anh em mèo trắng rủ nhau đi câu cá: mèo em ngồi bờ ao, mèo anh ra sông cái. Mèo anh thầm nghĩ đã có em câu rồi nên ngả lưng ngủ luôn một giấc. Mèo em thấy bầy thỏ vui chơi thì nghĩ anh câu cũng đủ rồi, bèn chạy đi chơi cùng thỏ. Chiều về lều tranh, giỏ của cả hai anh em không có con cá nào, dù chỉ là cá nhỏ.",
  "sum": [
   "Hai anh em mèo trắng đi câu cá: em ở bờ ao, anh ở sông cái.",
   "Mèo anh ỷ lại em nên đi ngủ, mèo em ỷ lại anh nên đi chơi.",
   "Kết quả: cả hai giỏ đều không có con cá nào.",
   "Bài học: không ỷ lại vào người khác, phải tự làm tốt phần việc của mình."
  ],
  "words": [
   [
    "sông cái",
    "sông lớn"
   ],
   [
    "hớn hở",
    "nét mặt tươi tỉnh, lộ rõ vẻ vui mừng"
   ],
   [
    "hối hả",
    "rất vội vàng"
   ],
   [
    "lều tranh",
    "nhà sơ sài làm bằng cỏ tranh, tre nứa, lá"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài thơ <i>Mèo đi câu cá</i>, anh em mèo trắng đi làm gì?",
    "o": [
     "Đi câu cá",
     "Đi bắt chuột",
     "Đi hái quả",
     "Đi học bài"
    ],
    "e": "Anh em mèo trắng đi câu cá."
   },
   {
    "q": "Trong bài thơ <i>Mèo đi câu cá</i>, mèo em ngồi câu ở đâu?",
    "o": [
     "Bờ ao",
     "Sông cái",
     "Bờ biển",
     "Giếng làng"
    ],
    "e": "Em ngồi bờ ao, anh ra sông cái."
   },
   {
    "q": "Trong bài thơ <i>Mèo đi câu cá</i>, mèo anh câu cá ở đâu?",
    "o": [
     "Sông cái",
     "Bờ ao",
     "Ruộng lúa",
     "Suối nhỏ"
    ],
    "e": "Mèo anh ra sông cái."
   },
   {
    "q": "Trong bài thơ <i>Mèo đi câu cá</i>, vì sao mèo anh ngả lưng ngủ luôn một giấc?",
    "o": [
     "Vì nghĩ đã có mèo em câu cá rồi",
     "Vì mèo anh bị ốm",
     "Vì trời tối quá",
     "Vì cá không cắn câu"
    ],
    "e": "Mèo anh thầm nghĩ đã có mèo em câu rồi."
   },
   {
    "q": "Trong bài thơ <i>Mèo đi câu cá</i>, mèo em bỏ đi chơi cùng con vật nào?",
    "o": [
     "Bầy thỏ",
     "Đàn gà",
     "Bầy khỉ",
     "Đàn vịt"
    ],
    "e": "Mèo em nhìn bầy thỏ vui chơi rồi chạy đi chơi cùng."
   },
   {
    "q": "Trong bài thơ <i>Mèo đi câu cá</i>, khi thấy bầy thỏ vui chơi, mèo em nghĩ gì?",
    "o": [
     "Mèo anh câu cá cũng đủ rồi",
     "Phải câu thật nhiều cá",
     "Thỏ đang trêu mình",
     "Mình nên về nhà ngủ"
    ],
    "e": "Mèo em nghĩ mèo anh câu cá cũng đủ rồi."
   },
   {
    "q": "Trong bài thơ <i>Mèo đi câu cá</i>, kết quả buổi đi câu thế nào?",
    "o": [
     "Cả hai giỏ không có con cá nào",
     "Được rất nhiều cá to",
     "Chỉ mèo anh có cá",
     "Chỉ mèo em có cá"
    ],
    "e": "Về lều tranh, giỏ mèo em, giỏ mèo anh không có con cá nào."
   },
   {
    "q": "Bài thơ <i>Mèo đi câu cá</i> muốn khuyên chúng ta điều gì?",
    "o": [
     "Không ỷ lại vào người khác",
     "Không câu cá ở sông hồ",
     "Nên ngủ thật nhiều",
     "Nên đi chơi cùng bạn"
    ],
    "e": "Lời khuyên: không ỷ lại vào người khác."
   }
  ],
  "tf": [
   [
    "Trong bài thơ <i>Mèo đi câu cá</i>, mèo anh ngủ một giấc thay vì câu cá.",
    true,
    "Mèo anh ngả lưng ngủ luôn một giấc."
   ],
   [
    "Trong bài thơ <i>Mèo đi câu cá</i>, anh em mèo mang về đầy giỏ cá.",
    false,
    "Giỏ của cả hai không có con cá nào."
   ],
   [
    "Bài thơ <i>Mèo đi câu cá</i> nhắc chúng ta không nên ỷ lại vào người khác.",
    true,
    "Vì ai cũng ỷ lại người kia nên không ai câu được cá."
   ]
  ],
  "viet": {
   "t": "Phân biệt s/x, v/d",
   "rule": "Chú ý các từ có âm đầu <b>s</b> (cá sấu, sung sướng, sức khỏe) và <b>x</b> (xinh xắn, xót xa, cái xẻng). Phân biệt <b>v</b> (con vịt, vui vẻ, vất vả) và <b>d</b> (quả dừa, dân tộc, dữ dằn).",
   "qs": [
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "xinh xắn",
      "sinh sắn",
      "xinh sắn",
      "sinh xắn"
     ],
     "e": "Xinh xắn: đẹp, dễ thương; viết x cả hai tiếng."
    },
    {
     "q": "Điền <b>s</b> hay <b>x</b>: con cá …ấu",
     "o": [
      "s",
      "x",
      "ch",
      "tr"
     ],
     "e": "Viết là <b>cá sấu</b>."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "cái xẻng",
      "cái sẻng",
      "cái xẽng",
      "cái sẽng"
     ],
     "e": "Cái xẻng dùng để xúc đất."
    },
    {
     "q": "Điền <b>v</b> hay <b>d</b>: quả …ừa",
     "o": [
      "d",
      "v",
      "gi",
      "r"
     ],
     "e": "Viết là <b>quả dừa</b>."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "vất vả",
      "dất dả",
      "vất dả",
      "dất vả"
     ],
     "e": "Vất vả: mệt nhọc, khó nhọc."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 14,
  "title": "Học nghề",
  "kind": "truyện",
  "author": "",
  "story": "Sau khi được bố mẹ đưa đi xem xiếc, cô bé Va-li-a mơ ước trở thành diễn viên phi ngựa đánh đàn. Em đến rạp xiếc xin học tiết mục này. Ông Giám đốc giao cho em việc đầu tiên là cầm chổi quét chuồng ngựa và làm quen với chú ngựa diễn. Va-li-a rất ngạc nhiên nhưng vẫn chăm chỉ làm, giữ chuồng ngựa sạch sẽ và thân thiết với chú ngựa. Về sau, em trở thành diễn viên phi ngựa đúng như mơ ước.",
  "sum": [
   "Va-li-a mơ ước trở thành diễn viên xiếc phi ngựa đánh đàn.",
   "Việc đầu tiên em được giao là quét chuồng ngựa và làm quen với chú ngựa diễn.",
   "Câu “Cái tháp cao nào cũng phải bắt đầu xây từ mặt đất lên” nghĩa là muốn làm việc lớn phải làm tốt việc nhỏ.",
   "Luyện từ và câu: dấu gạch ngang đầu dòng và dấu ngoặc kép đánh dấu lời đối thoại."
  ],
  "words": [
   [
    "xiếc",
    "nghệ thuật biểu diễn những động tác khéo léo, tài tình"
   ],
   [
    "tiết mục",
    "từng phần biểu diễn trong một buổi diễn"
   ],
   [
    "chuồng ngựa",
    "nơi nuôi, nhốt ngựa"
   ]
  ],
  "doc": [
   {
    "q": "Trong truyện <i>Học nghề</i>, đi xem xiếc về, Va-li-a mơ ước điều gì?",
    "o": [
     "Trở thành diễn viên phi ngựa đánh đàn",
     "Trở thành bác sĩ",
     "Trở thành ca sĩ",
     "Trở thành giám đốc rạp xiếc"
    ],
    "e": "Va-li-a mơ ước trở thành diễn viên phi ngựa đánh đàn."
   },
   {
    "q": "Trong truyện <i>Học nghề</i>, Va-li-a xin học tiết mục nào?",
    "o": [
     "Phi ngựa đánh đàn",
     "Đi trên dây",
     "Tung hứng bóng",
     "Làm ảo thuật"
    ],
    "e": "Cháu xin bác nhận cháu vào học tiết mục Phi ngựa đánh đàn."
   },
   {
    "q": "Trong truyện <i>Học nghề</i>, khi được hỏi đã biết phi ngựa chưa, Va-li-a trả lời thế nào?",
    "o": [
     "Dạ, chưa, nhưng cháu rất thích và sẽ học được",
     "Dạ, cháu biết từ lâu rồi",
     "Cháu không thích ngựa",
     "Cháu sợ ngựa lắm"
    ],
    "e": "Dạ, chưa. Nhưng cháu rất thích và sẽ học được ạ."
   },
   {
    "q": "Trong truyện <i>Học nghề</i>, việc đầu tiên Va-li-a được giao là gì?",
    "o": [
     "Quét chuồng ngựa và làm quen với chú ngựa diễn",
     "Lên sân khấu biểu diễn ngay",
     "Học đánh đàn",
     "Bán vé xem xiếc"
    ],
    "e": "Việc trước tiên của cháu là quét chuồng ngựa và làm quen với con ngựa."
   },
   {
    "q": "Trong truyện <i>Học nghề</i>, vì sao ông Giám đốc giao cho Va-li-a việc đó?",
    "o": [
     "Để em gần gũi, làm quen và chăm sóc chú ngựa diễn",
     "Để phạt em",
     "Vì rạp xiếc thiếu người quét dọn",
     "Vì ông không muốn nhận em"
    ],
    "e": "Ông muốn Va-li-a gần gũi, làm quen và chăm sóc chú ngựa diễn."
   },
   {
    "q": "Trong truyện <i>Học nghề</i>, khi được giao quét chuồng ngựa, Va-li-a đã làm gì?",
    "o": [
     "Ngạc nhiên nhưng vẫn cố gắng làm, giữ chuồng sạch sẽ",
     "Bỏ về nhà ngay",
     "Khóc lóc đòi diễn",
     "Nhờ người khác làm thay"
    ],
    "e": "Cô bé dù ngạc nhiên vẫn cố gắng làm, giữ chuồng ngựa sạch sẽ."
   },
   {
    "q": "Truyện <i>Học nghề</i> kết thúc như thế nào?",
    "o": [
     "Va-li-a trở thành diễn viên phi ngựa như mơ ước",
     "Va-li-a bỏ học xiếc",
     "Va-li-a làm giám đốc rạp xiếc",
     "Chú ngựa bỏ chạy mất"
    ],
    "e": "Va-li-a trở thành diễn viên phi ngựa như em hằng mong ước."
   },
   {
    "q": "Câu <i>Cái tháp cao nào cũng phải bắt đầu xây từ mặt đất lên</i> trong truyện <i>Học nghề</i> ý nói gì?",
    "o": [
     "Muốn làm được việc lớn, cần làm tốt những việc nhỏ",
     "Phải xây tháp thật cao",
     "Không nên trèo lên tháp",
     "Mặt đất quan trọng hơn tháp"
    ],
    "e": "Ý nói muốn làm việc lớn phải bắt đầu từ việc nhỏ."
   }
  ],
  "tf": [
   [
    "Trong truyện <i>Học nghề</i>, Va-li-a được bố mẹ đưa đi xem xiếc.",
    true,
    "Sau khi theo bố mẹ đi xem xiếc, em rất thích tiết mục phi ngựa."
   ],
   [
    "Trong truyện <i>Học nghề</i>, Va-li-a được lên biểu diễn ngay ngày đầu tiên.",
    false,
    "Việc đầu tiên của em là quét chuồng ngựa."
   ],
   [
    "Truyện <i>Học nghề</i> khuyên ta kiên trì làm tốt từ những việc nhỏ.",
    true,
    "Cái tháp cao nào cũng phải bắt đầu xây từ mặt đất lên."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa T, U, Ư",
   "rule": "Tên riêng viết hoa chữ cái đầu mỗi tiếng: <b>Út Trà Ôn</b>, <b>Cần Thơ</b>. Chữ <b>Ư</b> hoa giống chữ <b>U</b> hoa nhưng có thêm dấu râu.",
   "qs": [
    {
     "q": "Cách viết tên riêng nào đúng (bài ôn chữ hoa T, U, Ư)?",
     "o": [
      "Út Trà Ôn",
      "Út trà ôn",
      "út Trà Ôn",
      "Út Trà ôn"
     ],
     "e": "Viết hoa cả ba tiếng: Ú, T, Ô."
    },
    {
     "q": "Tên thành phố nào viết đúng?",
     "o": [
      "Cần Thơ",
      "Cần thơ",
      "cần Thơ",
      "cần thơ"
     ],
     "e": "Cần Thơ viết hoa C và T."
    },
    {
     "q": "Câu ca dao về Cần Thơ nào viết đúng?",
     "o": [
      "Ai đi đến đó thì không muốn về.",
      "ai đi đến đó thì không muốn về.",
      "Ai đi Đến đó thì không muốn về.",
      "Ai đi đến đó thì không muốn về"
     ],
     "e": "Viết hoa chữ đầu câu và có dấu chấm cuối câu."
    },
    {
     "q": "Chữ hoa nào giống chữ U nhưng có thêm dấu râu?",
     "o": [
      "Ư",
      "U",
      "T",
      "Ô"
     ],
     "e": "Chữ Ư có thêm dấu râu so với chữ U."
    }
   ]
  },
  "ltvc": {
   "t": "Dấu gạch ngang, dấu ngoặc kép đánh dấu lời đối thoại",
   "rule": "<b>Dấu gạch ngang</b> đặt ở đầu dòng để bắt đầu lời nói của nhân vật trong cuộc đối thoại. <b>Dấu ngoặc kép</b> cũng có thể dùng để đánh dấu lời nói của nhân vật khi lời nói nằm ngay trong câu.",
   "qs": [
    {
     "q": "Trong bài <i>Học nghề</i>, dấu gạch ngang ở đầu dòng dùng để làm gì?",
     "o": [
      "Bắt đầu lời nói của nhân vật trong đối thoại",
      "Kết thúc một câu hỏi",
      "Ngăn cách các từ cùng loại",
      "Bộc lộ cảm xúc"
     ],
     "e": "Dấu gạch ngang đầu dòng đánh dấu lời nói của nhân vật."
    },
    {
     "q": "Câu nào là lời nói của Va-li-a trong bài <i>Học nghề</i>?",
     "o": [
      "– Dạ, chưa. Nhưng cháu rất thích và sẽ học được ạ.",
      "– Tốt! Bây giờ, cháu cầm cái chổi kia theo bác.",
      "– Thế cháu biết phi ngựa chưa?",
      "– Công việc của diễn viên phi ngựa đánh đàn bắt đầu thế đấy, cháu ạ."
     ],
     "e": "Va-li-a trả lời ông Giám đốc: Dạ, chưa…"
    },
    {
     "q": "Câu nào là lời của ông Giám đốc?",
     "o": [
      "– Thế cháu biết phi ngựa chưa?",
      "– Xin bác nhận cháu vào học tiết mục Phi ngựa đánh đàn.",
      "– Dạ, chưa.",
      "– Cháu rất thích và sẽ học được ạ."
     ],
     "e": "Ông Giám đốc hỏi Va-li-a đã biết phi ngựa chưa."
    },
    {
     "q": "Câu nào dùng dấu ngoặc kép để đánh dấu lời nói của nhân vật?",
     "o": [
      "Người cha đáp: “Bác học không có nghĩa là ngừng học.”",
      "Người cha đáp, bác học không có nghĩa là ngừng học.",
      "Người cha đáp (bác học không có nghĩa là ngừng học).",
      "Người cha đáp; bác học không có nghĩa là ngừng học."
     ],
     "e": "Lời nói đặt sau dấu hai chấm, trong dấu ngoặc kép."
    },
    {
     "q": "Dấu câu nào thường đứng trước lời nói của nhân vật?",
     "o": [
      "Dấu hai chấm",
      "Dấu chấm hỏi",
      "Dấu phẩy",
      "Dấu chấm than"
     ],
     "e": "Trước lời nói của nhân vật thường có dấu hai chấm."
    },
    {
     "q": "Lời nhân vật trong đối thoại khi xuống dòng thường bắt đầu bằng dấu gì?",
     "o": [
      "Dấu gạch ngang",
      "Dấu ngoặc đơn",
      "Dấu ba chấm",
      "Dấu chấm phẩy"
     ],
     "e": "Mỗi lượt lời xuống dòng, bắt đầu bằng dấu gạch ngang."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 15,
  "title": "Ngày như thế nào là đẹp?",
  "kind": "truyện",
  "author": "",
  "story": "Châu chấu, giun đất và bác kiến tranh luận xem hôm nay có phải là ngày đẹp không. Châu chấu cho rằng ngày đẹp là ngày bầu trời không một gợn mây, mặt trời tỏa nắng huy hoàng. Giun đất lại thấy ngày đẹp là ngày có mưa bụi và những vũng nước đục. Bác kiến nói phải chờ đến khi mặt trời lặn mới biết. Cuối ngày, bác kiến bảo hôm nay là ngày đẹp vì bác đã làm xong công việc và được nghỉ ngơi thoải mái.",
  "sum": [
   "Mỗi nhân vật có một cách nghĩ khác nhau về ngày đẹp.",
   "Châu chấu thích ngày nắng đẹp; giun đất thích ngày mưa bụi, có vũng nước đục.",
   "Với bác kiến, ngày đẹp là ngày làm tốt công việc và được nghỉ ngơi thoải mái.",
   "Bài học: cần lắng nghe, tôn trọng ý kiến của người khác."
  ],
  "words": [
   [
    "gò",
    "khoảng đất nổi cao lên giữa nơi bằng phẳng"
   ],
   [
    "tanh tách",
    "tiếng vật cứng, mảnh bật vào nhau liên tiếp, giòn và thanh"
   ],
   [
    "huy hoàng",
    "(nắng) rực rỡ và rất đẹp"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Ngày như thế nào là đẹp?</i>, các nhân vật tranh luận với nhau điều gì?",
    "o": [
     "Hôm nay có phải là một ngày đẹp không",
     "Ai chạy nhanh nhất",
     "Ai có nhà đẹp nhất",
     "Nên ăn gì cho bữa tối"
    ],
    "e": "Các nhân vật tranh luận xem hôm nay có phải là ngày đẹp hay không."
   },
   {
    "q": "Trong bài <i>Ngày như thế nào là đẹp?</i>, có những nhân vật nào?",
    "o": [
     "Châu chấu, giun đất, kiến",
     "Mèo, chó, gà",
     "Thỏ, rùa, cáo",
     "Ong, bướm, chim sẻ"
    ],
    "e": "Bài kể cuộc đối thoại giữa châu chấu, giun đất và kiến."
   },
   {
    "q": "Trong bài <i>Ngày như thế nào là đẹp?</i>, theo châu chấu, ngày đẹp là ngày thế nào?",
    "o": [
     "Trời không một gợn mây, mặt trời tỏa nắng huy hoàng",
     "Có mưa bụi và vũng nước đục",
     "Làm xong việc và được nghỉ ngơi",
     "Trời tối đen như mực"
    ],
    "e": "Châu chấu thích ngày trời không gợn mây, nắng huy hoàng."
   },
   {
    "q": "Trong bài <i>Ngày như thế nào là đẹp?</i>, theo giun đất, ngày đẹp là ngày thế nào?",
    "o": [
     "Có mưa bụi và những vũng nước đục",
     "Nắng chói chang suốt ngày",
     "Có gió to và bão",
     "Có tuyết rơi trắng xóa"
    ],
    "e": "Theo giun đất, ngày đẹp là ngày có mưa bụi và những vũng nước đục."
   },
   {
    "q": "Trong bài <i>Ngày như thế nào là đẹp?</i>, bác kiến nói khi nào mới biết ngày có đẹp không?",
    "o": [
     "Khi mặt trời lặn",
     "Ngay buổi sáng",
     "Lúc giữa trưa",
     "Khi trời mưa"
    ],
    "e": "Bác kiến phải chờ đến khi mặt trời lặn mới biết."
   },
   {
    "q": "Trong bài <i>Ngày như thế nào là đẹp?</i>, với bác kiến, ngày đẹp là ngày thế nào?",
    "o": [
     "Làm tốt công việc và được nghỉ ngơi thoải mái",
     "Không phải làm gì cả",
     "Có nhiều mưa",
     "Được đi chơi xa"
    ],
    "e": "Với bác kiến, ngày đẹp là ngày làm tốt công việc và nghỉ ngơi thoải mái."
   },
   {
    "q": "Trong bài <i>Ngày như thế nào là đẹp?</i>, châu chấu ngồi ở đâu và làm gì?",
    "o": [
     "Ngồi trên gò, búng chân tanh tách",
     "Nằm dưới đất ẩm",
     "Bò vào tổ kiến",
     "Bay lên ngọn cây"
    ],
    "e": "Từ ngữ của bài giải thích gò và tiếng búng chân tanh tách của châu chấu."
   },
   {
    "q": "Câu chuyện <i>Ngày như thế nào là đẹp?</i> muốn nói điều gì?",
    "o": [
     "Mỗi người có cảm nhận riêng, cần tôn trọng ý kiến người khác",
     "Chỉ ngày nắng mới là ngày đẹp",
     "Không nên tranh luận với ai",
     "Kiến là con vật lười biếng"
    ],
    "e": "Mỗi người có cảm nhận khác nhau về ngày đẹp; cần lắng nghe và tôn trọng."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Ngày như thế nào là đẹp?</i>, giun đất thích ngày có mưa bụi.",
    true,
    "Theo giun đất, ngày đẹp có mưa bụi và vũng nước đục."
   ],
   [
    "Trong bài <i>Ngày như thế nào là đẹp?</i>, bác kiến trả lời ngay từ sáng sớm.",
    false,
    "Bác kiến phải chờ đến khi mặt trời lặn mới biết."
   ],
   [
    "Trong bài <i>Ngày như thế nào là đẹp?</i>, bác kiến thấy ngày đẹp khi đã làm xong việc.",
    true,
    "Bác làm tốt công việc và được nghỉ ngơi thoải mái."
   ]
  ],
  "viet": {
   "t": "Phân biệt r/d/gi, dấu hỏi/dấu ngã",
   "rule": "Phân biệt nghĩa: <b>rán</b> (làm chín trong dầu mỡ), <b>dán</b> (làm hai vật dính vào nhau), <b>gián</b> (loài bọ cánh nâu). Chú ý các từ dễ sai dấu: <b>ngẫm nghĩ, nghỉ ngơi, thoải mái</b>.",
   "qs": [
    {
     "q": "Từ nào có nghĩa là <i>làm chín thức ăn trong dầu, mỡ đun sôi</i>?",
     "o": [
      "rán",
      "dán",
      "gián",
      "giáng"
     ],
     "e": "Rán: làm chín thức ăn trong dầu mỡ."
    },
    {
     "q": "Từ nào có nghĩa là <i>làm cho hai vật dính với nhau bằng hồ, keo</i>?",
     "o": [
      "dán",
      "rán",
      "gián",
      "rạn"
     ],
     "e": "Dán: làm hai vật dính vào nhau."
    },
    {
     "q": "Điền <b>r</b>, <b>d</b> hay <b>gi</b>: trong khu …ừng già có một cây sồi to",
     "o": [
      "r",
      "d",
      "gi",
      "v"
     ],
     "e": "Viết là <b>rừng</b>."
    },
    {
     "q": "Điền <b>r</b>, <b>d</b> hay <b>gi</b>: cây sồi kiêu ngạo về vóc …áng của mình",
     "o": [
      "d",
      "r",
      "gi",
      "nh"
     ],
     "e": "Viết là <b>vóc dáng</b>."
    },
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "ngẫm nghĩ",
      "ngẩm nghĩ",
      "ngẫm nghỉ",
      "ngẩm nghỉ"
     ],
     "e": "Ngẫm nghĩ: cả hai tiếng đều mang dấu ngã."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 16,
  "title": "A lô, tớ đây",
  "kind": "truyện",
  "author": "",
  "story": "An và Minh là đôi bạn thân. Lần đầu tiên hai bạn được bố mẹ cho phép gọi điện thoại cho nhau. Ở cuộc gọi thứ nhất, hai bạn nói rất to, như gào, như hét. Ở cuộc gọi thứ hai, hai bạn lại nói rất nhỏ, rón rén, thì thào. Tuy mệt nhưng cả hai đều rất vui và cười rúc rích suốt cuộc trò chuyện.",
  "sum": [
   "Bài kể về lần đầu An và Minh gọi điện thoại cho nhau.",
   "Lần một hai bạn nói rất to; lần hai lại nói rất nhỏ, thì thào.",
   "Khi nói chuyện điện thoại, em nên nói vừa đủ nghe, rõ ràng và lịch sự.",
   "Điện thoại giúp mọi người liên lạc với nhau nhanh chóng, tiện lợi."
  ],
  "words": [
   [
    "Gật gù",
    "gật nhẹ và nhiều lần, tỏ ý đồng tình"
   ],
   [
    "Khoái chí",
    "thích thú vì được như ý"
   ],
   [
    "Rón rén",
    "cố làm thật nhẹ nhàng vì sợ gây tiếng động"
   ],
   [
    "Cười rúc rích",
    "cùng cười khe khẽ với nhau một cách thích thú"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>A lô, tớ đây</i>, hai bạn nhỏ trong câu chuyện tên là gì?",
    "o": [
     "An và Minh",
     "Sơn và Dương",
     "Nam và Hùng",
     "Mai và Lan"
    ],
    "e": "Câu chuyện kể về hai cậu bé An và Minh."
   },
   {
    "q": "Trong bài <i>A lô, tớ đây</i>, giờ ra chơi điều gì khiến Minh rất vui?",
    "o": [
     "Về nhà An sẽ gọi điện thoại cho cậu",
     "An tặng cậu một chiếc điện thoại",
     "Cậu được cô giáo khen",
     "Cậu được đi chơi công viên"
    ],
    "e": "Minh vui vì lúc về nhà, lần đầu tiên An sẽ gọi điện cho cậu."
   },
   {
    "q": "Trong bài <i>A lô, tớ đây</i>, đây là lần thứ mấy hai bạn được gọi điện cho nhau?",
    "o": [
     "Lần đầu tiên",
     "Lần thứ năm",
     "Lần thứ mười",
     "Hai bạn gọi nhau mỗi ngày"
    ],
    "e": "An và Minh lần đầu được bố mẹ cho phép gọi điện thoại cho nhau."
   },
   {
    "q": "Trong bài <i>A lô, tớ đây</i>, lần gọi điện đầu tiên, hai bạn nói chuyện thế nào?",
    "o": [
     "Nói rất to, như gào, như hét",
     "Nói rất nhỏ, thì thào",
     "Không nói gì cả",
     "Nói bằng tiếng Anh"
    ],
    "e": "Lần đầu, hai bạn nói chuyện rất to, gào lên, hét lên."
   },
   {
    "q": "Trong bài <i>A lô, tớ đây</i>, ở cuộc điện thoại lần hai, các bạn nói chuyện khác lần một thế nào?",
    "o": [
     "Nói rất nhỏ, rón rén, thì thào",
     "Nói to hơn lần một",
     "Hát cho nhau nghe",
     "Chỉ nhắn tin"
    ],
    "e": "Lần hai, các bạn lại nói rất nhỏ, rón rén, thì thào."
   },
   {
    "q": "Trong bài <i>A lô, tớ đây</i>, sau khi nói chuyện điện thoại, hai bạn cảm thấy thế nào?",
    "o": [
     "Mệt nhưng rất vui, hào hứng",
     "Buồn và giận nhau",
     "Sợ hãi",
     "Chán, không muốn gọi nữa"
    ],
    "e": "Tuy mệt nhưng hai bạn rất vui, cười rúc rích suốt cuộc trò chuyện."
   },
   {
    "q": "Trong bài <i>A lô, tớ đây</i>, khi An nói “Hay hơn nói chuyện ở lớp nhỉ”, Minh đáp thế nào?",
    "o": [
     "Hơn là cái chắc",
     "Không hay bằng",
     "Tớ không nghe rõ",
     "Tớ phải đi ngủ"
    ],
    "e": "Minh đáp: “Hơn là cái chắc.” nghĩa là khẳng định chắc chắn đúng."
   },
   {
    "q": "Đọc bài <i>A lô, tớ đây</i>, em học được điều gì khi nói chuyện điện thoại?",
    "o": [
     "Nói vừa đủ nghe, rõ ràng và lịch sự",
     "Nói càng to càng tốt",
     "Nói thật nhỏ để không ai nghe",
     "Gọi điện thật lâu"
    ],
    "e": "Hai bạn nói quá to rồi lại quá nhỏ đều khó nghe; nói vừa đủ nghe là tốt nhất."
   }
  ],
  "tf": [
   [
    "Trong bài <i>A lô, tớ đây</i>, An và Minh lần đầu được gọi điện thoại cho nhau.",
    true,
    "Hai bạn lần đầu được bố mẹ cho phép gọi điện cho nhau."
   ],
   [
    "Trong bài <i>A lô, tớ đây</i>, ở cuộc gọi thứ hai, hai bạn nói rất to.",
    false,
    "Lần hai hai bạn nói rất nhỏ, rón rén, thì thào; lần một mới nói to."
   ],
   [
    "Trong bài <i>A lô, tớ đây</i>, hai bạn cười rúc rích suốt cuộc trò chuyện.",
    true,
    "Tuy mệt nhưng hai bạn rất vui và cười rúc rích."
   ]
  ],
  "viet": {
   "t": "Phân biệt r/d/gi",
   "rule": "Nhiều từ láy bắt đầu bằng <b>r</b> như: rón rén, rúc rích, rì rào. Cần nhớ cách viết từng từ để không nhầm với <b>d</b> và <b>gi</b>.",
   "qs": [
    {
     "q": "Từ nào viết đúng chính tả?",
     "o": [
      "rón rén",
      "dón dén",
      "gión gién",
      "rón dén"
     ],
     "e": "Từ trong bài là <b>rón rén</b>, viết bằng <b>r</b>."
    },
    {
     "q": "Điền <b>r</b> hay <b>d</b>: cười …úc …ích",
     "o": [
      "r – r (rúc rích)",
      "d – d (dúc dích)",
      "r – d (rúc dích)",
      "d – r (dúc rích)"
     ],
     "e": "Viết đúng là <b>cười rúc rích</b>."
    },
    {
     "q": "Chọn từ viết đúng chính tả:",
     "o": [
      "gật gù",
      "gật dù",
      "dật gù",
      "rật rù"
     ],
     "e": "Viết đúng là <b>gật gù</b>."
    },
    {
     "q": "Điền <b>gi</b> hay <b>d</b>: …ọng nói",
     "o": [
      "gi (giọng nói)",
      "d (dọng nói)",
      "r (rọng nói)",
      "gh (ghọng nói)"
     ],
     "e": "Viết đúng là <b>giọng nói</b>."
    }
   ]
  },
  "ltvc": {
   "t": "Từ ngữ chỉ thái độ lịch sự trong giao tiếp. Câu kể, câu hỏi",
   "rule": "Các từ chỉ thái độ lịch sự: thân thiện, tôn trọng, hòa nhã, lễ phép, cởi mở. Câu kể dùng để kể, tả, giới thiệu, cuối câu có dấu chấm. Câu hỏi dùng để hỏi, cuối câu có dấu chấm hỏi.",
   "qs": [
    {
     "q": "Từ nào chỉ thái độ lịch sự trong giao tiếp?",
     "o": [
      "lễ phép",
      "cáu kỉnh",
      "hỗn láo",
      "lạnh lùng"
     ],
     "e": "<b>Lễ phép</b> là thái độ lịch sự, kính trọng người khác."
    },
    {
     "q": "Từ nào <b>không</b> chỉ thái độ lịch sự trong giao tiếp?",
     "o": [
      "thô lỗ",
      "hòa nhã",
      "tôn trọng",
      "cởi mở"
     ],
     "e": "<b>Thô lỗ</b> là thái độ không lịch sự."
    },
    {
     "q": "Câu nào là câu hỏi?",
     "o": [
      "Ai là người đầu tiên phát minh ra điện thoại?",
      "An và Minh đang nói chuyện điện thoại với nhau.",
      "Tôi lắng nghe cô giáo giảng bài.",
      "Hai bạn nữ đang chơi nhảy dây."
     ],
     "e": "Câu dùng để hỏi, cuối câu có dấu chấm hỏi."
    },
    {
     "q": "Câu nào là câu kể?",
     "o": [
      "Tôi lắng nghe cô giáo giảng bài.",
      "Bạn có biết thùng rác đặt ở đâu không?",
      "Vì sao chúng ta cần giúp đỡ người khó khăn?",
      "Hai bạn nữ đang làm gì?"
     ],
     "e": "Câu kể lại một việc, cuối câu có dấu chấm."
    },
    {
     "q": "Chọn từ phù hợp điền vào chỗ trống: Các bạn học sinh nói chuyện rất … với thầy cô.",
     "o": [
      "lễ phép",
      "ồn ào",
      "cộc lốc",
      "xấc xược"
     ],
     "e": "Nói chuyện với thầy cô cần <b>lễ phép</b>."
    },
    {
     "q": "Cuối câu hỏi em đặt dấu câu gì?",
     "o": [
      "Dấu chấm hỏi",
      "Dấu chấm",
      "Dấu phẩy",
      "Dấu hai chấm"
     ],
     "e": "Câu hỏi kết thúc bằng dấu chấm hỏi."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 17,
  "title": "Đất nước là gì?",
  "kind": "bài thơ",
  "author": "",
  "story": "Bạn nhỏ tự hỏi: Đất nước là gì, có vẽ được trên trang giấy không, đo bằng núi hay bằng biển? Rồi bạn tự suy nghĩ để trả lời. Ở nhà, đất nước là mẹ cha. Ở trường, đất nước là tiếng Việt. Đất nước còn là con đường em bước, dòng sông em bơi, cánh chim trên trời. Cuối cùng, bạn nhận ra đất nước được làm nên từ những điều thật giản dị quanh ta.",
  "sum": [
   "Bài thơ là những câu hỏi và câu trả lời của bạn nhỏ về đất nước.",
   "Đất nước có ở nhà (mẹ cha), ở trường (tiếng Việt) và trong mọi cảnh vật quanh ta.",
   "Đất nước được làm nên từ những điều giản dị hằng ngày.",
   "Bài thơ giúp em thêm yêu quê hương, đất nước. Em cần học thuộc lòng bài thơ."
  ],
  "words": [
   [
    "Đất nước",
    "vùng đất, quê hương của một dân tộc, nơi ta sinh ra và lớn lên"
   ],
   [
    "Giản dị",
    "đơn giản, bình thường, gần gũi"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Đất nước là gì?</i> thuộc thể loại nào?",
    "o": [
     "Bài thơ",
     "Truyện cổ tích",
     "Lá thư",
     "Bản tin"
    ],
    "e": "Bài được viết thành các khổ thơ và cần học thuộc lòng."
   },
   {
    "q": "Ở hai khổ thơ đầu bài <i>Đất nước là gì?</i>, bạn nhỏ hỏi điều gì?",
    "o": [
     "Đất nước có vẽ được trên giấy không, đo bằng núi hay biển",
     "Đất nước có bao nhiêu người",
     "Thủ đô của đất nước ở đâu",
     "Lá cờ đất nước màu gì"
    ],
    "e": "Bạn nhỏ hỏi đất nước là gì, có vẽ được trên giấy không, đo bằng núi hay biển."
   },
   {
    "q": "Trong bài <i>Đất nước là gì?</i>, ở nhà, bạn nhỏ thấy đất nước là gì?",
    "o": [
     "Là mẹ cha",
     "Là tiếng Việt",
     "Là cánh chim trời",
     "Là ngọn núi cao"
    ],
    "e": "Đất nước có ở nhà: là mẹ cha."
   },
   {
    "q": "Trong bài <i>Đất nước là gì?</i>, ở trường học, đất nước là gì?",
    "o": [
     "Là tiếng Việt",
     "Là mẹ cha",
     "Là dòng sông",
     "Là bãi biển"
    ],
    "e": "Đất nước có ở trường học: là tiếng Việt."
   },
   {
    "q": "Trong bài <i>Đất nước là gì?</i>, cảnh vật nào quanh ta cũng là đất nước?",
    "o": [
     "Con đường con bước, dòng sông con bơi, cánh chim trời",
     "Những tòa nhà cao ở nước ngoài",
     "Chiếc ô tô đồ chơi",
     "Những vì sao xa"
    ],
    "e": "Đất nước là mọi cảnh vật quanh ta: con đường, dòng sông, cánh chim trời…"
   },
   {
    "q": "Hai câu cuối bài <i>Đất nước là gì?</i> cho thấy bạn nhỏ nhận ra điều gì?",
    "o": [
     "Đất nước được tạo nên từ những điều giản dị",
     "Đất nước rất xa lạ",
     "Không ai hiểu đất nước là gì",
     "Đất nước chỉ có ở trên bản đồ"
    ],
    "e": "Bạn nhỏ nhận ra đất nước được tạo nên từ những thứ giản đơn."
   },
   {
    "q": "Trong bài <i>Đất nước là gì?</i>, ai là người tự suy nghĩ để trả lời các câu hỏi?",
    "o": [
     "Bạn nhỏ",
     "Cô giáo",
     "Ông nội",
     "Mẹ của bạn nhỏ"
    ],
    "e": "Bạn nhỏ tự hỏi rồi tự suy nghĩ để trả lời."
   },
   {
    "q": "Bài <i>Đất nước là gì?</i> muốn nhắn nhủ em điều gì?",
    "o": [
     "Hãy yêu đất nước từ những điều gần gũi quanh mình",
     "Hãy học vẽ bản đồ thật giỏi",
     "Hãy đi du lịch nước ngoài",
     "Hãy đo chiều cao của núi"
    ],
    "e": "Đất nước là những điều giản dị quanh ta, ta cần yêu thương, trân trọng."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Đất nước là gì?</i>, bạn nhỏ thấy ở trường đất nước là tiếng Việt.",
    true,
    "Đất nước có ở trường học: là tiếng Việt."
   ],
   [
    "Trong bài <i>Đất nước là gì?</i>, bạn nhỏ cho rằng đất nước là thứ gì đó rất xa xôi.",
    false,
    "Bạn nhỏ nhận ra đất nước là những điều giản dị, gần gũi."
   ],
   [
    "Trong bài <i>Đất nước là gì?</i>, ở nhà đất nước là mẹ cha.",
    true,
    "Bài thơ nói đất nước có ở nhà, là mẹ cha."
   ]
  ],
  "viet": {
   "t": "Phân biệt ch/tr; ươc/ươt",
   "rule": "Chú ý phân biệt âm đầu <b>ch</b> và <b>tr</b>: chiều – triều, che chở – trở thành. Phân biệt vần <b>ươc</b> và <b>ươt</b>: ngược, trước, nước – vượt.",
   "qs": [
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: thủy …iều",
     "o": [
      "tr (thủy triều)",
      "ch (thủy chiều)",
      "gi (thủy giều)",
      "s (thủy siều)"
     ],
     "e": "Viết đúng là <b>thủy triều</b>; còn <b>nắng chiều</b> viết bằng ch."
    },
    {
     "q": "Bạn nhỏ viết đúng từ nào?",
     "o": [
      "che chở",
      "che trở",
      "tre chở",
      "tre trở"
     ],
     "e": "Viết đúng là <b>che chở</b>."
    },
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: …ở thành",
     "o": [
      "tr (trở thành)",
      "ch (chở thành)",
      "gi (giở thành)",
      "d (dở thành)"
     ],
     "e": "Viết đúng là <b>trở thành</b>; <b>chở hàng</b> mới viết ch."
    },
    {
     "q": "Chọn vần đúng: Đi ng… về xuôi",
     "o": [
      "ươc (ngược)",
      "ươt (ngượt)",
      "ước (ngước)",
      "iêc (ngiệc)"
     ],
     "e": "Viết đúng là <b>Đi ngược về xuôi</b>."
    },
    {
     "q": "Chọn vần đúng: V… núi băng rừng",
     "o": [
      "ươt (Vượt)",
      "ươc (Vược)",
      "ơt (Vợt)",
      "ưt (Vựt)"
     ],
     "e": "Viết đúng là <b>Vượt núi băng rừng</b>."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 18,
  "title": "Núi quê tôi",
  "kind": "bài văn miêu tả",
  "author": "",
  "story": "Mỗi lần về quê, tác giả lại được ngắm ngọn núi quen thuộc. Cuối thu sang đông, trên đỉnh núi có mây trắng bay như tấm khăn mỏng. Mùa hè, trong ánh chớp của cơn dông, cả ngọn núi hiện ra xanh mướt. Tác giả nghe tiếng nước chảy, ngửi thấy hương chè xanh và mùi khói bếp nhà ai. Bài văn cho thấy tình yêu tha thiết của tác giả với núi quê mình.",
  "sum": [
   "Bài văn tả vẻ đẹp của ngọn núi quê hương qua các mùa.",
   "Cuối thu sang đông: mây trắng bay như tấm khăn mỏng trên đỉnh núi.",
   "Mùa hè: trong ánh chớp cơn dông, ngọn núi hiện ra xanh mướt.",
   "Tác giả cảm nhận tiếng nước chảy, hương chè xanh, mùi khói bếp; bài có hình ảnh so sánh."
  ],
  "words": [
   [
    "Cơn dông",
    "cơn mưa to kèm sấm chớp và gió mạnh"
   ],
   [
    "Xanh mướt",
    "xanh tươi, mượt mà, trông rất đẹp"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Núi quê tôi</i> tả cảnh gì?",
    "o": [
     "Ngọn núi ở quê hương tác giả",
     "Một dòng sông lớn",
     "Một thành phố đông vui",
     "Bãi biển mùa hè"
    ],
    "e": "Bài văn tả cảnh ngọn núi quê hương tác giả."
   },
   {
    "q": "Trong bài <i>Núi quê tôi</i>, câu văn nào tả đỉnh núi vào cuối thu sang đông?",
    "o": [
     "Trên đỉnh núi có mây trắng bay như tấm khăn mỏng",
     "Cả ngọn núi hiện ra xanh mướt",
     "Đỉnh núi phủ đầy tuyết trắng",
     "Đỉnh núi đỏ rực hoa phượng"
    ],
    "e": "Về cuối thu sang đông, trên đỉnh núi có mây trắng bay như tấm khăn mỏng."
   },
   {
    "q": "Trong bài <i>Núi quê tôi</i>, vào mùa hè, ngọn núi hiện ra thế nào trong ánh chớp cơn dông?",
    "o": [
     "Xanh mướt",
     "Vàng óng",
     "Đỏ rực",
     "Trắng xóa"
    ],
    "e": "Về mùa hè, trong ánh chớp sáng lóa của cơn dông, cả ngọn núi hiện ra xanh mướt."
   },
   {
    "q": "Trong bài <i>Núi quê tôi</i>, mây trắng trên đỉnh núi được so sánh với gì?",
    "o": [
     "Tấm khăn mỏng",
     "Cục bông gòn",
     "Đàn cừu",
     "Chiếc thuyền"
    ],
    "e": "Mây trắng bay như tấm khăn mỏng."
   },
   {
    "q": "Trong bài <i>Núi quê tôi</i>, tác giả nghe thấy âm thanh nào của vùng núi quê mình?",
    "o": [
     "Tiếng nước chảy",
     "Tiếng còi ô tô",
     "Tiếng sóng biển",
     "Tiếng chuông nhà thờ"
    ],
    "e": "Tác giả cảm nhận được âm thanh của nước chảy."
   },
   {
    "q": "Trong bài <i>Núi quê tôi</i>, tác giả cảm nhận được những hương thơm nào?",
    "o": [
     "Hương chè xanh và khói bếp nhà ai",
     "Hương hoa hồng và hoa lan",
     "Mùi bánh mì nướng",
     "Mùi nước hoa"
    ],
    "e": "Tác giả cảm nhận hương thơm của chè xanh, của bếp ai tỏa khói."
   },
   {
    "q": "Câu “Mây trắng bay như tấm khăn mỏng” trong bài <i>Núi quê tôi</i> dùng biện pháp gì?",
    "o": [
     "So sánh",
     "Hỏi đáp",
     "Kể chuyện",
     "Liệt kê số liệu"
    ],
    "e": "Từ <b>như</b> nối hai sự vật được so sánh: mây trắng – tấm khăn mỏng."
   },
   {
    "q": "Bài <i>Núi quê tôi</i> thể hiện tình cảm gì của tác giả?",
    "o": [
     "Tình yêu tha thiết với quê hương",
     "Sự sợ hãi núi cao",
     "Mong muốn rời xa quê",
     "Sự chán nản"
    ],
    "e": "Tác giả yêu và gắn bó với núi quê mình."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Núi quê tôi</i>, mùa hè ngọn núi hiện ra xanh mướt trong ánh chớp cơn dông.",
    true,
    "Bài viết: trong ánh chớp sáng lóa của cơn dông, cả ngọn núi hiện ra xanh mướt."
   ],
   [
    "Trong bài <i>Núi quê tôi</i>, mây trắng trên đỉnh núi được so sánh với đàn cừu.",
    false,
    "Mây trắng được so sánh với tấm khăn mỏng."
   ],
   [
    "Trong bài <i>Núi quê tôi</i>, tác giả ngửi thấy hương chè xanh.",
    true,
    "Tác giả cảm nhận được hương thơm của chè xanh."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa V, X",
   "rule": "Viết hoa chữ cái đầu câu, đầu dòng thơ và tên riêng. Ví dụ: <b>Vạn Xuân</b>, <b>Trấn Vũ</b>, <b>Thọ Xương</b>.",
   "qs": [
    {
     "q": "Tên riêng nào viết đúng?",
     "o": [
      "Vạn Xuân",
      "vạn xuân",
      "Vạn xuân",
      "vạn Xuân"
     ],
     "e": "Tên riêng phải viết hoa chữ cái đầu mỗi tiếng: <b>Vạn Xuân</b>."
    },
    {
     "q": "Trong câu ca dao “Gió đưa cành trúc la đà / Tiếng chuông Trấn Vũ, canh gà Thọ Xương”, những tên riêng nào?",
     "o": [
      "Trấn Vũ, Thọ Xương",
      "Gió, Tiếng",
      "cành trúc, canh gà",
      "la đà, chuông"
     ],
     "e": "<b>Trấn Vũ</b>, <b>Thọ Xương</b> là tên riêng nên viết hoa."
    },
    {
     "q": "Chọn tên riêng viết đúng:",
     "o": [
      "Thọ Xương",
      "thọ Xương",
      "Thọ xương",
      "thọ xương"
     ],
     "e": "Viết hoa chữ cái đầu mỗi tiếng: <b>Thọ Xương</b>."
    },
    {
     "q": "Vì sao chữ <b>Gió</b> trong câu “Gió đưa cành trúc la đà” được viết hoa?",
     "o": [
      "Vì đứng đầu câu thơ",
      "Vì là tên một con người",
      "Vì là tên một tỉnh",
      "Vì là từ chỉ màu sắc"
     ],
     "e": "Chữ đầu câu, đầu dòng thơ phải viết hoa."
    }
   ]
  },
  "ltvc": {
   "t": "Từ có nghĩa giống nhau. Câu có hình ảnh so sánh",
   "rule": "Từ có nghĩa giống nhau là những từ cùng chỉ một ý, như: im lặng – yên tĩnh – tĩnh lặng. Câu so sánh thường có từ <b>như</b> để nối hai sự vật giống nhau.",
   "qs": [
    {
     "q": "Từ nào có nghĩa giống với “im lặng”?",
     "o": [
      "tĩnh lặng",
      "ồn ào",
      "náo nhiệt",
      "sôi động"
     ],
     "e": "<b>Im lặng</b>, <b>yên tĩnh</b>, <b>tĩnh lặng</b> có nghĩa giống nhau."
    },
    {
     "q": "Từ nào có nghĩa giống với “siêng năng”?",
     "o": [
      "chăm chỉ",
      "lười biếng",
      "vụng về",
      "nhút nhát"
     ],
     "e": "<b>Chăm chỉ</b> và <b>siêng năng</b> cùng chỉ người chịu khó làm việc."
    },
    {
     "q": "Từ nào có nghĩa giống với “vàng óng”, dùng để tả lúa chín?",
     "o": [
      "vàng ruộm",
      "xanh mướt",
      "đỏ thắm",
      "trắng tinh"
     ],
     "e": "<b>Vàng ruộm</b> cũng chỉ màu vàng đậm, đẹp của lúa chín."
    },
    {
     "q": "Từ nào có nghĩa giống với “cao vút, đứng thẳng” để tả ngọn núi?",
     "o": [
      "sừng sững",
      "lom khom",
      "bé nhỏ",
      "thấp lè tè"
     ],
     "e": "<b>Sừng sững</b> tả vật to lớn, đứng thẳng, vững chãi."
    },
    {
     "q": "Câu nào có hình ảnh so sánh?",
     "o": [
      "Dòng sông uốn lượn như một tấm khăn lụa.",
      "Dòng sông chảy qua làng em.",
      "Em ra sông tắm mát.",
      "Bố em chèo thuyền trên sông."
     ],
     "e": "Câu có từ <b>như</b> so sánh dòng sông với tấm khăn lụa."
    },
    {
     "q": "Từ nào <b>không</b> cùng nghĩa với các từ còn lại?",
     "o": [
      "huyên náo",
      "yên tĩnh",
      "im lặng",
      "tĩnh lặng"
     ],
     "e": "<b>Huyên náo</b> nghĩa là ồn ào, trái nghĩa với các từ kia."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 19,
  "title": "Sông Hương",
  "kind": "bài văn miêu tả",
  "author": "Theo Cửu Thọ",
  "story": "Sông Hương là dòng sông thơ mộng của xứ Huế. Người ta kể rằng xưa kia nước sông thoảng mùi hương dịu vì chảy qua cánh rừng mọc đầy cỏ thạch xương bồ. Sông như một bức tranh dài với nhiều sắc xanh khác nhau. Mùa hè, hoa phượng nở đỏ hai bên bờ làm dòng sông như dải lụa đào; đêm trăng, sông là đường trăng lung linh dát vàng. Sông Hương làm cho thành phố Huế trong lành và êm đềm.",
  "sum": [
   "Sông Hương có mùi hương dịu vì nguồn sông chảy qua rừng cỏ thạch xương bồ.",
   "Sông Hương là bức tranh dài, mỗi đoạn có vẻ đẹp riêng, bao trùm là màu xanh nhiều sắc độ.",
   "Mùa hè sông ửng hồng vì hoa phượng; đêm trăng sông lung linh dát vàng.",
   "Sông Hương là đặc ân thiên nhiên dành cho Huế: làm không khí trong lành, thành phố êm đềm."
  ],
  "words": [
   [
    "Thạch xương bồ",
    "một loại cỏ có mùi thơm"
   ],
   [
    "Đặc ân",
    "món quà, ơn huệ đặc biệt"
   ],
   [
    "Sắc độ",
    "mức đậm nhạt của màu sắc"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Sông Hương</i> viết về dòng sông của thành phố nào?",
    "o": [
     "Huế",
     "Hà Nội",
     "Đà Nẵng",
     "Cần Thơ"
    ],
    "e": "Người Huế dành những lời thơ đẹp nhất cho dòng sông quê hương."
   },
   {
    "q": "Theo bài <i>Sông Hương</i>, vì sao sông có tên là sông Hương?",
    "o": [
     "Vì nước sông thoảng mùi hương dịu từ rừng cỏ thạch xương bồ",
     "Vì hai bên bờ trồng nhiều hoa hồng",
     "Vì người dân đổ nước hoa xuống sông",
     "Vì sông chảy qua vườn hoa nhài"
    ],
    "e": "Nguồn sông chảy qua cánh rừng mọc đầy cỏ thạch xương bồ nên nước thoảng mùi hương."
   },
   {
    "q": "Trong bài <i>Sông Hương</i>, tác giả so sánh sông Hương với gì?",
    "o": [
     "Một bức tranh phong cảnh khổ dài",
     "Một con rồng lớn",
     "Một chiếc gương tròn",
     "Một con đường nhựa"
    ],
    "e": "Sông Hương là một bức tranh phong cảnh khổ dài."
   },
   {
    "q": "Trong bài <i>Sông Hương</i>, màu sắc nào bao trùm lên bức tranh sông Hương?",
    "o": [
     "Màu xanh với nhiều sắc độ",
     "Màu đỏ rực",
     "Màu vàng óng",
     "Màu trắng xóa"
    ],
    "e": "Bao trùm là màu xanh có nhiều sắc độ đậm nhạt khác nhau."
   },
   {
    "q": "Trong bài <i>Sông Hương</i>, vào mùa hè, sông Hương thay đổi thế nào?",
    "o": [
     "Thành dải lụa đào ửng hồng vì hoa phượng nở đỏ hai bờ",
     "Nước sông cạn khô",
     "Sông đóng băng trắng xóa",
     "Sông chuyển màu đen"
    ],
    "e": "Hoa phượng nở đỏ rực hai bên bờ, Hương Giang thay áo xanh thành dải lụa đào."
   },
   {
    "q": "Trong bài <i>Sông Hương</i>, những đêm trăng sáng, dòng sông trông như thế nào?",
    "o": [
     "Một đường trăng lung linh dát vàng",
     "Một dải lụa đào",
     "Một tấm thảm xanh",
     "Một màu đen tối"
    ],
    "e": "Những đêm trăng sáng, dòng sông là một đường trăng lung linh dát vàng."
   },
   {
    "q": "Theo bài <i>Sông Hương</i>, vì sao nói sông Hương là đặc ân của thiên nhiên dành cho Huế?",
    "o": [
     "Vì sông làm không khí trong lành, thành phố êm đềm",
     "Vì sông có rất nhiều cá",
     "Vì sông giúp tàu thuyền đi ra biển",
     "Vì sông rất dài và rộng"
    ],
    "e": "Sông làm không khí trong lành, làm tan tiếng ồn ào, tạo cho thành phố vẻ êm đềm."
   },
   {
    "q": "Trong bài <i>Sông Hương</i>, “Hương Giang” là tên gọi khác của gì?",
    "o": [
     "Sông Hương",
     "Thành phố Huế",
     "Cỏ thạch xương bồ",
     "Hoa phượng vĩ"
    ],
    "e": "Hương Giang chính là sông Hương."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Sông Hương</i>, nước sông thoảng mùi hương vì chảy qua rừng cỏ thạch xương bồ.",
    true,
    "Nguồn sông chảy qua cánh rừng mọc đầy cỏ thạch xương bồ."
   ],
   [
    "Trong bài <i>Sông Hương</i>, vào mùa hè sông Hương có màu vàng vì hoa cúc.",
    false,
    "Mùa hè sông ửng hồng vì hoa phượng nở đỏ rực hai bên bờ."
   ],
   [
    "Trong bài <i>Sông Hương</i>, sông giúp thành phố Huế trở nên êm đềm.",
    true,
    "Sông tạo cho thành phố một vẻ êm đềm."
   ]
  ],
  "viet": {
   "t": "Viết hoa tên riêng địa lí",
   "rule": "Tên riêng chỉ địa danh (tỉnh, thành phố, sông, núi) phải viết hoa chữ cái đầu của mỗi tiếng. Ví dụ: <b>Thanh Hóa</b>, <b>Kiên Giang</b>, <b>Hòn Gai</b>.",
   "qs": [
    {
     "q": "Tên riêng nào được viết hoa đúng?",
     "o": [
      "Thanh Hóa",
      "Thanh hóa",
      "thanh Hóa",
      "thanh hóa"
     ],
     "e": "Viết hoa chữ cái đầu mỗi tiếng: <b>Thanh Hóa</b>."
    },
    {
     "q": "Cách viết tên riêng nào đúng?",
     "o": [
      "Kiên Giang",
      "Kiên giang",
      "kiên Giang",
      "kiên giang"
     ],
     "e": "Viết đúng là <b>Kiên Giang</b>."
    },
    {
     "q": "Giải câu đố: “Tỉnh nào đất tổ Hùng Vương / Bốn mùa bóng cọ rợp đường tuổi thơ?”",
     "o": [
      "Phú Thọ",
      "Nghệ An",
      "Khánh Hòa",
      "Quảng Ninh"
     ],
     "e": "Đất tổ Hùng Vương là tỉnh <b>Phú Thọ</b>."
    },
    {
     "q": "Giải câu đố: “Tỉnh nào có vịnh Cam Ranh / Nha Trang biển đẹp nổi danh xa gần?”",
     "o": [
      "Khánh Hòa",
      "Phú Thọ",
      "Nghệ An",
      "Thanh Hóa"
     ],
     "e": "Vịnh Cam Ranh và Nha Trang thuộc tỉnh <b>Khánh Hòa</b>."
    },
    {
     "q": "Từ nào viết đúng chính tả (trong bài Chợ Hòn Gai)?",
     "o": [
      "dẹt",
      "rẹt",
      "giẹt",
      "dẹc"
     ],
     "e": "Cá chim mình <b>dẹt</b>, viết bằng d."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 20,
  "title": "Tiếng nước mình",
  "kind": "bài thơ",
  "author": "",
  "story": "Bài thơ nói về các dấu thanh của tiếng Việt. Dấu sắc có trong tiếng “bố”, gợi hình ảnh cao như mây đỉnh núi, bát ngát như trùng khơi. Dấu nặng có trong tiếng “mẹ”, ngọt ngào như dòng sữa. Dấu huyền gắn với tiếng “làng”, dấu hỏi gắn với tiếng “cỏ”. Cuối bài là tiếng “em”, một tiếng không có dấu.",
  "sum": [
   "Bài thơ ca ngợi sự phong phú, đẹp đẽ của tiếng nước mình (tiếng Việt).",
   "Tiếng Việt có các dấu thanh: sắc, nặng, huyền, hỏi, ngã.",
   "Dấu sắc – bố (cao như mây đỉnh núi), dấu nặng – mẹ (ngọt ngào như dòng sữa), dấu huyền – làng, dấu hỏi – cỏ.",
   "Tiếng “em” ở cuối bài không có dấu thanh."
  ],
  "words": [
   [
    "Trùng khơi",
    "biển khơi rộng lớn, xa tít"
   ],
   [
    "Bát ngát",
    "rộng lớn đến mức nhìn không thấy hết"
   ]
  ],
  "doc": [
   {
    "q": "Bài thơ <i>Tiếng nước mình</i> nói về điều gì?",
    "o": [
     "Các dấu thanh của tiếng Việt",
     "Các loài chim",
     "Cảnh biển quê hương",
     "Cách làm đồ chơi"
    ],
    "e": "Bài thơ nói về sự phong phú của tiếng nước mình qua các dấu thanh."
   },
   {
    "q": "Trong bài <i>Tiếng nước mình</i>, dấu sắc được nhắc đến qua tiếng nào?",
    "o": [
     "bố",
     "mẹ",
     "làng",
     "cỏ"
    ],
    "e": "Dấu sắc gắn với tiếng <b>bố</b>."
   },
   {
    "q": "Trong bài <i>Tiếng nước mình</i>, dấu nặng được nhắc đến qua tiếng nào?",
    "o": [
     "mẹ",
     "bố",
     "em",
     "làng"
    ],
    "e": "Dấu nặng gắn với tiếng <b>mẹ</b>."
   },
   {
    "q": "Trong bài <i>Tiếng nước mình</i>, tiếng “mẹ” gợi hình ảnh so sánh nào?",
    "o": [
     "Ngọt ngào như dòng sữa",
     "Cao như mây đỉnh núi",
     "Bát ngát như trùng khơi",
     "Sáng như ánh trăng"
    ],
    "e": "Tiếng mẹ gợi hình ảnh: ngọt ngào như dòng sữa."
   },
   {
    "q": "Trong bài <i>Tiếng nước mình</i>, tiếng “bố” gợi hình ảnh so sánh nào?",
    "o": [
     "Cao như mây đỉnh núi, bát ngát như trùng khơi",
     "Ngọt ngào như dòng sữa",
     "Mềm mại như tơ",
     "Xanh như lá chuối"
    ],
    "e": "Tiếng bố gợi hình ảnh: cao như mây đỉnh núi, bát ngát như trùng khơi."
   },
   {
    "q": "Trong bài <i>Tiếng nước mình</i>, dấu huyền gắn với tiếng nào?",
    "o": [
     "làng",
     "cỏ",
     "bố",
     "mẹ"
    ],
    "e": "Dấu huyền gắn với tiếng <b>làng</b>, gợi nhớ quê hương, bến nước, sân đình."
   },
   {
    "q": "Trong bài <i>Tiếng nước mình</i>, dấu hỏi gắn với tiếng nào?",
    "o": [
     "cỏ",
     "làng",
     "mẹ",
     "em"
    ],
    "e": "Dấu hỏi gắn với tiếng <b>cỏ</b>, gợi nhớ trò chơi tuổi thơ."
   },
   {
    "q": "Hai câu thơ cuối bài <i>Tiếng nước mình</i> nhắc đến tiếng nào? Tiếng đó có gì đặc biệt?",
    "o": [
     "Tiếng “em”, không có dấu thanh",
     "Tiếng “bố”, có dấu sắc",
     "Tiếng “cỏ”, có dấu hỏi",
     "Tiếng “mẹ”, có dấu nặng"
    ],
    "e": "Tiếng <b>em</b> không có dấu, khác với các tiếng khác trong bài."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Tiếng nước mình</i>, dấu nặng gắn với tiếng “mẹ”.",
    true,
    "Dấu nặng – mẹ, ngọt ngào như dòng sữa."
   ],
   [
    "Trong bài <i>Tiếng nước mình</i>, tiếng “em” ở cuối bài có dấu huyền.",
    false,
    "Tiếng em không có dấu thanh."
   ],
   [
    "Trong bài <i>Tiếng nước mình</i>, dấu huyền gắn với tiếng “làng”.",
    true,
    "Dấu huyền gắn với tiếng làng, gợi nhớ quê hương."
   ]
  ],
  "viet": {
   "t": "Dấu thanh trong tiếng Việt",
   "rule": "Tiếng Việt có 6 thanh: thanh ngang (không dấu), sắc, huyền, hỏi, ngã, nặng. Đặt dấu thanh đúng giúp viết đúng nghĩa của từ.",
   "qs": [
    {
     "q": "Tiếng nào mang dấu ngã?",
     "o": [
      "sữa",
      "sửa",
      "sứa",
      "sựa"
     ],
     "e": "<b>sữa</b> có dấu ngã."
    },
    {
     "q": "Tiếng nào <b>không</b> có dấu thanh?",
     "o": [
      "em",
      "mẹ",
      "bố",
      "làng"
     ],
     "e": "Tiếng <b>em</b> là thanh ngang, không có dấu."
    },
    {
     "q": "Từ nào viết đúng dấu thanh?",
     "o": [
      "ngọt ngào",
      "ngọt ngao",
      "ngot ngào",
      "ngót ngào"
     ],
     "e": "Viết đúng là <b>ngọt ngào</b>."
    },
    {
     "q": "Tiếng nào mang dấu hỏi?",
     "o": [
      "cỏ",
      "có",
      "cọ",
      "cò"
     ],
     "e": "<b>cỏ</b> có dấu hỏi; có (sắc), cọ (nặng), cò (huyền)."
    }
   ]
  },
  "ltvc": {
   "t": "Từ ngữ về đất nước. Câu cảm, câu khiến",
   "rule": "Câu cảm dùng để bộc lộ cảm xúc, thường có từ <i>quá, làm sao, thật</i>, cuối câu có dấu chấm than. Câu khiến dùng để yêu cầu, đề nghị, thường có từ <i>hãy, đừng, nhé</i>, cuối câu có dấu chấm than.",
   "qs": [
    {
     "q": "Thủ đô của nước Việt Nam là thành phố nào?",
     "o": [
      "Hà Nội",
      "Huế",
      "Đà Nẵng",
      "Hải Phòng"
     ],
     "e": "Thủ đô Việt Nam là <b>Hà Nội</b>."
    },
    {
     "q": "Quốc ca của Việt Nam là bài hát nào?",
     "o": [
      "Tiến quân ca",
      "Quê hương",
      "Lý cây đa",
      "Bắc kim thang"
     ],
     "e": "Quốc ca Việt Nam là bài <b>Tiến quân ca</b>."
    },
    {
     "q": "Câu nào là câu cảm?",
     "o": [
      "Vịnh Hạ Long trông thật kì vĩ làm sao!",
      "Đừng vứt rác xuống bãi biển nhé!",
      "Vịnh Hạ Long ở tỉnh Quảng Ninh.",
      "Bạn đã đến vịnh Hạ Long chưa?"
     ],
     "e": "Câu bộc lộ cảm xúc, có <i>làm sao</i> và dấu chấm than."
    },
    {
     "q": "Câu nào là câu khiến?",
     "o": [
      "Đừng vứt rác xuống bãi biển nhé!",
      "Biển xanh đẹp quá!",
      "Bãi biển có nhiều cát trắng.",
      "Biển có sâu không?"
     ],
     "e": "Câu đưa ra yêu cầu, có từ <i>đừng</i>, <i>nhé</i>."
    },
    {
     "q": "Nghệ thuật truyền thống nào của Việt Nam?",
     "o": [
      "Hát chèo",
      "Nhạc rốc",
      "Múa ba lê",
      "Kịch ô-pê-ra"
     ],
     "e": "<b>Hát chèo</b> là nghệ thuật truyền thống của Việt Nam."
    },
    {
     "q": "Cuối câu cảm và câu khiến thường dùng dấu câu nào?",
     "o": [
      "Dấu chấm than",
      "Dấu chấm hỏi",
      "Dấu phẩy",
      "Dấu ngoặc kép"
     ],
     "e": "Câu cảm và câu khiến thường kết thúc bằng dấu chấm than."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 21,
  "title": "Nhà rông",
  "kind": "văn bản thông tin",
  "author": "Theo Ay Dun và Lê Tấn",
  "story": "Ở Tây Nguyên, nhà rông có đôi mái dựng đứng, vươn cao như lưỡi rìu lật ngược. Nhà rông là nơi cả dân làng thờ cúng, hội họp, tiếp khách và vui chơi. Bên trong nhà trống rỗng, không có cột, có nhiều bếp lửa và chỗ để chiêng trống, nông cụ. Đêm đêm, các cụ già kể chuyện cho con cháu nghe bên bếp lửa. Người Tây Nguyên ai cũng yêu nhà rông, ngôi nhà chung do mọi người cùng góp sức dựng nên.",
  "sum": [
   "Nhà rông là ngôi nhà chung đặc trưng của buôn làng Tây Nguyên.",
   "Mái nhà dựng đứng, vươn cao như lưỡi rìu lật ngược; làng nào mái càng cao thì càng đông vui, no ấm.",
   "Bên trong không có cột, có nhiều bếp lửa, chỗ để chiêng trống, nông cụ; là nơi sinh hoạt chung của dân làng.",
   "Nhà rông thân thương với tuổi trẻ Tây Nguyên như cái tổ chim êm ấm."
  ],
  "words": [
   [
    "Buôn làng",
    "làng của đồng bào dân tộc ở Tây Nguyên"
   ],
   [
    "Nông cụ",
    "dụng cụ làm ruộng, làm nương như cuốc, xẻng"
   ],
   [
    "Chiêng trống",
    "nhạc cụ bằng đồng và trống dùng trong lễ hội"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Nhà rông</i> giới thiệu kiểu nhà của vùng nào?",
    "o": [
     "Tây Nguyên",
     "Đồng bằng Bắc Bộ",
     "Nam Bộ",
     "Hà Nội"
    ],
    "e": "Bài viết về ngôi nhà rông ở các buôn làng Tây Nguyên."
   },
   {
    "q": "Trong bài <i>Nhà rông</i>, đặc điểm nổi bật về hình dạng của nhà rông là gì?",
    "o": [
     "Đôi mái dựng đứng, vươn cao như lưỡi rìu lật ngược",
     "Mái tròn như cái nón",
     "Nhà thấp, mái bằng",
     "Nhà có nhiều tầng"
    ],
    "e": "Nhà rông có đôi mái dựng đứng, vươn cao lên trời như một cái lưỡi rìu lật ngược."
   },
   {
    "q": "Theo bài <i>Nhà rông</i>, buôn làng có mái nhà rông càng cao, càng to thì sao?",
    "o": [
     "Dân đông, làm ăn được mùa, cuộc sống no ấm",
     "Buôn làng nghèo khó",
     "Buôn làng có ít người",
     "Buôn làng hay bị lũ lụt"
    ],
    "e": "Mái nhà rông càng cao, nhà càng to thì dân đông, làm ăn được mùa, no ấm."
   },
   {
    "q": "Theo bài <i>Nhà rông</i>, nhà rông là nơi diễn ra hoạt động nào của dân làng?",
    "o": [
     "Thờ cúng, hội họp, tiếp khách, vui chơi chung",
     "Chỉ để ngủ của một gia đình",
     "Chỉ để cất lúa",
     "Chỉ để nuôi voi"
    ],
    "e": "Nhà rông là nơi thờ cúng chung, hội họp chung, tiếp khách chung, vui chơi chung."
   },
   {
    "q": "Trong bài <i>Nhà rông</i>, kiến trúc bên trong nhà rông có gì đặc biệt?",
    "o": [
     "Trống rỗng, không vướng một cây cột nào",
     "Có rất nhiều cột to",
     "Chia thành nhiều phòng nhỏ",
     "Có bể bơi ở giữa"
    ],
    "e": "Nhà trống rỗng, chẳng vướng víu một cây cột nào, có nhiều bếp lửa."
   },
   {
    "q": "Trong bài <i>Nhà rông</i>, đêm đêm bên bếp lửa, các cụ già làm gì?",
    "o": [
     "Kể cho con cháu nghe kỉ niệm vui buồn của nhà rông",
     "Dạy con cháu múa hát",
     "Nấu cơm cho cả làng",
     "Đánh chiêng thật to"
    ],
    "e": "Các cụ già kể cho con cháu nghe biết bao kỉ niệm vui buồn nhà rông đã chứng kiến."
   },
   {
    "q": "Trong bài <i>Nhà rông</i>, nhà rông đối với tuổi trẻ Tây Nguyên thân thương như gì?",
    "o": [
     "Cái tổ chim êm ấm",
     "Chiếc thuyền nhỏ",
     "Cánh đồng lúa",
     "Ngọn núi cao"
    ],
    "e": "Nhà rông thân thương như cái tổ chim êm ấm."
   },
   {
    "q": "Theo bài <i>Nhà rông</i>, vì sao người Tây Nguyên nào cũng yêu thích nhà rông?",
    "o": [
     "Vì đó là ngôi nhà chung có sự góp sức xây dựng của mọi người",
     "Vì nhà rông rất đắt tiền",
     "Vì nhà rông ở gần thành phố",
     "Vì nhà rông có điều hòa mát"
    ],
    "e": "Nhà rông là ngôi nhà chung có sự góp sức xây dựng của tất cả mọi người."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Nhà rông</i>, bên trong nhà rông không có cây cột nào.",
    true,
    "Nhà trống rỗng, chẳng vướng víu một cây cột nào."
   ],
   [
    "Trong bài <i>Nhà rông</i>, nhà rông là nhà riêng của trưởng làng.",
    false,
    "Nhà rông là ngôi nhà chung của tất cả dân làng."
   ],
   [
    "Trong bài <i>Nhà rông</i>, trong nhà rông có nơi để chiêng trống, nông cụ.",
    true,
    "Bài viết: có nơi dành để chiêng trống, nông cụ."
   ]
  ],
  "viet": {
   "t": "Phân biệt sơ/xơ",
   "rule": "<b>sơ</b> thường mang nghĩa sơ qua, đơn giản: sơ lược, sơ sài, sơ đồ. <b>xơ</b> chỉ sợi, thớ hoặc tình trạng khô cứng, tàn tạ: xơ dừa, xơ mướp, xơ xác, xơ cứng.",
   "qs": [
    {
     "q": "Điền <b>sơ</b> hay <b>xơ</b>: … dừa",
     "o": [
      "xơ (xơ dừa)",
      "sơ (sơ dừa)",
      "xờ (xờ dừa)",
      "sờ (sờ dừa)"
     ],
     "e": "Sợi của quả dừa là <b>xơ dừa</b>."
    },
    {
     "q": "Điền <b>sơ</b> hay <b>xơ</b>: … đồ",
     "o": [
      "sơ (sơ đồ)",
      "xơ (xơ đồ)",
      "sờ (sờ đồ)",
      "xớ (xớ đồ)"
     ],
     "e": "Hình vẽ đơn giản là <b>sơ đồ</b>."
    },
    {
     "q": "Từ ngữ nào dưới đây viết đúng?",
     "o": [
      "xơ xác",
      "sơ sác",
      "xơ sác",
      "sơ xác"
     ],
     "e": "Viết đúng là <b>xơ xác</b>."
    },
    {
     "q": "Đâu là cách viết đúng?",
     "o": [
      "sơ lược",
      "xơ lược",
      "sơ lượt",
      "xơ lượt"
     ],
     "e": "Viết đúng là <b>sơ lược</b>."
    },
    {
     "q": "Em viết tên riêng nào cho đúng?",
     "o": [
      "Tây Nguyên",
      "tây nguyên",
      "Tây nguyên",
      "tây Nguyên"
     ],
     "e": "Tên vùng đất viết hoa chữ đầu mỗi tiếng: <b>Tây Nguyên</b>."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 22,
  "title": "Sự tích ông Đùng, bà Đùng",
  "kind": "truyện cổ",
  "author": "Theo Truyện cổ dân tộc Mường",
  "story": "Ngày xưa, ở xứ Mường Bi có đôi vợ chồng khổng lồ, cao hơn năm lần đỉnh núi cao nhất, gọi là ông Đùng, bà Đùng. Thấy đất đai lồi lõm, cây mọc chằng chịt, nước ngập khắp nơi, ông bà liền nhổ cây, san đất làm cánh đồng cho dân ở và cày cấy. Ông bà còn đào một con đường dẫn nước, ngày đêm làm việc, tạo thành sông Đà. Vì làm cả ban đêm, không nhìn rõ, nên sông Đà ngoằn ngoèo, có nhiều thác ghềnh.",
  "sum": [
   "Ông Đùng, bà Đùng là đôi vợ chồng khổng lồ, cao hơn năm lần đỉnh núi cao nhất.",
   "Ông bà nhổ cây, san đất làm cánh đồng, đào đường dẫn nước thành sông Đà.",
   "Ông bà Đùng cần cù, chăm chỉ, tốt bụng, luôn giúp đỡ dân làng.",
   "Truyện giải thích vì sao sông Đà ngoằn ngoèo, có “trăm bảy mươi thác, trăm ba mươi ghềnh”."
  ],
  "words": [
   [
    "Khổng lồ",
    "to lớn khác thường"
   ],
   [
    "San đất",
    "làm cho đất bằng phẳng"
   ],
   [
    "Thác ghềnh",
    "chỗ dòng sông có đá chắn, nước chảy xiết, đổ mạnh"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Sự tích ông Đùng, bà Đùng</i>, ông Đùng, bà Đùng có ngoại hình khác thường thế nào?",
    "o": [
     "Cao hơn năm lần đỉnh núi cao nhất",
     "Nhỏ bé như hạt đậu",
     "Có ba đầu sáu tay",
     "Có đôi cánh như chim"
    ],
    "e": "Họ đứng cao hơn năm lần đỉnh núi cao nhất."
   },
   {
    "q": "Trong bài <i>Sự tích ông Đùng, bà Đùng</i>, ông Đùng, bà Đùng xuất hiện ở đâu?",
    "o": [
     "Xứ Mường Bi",
     "Kinh thành Thăng Long",
     "Vùng biển Nam Bộ",
     "Thành phố Huế"
    ],
    "e": "Ngày xưa, ở xứ Mường Bi xuất hiện đôi vợ chồng cao lớn khác thường."
   },
   {
    "q": "Trong bài <i>Sự tích ông Đùng, bà Đùng</i>, tên gọi “ông Đùng, bà Đùng” có nghĩa là gì?",
    "o": [
     "Ông bà khổng lồ",
     "Ông bà già",
     "Ông bà tiên",
     "Ông bà nhà giàu"
    ],
    "e": "Người Mường gọi họ là ông Đùng, bà Đùng, nghĩa là ông bà khổng lồ."
   },
   {
    "q": "Trong bài <i>Sự tích ông Đùng, bà Đùng</i>, khi thấy đất hoang, nước ngập, ông bà Đùng đã làm gì?",
    "o": [
     "Nhổ cây, san đất làm cánh đồng bằng phẳng",
     "Bỏ đi nơi khác",
     "Xây một tòa lâu đài",
     "Trồng thêm nhiều cây rừng"
    ],
    "e": "Ông bà nhổ cây, san đất, làm thành cánh đồng bằng phẳng cho dân ở và cày cấy."
   },
   {
    "q": "Trong bài <i>Sự tích ông Đùng, bà Đùng</i>, con đường dẫn nước ông bà Đùng đào đã trở thành gì?",
    "o": [
     "Sông Đà",
     "Sông Hồng",
     "Sông Hương",
     "Hồ Gươm"
    ],
    "e": "Nước chảy theo con đường ông bà đào, đó chính là sông Đà ngày nay."
   },
   {
    "q": "Theo bài <i>Sự tích ông Đùng, bà Đùng</i>, vì sao sông Đà ngoằn ngoèo, nhiều thác ghềnh?",
    "o": [
     "Vì ông bà vét đất ban đêm, không nhìn rõ",
     "Vì ông bà cố ý làm vậy cho đẹp",
     "Vì có con rồng phá phách",
     "Vì dân làng đào sai"
    ],
    "e": "Do vét đất ban đêm, không nhìn rõ, dòng sông không thẳng, chỗ chưa vét thành thác ghềnh."
   },
   {
    "q": "Trong bài <i>Sự tích ông Đùng, bà Đùng</i>, khi đào sông, ông Đùng và bà Đùng chia việc thế nào?",
    "o": [
     "Ông bới đất đằng trước, bà vét đất đằng sau",
     "Bà đào, ông ngồi nghỉ",
     "Cả hai cùng ngủ",
     "Ông chỉ huy, dân làng đào"
    ],
    "e": "Ông Đùng lom khom bới đất đằng trước, bà Đùng hì hục vét đất đằng sau."
   },
   {
    "q": "Theo em, ông Đùng, bà Đùng trong bài <i>Sự tích ông Đùng, bà Đùng</i> có phẩm chất gì?",
    "o": [
     "Cần cù, chăm chỉ, tốt bụng",
     "Lười biếng, ích kỉ",
     "Kiêu căng, hống hách",
     "Nhút nhát, sợ việc"
    ],
    "e": "Ông bà làm việc ngày đêm để giúp dân: cần cù, chăm chỉ, tốt bụng."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Sự tích ông Đùng, bà Đùng</i>, ông bà Đùng làm việc suốt ngày đêm.",
    true,
    "Họ làm việc suốt ngày đêm, vừa làm vừa trò chuyện vui vẻ."
   ],
   [
    "Trong bài <i>Sự tích ông Đùng, bà Đùng</i>, sông Đà thẳng tắp vì ông bà đào rất cẩn thận.",
    false,
    "Sông Đà ngoằn ngoèo vì ông bà vét đất ban đêm, không nhìn rõ."
   ],
   [
    "Trong bài <i>Sự tích ông Đùng, bà Đùng</i>, câu chuyện giải thích nguồn gốc sông Đà.",
    true,
    "Con đường ông bà đào chính là sông Đà ngày nay."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa N, Y",
   "rule": "Tên riêng địa lí Việt Nam viết hoa chữ cái đầu mỗi tiếng. Ví dụ: <b>Nam Yết</b>, <b>Trường Sa</b>, <b>Việt Nam</b>.",
   "qs": [
    {
     "q": "Tên địa danh nào viết đúng?",
     "o": [
      "Nam Yết",
      "Nam yết",
      "nam Yết",
      "nam yết"
     ],
     "e": "Viết hoa chữ đầu mỗi tiếng: <b>Nam Yết</b>."
    },
    {
     "q": "Câu nào viết đúng?",
     "o": [
      "Đảo Nam Yết thuộc quần đảo Trường Sa của Việt Nam.",
      "Đảo nam yết thuộc quần đảo trường sa của Việt Nam.",
      "đảo Nam Yết thuộc quần đảo Trường sa của việt nam.",
      "Đảo Nam Yết thuộc quần đảo trường Sa của Việt nam."
     ],
     "e": "Viết hoa chữ đầu câu và các tên riêng Nam Yết, Trường Sa, Việt Nam."
    },
    {
     "q": "Đâu là tên riêng viết đúng quy tắc?",
     "o": [
      "Trường Sa",
      "Trường sa",
      "trường Sa",
      "trường sa"
     ],
     "e": "Viết đúng là <b>Trường Sa</b>."
    }
   ]
  },
  "ltvc": {
   "t": "Dấu ngoặc kép, dấu gạch ngang",
   "rule": "Dấu ngoặc kép dùng để đánh dấu lời nói của nhân vật hoặc phần trích dẫn lời người khác. Dấu gạch ngang đặt ở đầu dòng để đánh dấu lời nói của nhân vật trong đối thoại.",
   "qs": [
    {
     "q": "Trong câu: Sông Đà có tới “trăm bảy mươi thác, trăm ba mươi ghềnh”, dấu ngoặc kép dùng để làm gì?",
     "o": [
      "Đánh dấu phần trích dẫn",
      "Kết thúc câu hỏi",
      "Ngăn cách các từ cùng loại",
      "Bộc lộ cảm xúc"
     ],
     "e": "Dấu ngoặc kép đánh dấu phần được trích dẫn."
    },
    {
     "q": "Trần Bình Trọng khảng khái trả lời: … Ta thân làm ma nước Nam chứ không thèm làm vương đất Bắc …. Cần dùng dấu câu nào?",
     "o": [
      "Dấu ngoặc kép",
      "Dấu chấm hỏi",
      "Dấu chấm phẩy",
      "Dấu ba chấm"
     ],
     "e": "Lời nói của Trần Bình Trọng được đặt trong dấu ngoặc kép."
    },
    {
     "q": "Khi viết lời đối thoại xuống dòng, đầu lời nói của nhân vật em đặt dấu gì?",
     "o": [
      "Dấu gạch ngang",
      "Dấu chấm",
      "Dấu phẩy",
      "Dấu chấm than"
     ],
     "e": "Dấu gạch ngang đánh dấu chỗ bắt đầu lời nói của nhân vật."
    },
    {
     "q": "Câu nào dùng dấu ngoặc kép đúng?",
     "o": [
      "Mẹ dặn: “Con nhớ mặc áo ấm nhé!”",
      "Mẹ dặn “con”: nhớ mặc áo ấm nhé!",
      "“Mẹ dặn”: con nhớ mặc áo ấm nhé!",
      "Mẹ “dặn con nhớ” mặc áo ấm nhé!"
     ],
     "e": "Lời nói của mẹ được đặt trọn trong dấu ngoặc kép."
    },
    {
     "q": "Gặp vua, Quốc Toản quỳ xuống tâu: … Cho giặc mượn đường là mất nước. Lời của Quốc Toản xuống dòng nên bắt đầu bằng dấu gì?",
     "o": [
      "Dấu gạch ngang",
      "Dấu chấm hỏi",
      "Dấu ngoặc đơn",
      "Dấu chấm"
     ],
     "e": "Lời nhân vật xuống dòng bắt đầu bằng dấu gạch ngang."
    },
    {
     "q": "Dấu ngoặc kép thường đi theo cặp gồm mấy dấu?",
     "o": [
      "Hai dấu: mở và đóng",
      "Một dấu",
      "Ba dấu",
      "Bốn dấu"
     ],
     "e": "Dấu ngoặc kép gồm dấu mở và dấu đóng."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 23,
  "title": "Hai Bà Trưng",
  "kind": "truyện lịch sử",
  "author": "",
  "story": "Ngày xưa, giặc ngoại xâm chém giết dân lành, cướp ruộng nương, bắt dân lên rừng săn thú lạ, xuống biển mò ngọc trai. Ở huyện Mê Linh có hai chị em Trưng Trắc, Trưng Nhị giỏi võ nghệ, nuôi chí giành lại non sông. Khi chồng bà Trưng Trắc là Thi Sách bị Tô Định giết, Hai Bà phất cờ khởi nghĩa, kéo quân về thành Luy Lâu. Đoàn quân cưỡi voi, tiếng trống đồng vang dội, đánh tan quân giặc. Tô Định ôm đầu chạy về nước, đất nước sạch bóng quân thù.",
  "sum": [
   "Hai Bà Trưng (Trưng Trắc, Trưng Nhị) quê ở Mê Linh, giỏi võ nghệ, nuôi chí giành lại non sông.",
   "Giặc ngoại xâm rất tàn ác; chồng bà Trưng Trắc là Thi Sách bị Tô Định giết hại.",
   "Hai Bà phất cờ khởi nghĩa, cưỡi voi ra trận, đánh đuổi Tô Định, đất nước sạch bóng quân thù.",
   "Hai Bà Trưng là những nữ anh hùng đầu tiên được lưu danh trong lịch sử nước nhà."
  ],
  "words": [
   [
    "Khởi nghĩa",
    "nổi dậy đánh đuổi kẻ thù, giành lại đất nước"
   ],
   [
    "Bành voi",
    "chỗ ngồi đặt trên lưng voi"
   ],
   [
    "Thuồng luồng",
    "con vật dữ dưới nước trong truyện xưa, hay hại người"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Hai Bà Trưng</i>, Hai Bà Trưng quê ở đâu?",
    "o": [
     "Huyện Mê Linh",
     "Thành Luy Lâu",
     "Xứ Mường Bi",
     "Thành phố Huế"
    ],
    "e": "Quê quán của Hai Bà Trưng là huyện Mê Linh."
   },
   {
    "q": "Trong bài <i>Hai Bà Trưng</i>, chi tiết nào cho thấy tội ác của giặc ngoại xâm?",
    "o": [
     "Chém giết dân lành, cướp ruộng nương, bắt dân mò ngọc trai",
     "Giúp dân cày cấy",
     "Xây trường học cho dân",
     "Tặng quà cho dân làng"
    ],
    "e": "Giặc chém giết dân lành, cướp ruộng nương, bắt dân lên rừng săn thú lạ, xuống biển mò ngọc trai."
   },
   {
    "q": "Trong bài <i>Hai Bà Trưng</i>, Hai Bà Trưng có tài năng gì?",
    "o": [
     "Giỏi võ nghệ",
     "Giỏi vẽ tranh",
     "Giỏi đánh đàn",
     "Giỏi buôn bán"
    ],
    "e": "Hai chị em đều giỏi võ nghệ."
   },
   {
    "q": "Trong bài <i>Hai Bà Trưng</i>, chí hướng của Hai Bà Trưng là gì?",
    "o": [
     "Nuôi chí giành lại non sông",
     "Trở thành người giàu có",
     "Đi du lịch khắp nơi",
     "Sống yên ổn một mình"
    ],
    "e": "Hai Bà đều nuôi chí giành lại non sông."
   },
   {
    "q": "Trong bài <i>Hai Bà Trưng</i>, việc gì khiến Hai Bà Trưng phất cờ khởi nghĩa ngay?",
    "o": [
     "Thi Sách, chồng bà Trưng Trắc, bị Tô Định giết",
     "Giặc xin hòa",
     "Nhà vua ra lệnh",
     "Dân làng mời đi hội"
    ],
    "e": "Nhận tin Thi Sách bị Tô Định giết, Hai Bà kéo quân về thành Luy Lâu hỏi tội kẻ thù."
   },
   {
    "q": "Trong bài <i>Hai Bà Trưng</i>, Hai Bà Trưng ra trận bằng cách nào?",
    "o": [
     "Bước lên bành voi",
     "Cưỡi ngựa trắng",
     "Đi thuyền rồng",
     "Đi bộ một mình"
    ],
    "e": "Hai Bà Trưng bước lên bành voi, đoàn quân rùng rùng lên đường."
   },
   {
    "q": "Trong bài <i>Hai Bà Trưng</i>, âm thanh nào dội lên theo suốt đường hành quân?",
    "o": [
     "Tiếng trống đồng",
     "Tiếng còi tàu",
     "Tiếng chuông chùa",
     "Tiếng sáo diều"
    ],
    "e": "Tiếng trống đồng dội lên vòm cây, đập vào sườn đồi, theo suốt đường hành quân."
   },
   {
    "q": "Kết quả cuộc khởi nghĩa trong bài <i>Hai Bà Trưng</i> là gì?",
    "o": [
     "Tô Định ôm đầu chạy về nước, đất nước sạch bóng quân thù",
     "Quân ta thua trận",
     "Hai Bà phải chạy trốn",
     "Giặc chiếm thêm đất"
    ],
    "e": "Thành trì của giặc sụp đổ, Tô Định ôm đầu chạy về nước."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Hai Bà Trưng</i>, Hai Bà Trưng giỏi võ nghệ.",
    true,
    "Hai chị em đều giỏi võ nghệ."
   ],
   [
    "Trong bài <i>Hai Bà Trưng</i>, Hai Bà Trưng ra trận trên lưng ngựa.",
    false,
    "Hai Bà Trưng bước lên bành voi để ra trận."
   ],
   [
    "Trong bài <i>Hai Bà Trưng</i>, tướng giặc bị đánh đuổi tên là Tô Định.",
    true,
    "Tô Định ôm đầu chạy về nước."
   ]
  ],
  "viet": {
   "t": "Phân biệt ch/tr",
   "rule": "Cần nhớ cách viết <b>ch</b> và <b>tr</b> theo nghĩa: <b>trú</b> ẩn – cô <b>chú</b>, <b>trợ</b> giúp – hội <b>chợ</b>.",
   "qs": [
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: …ú ẩn",
     "o": [
      "tr (trú ẩn)",
      "ch (chú ẩn)",
      "gi (giú ẩn)",
      "d (dú ẩn)"
     ],
     "e": "Viết đúng là <b>trú ẩn</b>."
    },
    {
     "q": "Điền <b>ch</b> hay <b>tr</b>: hỗ …ợ",
     "o": [
      "tr (hỗ trợ)",
      "ch (hỗ chợ)",
      "gi (hỗ giợ)",
      "s (hỗ sợ)"
     ],
     "e": "Viết đúng là <b>hỗ trợ</b>."
    },
    {
     "q": "Em chọn cách viết đúng nào?",
     "o": [
      "hội chợ",
      "hội trợ",
      "hộy chợ",
      "hội chơ"
     ],
     "e": "Nơi họp mua bán đông vui là <b>hội chợ</b>."
    },
    {
     "q": "Từ nào không mắc lỗi chính tả?",
     "o": [
      "chăm chú",
      "chăm trú",
      "trăm chú",
      "trăm trú"
     ],
     "e": "Viết đúng là <b>chăm chú</b>."
    },
    {
     "q": "Từ nào viết đúng (trong bài nghe – viết)?",
     "o": [
      "rìu búa",
      "dìu búa",
      "giìu búa",
      "riu búa"
     ],
     "e": "Viết đúng là <b>rìu búa</b>."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 24,
  "title": "Cùng Bác qua suối",
  "kind": "truyện",
  "author": "",
  "story": "Trong một chuyến đi công tác, Bác Hồ cùng các chiến sĩ phải lội qua suối. Bác vừa đi vừa dò mực nước và nhắc các chiến sĩ đi sau chỗ nào nước sâu, chỗ nào rêu trơn. Gần qua suối, Bác trượt chân suýt ngã vì hòn đá có rêu, Bác liền nhặt hòn đá đặt lên bờ để người sau không bị ngã. Khi một chiến sĩ sẩy chân ngã, Bác dừng lại đợi, nhắc anh quay lại kê hòn đá cho chắc. Câu chuyện cho thấy Bác rất cẩn thận và luôn nghĩ đến người khác.",
  "sum": [
   "Bác Hồ cẩn thận, vừa đi vừa dò mực nước, nhắc nhở chiến sĩ khi qua suối.",
   "Bác nhặt hòn đá có rêu trơn đặt lên bờ để người đi sau không bị ngã.",
   "Bác nhắc anh chiến sĩ quay lại kê hòn đá cho chắc.",
   "Bác cẩn thận, gần gũi, luôn quan tâm, yêu thương mọi người."
  ],
  "words": [
   [
    "Cảnh vệ",
    "người làm nhiệm vụ bảo vệ"
   ],
   [
    "Sẩy chân",
    "bước hụt, trượt chân"
   ],
   [
    "Dò",
    "thử từng chút một để biết"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Cùng Bác qua suối</i>, Bác Hồ và các chiến sĩ phải vượt qua nơi nào?",
    "o": [
     "Một con suối",
     "Một dòng sông lớn",
     "Một sa mạc",
     "Một cây cầu treo"
    ],
    "e": "Trong chuyến công tác, Bác và các chiến sĩ lội qua suối."
   },
   {
    "q": "Trong bài <i>Cùng Bác qua suối</i>, chi tiết nào cho thấy Bác rất cẩn thận khi qua suối?",
    "o": [
     "Bác vừa đi vừa dò mực nước",
     "Bác chạy thật nhanh qua suối",
     "Bác nhảy qua từng hòn đá",
     "Bác nhờ chiến sĩ cõng qua"
    ],
    "e": "Bác cẩn thận, vừa đi vừa dò mực nước."
   },
   {
    "q": "Trong bài <i>Cùng Bác qua suối</i>, Bác nhắc các chiến sĩ đi sau điều gì?",
    "o": [
     "Chỗ này nước sâu, chỗ này rêu trơn, đi cẩn thận",
     "Đi nhanh lên kẻo muộn",
     "Hãy hát cho vui",
     "Hãy bắt cá dưới suối"
    ],
    "e": "Bác nhắc: “Chỗ này nước sâu, khéo ướt quần áo”, “Chỗ này rêu trơn, đi cẩn thận”."
   },
   {
    "q": "Trong bài <i>Cùng Bác qua suối</i>, chuyện gì xảy ra khi Bác gần qua được suối?",
    "o": [
     "Bác trượt chân, suýt ngã",
     "Bác bị rắn cắn",
     "Bác đánh rơi mũ",
     "Bác gặp một con hổ"
    ],
    "e": "Gần qua suối, chợt Bác trượt chân, suýt ngã."
   },
   {
    "q": "Trong bài <i>Cùng Bác qua suối</i>, biết hòn đá có rêu trơn, Bác đã làm gì?",
    "o": [
     "Cúi xuống nhặt hòn đá đặt lên bờ",
     "Ném hòn đá ra xa",
     "Bỏ đi không để ý",
     "Ngồi nghỉ trên hòn đá"
    ],
    "e": "Bác cúi xuống, nhặt hòn đá đặt lên bờ."
   },
   {
    "q": "Trong bài <i>Cùng Bác qua suối</i>, vì sao Bác đặt hòn đá có rêu lên bờ?",
    "o": [
     "Để người đi sau không bị trượt ngã",
     "Để mang về làm kỉ niệm",
     "Để ngồi nghỉ chân",
     "Để ném chim"
    ],
    "e": "Bác dặn dò từ chi tiết nhỏ nhất như hòn đá có rêu để người sau không bị ngã."
   },
   {
    "q": "Trong bài <i>Cùng Bác qua suối</i>, khi một chiến sĩ sẩy chân ngã, Bác đã làm gì?",
    "o": [
     "Dừng lại đợi và nhắc anh quay lại kê hòn đá cho chắc",
     "Đi tiếp không quay lại",
     "Trách mắng anh chiến sĩ",
     "Bảo anh quay về nhà"
    ],
    "e": "Bác dừng lại đợi, nhắc nhở; anh chiến sĩ quay lại kê hòn đá cho chắc."
   },
   {
    "q": "Câu chuyện <i>Cùng Bác qua suối</i> cho thấy Bác Hồ có phẩm chất gì?",
    "o": [
     "Cẩn thận, luôn quan tâm đến người khác",
     "Vội vàng, hấp tấp",
     "Nghiêm khắc, khó gần",
     "Chỉ lo cho bản thân"
    ],
    "e": "Bác cẩn thận, gần gũi, yêu thương tất cả mọi người."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Cùng Bác qua suối</i>, Bác vừa đi vừa dò mực nước.",
    true,
    "Bác cẩn thận, vừa đi vừa dò mực nước."
   ],
   [
    "Trong bài <i>Cùng Bác qua suối</i>, Bác ném hòn đá có rêu xuống giữa dòng suối.",
    false,
    "Bác nhặt hòn đá có rêu đặt lên bờ."
   ],
   [
    "Trong bài <i>Cùng Bác qua suối</i>, Bác nhắc anh chiến sĩ quay lại kê hòn đá cho chắc.",
    true,
    "Anh chiến sĩ quay lại kê hòn đá cho chắc rồi hai bác cháu tiếp tục lên đường."
   ]
  ],
  "viet": {
   "t": "Phân biệt s/x",
   "rule": "Chú ý phân biệt âm đầu <b>s</b> và <b>x</b>: <b>s</b>uối, <b>s</b>ẩy chân, <b>s</b>âu; <b>x</b>uống, <b>x</b>uôi, <b>x</b>anh.",
   "qs": [
    {
     "q": "Điền <b>s</b> hay <b>x</b>: con …uối",
     "o": [
      "s (con suối)",
      "x (con xuối)",
      "s hoặc x đều được",
      "ch (con chuối)"
     ],
     "e": "Dòng nước nhỏ chảy trong rừng là <b>con suối</b>."
    },
    {
     "q": "Tìm từ viết đúng:",
     "o": [
      "cúi xuống",
      "cúi suống",
      "cúi xướng",
      "cúi sướng"
     ],
     "e": "Viết đúng là <b>cúi xuống</b>."
    },
    {
     "q": "Cách viết nào đúng chính tả?",
     "o": [
      "nước sâu",
      "nước xâu",
      "nướt sâu",
      "nước sau"
     ],
     "e": "Viết đúng là <b>nước sâu</b>."
    },
    {
     "q": "Điền <b>s</b> hay <b>x</b>: …ẩy chân",
     "o": [
      "s (sẩy chân)",
      "x (xẩy chân)",
      "gi (giẩy chân)",
      "r (rẩy chân)"
     ],
     "e": "Theo bài đọc, viết là <b>sẩy chân</b>."
    }
   ]
  },
  "ltvc": {
   "t": "Từ ngữ về lễ hội. Dấu ngoặc kép, dấu gạch ngang",
   "rule": "Khi giới thiệu lễ hội, em nêu tên lễ hội, nơi tổ chức và các hoạt động. Dấu ngoặc kép đánh dấu lời nói hoặc lời trích dẫn; dấu gạch ngang đặt đầu dòng đánh dấu lời nhân vật trong đối thoại.",
   "qs": [
    {
     "q": "Lễ hội Gióng được tổ chức ở đâu?",
     "o": [
      "Làng Gióng (Sóc Sơn, Hà Nội)",
      "Thành phố Huế",
      "Vịnh Hạ Long",
      "Tây Nguyên"
     ],
     "e": "Theo bài tập, lễ hội Gióng tổ chức ở làng Gióng (huyện Sóc Sơn, Hà Nội)."
    },
    {
     "q": "Hoạt động nào có trong lễ hội Gióng?",
     "o": [
      "Hội trận, lễ duyệt quân",
      "Đua thuyền rồng trên biển",
      "Thả đèn trời",
      "Thi bắn pháo hoa"
     ],
     "e": "Lễ hội Gióng có rước cờ, hội trận, lễ khao quân, lễ duyệt quân…"
    },
    {
     "q": "Bác hỏi: … Chú được mấy cháu? … Dấu câu nào đặt trước và sau lời của Bác?",
     "o": [
      "Dấu ngoặc kép",
      "Dấu chấm than",
      "Dấu ngoặc đơn",
      "Dấu chấm phẩy"
     ],
     "e": "Lời nói của nhân vật đặt trong dấu ngoặc kép: “Chú được mấy cháu?”"
    },
    {
     "q": "Trong bài “Những cái tên đẹp”, người thầy giáo đặt tên hai con là gì?",
     "o": [
      "Thu Sơn và Thu Thủy",
      "Khoai và Thóc",
      "Xuân và Hạ",
      "Núi và Sông"
     ],
     "e": "Thầy giáo trả lời: cháu lớn là Thu Sơn, cháu nhỏ là Thu Thủy."
    },
    {
     "q": "Câu nào dùng dấu gạch ngang đúng để đánh dấu lời nói?",
     "o": [
      "- Hội Lim diễn ra vào dịp nào?",
      "Hội Lim - diễn ra vào dịp nào?",
      "Hội - Lim diễn ra vào dịp nào?",
      "Hội Lim diễn ra vào - dịp nào?"
     ],
     "e": "Dấu gạch ngang đặt ở đầu lời nói của nhân vật."
    },
    {
     "q": "Từ nào chỉ một hoạt động thường có trong lễ hội?",
     "o": [
      "rước kiệu",
      "ngủ trưa",
      "làm bài tập",
      "quét nhà"
     ],
     "e": "<b>Rước kiệu</b> là hoạt động thường thấy trong lễ hội."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 25,
  "title": "Ngọn lửa Ô-lim-pích",
  "kind": "văn bản thông tin",
  "author": "",
  "story": "Đại hội Thể thao Ô-lim-pích có từ gần 3000 năm trước ở nước Hy Lạp cổ. Đại hội tổ chức bốn năm một lần, vào tháng Bảy, kéo dài năm, sáu ngày. Trai tráng khắp Hy Lạp đổ về thành phố Ô-lim-pi-a thi chạy, nhảy, bắn cung, đua ngựa, ném đĩa, ném lao, đấu vật. Trong những ngày lễ hội, mọi xung đột đều phải tạm ngừng. Ngọn lửa Ô-lim-pích được thắp sáng khi khai mạc, tượng trưng cho hòa bình và hữu nghị.",
  "sum": [
   "Đại hội Ô-lim-pích có từ gần 3000 năm trước ở Hy Lạp cổ, tổ chức bốn năm một lần.",
   "Các môn thi: chạy, nhảy, bắn cung, đua ngựa, ném đĩa, ném lao, đấu vật…",
   "Trong thời gian đại hội, mọi xung đột phải tạm ngừng; thành phố Ô-lim-pi-a tưng bừng, náo nhiệt.",
   "Ngọn lửa Ô-lim-pích thắp sáng lúc khai mạc, mang tinh thần hòa bình, hữu nghị."
  ],
  "words": [
   [
    "Đại hội",
    "cuộc họp mặt, thi đấu lớn của nhiều người"
   ],
   [
    "Xung đột",
    "sự tranh chấp, đánh nhau"
   ],
   [
    "Hữu nghị",
    "tình thân thiện giữa các nước"
   ]
  ],
  "doc": [
   {
    "q": "Theo bài <i>Ngọn lửa Ô-lim-pích</i>, Đại hội thể thao Ô-lim-pích có từ bao giờ?",
    "o": [
     "Gần 3000 năm trước",
     "Năm 1920",
     "Cách đây 10 năm",
     "Năm ngoái"
    ],
    "e": "Tục lệ tổ chức Đại hội có từ gần 3000 năm trước."
   },
   {
    "q": "Theo bài <i>Ngọn lửa Ô-lim-pích</i>, Đại hội Ô-lim-pích ra đời ở nước nào?",
    "o": [
     "Hy Lạp cổ",
     "Việt Nam",
     "Nhật Bản",
     "Pháp"
    ],
    "e": "Đại hội có từ gần 3000 năm trước ở nước Hy Lạp cổ."
   },
   {
    "q": "Theo bài <i>Ngọn lửa Ô-lim-pích</i>, Đại hội được tổ chức mấy năm một lần?",
    "o": [
     "Bốn năm một lần",
     "Mỗi năm một lần",
     "Mười năm một lần",
     "Hai năm một lần"
    ],
    "e": "Đại hội được tổ chức bốn năm một lần, vào tháng Bảy."
   },
   {
    "q": "Theo bài <i>Ngọn lửa Ô-lim-pích</i>, trai tráng khắp Hy Lạp đổ về thành phố nào để thi đấu?",
    "o": [
     "Ô-lim-pi-a",
     "A-ten",
     "Rô-ma",
     "Pa-ri"
    ],
    "e": "Trai tráng đổ về thành phố Ô-lim-pi-a thi đấu."
   },
   {
    "q": "Môn thể thao nào được thi đấu trong đại hội theo bài <i>Ngọn lửa Ô-lim-pích</i>?",
    "o": [
     "Ném đĩa",
     "Bóng đá",
     "Bơi lội",
     "Cầu lông"
    ],
    "e": "Các môn: chạy, nhảy, bắn cung, đua ngựa, ném đĩa, ném lao, đấu vật."
   },
   {
    "q": "Trong bài <i>Ngọn lửa Ô-lim-pích</i>, khung cảnh thành phố những ngày lễ hội thế nào?",
    "o": [
     "Đông đúc, tưng bừng, náo nhiệt",
     "Vắng vẻ, im lặng",
     "Buồn bã, u ám",
     "Mọi người đánh nhau"
    ],
    "e": "Thành phố Ô-lim-pi-a trở nên đông đúc, tưng bừng, náo nhiệt."
   },
   {
    "q": "Theo bài <i>Ngọn lửa Ô-lim-pích</i>, ngọn lửa Ô-lim-pích được thắp sáng khi nào?",
    "o": [
     "Trong giờ khai mạc đại hội",
     "Khi kết thúc mỗi trận đấu",
     "Vào ban đêm mỗi ngày",
     "Khi có người thắng cuộc"
    ],
    "e": "Ngọn lửa được thắp sáng trong giờ khai mạc, báo hiệu bắt đầu các cuộc đua."
   },
   {
    "q": "Theo bài <i>Ngọn lửa Ô-lim-pích</i>, vì sao Đại hội Ô-lim-pích là một tục lệ tốt đẹp?",
    "o": [
     "Vì mọi xung đột phải tạm ngừng, mang tinh thần hòa bình",
     "Vì người thắng được nhiều tiền",
     "Vì chỉ người Hy Lạp được xem",
     "Vì đại hội kéo dài cả năm"
    ],
    "e": "Khi diễn ra Đại hội, mọi xung đột đều phải tạm ngừng; ngọn lửa mang tinh thần hòa bình, hữu nghị."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Ngọn lửa Ô-lim-pích</i>, đại hội được tổ chức bốn năm một lần.",
    true,
    "Đại hội được tổ chức bốn năm một lần, vào tháng Bảy."
   ],
   [
    "Trong bài <i>Ngọn lửa Ô-lim-pích</i>, trong thời gian đại hội các nước vẫn đánh nhau.",
    false,
    "Trong thời gian lễ hội, mọi cuộc xung đột đều phải tạm ngừng."
   ],
   [
    "Trong bài <i>Ngọn lửa Ô-lim-pích</i>, ngọn lửa tượng trưng cho hòa bình và hữu nghị.",
    true,
    "Các cuộc đua diễn ra theo tinh thần hòa bình và hữu nghị."
   ]
  ],
  "viet": {
   "t": "Viết tên riêng nước ngoài",
   "rule": "Tên riêng nước ngoài phiên âm: viết hoa chữ cái đầu của mỗi bộ phận, giữa các tiếng trong một bộ phận có dấu gạch nối. Ví dụ: <b>Ô-lim-pi-a</b>, <b>Vích-to Huy-gô</b>.",
   "qs": [
    {
     "q": "Tên riêng nước ngoài nào viết đúng?",
     "o": [
      "Ô-lim-pi-a",
      "Ô lim pi a",
      "ô-lim-pi-a",
      "Ô-Lim-Pi-A"
     ],
     "e": "Viết hoa chữ đầu, các tiếng nối bằng dấu gạch nối: <b>Ô-lim-pi-a</b>."
    },
    {
     "q": "Chọn tên nước ngoài viết đúng:",
     "o": [
      "Vích-to Huy-gô",
      "vích-to huy-gô",
      "Vích to Huy gô",
      "Vích-To Huy-Gô"
     ],
     "e": "Mỗi bộ phận viết hoa chữ đầu, các tiếng trong bộ phận nối bằng gạch nối."
    },
    {
     "q": "Tên phiên âm nào viết đúng?",
     "o": [
      "Liu-xi-a",
      "Liu xi a",
      "liu-xi-a",
      "Liu-Xi-A"
     ],
     "e": "Viết đúng là <b>Liu-xi-a</b>."
    },
    {
     "q": "Từ nào được viết đúng?",
     "o": [
      "trai tráng",
      "chai tráng",
      "trai cháng",
      "chai cháng"
     ],
     "e": "Viết đúng là <b>trai tráng</b> (thanh niên khỏe mạnh)."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 26,
  "title": "Rô-bốt ở quanh ta",
  "kind": "văn bản thông tin",
  "author": "",
  "story": "Nhân vật người máy (rô-bốt) xuất hiện lần đầu năm 1920 trong một vở kịch. Sau đó, người ta bắt đầu nghiên cứu, chế tạo rô-bốt thật, thường có hình dạng như người, làm việc không biết mệt, không sợ nguy hiểm. Rô-bốt có thể di chuyển vật nặng, chữa cháy, cứu nạn, thăm dò vũ trụ, khám phá đại dương. Rô-bốt còn giúp con người việc thường ngày như rửa bát, quét nhà, bán hàng. Không bao lâu nữa, rô-bốt sẽ được dùng rộng rãi trong đời sống.",
  "sum": [
   "Rô-bốt (người máy) xuất hiện lần đầu năm 1920 trong một vở kịch.",
   "Sau đó con người chế tạo rô-bốt thật, làm việc không mệt mỏi, không sợ nguy hiểm.",
   "Rô-bốt làm việc nặng, nguy hiểm (chữa cháy, cứu nạn, thăm dò vũ trụ) và việc thường ngày (rửa bát, quét nhà).",
   "Rô-bốt sẽ ngày càng được dùng rộng rãi trong đời sống."
  ],
  "words": [
   [
    "Rô-bốt",
    "người máy, máy móc tự động làm việc thay con người"
   ],
   [
    "Thăm dò",
    "tìm hiểu, khảo sát nơi chưa biết rõ"
   ],
   [
    "Chế tạo",
    "làm ra máy móc, đồ vật"
   ]
  ],
  "doc": [
   {
    "q": "Theo bài <i>Rô-bốt ở quanh ta</i>, nhân vật người máy xuất hiện lần đầu tiên vào năm nào?",
    "o": [
     "Năm 1920",
     "Năm 2000",
     "Năm 1945",
     "Năm 1800"
    ],
    "e": "Nhân vật người máy (rô-bốt) xuất hiện lần đầu tiên năm 1920."
   },
   {
    "q": "Theo bài <i>Rô-bốt ở quanh ta</i>, rô-bốt xuất hiện lần đầu ở đâu?",
    "o": [
     "Trong một vở kịch",
     "Trong một nhà máy",
     "Trên mặt trăng",
     "Trong một bệnh viện"
    ],
    "e": "Rô-bốt lần đầu xuất hiện là một nhân vật trong vở kịch."
   },
   {
    "q": "Theo bài <i>Rô-bốt ở quanh ta</i>, sau vở kịch, con người đã làm gì?",
    "o": [
     "Nghiên cứu, chế tạo rô-bốt thật",
     "Cấm làm rô-bốt",
     "Quên hẳn rô-bốt",
     "Chỉ vẽ tranh rô-bốt"
    ],
    "e": "Người ta bắt đầu nghiên cứu, chế tạo rô-bốt thật."
   },
   {
    "q": "Theo bài <i>Rô-bốt ở quanh ta</i>, rô-bốt thật thường có hình dạng thế nào?",
    "o": [
     "Giống như người",
     "Giống con cá",
     "Giống cái cây",
     "Giống quả bóng"
    ],
    "e": "Rô-bốt thật thường có hình dạng như người."
   },
   {
    "q": "Theo bài <i>Rô-bốt ở quanh ta</i>, rô-bốt làm việc ra sao?",
    "o": [
     "Chẳng biết mệt mỏi, chẳng sợ hiểm nguy",
     "Rất chậm và hay nghỉ",
     "Chỉ làm khi được trả công",
     "Hay sợ hãi"
    ],
    "e": "Rô-bốt làm việc chẳng biết mệt mỏi, chẳng sợ hiểm nguy."
   },
   {
    "q": "Việc nặng nhọc, nguy hiểm nào rô-bốt có thể làm theo bài <i>Rô-bốt ở quanh ta</i>?",
    "o": [
     "Chữa cháy, cứu nạn",
     "Đi học thay học sinh",
     "Ăn cơm thay con người",
     "Ngủ thay con người"
    ],
    "e": "Rô-bốt có thể chữa cháy, cứu nạn, thăm dò vũ trụ, khám phá đại dương."
   },
   {
    "q": "Việc thường ngày nào rô-bốt giúp con người theo bài <i>Rô-bốt ở quanh ta</i>?",
    "o": [
     "Rửa bát, quét nhà, bán hàng",
     "Đá bóng thay cầu thủ",
     "Viết thư cho bạn",
     "Hát ru em bé"
    ],
    "e": "Rô-bốt giúp những việc thường ngày: rửa bát, quét nhà, bán hàng."
   },
   {
    "q": "Theo bài <i>Rô-bốt ở quanh ta</i>, vì sao không bao lâu nữa rô-bốt sẽ được dùng rộng rãi?",
    "o": [
     "Vì rô-bốt giúp con người nhiều việc cả nặng nhọc lẫn thường ngày",
     "Vì rô-bốt rất rẻ, không cần điện",
     "Vì rô-bốt biết ăn cơm",
     "Vì con người không muốn làm gì nữa"
    ],
    "e": "Rô-bốt giúp con người làm việc nặng nhọc, nguy hiểm và việc thường ngày."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Rô-bốt ở quanh ta</i>, rô-bốt có thể thăm dò vũ trụ.",
    true,
    "Rô-bốt có thể thăm dò vũ trụ, khám phá đại dương."
   ],
   [
    "Trong bài <i>Rô-bốt ở quanh ta</i>, rô-bốt làm việc nhanh mệt và sợ nguy hiểm.",
    false,
    "Rô-bốt làm việc chẳng biết mệt mỏi, chẳng sợ hiểm nguy."
   ],
   [
    "Trong bài <i>Rô-bốt ở quanh ta</i>, rô-bốt có thể giúp quét nhà.",
    true,
    "Rô-bốt giúp những việc thường ngày như rửa bát, quét nhà."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa A, Ă, Â, Q (kiểu 2)",
   "rule": "Viết hoa chữ cái đầu câu, đầu dòng thơ và tên riêng. Ví dụ: <b>Hội An</b>, <b>Quảng Nam</b>.",
   "qs": [
    {
     "q": "Chọn cách viết hoa đúng:",
     "o": [
      "Hội An",
      "hội an",
      "Hội an",
      "hội An"
     ],
     "e": "Viết hoa chữ đầu mỗi tiếng: <b>Hội An</b>."
    },
    {
     "q": "Trong câu thơ “Ai về phố cổ Hội An / Thêm yêu, thêm nhớ Quảng Nam quê mình”, những tên riêng nào?",
     "o": [
      "Hội An, Quảng Nam",
      "Ai, Thêm",
      "phố cổ, quê mình",
      "yêu, nhớ"
     ],
     "e": "<b>Hội An</b>, <b>Quảng Nam</b> là tên riêng địa lí."
    },
    {
     "q": "Tên riêng nào không mắc lỗi viết hoa?",
     "o": [
      "Quảng Nam",
      "Quảng nam",
      "quảng Nam",
      "quảng nam"
     ],
     "e": "Viết đúng là <b>Quảng Nam</b>."
    }
   ]
  },
  "ltvc": {
   "t": "Dấu hai chấm. Câu hỏi và trả lời “Để làm gì?”",
   "rule": "Dấu hai chấm dùng để báo hiệu phần liệt kê hoặc lời nói của nhân vật. Câu hỏi “để làm gì?” dùng để hỏi về mục đích; câu trả lời thường có từ <b>để</b>.",
   "qs": [
    {
     "q": "Trong câu: Mèo Mun có sở thích đặc biệt: ăn cá. Dấu hai chấm dùng để làm gì?",
     "o": [
      "Báo hiệu phần giải thích, liệt kê phía sau",
      "Kết thúc câu",
      "Đánh dấu câu hỏi",
      "Bộc lộ cảm xúc"
     ],
     "e": "Dấu hai chấm báo hiệu phần nói rõ sở thích đặc biệt là gì."
    },
    {
     "q": "Vừa ăn, Mun vừa khen … “Cá ngon, thơm và ngọt quá!”. Chỗ trống điền dấu gì?",
     "o": [
      "Dấu hai chấm",
      "Dấu chấm hỏi",
      "Dấu phẩy",
      "Dấu chấm"
     ],
     "e": "Dấu hai chấm báo hiệu lời nói của nhân vật."
    },
    {
     "q": "Mẹ mua cho Mun ít cá tươi … 1 con rô … 2 con diếc. Điền lần lượt dấu gì?",
     "o": [
      "Dấu hai chấm, dấu phẩy",
      "Dấu phẩy, dấu hai chấm",
      "Dấu chấm, dấu chấm",
      "Dấu chấm hỏi, dấu phẩy"
     ],
     "e": "Dấu hai chấm báo hiệu liệt kê; dấu phẩy ngăn cách các sự vật được liệt kê."
    },
    {
     "q": "Câu nào trả lời cho câu hỏi “Để làm gì?”",
     "o": [
      "Rô-bốt được tạo ra để giúp con người làm việc nhà.",
      "Rô-bốt xuất hiện năm 1920.",
      "Rô-bốt có hình dạng như người.",
      "Rô-bốt ở trong nhà máy."
     ],
     "e": "Câu có từ <b>để</b> nêu mục đích."
    },
    {
     "q": "Câu nào là câu hỏi “Để làm gì?”",
     "o": [
      "Chúng ta làm việc nhà để làm gì?",
      "Chúng ta làm việc nhà lúc nào?",
      "Ai làm việc nhà?",
      "Việc nhà có nhiều không?"
     ],
     "e": "Câu hỏi về mục đích có cụm <b>để làm gì</b>."
    },
    {
     "q": "Hoàn thành câu: Chúng ta cần học ngoại ngữ …",
     "o": [
      "để hiểu biết thêm và giao tiếp với bạn bè thế giới",
      "vào buổi sáng",
      "ở trường học",
      "vì trời mưa"
     ],
     "e": "Câu trả lời mục đích bắt đầu bằng <b>để</b>."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 27,
  "title": "Thư của ông Trái Đất gửi các bạn nhỏ",
  "kind": "lá thư",
  "author": "",
  "story": "Ông Trái Đất viết thư cho các bạn nhỏ kể rằng dạo này ông rất thất thường: nơi thì hạn hán, nơi thì lũ lụt, nhiệt độ tăng cao, núi lửa phun trào. Nguyên nhân là do con người xả rác bừa bãi, chặt cây phá rừng, lãng phí nước, săn bắn động vật hoang dã. Ông mong các bạn nhỏ giúp ông từ những việc nhỏ như khóa vòi nước khi không dùng, tắt bớt bóng đèn. Lá thư nhắc chúng ta cùng bảo vệ Trái Đất.",
  "sum": [
   "Bài là một lá thư ông Trái Đất gửi các bạn nhỏ.",
   "Trái Đất đang gặp nhiều chuyện: hạn hán, lũ lụt, nhiệt độ tăng cao, núi lửa phun trào.",
   "Nguyên nhân: con người xả rác bừa bãi, chặt phá rừng, lãng phí nước, săn bắn động vật hoang dã.",
   "Ông Trái Đất mong mọi người giúp từ việc nhỏ: khóa vòi nước, tắt bớt đèn…"
  ],
  "words": [
   [
    "Thất thường",
    "lúc thế này lúc thế khác, không theo quy luật"
   ],
   [
    "Hạn hán",
    "thời tiết khô hạn lâu ngày, thiếu nước"
   ],
   [
    "Động vật hoang dã",
    "các con vật sống tự nhiên trong rừng, không do người nuôi"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i> được viết dưới hình thức nào?",
    "o": [
     "Một lá thư",
     "Một bài thơ",
     "Một bản tin thời tiết",
     "Một truyện cổ tích"
    ],
    "e": "Đây là bức thư ông Trái Đất gửi các bạn nhỏ."
   },
   {
    "q": "Trong bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i>, ai là người viết thư?",
    "o": [
     "Ông Trái Đất",
     "Ông Mặt Trời",
     "Cô giáo",
     "Bác sĩ"
    ],
    "e": "Người viết thư là ông Trái Đất."
   },
   {
    "q": "Trong bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i>, ông Trái Đất kể chuyện gì đang xảy ra với mình?",
    "o": [
     "Nơi hạn hán, nơi lũ lụt, nhiệt độ tăng cao",
     "Ông được trồng thêm rất nhiều cây",
     "Ông rất khỏe mạnh, vui vẻ",
     "Ông sắp đi du lịch"
    ],
    "e": "Ông Trái Đất thất thường: nơi hạn hán, nơi lũ lụt, nhiệt độ tăng cao, núi lửa phun trào."
   },
   {
    "q": "Trong bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i>, việc làm nào của con người khiến ông Trái Đất ốm yếu?",
    "o": [
     "Chặt cây phá rừng",
     "Trồng cây xanh",
     "Tiết kiệm nước",
     "Nhặt rác"
    ],
    "e": "Con người chặt cây phá rừng, xả rác bừa bãi, lãng phí nước…"
   },
   {
    "q": "Theo bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i>, việc nào <b>không</b> phải nguyên nhân làm Trái Đất ô nhiễm?",
    "o": [
     "Tắt bớt bóng đèn khi không dùng",
     "Xả rác bừa bãi",
     "Lãng phí nguồn nước",
     "Săn bắn động vật hoang dã"
    ],
    "e": "Tắt bớt bóng đèn là việc giúp Trái Đất, không phải nguyên nhân gây hại."
   },
   {
    "q": "Trong bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i>, ông Trái Đất mong muốn điều gì?",
    "o": [
     "Mọi người giúp ông từ những việc nhỏ",
     "Mọi người chuyển lên Mặt Trăng sống",
     "Mọi người xây thêm nhà máy",
     "Mọi người không cần làm gì"
    ],
    "e": "Ông mong mọi người giúp từ những việc nhỏ như khóa vòi nước, tắt bớt bóng đèn."
   },
   {
    "q": "Theo bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i>, việc nhỏ nào em có thể làm để giúp Trái Đất?",
    "o": [
     "Khóa vòi nước khi không dùng",
     "Để đèn sáng suốt đêm",
     "Vứt rác xuống sông",
     "Bẻ cành cây chơi"
    ],
    "e": "Ông Trái Đất mong mọi người khóa vòi nước không dùng tới."
   },
   {
    "q": "Nội dung bức thư trong bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i> được sắp xếp theo trình tự nào?",
    "o": [
     "Tình trạng Trái Đất – nguyên nhân ô nhiễm – lời kêu cứu",
     "Lời kêu cứu – tình trạng – nguyên nhân",
     "Nguyên nhân – lời kêu cứu – tình trạng",
     "Lời chào – công thức nấu ăn – lời chúc"
    ],
    "e": "Thư kể tình trạng, rồi nguyên nhân, cuối cùng là lời kêu cứu của Trái Đất."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i>, con người săn bắn động vật hoang dã làm hại Trái Đất.",
    true,
    "Đây là một trong các nguyên nhân ông Trái Đất kể."
   ],
   [
    "Trong bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i>, ông Trái Đất khuyên mọi người dùng thật nhiều nước.",
    false,
    "Ông mong mọi người khóa vòi nước không dùng tới, không lãng phí nước."
   ],
   [
    "Trong bài <i>Thư của ông Trái Đất gửi các bạn nhỏ</i>, ông Trái Đất mong các bạn nhỏ giúp từ những việc nhỏ.",
    true,
    "Ông Trái Đất mong mọi người giúp đỡ từ những việc nhỏ."
   ]
  ],
  "viet": {
   "t": "Phân biệt r/d/gi",
   "rule": "<b>dành</b>: để lại cho ai đó; <b>giành</b>: cố gắng lấy về cho mình; <b>rành</b>: biết rõ, thành thạo. Chú ý viết đúng: <b>r</b>ừng <b>gi</b>à, <b>d</b>ải Ngân Hà, sương <b>gi</b>ăng.",
   "qs": [
    {
     "q": "Từ nào có nghĩa là “cất đi hoặc giữ lại một thứ gì đó cho người khác”?",
     "o": [
      "dành",
      "giành",
      "rành",
      "rảnh"
     ],
     "e": "<b>Dành</b>: giữ lại cho người khác."
    },
    {
     "q": "Từ nào có nghĩa là “biết rõ, rất thành thạo”?",
     "o": [
      "rành",
      "dành",
      "giành",
      "ranh"
     ],
     "e": "<b>Rành</b>: biết rõ, thành thạo."
    },
    {
     "q": "Từ nào có nghĩa là “cố dùng sức để lấy về được cho mình”?",
     "o": [
      "giành",
      "dành",
      "rành",
      "dàn"
     ],
     "e": "<b>Giành</b>: cố gắng lấy về cho mình."
    },
    {
     "q": "Điền <b>r</b>, <b>d</b> hay <b>gi</b>: …ừng …à có nhiều loài thực vật quý hiếm.",
     "o": [
      "r – gi (rừng già)",
      "d – d (dừng dà)",
      "gi – r (giừng rà)",
      "r – d (rừng dà)"
     ],
     "e": "Viết đúng là <b>rừng già</b>."
    },
    {
     "q": "Chọn từ ngữ viết đúng:",
     "o": [
      "róc rách",
      "dóc dách",
      "róc dách",
      "gióc giách"
     ],
     "e": "Suối chảy <b>róc rách</b>."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 28,
  "title": "Những điều nhỏ tớ làm cho Trái Đất",
  "kind": "văn bản thông tin",
  "author": "",
  "story": "Bài đọc kể ra ba điều nhỏ mà các bạn nhỏ làm để bảo vệ Trái Đất: không vứt rác bừa bãi, không dùng túi ni lông và không lãng phí đồ ăn. Đó là những việc ngay cả cô bé, cậu bé cũng làm được. Dùng túi vải, túi giấy thay túi ni lông còn giúp cứu các sinh vật biển. Các bạn tin rằng nếu mọi người cùng chung tay thì những việc nhỏ sẽ tạo nên kết quả lớn.",
  "sum": [
   "Bài nêu 3 điều nhỏ cần làm cho Trái Đất: không vứt rác bừa bãi, không dùng túi ni lông, không lãng phí đồ ăn.",
   "Gọi là “điều nhỏ” vì cả các bạn nhỏ cũng làm được.",
   "Dùng túi vải, túi giấy thay túi ni lông để cứu sinh vật biển.",
   "Mọi người cùng chung tay thì việc nhỏ sẽ thành kết quả lớn."
  ],
  "words": [
   [
    "Túi ni lông",
    "túi bằng nhựa mỏng, rất lâu phân hủy, gây ô nhiễm"
   ],
   [
    "Lãng phí",
    "dùng quá mức cần thiết, gây phí phạm"
   ],
   [
    "Sinh vật biển",
    "các con vật, cây cỏ sống ở biển"
   ]
  ],
  "doc": [
   {
    "q": "Bài <i>Những điều nhỏ tớ làm cho Trái Đất</i> nhắc đến mấy điều mọi người cần làm cho Trái Đất?",
    "o": [
     "3 điều",
     "1 điều",
     "5 điều",
     "10 điều"
    ],
    "e": "Bài viết nhắc đến 3 điều mọi người cần làm cho Trái Đất."
   },
   {
    "q": "Điều nào được nêu trong bài <i>Những điều nhỏ tớ làm cho Trái Đất</i>?",
    "o": [
     "Không vứt rác bừa bãi",
     "Chặt thêm nhiều cây",
     "Dùng thật nhiều túi ni lông",
     "Đổ thức ăn thừa đi"
    ],
    "e": "Ba điều: không vứt rác bừa bãi, không sử dụng túi ni lông, không lãng phí đồ ăn."
   },
   {
    "q": "Theo bài <i>Những điều nhỏ tớ làm cho Trái Đất</i>, ta không nên dùng loại túi nào?",
    "o": [
     "Túi ni lông",
     "Túi vải",
     "Túi giấy",
     "Túi cói"
    ],
    "e": "Bài khuyên không sử dụng túi ni lông."
   },
   {
    "q": "Theo bài <i>Những điều nhỏ tớ làm cho Trái Đất</i>, điều thứ ba cần làm cho Trái Đất là gì?",
    "o": [
     "Không lãng phí đồ ăn",
     "Không đi học muộn",
     "Không xem ti vi",
     "Không chơi thể thao"
    ],
    "e": "Điều thứ ba là không lãng phí đồ ăn."
   },
   {
    "q": "Theo bài <i>Những điều nhỏ tớ làm cho Trái Đất</i>, vì sao mọi người cần làm những điều đó?",
    "o": [
     "Để bảo vệ Trái Đất",
     "Để được khen thưởng",
     "Để tiết kiệm thời gian chơi",
     "Để có nhiều đồ chơi"
    ],
    "e": "Mọi người cần làm những điều đó để bảo vệ Trái Đất."
   },
   {
    "q": "Theo bài <i>Những điều nhỏ tớ làm cho Trái Đất</i>, vì sao lại gọi đó là những “điều nhỏ”?",
    "o": [
     "Vì cả cô bé, cậu bé cũng có thể làm được",
     "Vì những việc đó không có ích",
     "Vì chỉ làm một lần",
     "Vì chỉ người lớn mới làm được"
    ],
    "e": "Những điều đó ngay cả các bạn nhỏ cũng làm được."
   },
   {
    "q": "Theo bài <i>Những điều nhỏ tớ làm cho Trái Đất</i>, chúng ta có thể làm gì để cứu sinh vật biển?",
    "o": [
     "Dùng túi vải, túi giấy thay túi ni lông",
     "Thả túi ni lông xuống biển",
     "Bắt thật nhiều cá",
     "Đổ rác ra bãi biển"
    ],
    "e": "Dùng túi vải, túi giấy thay vì túi ni lông."
   },
   {
    "q": "Bài <i>Những điều nhỏ tớ làm cho Trái Đất</i> muốn nhắn nhủ điều gì?",
    "o": [
     "Mọi người chung tay làm việc nhỏ sẽ tạo kết quả lớn",
     "Bảo vệ Trái Đất là việc của người lớn",
     "Việc nhỏ không quan trọng",
     "Chỉ cần một người làm là đủ"
    ],
    "e": "Nếu mọi người chung tay thì kết quả tạo ra sẽ vô cùng lớn."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Những điều nhỏ tớ làm cho Trái Đất</i>, một điều cần làm là không lãng phí đồ ăn.",
    true,
    "Đây là điều thứ ba trong bài."
   ],
   [
    "Trong bài <i>Những điều nhỏ tớ làm cho Trái Đất</i>, bài khuyên dùng nhiều túi ni lông.",
    false,
    "Bài khuyên không sử dụng túi ni lông."
   ],
   [
    "Trong bài <i>Những điều nhỏ tớ làm cho Trái Đất</i>, các bạn nhỏ cũng có thể làm những điều đó.",
    true,
    "Gọi là điều nhỏ vì cô bé, cậu bé cũng làm được."
   ]
  ],
  "viet": {
   "t": "Phân biệt l/n",
   "rule": "Chú ý phân biệt âm đầu <b>l</b> và <b>n</b>: túi <b>n</b>i <b>l</b>ông, <b>l</b>ãng phí, <b>n</b>ước, <b>l</b>àm.",
   "qs": [
    {
     "q": "Từ nào em sẽ viết vào vở?",
     "o": [
      "túi ni lông",
      "túi li nông",
      "túi ni nông",
      "túi li lông"
     ],
     "e": "Viết đúng là <b>túi ni lông</b>."
    },
    {
     "q": "Điền <b>l</b> hay <b>n</b>: …ãng phí",
     "o": [
      "l (lãng phí)",
      "n (nãng phí)",
      "nh (nhãng phí)",
      "đ (đãng phí)"
     ],
     "e": "Viết đúng là <b>lãng phí</b>."
    },
    {
     "q": "Hãy chọn từ viết đúng:",
     "o": [
      "nước biển",
      "lước biển",
      "nướt biển",
      "lướt biển"
     ],
     "e": "Viết đúng là <b>nước biển</b>."
    },
    {
     "q": "Điền <b>l</b> hay <b>n</b>: …ũ …ụt",
     "o": [
      "l – l (lũ lụt)",
      "n – n (nũ nụt)",
      "n – l (nũ lụt)",
      "l – n (lũ nụt)"
     ],
     "e": "Viết đúng là <b>lũ lụt</b>."
    }
   ]
  },
  "ltvc": {
   "t": "Dấu hai chấm, dấu gạch ngang, dấu ngoặc kép. Các kiểu câu",
   "rule": "Câu kể cuối câu có dấu chấm, dùng để kể, tả. Câu hỏi có dấu chấm hỏi, dùng để hỏi. Câu khiến nêu yêu cầu, đề nghị; câu cảm bộc lộ cảm xúc; hai kiểu câu này thường có dấu chấm than.",
   "qs": [
    {
     "q": "Câu “Cháu mua giúp bà một đồng tương, một đồng mắm nhé!” là kiểu câu gì?",
     "o": [
      "Câu khiến",
      "Câu hỏi",
      "Câu kể",
      "Câu cảm"
     ],
     "e": "Câu nêu yêu cầu, đề nghị của bà là câu khiến."
    },
    {
     "q": "Câu “Bà ơi, bát nào đựng tương, bát nào đựng mắm?” là kiểu câu gì?",
     "o": [
      "Câu hỏi",
      "Câu khiến",
      "Câu kể",
      "Câu cảm"
     ],
     "e": "Câu dùng để hỏi, cuối câu có dấu chấm hỏi."
    },
    {
     "q": "Câu “Trời!” của bà trong truyện “Đi chợ” là kiểu câu gì?",
     "o": [
      "Câu cảm",
      "Câu kể",
      "Câu hỏi",
      "Câu khiến"
     ],
     "e": "Câu bộc lộ cảm xúc là câu cảm."
    },
    {
     "q": "Thỏ nói … Bác cá sấu ơi, bác gầm gừ như thế, tôi chẳng sợ đâu. Sau từ “nói” cần điền dấu gì?",
     "o": [
      "Dấu hai chấm",
      "Dấu chấm hỏi",
      "Dấu chấm",
      "Dấu ngoặc đơn"
     ],
     "e": "Dấu hai chấm báo hiệu lời nói của nhân vật."
    },
    {
     "q": "Câu nào dùng dấu hai chấm để báo hiệu phần liệt kê?",
     "o": [
      "Tớ bảo vệ môi trường bằng các cách: tưới cây, quét rác, vứt rác đúng nơi quy định.",
      "Tớ bảo vệ môi trường.",
      "Tớ tưới cây mỗi sáng!",
      "Bạn có tưới cây không?"
     ],
     "e": "Sau dấu hai chấm là các việc được liệt kê."
    },
    {
     "q": "Câu “Bát nào đựng tương, bát nào đựng mắm mà chẳng được.” là kiểu câu gì?",
     "o": [
      "Câu kể",
      "Câu hỏi",
      "Câu khiến",
      "Câu cảm"
     ],
     "e": "Câu nhận định, cuối câu có dấu chấm là câu kể."
    }
   ]
  }
 },
 {
  "tap": 2,
  "no": 29,
  "title": "Bác sĩ Y-éc-xanh",
  "kind": "truyện",
  "author": "",
  "story": "Y-éc-xanh là nhà khoa học người Pháp, người tìm ra vi trùng dịch hạch và gắn bó gần như cả đời với Việt Nam, sống ở Nha Trang. Một bà khách ao ước được gặp ông vì ngưỡng mộ và tò mò. Khi gặp, bà thấy ông khác xa tưởng tượng: ông mặc bộ quần áo ka ki cũ, giản dị như một khách đi tàu hạng ba. Ông nói mình mãi là công dân Pháp, nhưng Trái Đất là ngôi nhà chung, mọi người phải thương yêu, giúp đỡ nhau.",
  "sum": [
   "Y-éc-xanh là nhà khoa học người Pháp, tìm ra vi trùng dịch hạch, gắn bó cả đời với Việt Nam.",
   "Ông sống rất giản dị, khác xa tưởng tượng của bà khách.",
   "Ông yêu nước Pháp: “Người ta không thể nào sống mà không có Tổ quốc”.",
   "Ông coi Trái Đất là ngôi nhà chung, mọi người phải thương yêu, giúp đỡ nhau."
  ],
  "words": [
   [
    "Dịch hạch",
    "bệnh truyền nhiễm rất nguy hiểm, lây lan nhanh"
   ],
   [
    "Ngưỡng mộ",
    "rất kính phục, yêu mến"
   ],
   [
    "Bổn phận",
    "việc mình phải làm"
   ]
  ],
  "doc": [
   {
    "q": "Trong bài <i>Bác sĩ Y-éc-xanh</i>, Y-éc-xanh là người nước nào?",
    "o": [
     "Nước Pháp",
     "Nước Hy Lạp",
     "Nước Việt Nam",
     "Nước Nhật Bản"
    ],
    "e": "Y-éc-xanh là một nhà khoa học người Pháp."
   },
   {
    "q": "Trong bài <i>Bác sĩ Y-éc-xanh</i>, Y-éc-xanh nổi tiếng vì đã tìm ra điều gì?",
    "o": [
     "Vi trùng dịch hạch",
     "Ngọn lửa Ô-lim-pích",
     "Chiếc điện thoại",
     "Rô-bốt đầu tiên"
    ],
    "e": "Bà khách ngưỡng mộ người đã tìm ra vi trùng dịch hạch."
   },
   {
    "q": "Trong bài <i>Bác sĩ Y-éc-xanh</i>, vì sao bà khách ao ước được gặp Y-éc-xanh?",
    "o": [
     "Vì ngưỡng mộ và tò mò",
     "Vì muốn nhờ ông chữa răng",
     "Vì muốn mua nhà của ông",
     "Vì muốn học tiếng Pháp"
    ],
    "e": "Bà khách ao ước gặp ông phần vì ngưỡng mộ, phần vì tò mò."
   },
   {
    "q": "Trong bài <i>Bác sĩ Y-éc-xanh</i>, Y-éc-xanh khác tưởng tượng của bà khách thế nào?",
    "o": [
     "Ông mặc quần áo ka ki cũ, trông như khách đi tàu hạng ba",
     "Ông mặc áo vàng, đeo nhiều đồ quý",
     "Ông rất cao lớn như người khổng lồ",
     "Ông có rất nhiều người hầu"
    ],
    "e": "Trong bộ quần áo ka ki sờn cũ, ông trông như một khách đi tàu ngồi toa hạng ba."
   },
   {
    "q": "Câu nói nào trong bài <i>Bác sĩ Y-éc-xanh</i> cho thấy Y-éc-xanh rất yêu Tổ quốc của mình?",
    "o": [
     "Người ta không thể nào sống mà không có Tổ quốc",
     "Tôi thích sống ở biển",
     "Tôi muốn về hưu",
     "Trái Đất rất rộng lớn"
    ],
    "e": "Ông nói: “Tôi là người Pháp. Mãi mãi tôi là công dân Pháp. Người ta không thể nào sống mà không có Tổ quốc”."
   },
   {
    "q": "Trong bài <i>Bác sĩ Y-éc-xanh</i>, Y-éc-xanh nói “ngôi nhà của chúng ta” là gì?",
    "o": [
     "Trái Đất",
     "Nước Pháp",
     "Thành phố Nha Trang",
     "Phòng thí nghiệm"
    ],
    "e": "Trái Đất đích thực là ngôi nhà của chúng ta."
   },
   {
    "q": "Câu “Những đứa con trong nhà phải thương yêu và có bổn phận giúp đỡ lẫn nhau” trong bài <i>Bác sĩ Y-éc-xanh</i> cho thấy ông là người thế nào?",
    "o": [
     "Giàu lòng yêu thương mọi người",
     "Ích kỉ, chỉ lo cho mình",
     "Nóng nảy, khó tính",
     "Nhút nhát, ít nói"
    ],
    "e": "Câu nói cho thấy Y-éc-xanh giàu lòng yêu thương người khác."
   },
   {
    "q": "Trong bài <i>Bác sĩ Y-éc-xanh</i>, Y-éc-xanh là hiệu trưởng đầu tiên của trường nào?",
    "o": [
     "Trường Đại học Y khoa Hà Nội",
     "Trường tiểu học Nha Trang",
     "Trường Đại học ở Pháp",
     "Trường dạy thể thao"
    ],
    "e": "Ông là hiệu trưởng đầu tiên của Trường Đại học Y khoa Hà Nội."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Bác sĩ Y-éc-xanh</i>, Y-éc-xanh là người tìm ra vi trùng dịch hạch.",
    true,
    "Bà khách ngưỡng mộ người đã tìm ra vi trùng dịch hạch."
   ],
   [
    "Trong bài <i>Bác sĩ Y-éc-xanh</i>, Y-éc-xanh ăn mặc rất sang trọng, lộng lẫy.",
    false,
    "Ông mặc bộ quần áo ka ki sờn cũ, rất giản dị."
   ],
   [
    "Trong bài <i>Bác sĩ Y-éc-xanh</i>, Y-éc-xanh coi Trái Đất là ngôi nhà chung.",
    true,
    "Ông nói: Trái Đất đích thực là ngôi nhà của chúng ta."
   ]
  ],
  "viet": {
   "t": "Viết tên người, tên địa lí nước ngoài",
   "rule": "Tên nước ngoài phiên âm viết hoa chữ đầu mỗi bộ phận, giữa các tiếng có gạch nối (An-đéc-xen, Xơ-un). Tên nước ngoài đọc theo âm Hán Việt viết như tên Việt Nam (Pháp, Hy Lạp, Đan Mạch).",
   "qs": [
    {
     "q": "Tên người nước ngoài nào viết đúng?",
     "o": [
      "An-đéc-xen",
      "An đéc xen",
      "an-đéc-xen",
      "An-Đéc-Xen"
     ],
     "e": "Viết đúng là <b>An-đéc-xen</b>."
    },
    {
     "q": "Chọn tên người nước ngoài viết đúng:",
     "o": [
      "Oan Đi-xni",
      "Oan đi-xni",
      "oan Đi-xni",
      "Oan Đi xni"
     ],
     "e": "Mỗi bộ phận viết hoa chữ đầu, các tiếng trong bộ phận nối bằng gạch nối."
    },
    {
     "q": "Tên địa lí nước ngoài nào viết đúng?",
     "o": [
      "Xơ-un",
      "Xơ un",
      "xơ-un",
      "Xơ-Un"
     ],
     "e": "Viết đúng là <b>Xơ-un</b>."
    },
    {
     "q": "Tên nước nào viết đúng?",
     "o": [
      "Đan Mạch",
      "Đan mạch",
      "đan Mạch",
      "Đan-Mạch"
     ],
     "e": "Tên đọc theo âm Hán Việt viết như tên Việt Nam: <b>Đan Mạch</b>."
    }
   ]
  },
  "ltvc": null
 },
 {
  "tap": 2,
  "no": 30,
  "title": "Một mái nhà chung",
  "kind": "bài thơ",
  "author": "Định Hải",
  "story": "Bài thơ kể về mái nhà riêng của nhiều con vật: nhà của chim có lá biếc, nhà của cá có sóng xanh, nhà của dím ở trong lòng đất, còn nhà của ốc là chiếc vỏ tròn vo. Các bạn nhỏ cũng có mái nhà riêng của mình. Nhưng tất cả muôn loài đều sống chung dưới một mái nhà là bầu trời xanh rực rỡ cầu vồng. Bài thơ nhắc chúng ta sống thân ái và cùng giữ gìn mái nhà chung.",
  "sum": [
   "Bài thơ nói về mái nhà riêng của chim, cá, dím, ốc và các bạn nhỏ.",
   "Mái nhà chung của muôn loài là bầu trời xanh, có cầu vồng bảy sắc.",
   "Mọi người cần sống thân ái và cùng bảo vệ mái nhà chung là Trái Đất.",
   "Em cần học thuộc lòng các khổ thơ em thích."
  ],
  "words": [
   [
    "Muôn loài",
    "tất cả các loài vật, cây cỏ"
   ],
   [
    "Cầu vồng",
    "dải màu bảy sắc hiện trên trời sau mưa"
   ]
  ],
  "doc": [
   {
    "q": "Bài thơ <i>Một mái nhà chung</i> nhắc đến mái nhà riêng của những con vật nào?",
    "o": [
     "Chim, cá, dím, ốc",
     "Gà, vịt, lợn, bò",
     "Hổ, báo, voi, khỉ",
     "Chó, mèo, chuột, thỏ"
    ],
    "e": "Bài thơ nhắc tới nhà riêng của chim, cá, dím, ốc."
   },
   {
    "q": "Trong bài <i>Một mái nhà chung</i>, mái nhà của chim có gì?",
    "o": [
     "Lá biếc",
     "Sóng xanh",
     "Đất sâu",
     "Vỏ tròn"
    ],
    "e": "Mái nhà của chim có lá."
   },
   {
    "q": "Trong bài <i>Một mái nhà chung</i>, mái nhà của cá có gì?",
    "o": [
     "Sóng nước",
     "Lá cây",
     "Đất",
     "Mây trắng"
    ],
    "e": "Mái nhà của cá có sóng."
   },
   {
    "q": "Trong bài <i>Một mái nhà chung</i>, mái nhà của dím ở đâu?",
    "o": [
     "Trong lòng đất",
     "Trên ngọn cây",
     "Dưới biển",
     "Trên mây"
    ],
    "e": "Mái nhà của dím có đất, nằm sâu trong lòng đất."
   },
   {
    "q": "Trong bài <i>Một mái nhà chung</i>, mái nhà của ốc là gì?",
    "o": [
     "Chính chiếc vỏ của ốc",
     "Một chiếc lá to",
     "Một hang đá",
     "Một tổ rơm"
    ],
    "e": "Ốc mang nhà theo mình: chiếc vỏ tròn."
   },
   {
    "q": "Trong bài <i>Một mái nhà chung</i>, mái nhà chung của muôn loài là gì?",
    "o": [
     "Bầu trời xanh",
     "Một ngôi nhà rông",
     "Một cánh rừng",
     "Một con sông"
    ],
    "e": "Mái nhà chung của muôn loài là bầu trời xanh đến vô cùng."
   },
   {
    "q": "Trong bài <i>Một mái nhà chung</i>, trên mái nhà chung rực rỡ hình ảnh gì?",
    "o": [
     "Cầu vồng bảy sắc",
     "Pháo hoa",
     "Đèn lồng",
     "Hoa phượng"
    ],
    "e": "Vòm trời cao rực rỡ bảy sắc cầu vồng."
   },
   {
    "q": "Bài thơ <i>Một mái nhà chung</i> muốn nhắn nhủ điều gì?",
    "o": [
     "Muôn loài sống chung, cần thân ái và giữ gìn mái nhà chung",
     "Mỗi loài nên sống riêng, không chơi với ai",
     "Chỉ con người mới có nhà",
     "Nhà riêng quan trọng hơn tất cả"
    ],
    "e": "Mọi loài cùng sống dưới một mái nhà chung, cần yêu thương và bảo vệ nó."
   }
  ],
  "tf": [
   [
    "Trong bài <i>Một mái nhà chung</i>, mái nhà chung của muôn loài là bầu trời xanh.",
    true,
    "Mái nhà chung là bầu trời xanh, có cầu vồng bảy sắc."
   ],
   [
    "Trong bài <i>Một mái nhà chung</i>, mái nhà của cá ở trên ngọn cây.",
    false,
    "Mái nhà của cá có sóng nước."
   ],
   [
    "Trong bài <i>Một mái nhà chung</i>, bài thơ nhắc đến mái nhà của dím.",
    true,
    "Bài thơ nhắc đến nhà của chim, cá, dím, ốc."
   ]
  ],
  "viet": {
   "t": "Ôn chữ viết hoa M, N, V (kiểu 2)",
   "rule": "Viết hoa chữ cái đầu câu, đầu dòng thơ và tên riêng. Ví dụ: <b>Việt Nam</b>, <b>Tháp Mười</b>, <b>Bác Hồ</b>.",
   "qs": [
    {
     "q": "Tìm tên riêng viết đúng:",
     "o": [
      "Việt Nam",
      "việt nam",
      "Việt nam",
      "việt Nam"
     ],
     "e": "Viết hoa chữ đầu mỗi tiếng: <b>Việt Nam</b>."
    },
    {
     "q": "Trong câu “Tháp Mười đẹp nhất bông sen / Việt Nam đẹp nhất có tên Bác Hồ”, những tên riêng nào?",
     "o": [
      "Tháp Mười, Việt Nam, Bác Hồ",
      "bông sen, tên",
      "đẹp nhất, có",
      "Tháp, sen"
     ],
     "e": "Các tên riêng: <b>Tháp Mười</b>, <b>Việt Nam</b>, <b>Bác Hồ</b>."
    },
    {
     "q": "Tên riêng nào em chép vào vở?",
     "o": [
      "Tháp Mười",
      "Tháp mười",
      "tháp Mười",
      "tháp mười"
     ],
     "e": "Viết đúng là <b>Tháp Mười</b>."
    }
   ]
  },
  "ltvc": {
   "t": "Từ ngữ về Trái Đất. Câu cảm, câu khiến",
   "rule": "Từ ngữ về Trái Đất gồm: dạng địa hình (biển, sông, núi, sa mạc), hoạt động bảo vệ (trồng rừng, tiết kiệm nước), hoạt động gây hại (phá rừng, dùng túi ni lông). Có thể thêm <i>quá, nhỉ</i> để thành câu cảm; thêm <i>hãy, nhé</i> để thành câu khiến.",
   "qs": [
    {
     "q": "Từ nào chỉ một dạng địa hình của Trái Đất?",
     "o": [
      "sa mạc",
      "trồng rừng",
      "phá rừng",
      "tiết kiệm nước"
     ],
     "e": "<b>Sa mạc</b> là một dạng địa hình."
    },
    {
     "q": "Hoạt động nào giúp bảo vệ Trái Đất?",
     "o": [
      "bảo vệ động vật hoang dã",
      "sử dụng túi ni lông",
      "lãng phí nước",
      "phá rừng"
     ],
     "e": "Bảo vệ động vật hoang dã là hoạt động bảo vệ Trái Đất."
    },
    {
     "q": "Hoạt động nào gây hại cho Trái Đất?",
     "o": [
      "phá rừng",
      "trồng rừng",
      "tiết kiệm nước sạch",
      "nhặt rác"
     ],
     "e": "<b>Phá rừng</b> gây hại cho Trái Đất."
    },
    {
     "q": "Chuyển câu “Nước hồ trong xanh.” thành câu cảm, câu nào đúng?",
     "o": [
      "Nước hồ trong xanh quá!",
      "Nước hồ có trong xanh không?",
      "Hãy làm nước hồ trong xanh.",
      "Nước hồ ở đâu?"
     ],
     "e": "Thêm từ <i>quá</i> và dấu chấm than để bộc lộ cảm xúc."
    },
    {
     "q": "Chuyển câu “Cả lớp có ý thức tiết kiệm giấy viết.” thành câu khiến, câu nào đúng?",
     "o": [
      "Cả lớp hãy có ý thức tiết kiệm giấy viết nhé!",
      "Cả lớp tiết kiệm giấy viết quá!",
      "Cả lớp có tiết kiệm giấy viết không?",
      "Cả lớp tiết kiệm giấy viết."
     ],
     "e": "Thêm <i>hãy</i>, <i>nhé</i> để nêu yêu cầu, đề nghị."
    },
    {
     "q": "Câu nào bộc lộ cảm xúc (câu cảm)?",
     "o": [
      "Ánh nắng rực rỡ nhỉ!",
      "Chúng ta hãy bỏ rác đúng nơi quy định nhé!",
      "Ánh nắng chiếu xuống sân.",
      "Hôm nay có nắng không?"
     ],
     "e": "Câu bộc lộ cảm xúc về ánh nắng."
    }
   ]
  }
 }
];

  const SEEN = new Set();
  const LESSONS = DATA.map((d) => {
    const id = `tv3-t${d.tap}-b${d.no}`, c = (k) => `${id}-${k}`;
    const qs = [];
    const add = (q) => { if (SEEN.has(q.q)) q = { ...q, q: `${q.q} (ôn bài <i>${d.title}</i>)` }; if (SEEN.has(q.q)) return; SEEN.add(q.q); qs.push(q); };
    const mcq = (code, x) => add({ c: code, t: 'mcq', q: x.q, o: x.o, e: x.e });
    d.doc.forEach((x) => mcq(c('doc'), x));
    d.tf.forEach(([s, a, e]) => add({ c: c('doc'), t: 'tf', q: s, a, e }));
    const kind = /^truyện/.test(d.kind) ? 'truyện' : /^văn bản thông tin/.test(d.kind) ? 'văn bản thông tin' : d.kind;
    const KINDS = ['truyện', 'bài thơ', 'văn bản thông tin', 'lá thư', 'nhật kí', 'bài văn miêu tả'];
    if (KINDS.includes(kind)) mcq(c('doc'), { q: `Bài <i>${d.title}</i> (Tiếng Việt 3, Tập ${d.tap}) thuộc thể loại nào?`, o: [kind].concat(KINDS.filter((k) => k !== kind).slice(0, 3)), e: `<i>${d.title}</i> là ${d.kind}${d.author ? ` (${d.author})` : ''}.` });
    (d.viet ? d.viet.qs : []).forEach((x) => mcq(c('viet'), x));
    (d.ltvc ? d.ltvc.qs : []).forEach((x) => mcq(c('ltvc'), x));
    return { id, tap: d.tap, part: partOf(d.tap, d.no), no: d.no, title: d.title, summary: d.sum, questions: qs, raw: d };
  });

  const SUBJECT = { id: 'tiengviet', grade: 3, name: 'Tiếng Việt', book: 'Kết nối tri thức', icon: '📖', parts: PARTS, lessons: LESSONS, WRITE };
  const api = { SUBJECT };
  if (node) module.exports = api;
  else (root.ONTAP_SUBJECTS = root.ONTAP_SUBJECTS || []).push(SUBJECT);
})(typeof window !== 'undefined' ? window : globalThis);
