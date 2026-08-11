#!/usr/bin/env bash
# One-shot remote setup for static Caddy hosting of metaxai.com.cn.
# Expects static files already uploaded to /data/meta (index.html present).
set -euo pipefail

REMOTE_DIR=/data/meta
APP_NAME=meta
DOMAIN=metaxai.com.cn
WWW_DOMAIN=www.metaxai.com.cn
CADDY=/etc/caddy/Caddyfile

mkdir -p /var/log/caddy
cp -a "$CADDY" "$CADDY.bak.$(date +%s)" || true

python3 - "$CADDY" "$DOMAIN" "$WWW_DOMAIN" "$REMOTE_DIR" <<'PY'
from pathlib import Path
import sys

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

body = "".join(out).rstrip() + "\n\n"
body += domain + ", " + www + " {\n"
body += "    encode gzip\n"
body += "    root * " + root + "\n"
body += "    try_files {path} {path}/ /index.html\n"
body += "    file_server\n"
body += "}\n"
path.write_text(body)
print("=== Caddyfile ===")
print(path.read_text())
PY

/usr/local/bin/caddy validate --config "$CADDY"
/usr/local/bin/caddy reload --config "$CADDY" --force || systemctl reload caddy

if [[ ! -f "$REMOTE_DIR/index.html" ]]; then
  echo "ERROR: missing $REMOTE_DIR/index.html" >&2
  exit 1
fi

if command -v pm2 >/dev/null 2>&1; then
  pm2 delete "$APP_NAME" >/dev/null 2>&1 || true
  pm2 save >/dev/null 2>&1 || true
fi

find "$REMOTE_DIR" -name '._*' -delete || true
echo SETUP_DONE
