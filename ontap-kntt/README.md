# SaoÔn – Ôn bài lớp 3 theo sách Kết nối tri thức

App ôn tập (web một trang, không cần cài đặt) cho học sinh lớp 3, chia theo môn → bài trong sách.
Bắt đầu với môn **Công nghệ 3**: 10 bài, 249 câu hỏi (trong đó 61 câu về định nghĩa, khái niệm).

## Có gì
- **Danh sách bài** chia theo Phần 1 (Công nghệ và đời sống) và Phần 2 (Thủ công kĩ thuật), có sao cho từng bài.
- **Học bài** theo từng mục như trong sách (3–5 mục/bài): nội dung ngắn gọn, thẻ "bộ phận → tác dụng", các bước đánh số, nên/không nên, hình minh họa (đèn học, quạt điện, sơ đồ đài phát – máy thu, biển báo), mỗi mục có 1 câu kiểm tra nhanh.
- **Kiến thức cần nhớ**: tóm tắt cả bài sau khi học xong.
- **Luyện tập** 10 câu/lượt, mỗi câu có giải thích ngay. Làm sai thì có nút "Làm câu khác cùng ý".
- **Ôn câu sai**: app ghi nhớ ý kiến thức bé làm sai và hỏi lại bằng câu hỏi khác; đúng 2 lần liên tiếp thì ý đó được xóa khỏi danh sách.
- **Ôn khái niệm**: câu hỏi "X là gì?" và "định nghĩa này là của khái niệm nào?", ôn theo từng bài hoặc cả môn.
- **Kiểm tra** 20 câu (Phần 1, Phần 2 hoặc cả năm), chấm thang điểm 10, xem lại bài làm.
- Tiến độ lưu trên trình duyệt (localStorage).

## Cấu trúc
- `data/cong-nghe-3.js` – bài học, kiến thức cần nhớ, câu hỏi (nhóm theo mã ý kiến thức `c`).
- `data/cong-nghe-3-hoc.js` – nội dung phần Học bài, chia theo mục.
- `data/cong-nghe-3-khainiem.js` – câu hỏi định nghĩa, khái niệm (gắn `k: 1`).
- `js/figures.js` – hình SVG. `js/app.js` – giao diện. `css/app.css`.
- Thêm môn mới: tạo file `data/<mon>.js` cùng cấu trúc rồi thêm thẻ `<script>` vào `index.html`.

## Lệnh
```
node ontap-kntt/tests/data.test.js     # kiểm tra ngân hàng câu hỏi
node ontap-kntt/scripts/build-single.js  # tạo dist/saoon.html (một file)
```

Câu hỏi do SaoÔn tự soạn dựa trên nội dung từng bài, không phải tài liệu chính thức của Nhà xuất bản.
