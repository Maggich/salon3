#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 || -z "${1:-}" ]]; then
  echo "Usage: $0 <image_sha_tag>"
  exit 1
fi

NEW_SHA="$1"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
BACKUP_DIR="${BACKUP_DIR:-./backups}"
STATE_FILE="${STATE_FILE:-.current_sha}"
HEALTH_URL="${HEALTH_URL:-http://127.0.0.1/health/}"
MAX_ATTEMPTS=10
SLEEP_SECONDS=3

if [[ -f .env ]]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

PREV_SHA="${IMAGE_TAG:-}"
if [[ -f "$STATE_FILE" ]]; then
  PREV_SHA="$(cat "$STATE_FILE")"
fi

rollback() {
  echo "[ALERT] Deployment of ${NEW_SHA} failed!"
  if [[ -n "${PREV_SHA}" && "${PREV_SHA}" != "${NEW_SHA}" ]]; then
    echo "[ROLLBACK] Restoring previous release: ${PREV_SHA}"
    IMAGE_TAG="${PREV_SHA}" docker compose -f "${COMPOSE_FILE}" up -d
    echo "[ROLLBACK] Previous containers started (${PREV_SHA}). Database schema was not downgraded."
  else
    echo "[ROLLBACK] No previous SHA available for automatic rollback."
  fi
  exit 1
}

mkdir -p "${BACKUP_DIR}"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
BACKUP_FILE="${BACKUP_DIR}/db_${TIMESTAMP}.sql"

echo "[1/6] Ensuring postgres is running and creating backup -> ${BACKUP_FILE}"
docker compose -f "${COMPOSE_FILE}" up -d postgres
if docker compose -f "${COMPOSE_FILE}" ps --status running postgres | grep -q postgres; then
  docker compose -f "${COMPOSE_FILE}" exec -T postgres \
    pg_dump -U "${POSTGRES_USER:-salon}" -d "${POSTGRES_DB:-salon}" > "${BACKUP_FILE}"
  echo "[1/6] Backup created: ${BACKUP_FILE}"
else
  echo "[1/6] Postgres container not running yet, skipping pg_dump."
fi

echo "[2/6] Pulling Docker images for tag ${NEW_SHA}"
IMAGE_TAG="${NEW_SHA}" docker compose -f "${COMPOSE_FILE}" pull

echo "[3/6] Running expand-only database migrations"
if ! IMAGE_TAG="${NEW_SHA}" docker compose -f "${COMPOSE_FILE}" run --rm backend python manage.py migrate --noinput; then
  echo "[ERROR] Database migration failed."
  rollback
fi

echo "[4/6] Starting updated containers"
if ! IMAGE_TAG="${NEW_SHA}" docker compose -f "${COMPOSE_FILE}" up -d; then
  echo "[ERROR] Failed to start containers."
  rollback
fi

echo "[5/6] Checking application health (${HEALTH_URL}, ${MAX_ATTEMPTS} attempts)"
HEALTH_OK=false
for attempt in $(seq 1 "${MAX_ATTEMPTS}"); do
  if curl -fsS "${HEALTH_URL}" >/dev/null 2>&1; then
    echo "[5/6] Health check passed on attempt ${attempt}/${MAX_ATTEMPTS}."
    HEALTH_OK=true
    break
  fi
  echo "[5/6] Attempt ${attempt}/${MAX_ATTEMPTS} failed, retrying in ${SLEEP_SECONDS}s..."
  sleep "${SLEEP_SECONDS}"
done

if [[ "${HEALTH_OK}" != "true" ]]; then
  echo "[ERROR] Application failed health check after ${MAX_ATTEMPTS} attempts."
  rollback
fi

echo "[6/6] Release ${NEW_SHA} confirmed! Saving state and pruning unused images."
echo "${NEW_SHA}" > "${STATE_FILE}"
docker image prune -f
echo "[DONE] Deployed ${NEW_SHA} successfully."
