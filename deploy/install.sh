#!/usr/bin/env bash
# Uso: sudo ./deploy/install.sh (si puo' rilanciare)
set -euo pipefail

if [[ $EUID -ne 0 ]]; then
	echo "va lanciato con sudo" >&2
	exit 1
fi

DEPLOY_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SITE=colletticristian.it
WEBROOT=/var/www/$SITE
CERT=/etc/ssl/cloudflare/colletticristian
OLD_SERVICE=colletticristian-contact
OWNER="${SUDO_USER:-tian}"

if [[ ! -f $CERT.pem || ! -f $CERT.key ]]; then
	echo "mancano $CERT.pem e/o $CERT.key: crea il certificato di origine su Cloudflare" >&2
	echo "(SSL/TLS -> Origin Server) per $SITE e *.$SITE" >&2
	exit 1
fi

chmod 600 "$CERT.key"

echo ">> cartella servita $WEBROOT (di proprieta' di $OWNER, per pubblicare senza sudo)"
install -d -m 755 -o "$OWNER" -g "$OWNER" "$WEBROOT"

if [[ -f /etc/systemd/system/$OLD_SERVICE.service ]]; then
	echo ">> rimozione del vecchio servizio del form ($OLD_SERVICE)"
	systemctl disable --now $OLD_SERVICE
	rm -f /etc/systemd/system/$OLD_SERVICE.service
	rm -rf /opt/$OLD_SERVICE
	systemctl daemon-reload
fi

echo ">> configurazione di Nginx"
install -m 644 "$DEPLOY_DIR/nginx/$SITE.conf" "/etc/nginx/sites-available/$SITE.conf"
ln -sf "/etc/nginx/sites-available/$SITE.conf" "/etc/nginx/sites-enabled/$SITE.conf"
nginx -t
systemctl reload nginx

echo ">> fatto. Pubblica il sito con:"
echo "   npm run build && rsync -a --delete out/ $WEBROOT/"
