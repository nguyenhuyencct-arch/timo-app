// Gộp index.html + CSS + JS thành một file HTML duy nhất (dist/saoon.html) để đăng lên claude.ai.
// Chạy: node ontap-kntt/scripts/build-single.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
const out = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Vika Edu – Ôn bài lớp 3 Kết nối tri thức</title>
<meta name="claude:search" content="App ôn tập cho học sinh lớp 3 theo sách Kết nối tri thức, có môn Toán 3, Tiếng Việt 3, Công nghệ 3, Tin học 3, Tự nhiên và Xã hội 3, Đạo đức 3 và Tiếng Anh 3 (Global Success, có nút nghe phát âm). Bé chọn bài, đọc kiến thức cần nhớ, làm câu hỏi trắc nghiệm có giải thích, ôn lại câu sai và làm bài kiểm tra chấm điểm 10. Giao diện xanh dương với sao thưởng, hình minh họa đèn học, quạt điện, máy tính, chuột, bàn phím, cây xanh, cơ quan tiêu hoá, quả địa cầu, Quốc kì, đèn giao thông, hình tròn, đồng hồ, phân số tô màu.">
<style>
${read('css/app.css')}
</style></head><body>
<div id="app"></div>
${scripts.map((src) => `<script>\n${read(src)}\n</script>`).join('\n')}
</body></html>
`;
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/saoon.html'), out);
// Ảnh thật (img/) được chép sang dist/img và đăng kèm trang.
if (fs.existsSync(path.join(root, 'img'))) fs.cpSync(path.join(root, 'img'), path.join(root, 'dist/img'), { recursive: true });
console.log('Đã tạo dist/saoon.html (' + Math.round(out.length / 1024) + ' KB)');
