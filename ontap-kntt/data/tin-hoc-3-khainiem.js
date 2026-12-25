/*
 * Câu hỏi trắc nghiệm về ĐỊNH NGHĨA, KHÁI NIỆM — Tin học 3 (Kết nối tri thức).
 * Mỗi khái niệm thường hỏi theo 2 chiều: "X là gì?" và "Định nghĩa này là của khái niệm nào?".
 * Câu hỏi được gắn k: 1 và gộp vào ngân hàng câu hỏi của từng bài.
 */
(function (root) {
  'use strict';
  const KN = {
    'th3-b1': [
      { c: 'dn-thongtin', t: 'mcq', q: '<b>Thông tin</b> là gì?', o: ['Những điều em biết được (nhìn, nghe, đọc…)', 'Việc em quyết định sẽ làm', 'Một bộ phận của máy tính', 'Một phần mềm luyện gõ'], e: 'Những điều em biết là thông tin.' },
      { c: 'dn-thongtin', t: 'mcq', q: '"Những điều em biết được" gọi là gì?', o: ['Thông tin', 'Quyết định', 'Thư mục', 'Trang chiếu'], e: 'Đó là thông tin.' },
      { c: 'dn-quyetdinh', t: 'mcq', q: '<b>Quyết định</b> là gì?', o: ['Điều em chọn làm sau khi suy nghĩ từ thông tin thu được', 'Những điều em nghe thấy', 'Một dạng thông tin', 'Tên một ổ đĩa'], e: 'Từ thông tin, sau khi suy nghĩ, em đưa ra quyết định.' },
      { c: 'dn-quyetdinh', t: 'tf', q: 'Từ thông tin thu được, sau khi suy nghĩ, em sẽ đưa ra quyết định của mình.', a: true, e: 'Đúng.' },
    ],
    'th3-b2': [
      { c: 'dn-xuli', t: 'mcq', q: '<b>Bộ não</b> có vai trò gì với thông tin?', o: ['Xử lí thông tin, tạo ra quyết định, điều khiển suy nghĩ và hành động', 'Chỉ nghe âm thanh', 'Chỉ nhìn hình ảnh', 'Không liên quan đến thông tin'], e: 'Bộ não là nơi xử lí thông tin.' },
      { c: 'dn-xuli', t: 'mcq', q: '"Nơi xử lí thông tin, tạo ra quyết định, điều khiển suy nghĩ và hành động của con người" là gì?', o: ['Bộ não', 'Đôi mắt', 'Đôi tai', 'Đôi tay'], e: 'Đó là bộ não.' },
      { c: 'dn-thietbi', t: 'mcq', q: 'Thiết bị <b>điều khiển được</b> là thiết bị như thế nào?', o: ['Tiếp nhận thông tin (từ nút bấm, điều khiển) rồi xử lí và thực hiện yêu cầu', 'Thiết bị không cần điện', 'Thiết bị tự chạy không cần ai bấm', 'Thiết bị không làm gì'], e: 'Ví dụ ti vi, máy giặt, nồi cơm điện: nhận thông tin, xử lí, thực hiện yêu cầu.' },
      { c: 'dn-thietbi', t: 'tf', q: 'Ti vi, máy giặt, điều hoà là những thiết bị tiếp nhận thông tin để quyết định hành động.', a: true, e: 'Đúng.' },
    ],
    'th3-b3': [
      { c: 'dn-manhinh', t: 'mcq', q: '"Bộ phận hiển thị kết quả làm việc của máy tính" là gì?', o: ['Màn hình', 'Bàn phím', 'Chuột', 'Thân máy'], e: 'Đó là màn hình.' },
      { c: 'dn-manhinh', t: 'mcq', q: '"Bộ phận chứa bộ xử lí, điều khiển mọi hoạt động của máy tính" là gì?', o: ['Thân máy', 'Màn hình', 'Loa', 'Chuột'], e: 'Đó là thân máy.' },
      { c: 'dn-camung', t: 'mcq', q: '<b>Màn hình cảm ứng</b> là gì?', o: ['Màn hình vừa hiển thị vừa dùng để chạm, đưa thông tin vào', 'Màn hình chỉ để xem phim', 'Màn hình không có điện', 'Một loại bàn phím'], e: 'Màn hình cảm ứng của điện thoại, máy tính bảng thay cho chuột và bàn phím.' },
      { c: 'dn-camung', t: 'tf', q: 'Màn hình cảm ứng làm được chức năng của chuột và bàn phím.', a: true, e: 'Đúng.' },
    ],
    'th3-b4': [
      { c: 'dn-nhaydup', t: 'mcq', q: '<b>Nháy đúp chuột</b> là gì?', o: ['Nhấn nhanh hai lần liên tiếp nút trái chuột', 'Nhấn một lần nút phải chuột', 'Nhấn giữ nút trái rồi di chuyển', 'Lăn nút cuộn'], e: 'Nháy đúp là nháy nhanh hai lần nút trái chuột.' },
      { c: 'dn-nhaydup', t: 'mcq', q: '"Nhấn giữ nút trái chuột, di chuyển chuột đến vị trí mới rồi thả tay" là thao tác gì?', o: ['Kéo thả chuột', 'Nháy đúp chuột', 'Nháy nút phải chuột', 'Di chuyển chuột'], e: 'Đó là kéo thả chuột.' },
      { c: 'dn-controchuot', t: 'mcq', q: '<b>Con trỏ chuột</b> là gì?', o: ['Hình mũi tên trên màn hình di chuyển theo chuột', 'Dây nối chuột với máy', 'Nút cuộn của chuột', 'Bàn di chuột'], e: 'Con trỏ chuột trên màn hình di chuyển theo khi ta di chuyển chuột.' },
      { c: 'dn-controchuot', t: 'mcq', q: '<b>Màn hình nền</b> là gì?', o: ['Màn hình hiện ra sau khi máy tính khởi động xong, có các biểu tượng', 'Màn hình khi máy đã tắt', 'Một tệp ảnh', 'Phần mềm luyện gõ'], e: 'Sau khi khởi động xong, ta thấy màn hình nền với các biểu tượng.' },
    ],
    'th3-b5': [
      { c: 'dn-hangcoso', t: 'mcq', q: '<b>Hàng phím cơ sở</b> là gì?', o: ['Hàng phím có hai phím F, J, là vị trí xuất phát đặt các ngón tay', 'Hàng phím chứa các số', 'Hàng có phím cách dài', 'Hàng phím trên cùng'], e: 'Hàng phím cơ sở có phím F, J; em đặt tay ở đây khi bắt đầu gõ.' },
      { c: 'dn-hangcoso', t: 'mcq', q: '"Hàng phím có hai phím có gờ F và J" là hàng nào?', o: ['Hàng phím cơ sở', 'Hàng phím trên', 'Hàng phím dưới', 'Hàng phím số'], e: 'Đó là hàng phím cơ sở.' },
      { c: 'dn-xuatphat', t: 'mcq', q: '<b>Vị trí xuất phát</b> khi gõ phím là gì?', o: ['Vị trí đặt các ngón tay trên hàng phím cơ sở trước và sau khi gõ', 'Phím Enter', 'Góc trên bên phải bàn phím', 'Hàng phím số'], e: 'Ngón tay đặt ở vị trí xuất phát trên hàng phím cơ sở.' },
      { c: 'dn-xuatphat', t: 'tf', q: 'Gõ xong một phím, ngón tay phải quay về vị trí xuất phát.', a: true, e: 'Đúng.' },
    ],
    'th3-b6': [
      { c: 'dn-internet', t: 'mcq', q: '<b>Internet</b> là gì?', o: ['Mạng kết nối máy tính toàn cầu, kho thông tin khổng lồ', 'Một bộ phận trong thân máy', 'Phần mềm luyện chuột', 'Một loại bàn phím'], e: 'Internet là mạng toàn cầu, kho thông tin khổng lồ.' },
      { c: 'dn-internet', t: 'mcq', q: '"Kho thông tin khổng lồ, đa dạng và được cập nhật thường xuyên" là gì?', o: ['Internet', 'Ổ đĩa D:', 'Bàn phím', 'Thùng rác'], e: 'Đó là Internet.' },
      { c: 'dn-phuhop', t: 'mcq', q: 'Thông tin <b>phù hợp</b> với em là thông tin như thế nào?', o: ['Chính xác, dễ hiểu, có ích, phù hợp lứa tuổi', 'Có nội dung bạo lực', 'Doạ nạt, gây sợ hãi', 'Không rõ ai viết, sai sự thật'], e: 'Thông tin phù hợp: chính xác, dễ hiểu, có ích, hợp lứa tuổi.' },
      { c: 'dn-phuhop', t: 'tf', q: 'Thông tin có nội dung bạo lực là thông tin không phù hợp với các em.', a: true, e: 'Đúng.' },
    ],
    'th3-b7': [
      { c: 'dn-sapxep', t: 'mcq', q: '"Phân loại đồ vật, dữ liệu vào các nhóm sao cho mỗi nhóm có đặc điểm chung" gọi là gì?', o: ['Sắp xếp', 'Tìm kiếm', 'Xoá', 'Trình chiếu'], e: 'Đó là sắp xếp.' },
      { c: 'dn-sapxep', t: 'tf', q: 'Sắp xếp là phân loại đồ vật vào các nhóm có đặc điểm chung.', a: true, e: 'Đúng.' },
      { c: 'dn-dulieu', t: 'mcq', q: 'Trong bài, các số từ 1 đến 20 được gọi là gì?', o: ['Dữ liệu', 'Thư mục', 'Phần mềm', 'Trang chiếu'], e: 'An gọi các số từ 1 đến 20 là dữ liệu để sắp xếp.' },
      { c: 'dn-dulieu', t: 'mcq', q: '<b>Nhóm</b> trong sắp xếp gồm những thứ như thế nào?', o: ['Những thứ có một số đặc điểm chung', 'Những thứ khác hẳn nhau', 'Chỉ một đồ vật', 'Những thứ bị hỏng'], e: 'Mỗi nhóm gồm những thứ có đặc điểm chung.' },
    ],
    'th3-b8': [
      { c: 'dn-tep', t: 'mcq', q: '<b>Tệp</b> là gì?', o: ['Thông tin được lưu trong máy tính, có tên và biểu tượng', 'Nơi chứa các thư mục, còn gọi là thư mục gốc', 'Một bộ phận của chuột', 'Một hàng phím'], e: 'Thông tin trong máy tính được lưu thành các tệp.' },
      { c: 'dn-tep', t: 'mcq', q: '"Nơi chứa các tệp và thư mục con, giúp sắp xếp, tìm kiếm dễ dàng" là gì?', o: ['Thư mục', 'Tệp', 'Bàn phím', 'Màn hình'], e: 'Đó là thư mục.' },
      { c: 'dn-odia', t: 'mcq', q: '"Nơi chứa các thư mục và tệp, còn gọi là thư mục gốc" là gì?', o: ['Ổ đĩa', 'Tệp', 'Trang chiếu', 'Con trỏ chuột'], e: 'Đó là ổ đĩa (ví dụ ổ C:, ổ D:).' },
      { c: 'dn-socay', t: 'mcq', q: '<b>Sơ đồ hình cây</b> là gì?', o: ['Sơ đồ có gốc, chia thành các nhánh để biểu diễn cách sắp xếp, phân loại', 'Bức tranh vẽ cây', 'Danh sách viết liền một dòng', 'Một tệp ảnh'], e: 'Sơ đồ hình cây có gốc và các nhánh.' },
      { c: 'dn-thumuccon', t: 'mcq', q: '<b>Thư mục con</b> là gì?', o: ['Thư mục nằm bên trong một thư mục khác', 'Thư mục có tên ngắn', 'Tệp ảnh nhỏ', 'Ổ đĩa C:'], e: 'Ví dụ Co-nan là thư mục con của Truyen tranh.' },
    ],
    'th3-b9': [
      { c: 'dn-newfolder', t: 'mcq', q: 'Lệnh <b>New Folder</b> nghĩa là gì?', o: ['Tạo thư mục mới', 'Đổi tên thư mục', 'Xoá thư mục', 'Lưu bài trình chiếu'], e: 'New Folder: tạo thư mục mới.' },
      { c: 'dn-newfolder', t: 'mcq', q: 'Lệnh <b>Rename</b> nghĩa là gì?', o: ['Đổi tên', 'Tạo mới', 'Xoá', 'Mở'], e: 'Rename: đổi tên.' },
      { c: 'dn-delete', t: 'mcq', q: 'Lệnh <b>Delete</b> nghĩa là gì?', o: ['Xoá', 'Đổi tên', 'Tạo mới', 'Lưu'], e: 'Delete: xoá.' },
      { c: 'dn-delete', t: 'mcq', q: '<b>This PC</b> trong cửa sổ làm việc với tệp và thư mục dùng để làm gì?', o: ['Xem các ổ đĩa của máy tính', 'Tắt máy tính', 'Luyện gõ phím', 'Trình chiếu bài'], e: 'Nháy This PC để thấy các ổ đĩa ở khung bên phải.' },
    ],
    'th3-b10': [
      { c: 'dn-ttcanhan', t: 'mcq', q: '<b>Thông tin cá nhân</b> là gì?', o: ['Thông tin về riêng em như họ tên, địa chỉ, ngày sinh, số điện thoại', 'Bài thơ em thích', 'Tin tức thời tiết', 'Phim hoạt hình'], e: 'Thông tin cá nhân là thông tin về riêng một người.' },
      { c: 'dn-ttcanhan', t: 'tf', q: 'Địa chỉ nhà và số điện thoại của bố mẹ là thông tin cá nhân cần bảo vệ.', a: true, e: 'Đúng.' },
      { c: 'dn-thietbinho', t: 'mcq', q: 'USB, thẻ nhớ được gọi là gì?', o: ['Thiết bị nhớ', 'Thiết bị chiếu sáng', 'Phần mềm', 'Màn hình cảm ứng'], e: 'USB, thẻ nhớ là thiết bị nhớ, dùng lưu trữ và trao đổi thông tin.' },
      { c: 'dn-thietbinho', t: 'mcq', q: '<b>Mật khẩu</b> dùng để làm gì?', o: ['Bảo vệ, không cho người khác tự ý dùng máy tính, tài khoản', 'Làm máy chạy nhanh hơn', 'Tạo thư mục mới', 'Trình chiếu bài'], e: 'Mật khẩu giúp bảo vệ thông tin.' },
    ],
    'th3-b11': [
      { c: 'dn-trangchieu', t: 'mcq', q: '<b>Trang chiếu</b> là gì?', o: ['Một trang trong bài trình chiếu, có chữ, hình ảnh', 'Một thư mục', 'Một hàng phím', 'Một ổ đĩa'], e: 'Bài trình chiếu gồm nhiều trang chiếu.' },
      { c: 'dn-trangchieu', t: 'mcq', q: '"Gồm nhiều trang chiếu để trình bày, giới thiệu" là gì?', o: ['Bài trình chiếu', 'Cây thư mục', 'Bàn phím', 'Thùng rác'], e: 'Đó là bài trình chiếu.' },
      { c: 'dn-trinhchieu', t: 'mcq', q: '<b>Trình chiếu toàn màn hình</b> là gì?', o: ['Hiển thị lần lượt từng trang chiếu chiếm cả màn hình', 'Xoá bài trình chiếu', 'Tắt máy tính', 'Đổi tên tệp'], e: 'Trình chiếu toàn màn hình giúp người xem dễ theo dõi.' },
      { c: 'dn-trinhchieu', t: 'tf', q: 'Phần mềm trình chiếu dùng để tạo bài trình chiếu.', a: true, e: 'Đúng.' },
    ],
    'th3-b12': [
      { c: 'dn-hmt', t: 'mcq', q: '<b>Hệ Mặt Trời</b> gồm những gì?', o: ['Mặt Trời và các hành tinh quay quanh như Thuỷ tinh, Kim tinh, Trái Đất, Mộc tinh…', 'Chỉ có Trái Đất', 'Các vì sao trên trời', 'Mặt Trăng và các đám mây'], e: 'Hệ Mặt Trời gồm Mặt Trời và các hành tinh quay quanh.' },
      { c: 'dn-hmt', t: 'tf', q: 'Trái Đất là một hành tinh trong Hệ Mặt Trời.', a: true, e: 'Đúng.' },
      { c: 'dn-vongdoi', t: 'mcq', q: '<b>Vòng đời</b> của động vật là gì?', o: ['Các giai đoạn phát triển từ khi sinh ra đến khi trưởng thành', 'Nơi ở của con vật', 'Thức ăn của con vật', 'Tên gọi của con vật'], e: 'Ví dụ vòng đời của bướm: trứng → sâu bướm → nhộng → bướm.' },
      { c: 'dn-vongdoi', t: 'mcq', q: '"Trứng → sâu bướm → nhộng → bướm" được gọi là gì?', o: ['Vòng đời của bướm', 'Hệ Mặt Trời', 'Sơ đồ hình cây', 'Cây thư mục'], e: 'Đó là vòng đời của bướm.' },
    ],
    'th3-b13': [
      { c: 'dn-thaotac', t: 'mcq', q: '<b>Nháy nút phải chuột</b> là gì?', o: ['Nhấn một lần nút phải chuột rồi thả', 'Nhấn hai lần nút trái', 'Lăn nút cuộn', 'Nhấn giữ nút trái và di chuyển'], e: 'Nháy nút phải chuột thường dùng để mở bảng chọn.' },
      { c: 'dn-thaotac', t: 'mcq', q: '"Nhấn một lần nút trái chuột rồi thả" là thao tác gì?', o: ['Nháy chuột', 'Nháy đúp chuột', 'Kéo thả chuột', 'Nháy nút phải chuột'], e: 'Đó là nháy chuột.' },
      { c: 'dn-nutcuon', t: 'mcq', q: '<b>Nút cuộn</b> của chuột nằm ở đâu?', o: ['Giữa nút trái và nút phải', 'Dưới đáy chuột', 'Ở đầu dây chuột', 'Trên bàn phím'], e: 'Nút cuộn nằm giữa nút trái và nút phải.' },
      { c: 'dn-nutcuon', t: 'tf', q: 'Lăn nút cuộn chuột giúp chuyển giữa các trang chiếu của bài trình chiếu.', a: true, e: 'Đúng.' },
    ],
    'th3-b14': [
      { c: 'dn-buoc', t: 'mcq', q: 'Trong một công việc, mỗi <b>bước</b> là gì?', o: ['Một việc nhỏ, thực hiện theo thứ tự', 'Cả công việc lớn', 'Một lệnh tắt máy', 'Một thư mục'], e: 'Mỗi bước là một việc nhỏ, các bước có thứ tự nhất định.' },
      { c: 'dn-buoc', t: 'tf', q: 'Các bước của một công việc phải được sắp xếp theo một thứ tự nhất định.', a: true, e: 'Đúng.' },
      { c: 'dn-lenh', t: 'mcq', q: '<b>Lệnh</b> cho rô-bốt là gì?', o: ['Chỉ dẫn mà rô-bốt làm theo, như tiến 1 ô, quay trái', 'Pin của rô-bốt', 'Tên của rô-bốt', 'Màu của rô-bốt'], e: 'Rô-bốt thực hiện các lệnh: tiến 1 ô, quay trái, quay phải.' },
      { c: 'dn-lenh', t: 'mcq', q: '"Chia một việc thành những việc nhỏ hơn" giúp gì?', o: ['Dễ hiểu và dễ thực hiện', 'Khó hiểu hơn', 'Mất nhiều thời gian hơn', 'Không làm được'], e: 'Chia nhỏ giúp dễ hiểu, dễ thực hiện.' },
    ],
    'th3-b15': [
      { c: 'dn-dieukien', t: 'mcq', q: '<b>Điều kiện</b> trong câu "Nếu … thì …" nằm ở đâu?', o: ['Sau từ "Nếu"', 'Sau từ "thì"', 'Ở cuối câu', 'Không có'], e: 'Nếu (điều kiện) thì (việc làm).' },
      { c: 'dn-dieukien', t: 'mcq', q: '<b>Việc làm</b> trong câu "Nếu … thì …" nằm ở đâu?', o: ['Sau từ "thì"', 'Sau từ "Nếu"', 'Trước từ "Nếu"', 'Không có'], e: 'Việc làm đứng sau từ "thì".' },
      { c: 'dn-theodk', t: 'mcq', q: 'Công việc <b>thực hiện theo điều kiện</b> là công việc như thế nào?', o: ['Được làm hay không tuỳ vào một điều kiện có xảy ra hay không', 'Luôn luôn phải làm', 'Không bao giờ làm', 'Làm lúc nào cũng được'], e: 'Có việc chỉ làm khi điều kiện xảy ra.' },
      { c: 'dn-theodk', t: 'tf', q: 'Việc phơi quần áo phụ thuộc điều kiện là đã giặt xong quần áo.', a: true, e: 'Đúng.' },
    ],
    'th3-b16': [
      { c: 'dn-trogiup', t: 'mcq', q: '<b>Sự trợ giúp của máy tính</b> nghĩa là gì?', o: ['Máy tính giúp em làm một số việc nhỏ trong công việc', 'Máy tính làm thay em mọi việc', 'Máy tính tự nghĩ ra ý tưởng', 'Máy tính không giúp được gì'], e: 'Máy tính trợ giúp những việc như tạo bài trình chiếu, hoàn thành sản phẩm.' },
      { c: 'dn-trogiup', t: 'tf', q: 'Tạo bài trình chiếu là việc được thực hiện trên máy tính.', a: true, e: 'Đúng.' },
      { c: 'dn-sanpham', t: 'mcq', q: 'Trong bài, <b>sản phẩm</b> mà nhóm An, Minh, Khoa cần tạo ra là gì?', o: ['Bài trình chiếu về kế hoạch trồng hoa', 'Một chậu hoa', 'Một cây thư mục', 'Một bức tranh'], e: 'Sản phẩm là bài trình chiếu để thuyết minh kế hoạch trồng hoa.' },
      { c: 'dn-sanpham', t: 'mcq', q: '"Lên ý tưởng, chuẩn bị nội dung, tạo bài trình chiếu, hoàn thành sản phẩm" là gì?', o: ['Các việc nhỏ để xây dựng bài trình chiếu', 'Các bước tắt máy tính', 'Các mức luyện chuột', 'Các hàng phím'], e: 'Đó là các việc nhỏ để xây dựng bài trình chiếu.' },
    ],
  };

  const api = { KN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'tinhoc');
    if (sub) sub.lessons.forEach((l) => { (KN[l.id] || []).forEach((q) => l.questions.push({ ...q, k: 1 })); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
