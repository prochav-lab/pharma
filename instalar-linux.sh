#!/usr/bin/env bash
set -euo pipefail

APP_DIR=/opt/ordenes-trabajo
SERVICE_USER=ordenes-trabajo

if [[ "${EUID}" -ne 0 ]]; then
  echo "Ejecuta este instalador con sudo: sudo ./instalar-linux.sh" >&2
  exit 1
fi

if ! command -v node >/dev/null 2>&1; then
  echo "No se encontró Node.js. Instala Node.js 24 y vuelve a ejecutar este archivo." >&2
  exit 1
fi
if ! node -e "require('node:sqlite')" >/dev/null 2>&1; then
  echo "La versión de Node.js no incluye node:sqlite. Se requiere Node.js 24." >&2
  exit 1
fi
NODE_BIN="$(command -v node)"

SOURCE_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
if ! getent group "${SERVICE_USER}" >/dev/null 2>&1; then
  groupadd --system "${SERVICE_USER}"
fi
if ! id "${SERVICE_USER}" >/dev/null 2>&1; then
  useradd --system --gid "${SERVICE_USER}" --home-dir /nonexistent --shell /usr/sbin/nologin "${SERVICE_USER}"
fi

install -d -o root -g "${SERVICE_USER}" -m 0750 "${APP_DIR}"
install -o root -g "${SERVICE_USER}" -m 0640 "${SOURCE_DIR}/server.js" "${APP_DIR}/server.js"
install -o root -g "${SERVICE_USER}" -m 0640 "${SOURCE_DIR}/ordenes-trabajo.html" "${APP_DIR}/ordenes-trabajo.html"
sed "s|/usr/bin/node|${NODE_BIN}|g" "${SOURCE_DIR}/ordenes-trabajo.service" > /etc/systemd/system/ordenes-trabajo.service
chmod 0644 /etc/systemd/system/ordenes-trabajo.service

systemctl daemon-reload
systemctl enable --now ordenes-trabajo.service
systemctl --no-pager --full status ordenes-trabajo.service
echo
echo "Aplicación disponible localmente en http://127.0.0.1:3030"
echo "Base de datos: /var/lib/ordenes-trabajo/ordenes-trabajo.sqlite"
