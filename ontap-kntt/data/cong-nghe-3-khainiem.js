/*
 * Câu hỏi trắc nghiệm về ĐỊNH NGHĨA, KHÁI NIỆM — Công nghệ 3 (Kết nối tri thức).
 * Mỗi khái niệm thường hỏi theo 2 chiều: "X là gì?" và "Định nghĩa này là của khái niệm nào?".
 * Câu hỏi được gắn k: 1 và gộp vào ngân hàng câu hỏi của từng bài.
 */
(function (root) {
  'use strict';
  const KN = {
    'cn3-b1': [
      { c: 'dn-tunhien', t: 'mcq', q: '<b>Đối tượng tự nhiên</b> là gì?', o: ['Những thứ có sẵn trong tự nhiên, không do con người làm ra', 'Những thứ do con người làm ra để phục vụ cuộc sống', 'Những đồ dùng chạy bằng điện', 'Những thứ được bán ở cửa hàng'], e: 'Đối tượng tự nhiên có sẵn trong tự nhiên, không do con người làm ra, ví dụ cây xanh, Mặt Trời, núi, sông.' },
      { c: 'dn-tunhien', t: 'mcq', q: '"Những thứ có sẵn trong tự nhiên, không do con người làm ra" là định nghĩa của khái niệm nào?', o: ['Đối tượng tự nhiên', 'Sản phẩm công nghệ', 'Đồ dùng học tập', 'Vật liệu thủ công'], e: 'Đó là định nghĩa đối tượng tự nhiên.' },
      { c: 'dn-sanpham', t: 'mcq', q: '"Những thứ do con người làm ra để phục vụ cuộc sống" được gọi là gì?', o: ['Sản phẩm công nghệ', 'Đối tượng tự nhiên', 'Biển báo giao thông', 'Đài phát thanh'], e: 'Đó là định nghĩa sản phẩm công nghệ, ví dụ đèn học, quạt, ti vi, chiếc nón.' },
      { c: 'dn-sanpham', t: 'tf', q: 'Sản phẩm công nghệ là những thứ do con người làm ra để phục vụ cuộc sống.', a: true, e: 'Đúng.' },
      { c: 'dn-sanpham', t: 'tf', q: 'Chỉ những đồ dùng chạy bằng điện mới là sản phẩm công nghệ.', a: false, e: 'Sai. Chiếc nón, tủ quần áo không dùng điện nhưng vẫn là sản phẩm công nghệ vì do con người làm ra.' },
      { c: 'dn-nhantao', t: 'mcq', q: '<b>Chiếu sáng nhân tạo</b> nghĩa là gì?', o: ['Ánh sáng do con người tạo ra, như bóng đèn điện', 'Ánh sáng có sẵn trong tự nhiên, như Mặt Trời', 'Ánh sáng chỉ có vào ban ngày', 'Ánh sáng phản chiếu từ mặt nước'], e: '"Nhân tạo" là do con người tạo ra. Bóng đèn điện chiếu sáng nhân tạo.' },
      { c: 'dn-nhantao', t: 'mcq', q: 'Ánh sáng Mặt Trời là loại chiếu sáng nào?', o: ['Chiếu sáng tự nhiên', 'Chiếu sáng nhân tạo', 'Chiếu sáng bằng điện', 'Không phải là ánh sáng'], e: 'Mặt Trời có sẵn trong tự nhiên nên chiếu sáng tự nhiên.' },
    ],
    'cn3-b2': [
      { c: 'dn-denhoc', t: 'mcq', q: '<b>Đèn học</b> là gì?', o: ['Đồ dùng điện chiếu sáng giúp em học bài, đọc sách', 'Đồ dùng điện tạo ra gió để làm mát', 'Thiết bị thu tín hiệu và phát ra loa', 'Dụng cụ dùng để kẻ đường thẳng'], e: 'Đèn học là đồ dùng điện chiếu sáng khi học bài, đọc sách, viết bài.' },
      { c: 'dn-denhoc', t: 'mcq', q: 'Đồ dùng điện chiếu sáng giúp em học bài, đọc sách, viết bài gọi là gì?', o: ['Đèn học', 'Quạt điện', 'Máy thu thanh', 'Tủ lạnh'], e: 'Đó là đèn học.' },
      { c: 'dn-bophan', t: 'mcq', q: '<b>Bộ phận</b> của đèn học là gì?', o: ['Những phần ghép lại tạo thành chiếc đèn, mỗi phần có tác dụng riêng', 'Những chiếc đèn khác nhau trong nhà', 'Các bước sử dụng đèn', 'Màu sắc của chiếc đèn'], e: 'Bộ phận là từng phần của đồ vật: bóng đèn, chụp đèn, thân đèn, đế đèn, công tắc, dây nguồn.' },
      { c: 'dn-bophan', t: 'mcq', q: 'Bóng đèn, chụp đèn, thân đèn, đế đèn, công tắc, dây nguồn được gọi chung là gì?', o: ['Các bộ phận chính của đèn học', 'Các loại đèn học', 'Các bước sử dụng đèn học', 'Các vật liệu thủ công'], e: 'Đó là 6 bộ phận chính của đèn học.' },
    ],
    'cn3-b3': [
      { c: 'dn-quat', t: 'mcq', q: '<b>Quạt điện</b> là gì?', o: ['Đồ dùng điện tạo ra gió để làm mát', 'Đồ dùng điện phát ra ánh sáng', 'Thiết bị để xem chương trình truyền hình', 'Thiết bị bảo quản thực phẩm'], e: 'Quạt điện là đồ dùng điện tạo ra gió để làm mát.' },
      { c: 'dn-quat', t: 'mcq', q: 'Đồ dùng điện tạo ra gió để làm mát gọi là gì?', o: ['Quạt điện', 'Đèn học', 'Lò vi sóng', 'Máy thu hình'], e: 'Đó là quạt điện.' },
      { c: 'dn-tocdo', t: 'mcq', q: '<b>Tốc độ quay</b> của cánh quạt cho biết điều gì?', o: ['Cánh quạt quay nhanh hay chậm', 'Quạt nặng hay nhẹ', 'Quạt cao hay thấp', 'Quạt màu gì'], e: 'Tốc độ quay cho biết cánh quạt quay nhanh hay chậm. Quay càng nhanh, gió càng mạnh.' },
      { c: 'dn-tocdo', t: 'tf', q: 'Chọn tốc độ quay lớn hơn thì cánh quạt quay nhanh hơn, gió mạnh hơn.', a: true, e: 'Đúng.' },
    ],
    'cn3-b4': [
      { c: 'dn-maythuthanh', t: 'mcq', q: '<b>Máy thu thanh</b> là gì?', o: ['Thiết bị thu nhận tín hiệu truyền thanh qua ăng ten và phát ra loa', 'Nơi sản xuất các chương trình phát thanh', 'Thiết bị có màn hình để xem phim', 'Đồ dùng điện tạo ra gió'], e: 'Máy thu thanh (radio) thu nhận tín hiệu truyền thanh qua ăng ten và phát ra loa.' },
      { c: 'dn-maythuthanh', t: 'mcq', q: 'Thiết bị thu nhận tín hiệu truyền thanh qua ăng ten và phát ra loa là gì?', o: ['Máy thu thanh', 'Đài phát thanh', 'Máy thu hình', 'Quạt điện'], e: 'Đó là máy thu thanh.' },
      { c: 'dn-daiphatthanh', t: 'mcq', q: '<b>Đài phát thanh</b> là gì?', o: ['Nơi sản xuất chương trình phát thanh và phát tín hiệu qua ăng ten', 'Thiết bị thu tín hiệu và phát ra loa', 'Cửa hàng bán máy thu thanh', 'Một bài hát thiếu nhi'], e: 'Đài phát thanh là nơi sản xuất các chương trình phát thanh và phát tín hiệu truyền thanh qua ăng ten.' },
      { c: 'dn-daiphatthanh', t: 'tf', q: 'Đài phát thanh là nơi sản xuất các chương trình phát thanh.', a: true, e: 'Đúng.' },
      { c: 'dn-kenh', t: 'mcq', q: 'VOV1, VOV2, VOV Giao thông được gọi là gì?', o: ['Các kênh phát thanh', 'Các loại quạt điện', 'Các bộ phận của máy thu thanh', 'Các loại biển báo'], e: 'Đó là các kênh phát thanh. Muốn nghe kênh nào thì chọn đúng kênh đó trên máy thu thanh.' },
      { c: 'dn-kenh', t: 'mcq', q: 'Muốn nghe VOV Giao thông, em phải chọn đúng gì trên máy thu thanh?', o: ['Kênh phát thanh', 'Âm lượng', 'Công tắc nguồn', 'Loa'], e: 'Mỗi đài, mỗi chương trình phát trên một kênh; em chọn đúng kênh để nghe.' },
      { c: 'dn-angten', t: 'mcq', q: '<b>Ăng ten</b> của máy thu thanh, máy thu hình có tác dụng gì?', o: ['Thu nhận tín hiệu (sóng) từ đài phát', 'Phát ra âm thanh', 'Bật, tắt máy', 'Làm mát máy'], e: 'Ăng ten thu nhận tín hiệu từ đài phát thanh, đài truyền hình.' },
      { c: 'dn-angten', t: 'mcq', q: 'Bộ phận giúp đài, ti vi thu được sóng từ đài phát gọi là gì?', o: ['Ăng ten', 'Loa', 'Công tắc', 'Núm âm lượng'], e: 'Đó là ăng ten.' },
      { c: 'dn-amluong', t: 'mcq', q: '<b>Âm lượng</b> là gì?', o: ['Độ to hay nhỏ của âm thanh', 'Tên một kênh phát thanh', 'Độ sáng của màn hình', 'Thời gian phát chương trình'], e: 'Âm lượng là độ to, nhỏ của âm thanh. Xoay núm âm lượng để chỉnh.' },
      { c: 'dn-amluong', t: 'tf', q: 'Âm lượng là độ to hay nhỏ của âm thanh.', a: true, e: 'Đúng.' },
    ],
    'cn3-b5': [
      { c: 'dn-maythuhinh', t: 'mcq', q: '<b>Máy thu hình</b> là gì?', o: ['Thiết bị thu chương trình truyền hình, có cả hình ảnh và âm thanh', 'Nơi sản xuất chương trình truyền hình', 'Thiết bị chỉ phát ra âm thanh', 'Đồ dùng điện để chiếu sáng'], e: 'Máy thu hình (ti vi) thu chương trình truyền hình, có cả hình ảnh và âm thanh.' },
      { c: 'dn-maythuhinh', t: 'mcq', q: 'Máy thu hình còn được gọi là gì?', o: ['Ti vi', 'Radio', 'Điều hòa', 'Tủ lạnh'], e: 'Máy thu hình chính là ti vi.' },
      { c: 'dn-daitruyenhinh', t: 'mcq', q: '<b>Đài truyền hình</b> là gì?', o: ['Nơi sản xuất các chương trình truyền hình', 'Thiết bị để xem chương trình', 'Cửa hàng bán ti vi', 'Một kênh ca nhạc'], e: 'Đài truyền hình là nơi sản xuất các chương trình truyền hình.' },
      { c: 'dn-daitruyenhinh', t: 'tf', q: 'Chương trình truyền hình được sản xuất tại đài phát thanh.', a: false, e: 'Sai. Chương trình truyền hình được sản xuất tại đài truyền hình; đài phát thanh sản xuất chương trình phát thanh.' },
      { c: 'dn-dieukhien', t: 'mcq', q: '<b>Điều khiển từ xa</b> là gì?', o: ['Thiết bị giúp bật, tắt, chỉnh âm lượng, chọn kênh ti vi khi ngồi ở xa', 'Bộ phận phát ra hình ảnh của ti vi', 'Ăng ten thu sóng', 'Dây nối ti vi với nguồn điện'], e: 'Điều khiển từ xa giúp em điều khiển ti vi mà không cần đến gần.' },
      { c: 'dn-dieukhien', t: 'tf', q: 'Điều khiển từ xa giúp điều khiển ti vi mà không cần chạm vào ti vi.', a: true, e: 'Đúng.' },
    ],
    'cn3-b6': [
      { c: 'dn-khongantoan', t: 'mcq', q: '<b>Tình huống không an toàn</b> là gì?', o: ['Tình huống có thể gây nguy hiểm như điện giật, bỏng, bị thương', 'Tình huống giúp em học tốt hơn', 'Tình huống khi đồ dùng còn mới', 'Tình huống khi tắt điện đúng cách'], e: 'Tình huống không an toàn là tình huống có thể gây nguy hiểm cho con người.' },
      { c: 'dn-khongantoan', t: 'mcq', q: 'Đâu là một <b>tình huống không an toàn</b>?', o: ['Chọc que vào ổ điện', 'Đọc sách dưới đèn học', 'Ngồi xem ti vi đúng khoảng cách', 'Đóng tủ lạnh sau khi lấy đồ'], e: 'Chọc que vào ổ điện có thể bị điện giật.' },
      { c: 'dn-tainan', t: 'mcq', q: 'Bị <b>điện giật</b> là khi nào?', o: ['Khi dòng điện chạy qua cơ thể người, gây nguy hiểm', 'Khi bị nước nóng đổ vào người', 'Khi bị vật sắc cắt vào tay', 'Khi đèn bị tắt'], e: 'Điện giật là khi dòng điện chạy qua cơ thể, rất nguy hiểm.' },
      { c: 'dn-tainan', t: 'mcq', q: 'Bị <b>bỏng</b> là khi nào?', o: ['Khi da chạm vào lửa, nước sôi, hơi nóng hoặc vật nóng', 'Khi dòng điện chạy qua người', 'Khi ngồi gần ti vi', 'Khi nghe đài quá to'], e: 'Bỏng xảy ra khi da tiếp xúc với lửa, nước sôi, hơi nóng, vật nóng như bàn là.' },
      { c: 'dn-tietkiem', t: 'mcq', q: '<b>Tiết kiệm điện</b> nghĩa là gì?', o: ['Dùng điện khi cần, tắt khi không dùng, không lãng phí', 'Không bao giờ dùng điện', 'Bật tất cả đồ dùng cùng lúc', 'Cắm nhiều đồ dùng vào một ổ cắm'], e: 'Tiết kiệm điện là dùng điện hợp lí, không lãng phí.' },
      { c: 'dn-tietkiem', t: 'mcq', q: 'Việc làm nào giúp <b>tiết kiệm điện</b>?', o: ['Đóng tủ lạnh ngay sau khi lấy đồ', 'Để điều hòa 16 °C cả ngày', 'Bật ti vi khi không xem', 'Mở cửa tủ lạnh thật lâu'], e: 'Đóng tủ lạnh ngay giúp tủ không tốn thêm điện để làm lạnh lại.' },
    ],
    'cn3-b7': [
      { c: 'dn-vatlieu', t: 'mcq', q: '<b>Vật liệu làm thủ công</b> là gì?', o: ['Những thứ dùng để tạo nên sản phẩm thủ công, như giấy, bìa, đất nặn', 'Những thứ ta cầm để cắt, vẽ, đo, như kéo, thước', 'Những sản phẩm đã làm xong', 'Những đồ dùng điện trong nhà'], e: 'Vật liệu là thứ tạo nên sản phẩm: giấy, bìa, đất nặn, dây buộc, que gỗ…' },
      { c: 'dn-vatlieu', t: 'mcq', q: 'Giấy, bìa, đất nặn, dây buộc được gọi chung là gì?', o: ['Vật liệu làm thủ công', 'Dụng cụ làm thủ công', 'Sản phẩm công nghệ', 'Đồ dùng điện'], e: 'Đó là các vật liệu làm thủ công.' },
      { c: 'dn-dungcu', t: 'mcq', q: '<b>Dụng cụ làm thủ công</b> là gì?', o: ['Những thứ ta dùng để cắt, vẽ, đo, như kéo, thước, com pa', 'Những thứ bị cắt, dán để tạo nên sản phẩm, như giấy, bìa', 'Những đồ chơi tự làm', 'Những đối tượng tự nhiên'], e: 'Dụng cụ là thứ ta cầm để làm: kéo, thước, bút chì, com pa…' },
      { c: 'dn-dungcu', t: 'mcq', q: 'Kéo, thước, com pa, bút chì được gọi chung là gì?', o: ['Dụng cụ làm thủ công', 'Vật liệu làm thủ công', 'Đồ dùng điện', 'Đối tượng tự nhiên'], e: 'Đó là các dụng cụ làm thủ công.' },
      { c: 'dn-tinhchat', t: 'mcq', q: 'Vật liệu <b>thấm nước</b> là vật liệu như thế nào?', o: ['Hút nước vào khi gặp nước, bị ướt', 'Nước không ngấm vào được', 'Rất cứng, không uốn được', 'Phát ra ánh sáng'], e: 'Vật liệu thấm nước hút nước vào khi gặp nước, như giấy, bìa.' },
      { c: 'dn-tinhchat', t: 'mcq', q: 'Vật liệu <b>cứng</b> là vật liệu như thế nào?', o: ['Khó uốn cong, khó bóp méo, như que gỗ', 'Dễ uốn, dễ nặn như đất nặn', 'Hút nước như giấy', 'Mỏng, dễ xé như giấy báo'], e: 'Vật liệu cứng khó uốn, khó bóp méo, như que gỗ, tấm fomex.' },
      { c: 'dn-taohinh', t: 'mcq', q: 'Nặn, gấp, xé, cắt, dán được gọi là gì?', o: ['Các cách tạo hình cơ bản với vật liệu thủ công', 'Các bước sử dụng quạt điện', 'Các loại vật liệu', 'Các bộ phận của đèn học'], e: 'Đó là các cách tạo hình cơ bản khi làm thủ công.' },
      { c: 'dn-taohinh', t: 'tf', q: 'Cắt và dán là những cách tạo hình cơ bản khi làm thủ công.', a: true, e: 'Đúng.' },
    ],
    'cn3-b8': [
      { c: 'dn-dodung', t: 'mcq', q: '<b>Đồ dùng học tập</b> là gì?', o: ['Những đồ vật giúp em học tập như bút, thước, tẩy, vở', 'Những đồ vật dùng để nấu ăn', 'Những đồ dùng điện trong nhà', 'Các loại đồ chơi'], e: 'Đồ dùng học tập giúp em học: bút, thước, tẩy, vở, hộp bút, ba lô…' },
      { c: 'dn-dodung', t: 'mcq', q: 'Bút chì, thước, tẩy, vở, hộp bút được gọi chung là gì?', o: ['Đồ dùng học tập', 'Vật liệu thủ công', 'Đồ chơi', 'Đồ dùng điện'], e: 'Đó là các đồ dùng học tập.' },
      { c: 'dn-vachchia', t: 'mcq', q: '<b>Vạch chia</b> trên thước kẻ dùng để làm gì?', o: ['Đo độ dài', 'Trang trí cho đẹp', 'Làm thước cứng hơn', 'Không có tác dụng gì'], e: 'Vạch chia giúp đo độ dài. Các vạch phải cách đều nhau.' },
      { c: 'dn-vachchia', t: 'tf', q: 'Vạch chia trên thước cần cách đều nhau để đo được chính xác.', a: true, e: 'Đúng.' },
    ],
    'cn3-b9': [
      { c: 'dn-bienbao', t: 'mcq', q: '<b>Biển báo giao thông</b> là gì?', o: ['Biển có hình, màu riêng, chỉ dẫn người đi đường thực hiện đúng quy định', 'Tấm biển quảng cáo bên đường', 'Tấm biển ghi tên cửa hàng', 'Đèn chiếu sáng đường phố'], e: 'Biển báo giao thông chỉ dẫn người tham gia giao thông thực hiện đúng quy định.' },
      { c: 'dn-bienbao', t: 'mcq', q: 'Biển có hình dạng, màu sắc riêng để chỉ dẫn người tham gia giao thông gọi là gì?', o: ['Biển báo giao thông', 'Biển quảng cáo', 'Bảng tên trường học', 'Đèn đường'], e: 'Đó là biển báo giao thông.' },
      { c: 'dn-nhombien', t: 'mcq', q: '<b>Biển cấm</b> dùng để làm gì?', o: ['Báo những điều người đi đường không được làm', 'Báo trước nguy hiểm phía trước để đi cẩn thận', 'Chỉ dẫn nơi có bến xe, chỗ đỗ xe', 'Quảng cáo sản phẩm'], e: 'Biển cấm (hình tròn, viền đỏ) báo điều không được làm, ví dụ cấm đi ngược chiều.' },
      { c: 'dn-nhombien', t: 'mcq', q: '<b>Biển báo nguy hiểm</b> dùng để làm gì?', o: ['Báo trước nguy hiểm phía trước để người đi đường cẩn thận', 'Báo điều không được làm', 'Chỉ đường đến bến xe buýt', 'Trang trí đường phố'], e: 'Biển báo nguy hiểm (tam giác, viền đỏ, nền vàng) báo trước nguy hiểm, ví dụ giao nhau với đường sắt.' },
      { c: 'dn-nhombien', t: 'mcq', q: '<b>Biển chỉ dẫn</b> dùng để làm gì?', o: ['Thông báo điều cần biết như bến xe buýt, chỗ đỗ xe', 'Cấm người đi đường làm điều gì đó', 'Báo trước nguy hiểm', 'Quảng cáo cửa hàng'], e: 'Biển chỉ dẫn (màu xanh, vuông hoặc chữ nhật) thông báo điều cần biết, ví dụ bến xe buýt.' },
      { c: 'dn-mohinh', t: 'mcq', q: '<b>Mô hình biển báo</b> em làm trong bài là gì?', o: ['Biển báo thu nhỏ, làm bằng vật liệu thủ công', 'Biển báo thật trên đường', 'Bức tranh vẽ đường phố', 'Đèn giao thông'], e: 'Mô hình là biển báo thu nhỏ, làm từ giấy, bìa, que gỗ, đất nặn.' },
      { c: 'dn-mohinh', t: 'tf', q: 'Mô hình biển báo em làm có kích thước nhỏ hơn biển báo thật.', a: true, e: 'Đúng. Mô hình là bản thu nhỏ.' },
    ],
    'cn3-b10': [
      { c: 'dn-dochoi', t: 'mcq', q: '<b>Đồ chơi</b> là gì?', o: ['Đồ vật dùng để vui chơi, giải trí', 'Đồ vật dùng để nấu ăn', 'Đồ dùng để ghi chép bài', 'Thiết bị dùng để làm mát'], e: 'Đồ chơi là đồ vật dùng để vui chơi, giải trí.' },
      { c: 'dn-dochoi', t: 'mcq', q: '<b>Đồ chơi tự làm</b> là gì?', o: ['Đồ chơi em tự làm từ vật liệu và dụng cụ thủ công', 'Đồ chơi mua ở cửa hàng', 'Đồ chơi chạy bằng pin', 'Đồ chơi điện tử'], e: 'Đồ chơi tự làm được làm từ vật liệu như bìa, que tre, ống hút, fomex.' },
      { c: 'dn-chiphi', t: 'mcq', q: '<b>Chi phí</b> làm xe đồ chơi là gì?', o: ['Tổng số tiền mua vật liệu, dụng cụ để làm xe', 'Số bánh xe của chiếc xe', 'Thời gian làm xong chiếc xe', 'Kích thước của chiếc xe'], e: 'Chi phí là tổng số tiền phải bỏ ra để mua vật liệu, dụng cụ.' },
      { c: 'dn-chiphi', t: 'tf', q: 'Muốn tính chi phí, em cộng số tiền mua tất cả các vật liệu, dụng cụ.', a: true, e: 'Đúng.' },
      { c: 'dn-chiphi', t: 'mcq', q: '"Tổng số tiền mua vật liệu, dụng cụ để làm sản phẩm" gọi là gì?', o: ['Chi phí', 'Kích thước', 'Vật liệu', 'Dụng cụ'], e: 'Đó là chi phí.' },
    ],
  };

  const api = { KN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    const sub = (root.ONTAP_SUBJECTS || []).find((s) => s.id === 'congnghe');
    if (sub) sub.lessons.forEach((l) => { (KN[l.id] || []).forEach((q) => l.questions.push({ ...q, k: 1 })); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
