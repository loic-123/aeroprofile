#!/usr/bin/env bash
# One-off: serve the portfolio container on loicbouxirot.com (+ www).
#
# Run once, as root, ON THE VPS:
#
#     bash /opt/aeroprofile/deploy/add-portfolio-domain.sh
#
# What it does:
#   1. backs up the live compose file (/docker/aeroprofile/docker-compose.yml);
#   2. adds one Traefik router, `portfolio`, to the aeroprofile-landing
#      service. It is a SEPARATE router from the aeroprofile.cc one on
#      purpose: each router gets its own Let's Encrypt certificate, so a
#      problem with the new domain can never affect aeroprofile.cc;
#   3. validates the result, then recreates the landing container (same
#      image, no rebuild; the portfolio blinks for a few seconds);
#   4. waits for the certificate and prints what the new domain answers.
#
# Nothing else is touched: aeroprofile.cc and app.aeroprofile.cc keep
# their routers and certificates. Safe to run twice (it detects that the
# router is already there). To undo: restore the backup it prints, then
# `cd /docker/aeroprofile && docker compose -p aeroprofile up -d`.

set -euo pipefail

COMPOSE_DIR="/docker/aeroprofile"
FILE="$COMPOSE_DIR/docker-compose.yml"
DOMAIN="loicbouxirot.com"
ANCHOR='traefik\.http\.services\.aeroprofile-landing\.loadbalancer\.server\.port'

say()  { echo "[add-portfolio-domain] $*"; }
fail() { say "ARRET : $*"; exit 1; }

[[ "$(id -u)" -eq 0 ]] || fail "à lancer en root"
[[ -f "$FILE" ]]       || fail "fichier compose introuvable : $FILE"

if grep -q 'traefik\.http\.routers\.portfolio\.rule' "$FILE"; then
  say "le routeur 'portfolio' est déjà présent, rien à modifier."
else
  [[ "$(grep -c "$ANCHOR" "$FILE")" -eq 1 ]] \
    || fail "ligne repère introuvable (ou en double) dans $FILE ; rien n'a été modifié."

  BACKUP="$FILE.bak-$(date +%Y%m%d-%H%M%S)"
  TMP="$(mktemp "$COMPOSE_DIR/.docker-compose.XXXXXX.yml")"
  trap 'rm -f "$TMP"' EXIT

  # Insert the new labels right after the landing service's port label,
  # reusing that line's indentation.
  awk -v q='"' '
    { print }
    /traefik\.http\.services\.aeroprofile-landing\.loadbalancer\.server\.port/ {
      match($0, /^[ \t]*/); ind = substr($0, 1, RLENGTH)
      print ind "# Portfolio on its own domain. Separate router (and certificate)"
      print ind "# from aeroprofile.cc: see deploy/add-portfolio-domain.sh."
      print ind "- " q "traefik.http.routers.portfolio.rule=Host(`loicbouxirot.com`) || Host(`www.loicbouxirot.com`)" q
      print ind "- " q "traefik.http.routers.portfolio.priority=100" q
      print ind "- " q "traefik.http.routers.portfolio.entrypoints=web,websecure" q
      print ind "- " q "traefik.http.routers.portfolio.tls=true" q
      print ind "- " q "traefik.http.routers.portfolio.tls.certresolver=mytlschallenge" q
      print ind "- " q "traefik.http.routers.portfolio.service=aeroprofile-landing" q
    }
  ' "$FILE" > "$TMP"

  docker compose -p aeroprofile -f "$TMP" config -q \
    || fail "le fichier modifié n'est pas valide ; rien n'a été modifié."

  cp -p "$FILE" "$BACKUP"
  cat "$TMP" > "$FILE"
  say "compose mis à jour (sauvegarde : $BACKUP)"
fi

say "application de la configuration"
cd "$COMPOSE_DIR"
docker compose -p aeroprofile up -d

say "attente du certificat Let's Encrypt (jusqu'à 90 s)"
ok=""
for _ in $(seq 1 18); do
  sleep 5
  if curl -fsS -o /dev/null -m 8 --resolve "$DOMAIN:443:127.0.0.1" "https://$DOMAIN/" 2>/dev/null; then
    ok=1
    break
  fi
done

if [[ -n "$ok" ]]; then
  say "OK : https://$DOMAIN répond avec un certificat valide."
else
  say "le certificat n'est pas encore valide. Ce n'est pas forcément une erreur :"
  say "Let's Encrypt peut prendre quelques minutes. Diagnostic :"
  say "  docker logs --since 5m \$(docker ps --format '{{.Names}}' | grep -i traefik | head -1) 2>&1 | grep -i -E 'acme|$DOMAIN' | tail -20"
fi

say "aeroprofile.cc -> $(curl -s -o /dev/null -m 8 -w '%{http_code}' --resolve aeroprofile.cc:443:127.0.0.1 https://aeroprofile.cc/ || true)"
say "$DOMAIN -> $(curl -sk -o /dev/null -m 8 -w '%{http_code}' --resolve "$DOMAIN:443:127.0.0.1" "https://$DOMAIN/" || true)"
