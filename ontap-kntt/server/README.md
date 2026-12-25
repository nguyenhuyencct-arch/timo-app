# Chạy SaoÔn trên VPS với đăng nhập VNSKILLS ID

Máy chủ `server/server.js` (Node.js 18+, không cần cài thư viện) làm 3 việc:

1. Hiện trang **"Đăng nhập bằng VNSKILLS ID"**; chưa đăng nhập thì không vào được app.
2. Đăng nhập theo chuẩn **OAuth 2.0 / OpenID Connect** (Authorization Code + PKCE) với website vnskills.edu.vn.
3. **Lưu tiến độ học theo tài khoản** (mỗi tài khoản 1 tệp JSON trong `DATA_DIR`), nên bé học ở máy nào cũng giữ được kết quả. Lần đầu đăng nhập trên một máy, dữ liệu đã có sẵn trên máy đó được đưa lên tài khoản.

```
Trình duyệt ──▶ nginx (HTTPS, saohoctap.vnskills.net) ──▶ node server.js (127.0.0.1:8080)
                        │                                   │
                        └──── chuyển sang vnskills.edu.vn ◀──┘ (đăng nhập, cấp mã, đọc hồ sơ)
```

## Bước 1. Bật máy chủ OAuth trên vnskills.edu.vn (WordPress)

VNSKILLS ID = tài khoản thành viên WordPress của vnskills.edu.vn. Cần một plugin **OAuth / OpenID Connect Server** cho người dùng thường, ví dụ *WP OAuth Server* hoặc *miniOrange OAuth Server* (kiểm tra bản đang dùng có hỗ trợ "Authorization Code" và trang thông tin người dùng/userinfo).

> ⚠️ **Không dùng cổng OAuth của plugin Novamira** hiện có trên website (`/wp-admin/admin.php?page=novamira-oauth-authorize`). Cổng đó cấp quyền `full_access` (quản trị toàn trang) cho công cụ AI. Đưa cho học sinh dùng là rất nguy hiểm. Máy chủ SaoÔn sẽ in cảnh báo nếu trỏ nhầm vào đó.

Trong plugin, tạo một **Client / Application** mới:

| Mục | Giá trị |
|---|---|
| Tên | SaoÔn |
| Redirect URI / Callback | `https://saohoctap.vnskills.net/callback` |
| Grant type | Authorization Code |
| Scope | `openid profile` (thêm `email` nếu cần), **không cấp quyền quản trị** |

Ghi lại **Client ID**, **Client Secret** và các địa chỉ: authorize, token, userinfo (hoặc địa chỉ issuer có `/.well-known/openid-configuration`).

Muốn học sinh tự tạo tài khoản: bật *Settings → General → Anyone can register* với vai trò mặc định **Subscriber**, hoặc dùng trang đăng ký sẵn có của website.

## Bước 2. Cài lên VPS (Ubuntu)

```bash
# Node.js 20 + nginx + certbot
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs nginx certbot python3-certbot-nginx git

# Mã nguồn
sudo git clone -b claude/on-tap-kntt-lop3 https://github.com/nguyenhuyencct-arch/timo-app.git /opt/timo-app
cd /opt/timo-app/ontap-kntt && sudo node scripts/build-single.js     # tạo dist/saoon.html

# Người dùng chạy dịch vụ + thư mục dữ liệu
sudo useradd --system --home /var/lib/saoon saoon
sudo mkdir -p /var/lib/saoon && sudo chown saoon /var/lib/saoon

# Cấu hình
sudo cp server/.env.example server/.env
sudo nano server/.env       # điền BASE_URL, OIDC_*, SESSION_SECRET (openssl rand -hex 32)
sudo chown saoon server/.env && sudo chmod 600 server/.env
```

`/etc/systemd/system/saoon.service`:

```ini
[Unit]
Description=SaoOn
After=network.target

[Service]
User=saoon
WorkingDirectory=/opt/timo-app/ontap-kntt
ExecStart=/usr/bin/node server/server.js
Restart=always
NoNewPrivileges=true
ProtectSystem=strict
ReadWritePaths=/var/lib/saoon

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload && sudo systemctl enable --now saoon
curl http://127.0.0.1:8080/healthz      # → ok
```

`/etc/nginx/sites-available/saoon`:

```nginx
server {
  server_name saohoctap.vnskills.net;
  location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/saoon /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d saohoctap.vnskills.net     # bật HTTPS (bắt buộc)
```

Trỏ bản ghi DNS **A** của `saohoctap.vnskills.net` về IP của VPS trước khi chạy certbot.

## Cập nhật app

```bash
cd /opt/timo-app && sudo git pull && cd ontap-kntt && sudo node scripts/build-single.js
```

Máy chủ tự dùng bản `dist/saoon.html` mới, không cần khởi động lại. Chỉ khi sửa `server.js` thì chạy `sudo systemctl restart saoon`.

Đổi sang tên miền riêng: sửa `BASE_URL`, `server_name` trong nginx, chạy lại certbot và thêm Redirect URI mới trong plugin OAuth.

## Sao lưu

Tiến độ học nằm trong `/var/lib/saoon/users/*.json`; sao lưu thư mục này định kì.

## Thử trên máy (không cần VNSKILLS ID)

```bash
SESSION_SECRET=$(openssl rand -hex 32) AUTH_MODE=dev BASE_URL=http://localhost:8080 node server/server.js
```

Chế độ `dev` cho đăng nhập bằng một cái tên bất kì, chỉ để thử. Máy chủ từ chối bật chế độ này khi `BASE_URL` là `https://`.
