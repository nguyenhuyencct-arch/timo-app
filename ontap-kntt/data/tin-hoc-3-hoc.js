/*
 * Phần HỌC BÀI của Tin học 3 (Kết nối tri thức): mỗi bài chia theo các mục như trong sách.
 * Cấu trúc và khối trình bày giống data/cong-nghe-3-hoc.js.
 */
(function (root) {
  'use strict';
  const pairs = (rows) => `<div class="pairs">${rows.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
  const steps = (rows) => `<ol class="steps">${rows.map((r) => `<li>${r}</li>`).join('')}</ol>`;
  const list = (cls, rows) => `<ul class="${cls}">${rows.map((r) => `<li>${r}</li>`).join('')}</ul>`;

  const LEARN = {
    'th3-b1': [
      { t: 'Thông tin và quyết định', ask: 'tt-qd',
        html: `<p>Những điều em biết được (nhìn thấy, nghe thấy, đọc được…) là <b>thông tin</b>. Từ thông tin, em suy nghĩ rồi đưa ra <b>quyết định</b>.</p>
          ${pairs([['⏰ Thông tin', 'Chuông đồng hồ báo thức reo.'], ['🛏️ Quyết định', 'Minh thức dậy, vệ sinh cá nhân, ăn sáng rồi đi học.']])}
          ${pairs([['🌧️ Thông tin', 'Mẹ chuẩn bị đi làm, trời mưa.'], ['🧥 Quyết định', 'Khoa đưa áo mưa cho mẹ.']])}` },
      { t: 'Vai trò của thông tin trong quyết định', ask: 'tt-vaitro',
        html: `<p><b>Cần phải có thông tin để ra quyết định.</b></p>
          <p>Ví dụ: Thời khoá biểu hôm nay có tiết Giáo dục thể chất (thông tin) → Minh mang giày thể thao đi học (quyết định).</p>
          <p class="tip">Khi thông tin thay đổi, quyết định cũng có thể thay đổi: <i>Nếu trời không mưa em đi đá bóng, nếu trời mưa em ở nhà đọc truyện.</i></p>` },
      { t: 'Ba dạng thông tin thường gặp', ask: 'tt-dang',
        html: `${pairs([['🔤 Dạng chữ', 'Tên trường trên cổng, câu tục ngữ trên tấm biển, chữ trên thùng rác.'], ['🖼️ Dạng hình ảnh', 'Bức tranh, tấm ảnh, hình vẽ.'], ['🔊 Dạng âm thanh', 'Tiếng chim hót, tiếng chuông, tiếng nhạc.']])}
          <p class="tip">Mắt giúp em nhận thông tin dạng chữ và hình ảnh; tai giúp em nhận thông tin dạng âm thanh.</p>` },
    ],

    'th3-b2': [
      { t: 'Con người xử lí thông tin', ask: 'xl-nao',
        html: `<p>Khi hát theo video: <b>tai</b> nghe tiếng nhạc, <b>mắt</b> theo dõi lời bài hát (thu nhận thông tin). <b>Bộ não</b> kết hợp lời và nhạc rồi điều khiển em hát.</p>
          <p class="tip"><b>Bộ não</b> là nơi xử lí thông tin, tạo ra quyết định, điều khiển suy nghĩ và hành động của con người.</p>` },
      { t: 'Thông tin thu nhận và kết quả xử lí', ask: 'xl-ketqua',
        html: `${pairs([['📥 Thông tin được thu nhận', 'Dây diều bị chùng, diều không lên cao.'], ['📤 Kết quả xử lí', 'Người thả diều chạy ngược chiều gió để dây diều căng ra.']])}
          ${pairs([['📥 Thông tin', 'Câu chuyện hay bố kể cho Minh.'], ['📤 Kết quả', 'Minh quyết định kể lại cho An và Khoa.']])}` },
      { t: 'Máy xử lí thông tin', ask: 'xl-may',
        html: `<p>Nhiều thiết bị cũng tiếp nhận thông tin để quyết định hành động: ti vi, máy giặt, điều hoà, quạt có điều khiển, bếp từ…</p>
          ${steps(['Em bấm số 3 trên điều khiển ti vi.', 'Ti vi nhận thông tin "số 3".', 'Bộ phận xử lí quyết định chuyển kênh.', 'Ti vi hiển thị kênh số 3.'])}
          <p class="tip">Điểm giống nhau của các thiết bị này: đều <b>thu nhận, xử lí thông tin rồi quyết định hành động</b>.</p>` },
    ],

    'th3-b3': [
      { t: 'Các bộ phận cơ bản của máy tính để bàn', explore: 'pc', ask: 'pc-bophan',
        html: `<p>Chạm vào từng bộ phận trên hình để xem tên. Máy tính để bàn có 4 bộ phận cơ bản:</p>
          ${pairs([['🖥️ Màn hình', 'Hiển thị kết quả làm việc của máy tính.'], ['🗄️ Thân máy', 'Chứa bộ xử lí, điều khiển mọi hoạt động của máy tính.'], ['⌨️ Bàn phím', 'Gõ phím để nhập thông tin vào máy tính.'], ['🖱️ Chuột', 'Giúp điều khiển máy tính thuận lợi hơn.']])}
          <p class="tip">Muốn nghe âm thanh, máy tính cần có thêm <b>loa</b>. Máy in cũng là thiết bị gắn thêm, không phải bộ phận cơ bản.</p>` },
      { t: 'Một số loại máy tính thông dụng khác', ask: 'pc-loai',
        html: `${pairs([['💻 Máy tính xách tay', 'Màn hình, bàn phím gắn liền với thân máy; có vùng cảm ứng thay cho chuột.'], ['📱 Máy tính bảng, điện thoại thông minh', '<b>Màn hình cảm ứng</b> vừa hiển thị, vừa dùng để chạm, gõ đưa thông tin vào (thay chuột và bàn phím).']])}` },
      { t: 'An toàn về điện khi sử dụng máy tính', ask: 'pc-dien',
        html: `${list('do', ['Thấy dây điện hở, ổ cắm lỏng, dây chuột/bàn phím bị tuột: <b>báo thầy cô, người lớn</b>.', 'Ngửi thấy mùi khét: <b>chạy ra ngoài báo người lớn</b>.', 'Vệ sinh bàn phím bằng chổi phủi bụi, khăn mềm khô.'])}
          ${list('dont', ['Tự ý cắm, rút dây điện, dây nối máy tính.', 'Dùng khăn ướt, nước để lau máy tính.', 'Để đồ ăn, nước uống gần máy tính.'])}
          <p class="warn">Dây nối với ổ điện rất nguy hiểm, có thể gây điện giật, cháy nổ.</p>` },
    ],

    'th3-b4': [
      { t: 'Tư thế ngồi khi sử dụng máy tính', ask: 'tt-ngoi',
        html: `${list('do', ['Lưng thẳng, vai thả lỏng.', 'Mắt ngang tầm màn hình, cách màn hình <b>50–80 cm</b>.', 'Tay đặt ngang tầm bàn phím, chuột ở bên tay phải.', 'Hai chân đặt trên mặt sàn.', 'Nghỉ ngơi sau khoảng <b>30 phút</b> sử dụng.'])}
          <p class="warn">Ngồi sai tư thế dễ bị <b>cong vẹo cột sống</b> và <b>cận thị</b>.</p>` },
      { t: 'Chuột máy tính', explore: 'mouse', ask: 'chuot-cam',
        html: `<p>Chạm vào từng bộ phận của chuột trên hình. Chuột thường có <b>nút trái, nút phải, nút cuộn</b>.</p>
          <p><b>Cầm chuột đúng:</b> tay phải úp lên chuột, ngón trỏ ở nút trái, ngón giữa ở nút phải, ngón cái và các ngón còn lại giữ hai bên thân chuột.</p>
          <p class="tip">Di chuyển chuột trên bàn thì <b>con trỏ chuột</b> trên màn hình di chuyển theo.</p>` },
      { t: 'Các thao tác với chuột', ask: 'chuot-thaotac',
        html: `${pairs([['Di chuyển chuột', 'Đưa con trỏ đến vị trí cần.'], ['Nháy chuột', 'Nhấn nút trái một lần rồi thả: chọn biểu tượng, chọn lệnh.'], ['Nháy nút phải chuột', 'Mở bảng chọn.'], ['Nháy đúp chuột', 'Nháy nhanh hai lần nút trái: khởi động phần mềm, mở thư mục.'], ['Kéo thả chuột', 'Nhấn giữ nút trái, di chuyển rồi thả: di chuyển biểu tượng.']])}` },
      { t: 'Bật, tắt máy tính và lưu ý', ask: 'tat-may',
        html: `<p><b>Bật máy:</b> kiểm tra máy đã nối điện, nhấn nút công tắc trên thân máy và màn hình, chờ máy khởi động xong.</p>
          <p><b>Tắt máy đúng cách:</b></p>
          ${steps(['Đóng các phần mềm đang mở.', 'Nháy <b>Start</b> (góc dưới, bên trái).', 'Nháy <b>Power</b>.', 'Nháy <b>Shut down</b>.', 'Nhấn công tắc để tắt màn hình.'])}
          ${list('dont', ['Nhấn công tắc trên thân máy để tắt máy.', 'Ngắt điện khi máy đang hoạt động.', 'Tự ý xoá biểu tượng trên màn hình nền.', 'Di chuyển màn hình, thân máy khi máy đang chạy.'])}` },
    ],

    'th3-b5': [
      { t: 'Khu vực chính của bàn phím', explore: 'kb', ask: 'kb-khuvuc',
        html: `<p>Chạm vào từng hàng phím trên hình. Khu vực chính có <b>5 hàng</b>:</p>
          ${steps(['Hàng phím số', 'Hàng phím trên', '<b>Hàng phím cơ sở</b> (có phím F và J)', 'Hàng phím dưới', 'Hàng phím chứa dấu cách'])}` },
      { t: 'Cách đặt tay trên bàn phím', ask: 'kb-fj',
        html: `<p>Khi gõ, em đặt tay ở <b>vị trí xuất phát trên hàng phím cơ sở</b>:</p>
          ${list('pts', ['Hai ngón trỏ đặt lên hai phím có gờ <b>F</b> và <b>J</b>.', 'Hai ngón cái đặt trên <b>phím cách</b>.', 'Các ngón còn lại đặt lên các phím bên cạnh trên hàng cơ sở (A S D … K L).'])}
          <p class="tip">Gờ nhỏ trên phím F và J giúp ngón trỏ tìm đúng chỗ mà không cần nhìn.</p>` },
      { t: 'Gõ phím đúng cách', ask: 'kb-xuatphat',
        html: `${list('do', ['Mỗi ngón tay gõ đúng các phím mình phụ trách ở hàng trên và hàng dưới.', 'Gõ xong, đưa ngón tay về vị trí xuất phát trên hàng phím cơ sở.'])}` },
      { t: 'Luyện gõ với Kiran’s Typing Tutor', ask: 'kb-kiran',
        html: `${steps(['Nháy đúp biểu tượng phần mềm để khởi động.', 'Nhập tên vào ô <b>User Name</b>.', 'Chọn <b>Typing Practice</b>.', 'Chọn hàng phím luyện tập ở mục <b>Course</b>.', 'Luyện nhiều lần, so sánh độ chính xác và số từ gõ trong một phút.'])}
          <p class="tip">Phím cần gõ được tô màu, góc dưới màn hình có gợi ý ngón tay gõ phím.</p>` },
    ],

    'th3-b6': [
      { t: 'Thông tin trên Internet', ask: 'net-xem',
        html: `<p>Khi truy cập <b>Internet</b>, em có thể:</p>
          ${list('pts', ['Xem tin tức, lịch thi đấu bóng đá, dự báo thời tiết.', 'Xem chương trình giải trí: phim hoạt hình, ca nhạc, video danh lam thắng cảnh.', 'Tra cứu thông tin cho bài học.', 'Nói chuyện, hỏi thăm ông bà, người thân ở xa.'])}` },
      { t: 'Khám phá thông tin trên Internet', ask: 'net-kho',
        html: `<p>Internet là <b>kho thông tin khổng lồ</b>: đa dạng, phong phú và được <b>cập nhật thường xuyên</b>. Thông tin không có sẵn trong máy tính vẫn có thể tìm trên Internet.</p>
          <p class="tip">An xem dự báo thời tiết trên Internet, thấy thứ Hai có mưa dông nên đề nghị lớp tổ chức lễ kết nạp Đội trong lớp học.</p>` },
      { t: 'Thông tin phù hợp trên Internet', ask: 'net-phuhop',
        html: `<p>Không phải thông tin nào trên Internet cũng phù hợp với em: có thông tin <b>không chính xác</b>, khó hiểu, thậm chí có nội dung xấu, bạo lực.</p>
          ${list('do', ['Dùng Internet khi được bố mẹ, thầy cô <b>cho phép và hướng dẫn</b>.', 'Gặp nội dung lạ, đáng sợ: báo ngay người lớn.'])}
          ${list('dont', ['Tin ngay mọi thông tin trên mạng.', 'Xem trang có nội dung bạo lực.'])}` },
    ],

    'th3-b7': [
      { t: 'Sắp xếp hợp lí', ask: 'sx-loiich',
        html: `<p>Đồ vật được <b>sắp xếp theo nhóm</b> sẽ dễ quản lí và <b>tìm nhanh hơn</b> so với để lẫn lộn.</p>
          ${list('pts', ['Cửa hàng xếp hàng hoá theo từng nhóm để khách dễ tìm.', 'Tủ quần áo chia ngăn quần, ngăn áo; trong ngăn áo chia chồng áo dài tay, áo cộc tay.', 'Góc học tập xếp riêng sách giáo khoa, vở viết, truyện.'])}` },
      { t: 'Sắp xếp theo yêu cầu', ask: 'sx-nhom',
        html: `<p><b>Sắp xếp</b> là phân loại đồ vật, dữ liệu vào các <b>nhóm</b> sao cho những thứ trong mỗi nhóm có một số <b>đặc điểm chung</b>.</p>
          ${pairs([['Thiết bị của máy tính', 'Màn hình, chuột, thân máy, bàn phím'], ['Thiết bị trong gia đình', 'Nồi cơm điện, máy sấy tóc, tủ lạnh, quạt điện'], ['Số lẻ / số chẵn', '1, 3, 5… 19 / 2, 4, 6… 20']])}` },
      { t: 'Chia nhỏ nhóm để tìm nhanh hơn', ask: 'sx-chiatiep',
        html: `${steps(['Chia thẻ con vật thành: <b>dưới nước</b> (cá mập, tôm, cá hề) và <b>trên cạn</b>.', 'Chia tiếp nhóm trên cạn: <b>sống trong rừng</b> (voi, sư tử) và <b>nuôi trong nhà</b> (mèo, chó, ngựa).', 'Tìm thẻ con voi: trên cạn → trong rừng.'])}
          <p class="tip">Nhóm càng nhỏ, các thứ trong nhóm càng giống nhau nên tìm càng nhanh.</p>` },
    ],

    'th3-b8': [
      { t: 'Sơ đồ hình cây', ask: 'cay-dn',
        html: `<p>Có thể biểu diễn một cách sắp xếp, phân loại bằng <b>sơ đồ hình cây</b>: có <b>gốc</b> và chia thành các <b>nhánh</b>.</p>
          <p>Ví dụ: Cây sở thích có gốc "Sở thích", các cành: Thể thao (đá bóng, nhảy dây), Học tập, Giải trí, Làm việc nhà…</p>
          <p class="tip">Sơ đồ không có gốc, không chia nhánh thì không phải sơ đồ hình cây.</p>` },
      { t: 'Tệp, thư mục, ổ đĩa', ask: 'tep-tm',
        html: `${pairs([['📄 Tệp', 'Thông tin trong máy tính được lưu thành các tệp, có tên và biểu tượng (ví dụ: thoi khoa bieu.pdf).'], ['📁 Thư mục', 'Chứa các tệp và thư mục con, giúp sắp xếp, tìm kiếm dễ dàng. Biểu tượng thường giống chiếc kẹp giấy màu vàng.'], ['💽 Ổ đĩa', 'Nơi chứa thư mục và tệp, còn gọi là <b>thư mục gốc</b> (ổ C:, ổ D:).']])}` },
      { t: 'Cây thư mục trong máy tính', fig: 'folder-tree', ask: 'cay-hinh',
        html: `<p>Ổ đĩa, thư mục và tệp được sắp xếp theo <b>sơ đồ hình cây</b>. Trong hình: ổ D: là gốc; thư mục Truyen tranh chứa 3 thư mục con và tệp Anh.jpg.</p>
          ${list('pts', ['Một ổ đĩa chứa được nhiều thư mục.', 'Một thư mục chứa được nhiều tệp và thư mục con.', '<b>Không</b> có hai thư mục con cùng tên trong một thư mục.', 'Hai tệp cùng tên có thể nằm ở hai thư mục khác nhau.'])}` },
    ],

    'th3-b9': [
      { t: 'Mở cửa sổ làm việc với tệp và thư mục', ask: 'tm-mo',
        html: `${steps(['<b>Nháy đúp</b> vào biểu tượng cửa sổ tệp và thư mục trên màn hình nền.', 'Nháy <b>This PC</b> ở khung bên trái để thấy các ổ đĩa ở khung bên phải.', 'Nháy đúp vào ổ đĩa (ví dụ C:) để xem bên trong.'])}` },
      { t: 'Tạo thư mục mới', ask: 'tm-tao',
        html: `${steps(['Chọn nơi tạo (ví dụ ổ D: ở khung bên trái).', 'Trong dải lệnh <b>Home</b>, chọn <b>New Folder</b>.', 'Thư mục mới có tên <b>New folder</b>: gõ tên mới, ví dụ "Truyen tranh".', 'Nhấn phím <b>Enter</b> để kết thúc.'])}` },
      { t: 'Đổi tên, xoá thư mục', ask: 'tm-doiten',
        html: `${pairs([['✏️ Đổi tên', 'Nháy chọn thư mục → Home → <b>Rename</b> → gõ tên mới → Enter.'], ['🗑️ Xoá', 'Nháy chọn thư mục → Home → <b>Delete</b> (hoặc nhấn phím Delete).']])}
          <p class="warn">Chỉ xoá thư mục của em. Không tự ý xoá thư mục, tệp của người khác.</p>` },
      { t: 'Tìm tệp trong thư mục', ask: 'tm-tim',
        html: `${steps(['Mở cửa sổ làm việc với tệp và thư mục.', 'Lần lượt mở các thư mục theo yêu cầu (nháy đúp ở khung phải hoặc mở ở khung trái) đến khi thấy tệp.'])}
          <p class="tip">Ví dụ tìm Anh.jpg: mở ổ D: → nháy đúp thư mục Truyen tranh → thấy tệp Anh.jpg.</p>` },
    ],

    'th3-b10': [
      { t: 'Lưu trữ, trao đổi thông tin nhờ máy tính', ask: 'bv-traodoi',
        html: `<p>Máy tính lưu được thông tin của em và gia đình: họ tên, địa chỉ, ngày sinh, số điện thoại, mật khẩu, ảnh gia đình, giọng nói, tài liệu học tập…</p>
          ${pairs([['💾 Qua thiết bị nhớ', 'USB, thẻ nhớ.'], ['🌐 Qua Internet', 'Thư điện tử, tin nhắn…']])}` },
      { t: 'Vì sao phải bảo vệ thông tin?', ask: 'bv-hai',
        html: `<p>Khi trao đổi, thông tin có thể <b>bị lộ</b> nếu em không cẩn thận. Kẻ xấu có thể dùng thông tin bí mật của em để <b>đe doạ, bắt nạt, lừa đảo, mạo danh</b>.</p>
          <p class="warn">Không chia sẻ lên mạng: họ tên và địa chỉ nhà, số điện thoại, nơi làm việc của bố mẹ.</p>` },
      { t: 'Cách bảo vệ thông tin', ask: 'bv-cach',
        html: `${list('do', ['Bảo vệ mật khẩu, không nói cho người khác.', 'Đặt mật khẩu cho máy tính để người khác không tự ý dùng.', 'Tìm hiểu cách dùng Internet hợp lí để tự bảo vệ mình.'])}
          ${list('dont', ['Cung cấp tên, địa chỉ cho người lạ.', 'Gửi, nhận tệp từ người không quen biết.'])}` },
    ],

    'th3-b11': [
      { t: 'Phần mềm trình chiếu', ask: 'tc-dung',
        html: `<p><b>Phần mềm trình chiếu</b> giúp em tạo bài trình chiếu gồm nhiều <b>trang chiếu</b> có chữ, hình ảnh để giới thiệu trước lớp.</p>
          <p>Khởi động: <b>nháy đúp</b> vào biểu tượng phần mềm trên màn hình nền.</p>` },
      { t: 'Nhập chữ, thêm trang, thêm hình', ask: 'tc-them',
        html: `${steps(['Nháy vào khung trên trang chiếu và gõ chữ (ví dụ: tên chủ đề).', 'Thêm trang chiếu mới: lệnh <b>New Slide</b> hoặc nhấn <b>Ctrl + M</b>.', 'Thêm hình: <b>Insert → Pictures</b>, chọn ảnh.', 'Kéo thả để di chuyển hình; kéo nút ở góc hình để đổi kích thước.'])}` },
      { t: 'Trình chiếu và lưu bài', ask: 'tc-luu',
        html: `${pairs([['▶️ Trình chiếu toàn màn hình', 'Nháy nút Slide Show hoặc nhấn <b>F5</b>.'], ['💾 Lưu bài', 'Bảng chọn <b>File → Save</b>, chọn thư mục, gõ tên tệp, nhấn Save.']])}
          <p class="tip">Nên lưu bài vào thư mục phù hợp để lần sau dễ tìm.</p>` },
    ],

    'th3-b12': [
      { t: 'Phần mềm khám phá thế giới tự nhiên', ask: 'tn-phanmem',
        html: `<p>Phần mềm <b>Kids Games Learning Science</b> giúp em khám phá Hệ Mặt Trời và vòng đời của động vật.</p>
          ${steps(['Nháy đúp biểu tượng để mở phần mềm.', 'Nháy biểu tượng Hệ Mặt Trời, chọn nhân vật.', '<b>Kéo thả</b> các bộ phận để lắp ráp tên lửa.', 'Chọn hành tinh, nháy chuột sang trái hoặc phải tên lửa để lấy sao, tránh thiên thạch.', 'Quan sát hành tinh khi tên lửa về đích, ghi lại đặc điểm.'])}` },
      { t: 'Hệ Mặt Trời', ask: 'tn-saokim',
        html: `${pairs([['✨ Kim tinh (Sao Kim)', 'Hành tinh <b>sáng nhất và nóng nhất</b>.'], ['🪐 Mộc tinh (Sao Mộc)', 'Hành tinh <b>lớn nhất</b>.'], ['☀️ Thuỷ tinh (Sao Thuỷ)', 'Hành tinh <b>gần Mặt Trời nhất</b>.']])}` },
      { t: 'Vòng đời của động vật', ask: 'tn-buom',
        html: `<p>Chọn hình ảnh và kéo thả vào đúng vị trí. Vòng đời của bướm có <b>4 giai đoạn</b>:</p>
          ${steps(['Trứng', 'Sâu bướm', 'Nhộng', 'Bướm'])}
          <p class="tip">Nhờ máy tính, em quan sát được những điều khó nhìn thấy trong thực tế.</p>` },
    ],

    'th3-b13': [
      { t: 'Cầm chuột đúng cách', explore: 'mouse', ask: 'ms-cam',
        html: `${list('do', ['Úp bàn tay phải lên chuột, bàn tay và cổ tay thẳng hàng.', 'Ngón trỏ ở nút trái, ngón giữa ở nút phải.', 'Ngón cái và các ngón còn lại giữ hai bên thân chuột.'])}
          ${list('dont', ['Cổ tay cong lên hoặc võng xuống.'])}` },
      { t: 'Luyện tập với Basic Mouse Skills', ask: 'ms-muc',
        html: `<p>Nháy đúp biểu tượng <b>Basic Mouse Skills</b>, nhấn phím bất kì để bắt đầu. Phần mềm có <b>5 mức</b>:</p>
          ${steps(['Di chuyển chuột', 'Nháy chuột', 'Nháy đúp chuột', 'Nháy nút phải chuột', 'Kéo thả chuột'])}
          <p class="tip">Ở mức 1–4, hình vuông nhỏ dần. Ở mức 5, em kéo thả biểu tượng vào cửa sổ. Xong 5 mức, phần mềm cho tổng điểm.</p>` },
      { t: 'Các phím trong Basic Mouse Skills', ask: 'ms-phim',
        html: `${pairs([['N', 'Chuyển sang mức tiếp theo'], ['F2', 'Luyện tập lại từ đầu'], ['Q', 'Kết thúc luyện tập']])}` },
      { t: 'Dùng chuột khi làm việc', ask: 'ms-nhaydup',
        html: `${list('pts', ['<b>Nháy đúp</b>: khởi động phần mềm, mở thư mục, mở tệp.', '<b>Nháy chuột</b>: chọn lệnh (ví dụ New Folder).', '<b>Lăn nút cuộn</b>: chuyển giữa các trang chiếu, cuộn trang.', '<b>Nháy nút phải</b>: mở bảng chọn.'])}` },
    ],

    'th3-b14': [
      { t: 'Thực hiện công việc theo từng bước', ask: 'cv-buoc',
        html: `<p>Nhiều việc được làm <b>theo từng bước</b>. Mỗi bước là một việc nhỏ, các bước phải theo <b>thứ tự nhất định</b>.</p>
          ${steps(['Thức dậy', 'Vệ sinh cá nhân', 'Thay quần áo', 'Ăn sáng', 'Đi giày dép, đi học'])}
          <p class="tip">Vẽ máy bay: vẽ thân → vẽ hai cánh → vẽ hai đuôi → tô màu.</p>` },
      { t: 'Chia một việc thành những việc nhỏ hơn', ask: 'cv-chia',
        html: `<p>Chia một việc thành những việc nhỏ hơn giúp <b>dễ hiểu, dễ thực hiện</b> và dễ phân công.</p>
          ${pairs([['🪥 Chải răng', 'Chải răng cửa → chải răng hàm trái → chải răng hàm phải.'], ['🧹 Trực nhật', 'Quét lớp, lau bảng, giặt giẻ lau, đổ rác.']])}` },
      { t: 'Chỉ dẫn rô-bốt', ask: 'cv-robot',
        html: `<p>Rô-bốt chỉ làm được 3 lệnh: <b>tiến 1 ô</b>, <b>quay trái</b>, <b>quay phải</b>.</p>
          <p>Ví dụ: Quay trái → Tiến 1 ô → Tiến 1 ô → Quay trái → Tiến 1 ô → Tiến 1 ô.</p>
          <p class="tip">Đổi thứ tự các lệnh thì rô-bốt sẽ đi đến chỗ khác, nên phải sắp đúng thứ tự.</p>` },
    ],

    'th3-b15': [
      { t: 'Công việc tuỳ thuộc vào điều kiện', ask: 'dk-viec',
        html: `<p>Có những việc được làm hay không <b>tuỳ thuộc vào một điều kiện</b> có xảy ra hay không.</p>
          ${pairs([['Gặp cô giáo', 'Em nói "Em chào cô ạ!"'], ['Giặt xong quần áo', 'Phơi quần áo'], ['Bị sốt', 'Cặp nhiệt độ'], ['Bút hết mực', 'Bơm mực']])}` },
      { t: 'Cách nói "Nếu … thì …"', ask: 'dk-neuthi',
        html: `<p><b>Nếu</b> <i>điều kiện</i> <b>thì</b> <i>việc làm</i>.</p>
          ${list('pts', ['Nếu đèn giao thông màu đỏ thì em phải dừng lại.', 'Nếu trời không mưa thì Khoa đi đá bóng.', 'Nếu phát hiện phích cắm máy tính bị lỏng thì em báo người lớn.', 'Nếu máy tính bị bụi bẩn thì em dùng khăn mềm, chổi phủi bụi để vệ sinh.'])}` },
      { t: 'Số điện thoại khẩn cấp', ask: 'dk-sdt',
        html: `${pairs([['111', 'Bảo vệ trẻ em'], ['112', 'Cứu nạn'], ['113', 'Cảnh sát'], ['114', 'Báo cháy'], ['115', 'Cấp cứu']])}
          <p class="warn">Chỉ gọi khi thật sự cần, không gọi để đùa.</p>` },
    ],

    'th3-b16': [
      { t: 'Công việc của em', ask: 'mt-chia',
        html: `<p>Nhóm An, Minh, Khoa làm bài trình chiếu giới thiệu kế hoạch trồng hoa, dựa vào thông báo của nhà trường và kế hoạch của lớp. Công việc được chia nhỏ:</p>
          ${steps(['Lên ý tưởng', 'Chuẩn bị nội dung', 'Tạo bài trình chiếu', 'Hoàn thành sản phẩm'])}` },
      { t: 'Việc nào máy tính trợ giúp?', ask: 'mt-maytinh',
        html: `${pairs([['🧠 Em tự làm', 'Lên ý tưởng, chuẩn bị nội dung, trao đổi với bạn.'], ['💻 Làm trên máy tính', 'Tạo bài trình chiếu, hoàn thành sản phẩm.']])}` },
      { t: 'Thực hành tạo bài trình chiếu', ask: 'mt-thuchanh',
        html: `${steps(['Khởi động phần mềm trình chiếu.', 'Tạo các trang chiếu theo nội dung đã chuẩn bị.', 'Chèn hình minh hoạ: Insert → Pictures.', 'Trình chiếu toàn màn hình (F5) và lưu tệp (File → Save).'])}` },
    ],
  };

  const api = { LEARN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tinhoc');
    if (sub) sub.lessons.forEach((l) => { l.learn = LEARN[l.id] || []; });
  }
})(typeof window !== 'undefined' ? window : globalThis);
