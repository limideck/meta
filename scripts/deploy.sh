#!/usr/bin/env bash
# Deploy prerendered static site to panyu VPS via Caddy file_server.
# No Node/pm2 process is required at runtime.
#
# Usage:
#   ./scripts/deploy.sh              # build + upload + configure Caddy
#   ./scripts/deploy.sh --skip-build # upload existing dist/client only
#
# Reads SSH from /data/ssh/panyu (expect: HOST / PORT / USER / PASSWORD).

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SSH_EXPECT_FILE="${SSH_EXPECT_FILE:-/data/ssh/panyu}"
REMOTE_DIR="${REMOTE_DIR:-/data/meta}"
APP_NAME="${APP_NAME:-meta}"
DOMAIN="${DOMAIN:-metaxai.com.cn}"
WWW_DOMAIN="${WWW_DOMAIN:-www.metaxai.com.cn}"

SKIP_BUILD=0
for arg in "$@"; do
  case "$arg" in
    --skip-build) SKIP_BUILD=1 ;;
    -h|--help)
      sed -n '2,10p' "$0"
      exit 0
      ;;
    *)
      echo "Unknown arg: $arg" >&2
      exit 1
      ;;
  esac
done

if [[ ! -f "$SSH_EXPECT_FILE" ]]; then
  echo "SSH info not found: $SSH_EXPECT_FILE" >&2
  exit 1
fi

parse_expect_var() {
  local key="$1"
  sed -nE "s/^[[:space:]]*set[[:space:]]+${key}[[:space:]]+//p" "$SSH_EXPECT_FILE" | head -1 | tr -d '\r'
}

HOST="$(parse_expect_var HOST)"
PORT="$(parse_expect_var PORT)"
USER="$(parse_expect_var USER)"
PASSWORD="$(parse_expect_var PASSWORD)"
PORT="${PORT:-22}"

if [[ -z "$HOST" || -z "$USER" || -z "$PASSWORD" ]]; then
  echo "Failed to parse HOST/USER/PASSWORD from $SSH_EXPECT_FILE" >&2
  exit 1
fi

