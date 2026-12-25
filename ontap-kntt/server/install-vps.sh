#!/usr/bin/env bash
# Cài / cập nhật SaoÔn trên VPS Ubuntu/Debian (nginx + HTTPS + đăng nhập VNSKILLS ID).
# Chạy lại nhiều lần được: lần sau chỉ cập nhật mã nguồn và giữ nguyên cấu hình.
#
#   curl -fsSL https://raw.githubusercontent.com/nguyenhuyencct-arch/timo-app/claude/on-tap-kntt-lop3/ontap-kntt/server/install-vps.sh -o install-vps.sh
#   sudo bash install-vps.sh
set -euo pipefail

DOMAIN="${DOMAIN:-saohoctap.vnskills.net}"
BRANCH="${BRANCH:-claude/on-tap-kntt-lop3}"
REPO="https://github.com/nguyenhuyencct-arch/timo-app.git"
DIR=/opt/timo-app
APP="$DIR/ontap-kntt"
DATA=/var/lib/saoon
ENVF="$APP/server/.env"

say() { printf '\n\033[1;34m==> %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m[!] %s\033[0m\n' "$*"; }
ask() { local v; read -r -p "$1" v </dev/tty; printf '%s' "$v"; }
asks() { local v; read -r -s -p "$1" v </dev/tty; echo >/dev/tty; printf '%s' "$v"; }

[ "$(id -u)" = 0 ] || { echo "Hãy chạy bằng sudo: sudo bash install-vps.sh"; exit 1; }
command -v apt-get >/dev/null || { echo "Script này dành cho Ubuntu/Debian."; exit 1; }

say "Cài gói hệ thống (nginx, certbot, git)"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq nginx certbot python3-certbot-nginx git curl ca-certificates openssl >/dev/null

if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 18 ]; then
  say "Cài Node.js 20"
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash - >/dev/null
  apt-get install -y -qq nodejs >/dev/null
fi
echo "Node $(node -v)"

say "Tải / cập nhật mã nguồn ($BRANCH)"
if [ -d "$DIR/.git" ]; then
  git -C "$DIR" fetch -q origin "$BRANCH" && git -C "$DIR" checkout -q "$BRANCH" && git -C "$DIR" reset -q --hard "origin/$BRANCH"
else
  git clone -q -b "$BRANCH" "$REPO" "$DIR"
fi
(cd "$APP" && node scripts/build-single.js)

say "Tạo người dùng dịch vụ và thư mục dữ liệu"
id saoon >/dev/null 2>&1 || useradd --system --home "$DATA" --shell /usr/sbin/nologin saoon
mkdir -p "$DATA" && chown saoon:saoon "$DATA" && chmod 700 "$DATA"

if [ ! -f "$ENVF" ]; then
  say "Cấu hình đăng nhập VNSKILLS ID"
  echo "Tạo client 'SaoÔn' trên id.vnskills.edu.vn với Redirect URI: https://$DOMAIN/callback"
  CID="$(ask 'OIDC Client ID: ')"
  CSEC="$(asks 'OIDC Client Secret (không hiện khi gõ): ')"
  [ -n "$CID" ] || { echo "Thiếu Client ID."; exit 1; }
  umask 077
  cat >"$ENVF" <<EOF
PORT=8080
HOST=127.0.0.1
BASE_URL=https://$DOMAIN
AUTH_MODE=oidc
PROVIDER_NAME=VNSKILLS ID
OIDC_ISSUER=https://id.vnskills.edu.vn
OIDC_CLIENT_ID=$CID
OIDC_CLIENT_SECRET=$CSEC
OIDC_SCOPE=openid profile email
SESSION_SECRET=$(openssl rand -hex 32)
SESSION_DAYS=30
DATA_DIR=$DATA
APP_FILE=$APP/dist/saoon.html
EOF
  chown saoon:saoon "$ENVF"; chmod 600 "$ENVF"
else
  echo "Giữ nguyên cấu hình có sẵn: $ENVF"
fi

say "Cài dịch vụ systemd"
cat >/etc/systemd/system/saoon.service <<EOF
[Unit]
Description=SaoOn - on bai lop 3
After=network-online.target
Wants=network-online.target

[Service]
User=saoon
WorkingDirectory=$APP
ExecStart=$(command -v node) server/server.js
Restart=always
RestartSec=3
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=$DATA

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable -q saoon
systemctl restart saoon
sleep 2
if curl -fsS http://127.0.0.1:8080/healthz >/dev/null; then echo "Máy chủ SaoÔn: OK"; else
  warn "Máy chủ SaoÔn chưa chạy. Nhật kí:"; journalctl -u saoon -n 20 --no-pager; exit 1; fi

say "Cấu hình nginx cho $DOMAIN"
SITE=/etc/nginx/sites-available/saoon
if [ ! -f "$SITE" ] || ! grep -q "ssl_certificate" "$SITE"; then
  cat >"$SITE" <<EOF
server {
  listen 80;
  listen [::]:80;
  server_name $DOMAIN;
  client_max_body_size 4m;
  location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host \$host;
    proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto \$scheme;
  }
}
EOF
fi
ln -sf "$SITE" /etc/nginx/sites-enabled/saoon
nginx -t -q && systemctl reload nginx

say "Kiểm tra DNS"
MYIP="$(curl -fsS https://api.ipify.org || true)"
DNSIP="$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}' || true)"
echo "IP của VPS: ${MYIP:-?}  ·  $DOMAIN trỏ về: ${DNSIP:-(chưa có bản ghi)}"
[ -n "$MYIP" ] && [ "$MYIP" != "$DNSIP" ] && warn "DNS chưa trỏ về VPS này (nếu dùng Cloudflare với đám mây cam thì IP sẽ khác — khi đó tạm tắt đám mây cam lúc lấy chứng chỉ)."

say "Lấy chứng chỉ HTTPS (Let's Encrypt)"
if certbot certificates 2>/dev/null | grep -q "Domains: .*$DOMAIN"; then
  echo "Đã có chứng chỉ cho $DOMAIN."
  certbot --nginx -d "$DOMAIN" --non-interactive --reinstall --redirect >/dev/null 2>&1 || true
else
  EMAIL="$(ask 'Email nhận thông báo gia hạn chứng chỉ: ')"
  if ! certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos -m "$EMAIL" --redirect; then
    warn "Chưa lấy được chứng chỉ. Kiểm tra: bản ghi DNS A của $DOMAIN trỏ về ${MYIP:-IP VPS}, mở cổng 80 và 443 (ufw allow 'Nginx Full'), rồi chạy lại script."
    exit 1
  fi
fi
systemctl reload nginx

say "Kiểm tra cuối"
code="$(curl -s -o /dev/null -w '%{http_code}' "https://$DOMAIN/healthz" || true)"
echo "https://$DOMAIN/healthz → $code"
[ "$code" = 200 ] && echo -e "\n✅ Xong! Mở https://$DOMAIN để đăng nhập bằng VNSKILLS ID." || warn "Trang HTTPS chưa trả về 200, xem: journalctl -u saoon -n 50; tail /var/log/nginx/error.log"