# Expect/Tcl braces break on Caddy {path} tokens — keep remote cmds brace-free.
ssh_exec() {
  local cmd="$1"
  # Base64 avoids quoting / brace issues through expect.
  local b64
  b64="$(printf '%s' "$cmd" | base64 | tr -d '\n')"
  EXPECT_PASSWORD="$PASSWORD" expect <<EOF
set timeout 300
spawn ssh -o StrictHostKeyChecking=no -p $PORT $USER@$HOST
expect {
  "yes/no" { send "yes\r"; exp_continue }
  "*assword:*" { send "\$env(EXPECT_PASSWORD)\r" }
}
expect -re {# |\\$ }
send -- "echo $b64 | base64 -d | bash; echo __REMOTE_DONE_\$?\r"
expect {
  -re {__REMOTE_DONE_([0-9]+)} {
    set code \$expect_out(1,string)
  }
  timeout {
    puts stderr "remote command timeout"
    exit 1
  }
}
expect -re {# |\\$ }
send "exit\r"
expect eof
exit \$code
EOF
}

upload_dir() {
  local src="$1"
  local dest="$2"
  EXPECT_PASSWORD="$PASSWORD" expect <<EOF
set timeout 600
spawn bash -c {tar --disable-copyfile --no-xattrs -C "$src" -czf - . 2>/dev/null | ssh -o StrictHostKeyChecking=no -p $PORT $USER@$HOST "mkdir -p $dest && tar -C $dest -xzf -"}
expect {
  "yes/no" { send "yes\r"; exp_continue }
  "*assword:*" { send "\$env(EXPECT_PASSWORD)\r" }
}
expect {
  eof {}
  timeout { puts stderr "upload timeout"; exit 1 }
}
catch wait result
exit [lindex \$result 3]
EOF
}

echo "==> Target: $USER@$HOST:$PORT → $REMOTE_DIR"
echo "==> Mode: static Caddy file_server (no pm2)"
echo "==> Domain: https://$DOMAIN (www → $WWW_DOMAIN)"

if [[ "$SKIP_BUILD" -eq 0 ]]; then
  echo "==> Building (prerender)..."
  cd "$ROOT_DIR"
  if command -v bun >/dev/null 2>&1; then
    bun run build
  elif command -v pnpm >/dev/null 2>&1; then
    pnpm run build
  else
    npm run build
  fi
fi

PUBLIC_DIR="$ROOT_DIR/dist/client"
if [[ ! -f "$PUBLIC_DIR/index.html" ]]; then
  echo "Missing $PUBLIC_DIR/index.html — enable tanstackStart.prerender and rebuild" >&2
  exit 1
fi

echo "==> Clearing remote site files..."
ssh_exec "mkdir -p $REMOTE_DIR && find $REMOTE_DIR -mindepth 1 -maxdepth 1 -exec rm -rf {} +; echo cleared"

echo "==> Uploading dist/client ..."
upload_dir "$PUBLIC_DIR" "$REMOTE_DIR"

echo "==> Configuring Caddy file_server + stopping pm2:$APP_NAME ..."
# shellcheck disable=SC2016
ssh_exec "$(cat <<REMOTE_EOF
set -e
REMOTE_DIR='$REMOTE_DIR'
APP_NAME='$APP_NAME'
DOMAIN='$DOMAIN'
WWW_DOMAIN='$WWW_DOMAIN'
CADDY=/etc/caddy/Caddyfile

mkdir -p /var/log/caddy
cp -a "\$CADDY" "\$CADDY.bak.\$(date +%s)" 2>/dev/null || true

python3 - "\$CADDY" "\$DOMAIN" "\$WWW_DOMAIN" "\$REMOTE_DIR" <<'PY'
import sys
from pathlib import Path

path = Path(sys.argv[1])
domain, www, root = sys.argv[2], sys.argv[3], sys.argv[4]
text = path.read_text() if path.exists() else ""
lines = text.splitlines(keepends=True)
out = []
i = 0
while i < len(lines):
    line = lines[i]
    if "metaxai.com.cn" in line and "{" in line:
        depth = line.count("{") - line.count("}")
        i += 1
        while i < len(lines) and depth > 0:
            depth += lines[i].count("{") - lines[i].count("}")
            i += 1
        while i < len(lines) and lines[i].strip() == "":
            i += 1
        continue
    out.append(line)
    i += 1
# Prerendered pages already have /path/index.html; try_files covers SPA deep-links / 404 fallback.
body = "".join(out).rstrip() + "\n\n"
body += domain + ", " + www + " {\n"
body += "    encode gzip\n"
body += "    root * " + root + "\n"
body += "    try_files {path} {path}/ /index.html\n"
body += "    file_server\n"
body += "}\n"
path.write_text(body)
print("Caddyfile updated (static file_server)")
PY

/usr/local/bin/caddy validate --config "\$CADDY"
/usr/local/bin/caddy reload --config "\$CADDY" --force || systemctl reload caddy

test -f "\$REMOTE_DIR/index.html"

if command -v pm2 >/dev/null 2>&1; then
  if pm2 describe "\$APP_NAME" >/dev/null 2>&1; then
    pm2 delete "\$APP_NAME" >/dev/null 2>&1 || true
    pm2 save >/dev/null 2>&1 || true
    echo "pm2:\$APP_NAME removed"
  else
    echo "pm2:\$APP_NAME not running (ok)"
  fi
fi

find "\$REMOTE_DIR" -name '._*' -delete || true
echo SETUP_OK
REMOTE_EOF
)"

echo "==> Verifying public HTTPS..."
sleep 2
curl -sS -o /dev/null -w "https://$DOMAIN → %{http_code}\n" "https://$DOMAIN/" || true
curl -sS -o /dev/null -w "https://$WWW_DOMAIN → %{http_code}\n" "https://$WWW_DOMAIN/" || true
curl -sS -o /dev/null -w "https://$DOMAIN/product → %{http_code}\n" "https://$DOMAIN/product" || true
curl -sS -o /dev/null -w "https://$DOMAIN/sitemap.xml → %{http_code}\n" "https://$DOMAIN/sitemap.xml" || true

echo "==> Done. Redeploy anytime with: ./scripts/deploy.sh"
