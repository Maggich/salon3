# Сайт салона красоты — CI/CD и DevOps инфраструктура

Веб-приложение салона красоты с онлайн-записью, каталогом услуг, мастерами и отзывами, упакованное в полноценный CI/CD pipeline: **GitHub Actions → GHCR → Ubuntu VPS (Docker Compose + Nginx + PostgreSQL)**.

---

## 1. Архитектура проекта

```text
├── .github/workflows/
│   ├── ci.yml                  # CI: lint, typecheck, unit-tests (>=60%), integration-tests
│   └── deploy.yml              # CD: Docker Buildx -> Trivy CRITICAL -> GHCR -> SSH deploy
├── backend/Dockerfile          # Docker-образ Django + Gunicorn
├── frontend/Dockerfile         # Multi-stage Docker-образ React + Nginx
├── client/                     # Frontend (React 19, Create React App)
├── salon/                      # Backend (Django 6, DRF, PostgreSQL / SQLite)
├── deploy/deploy.sh            # Скрипт безопасного деплоя с pg_dump, healthcheck и rollback
├── nginx/
│   ├── nginx.conf              # Production Nginx (HTTPS Let's Encrypt + reverse proxy)
│   └── nginx.local.conf        # Локальный Nginx (HTTP :80)
├── docker-compose.yml          # Локальный запуск всех сервисов
├── docker-compose.prod.yml     # Production запуск из образов GHCR
├── .env.example                # Шаблон переменных окружения
└── .gitignore                  # Исключение секретов, БД и сборочных артефактов
```

### Схема взаимодействия в production
1. Пользователь обращается по HTTPS (`:443`) к **Nginx**.
2. Nginx маршрутизирует:
   - `/` → контейнер **frontend** (собранная статика React).
   - `/api/`, `/admin/`, `/health/` → контейнер **backend** (Django + Gunicorn на порту `8000`).
3. **backend** подключается к **postgres** (`postgres:16-alpine`) в изолированной Docker-сети `app`, данные хранятся в volume `pgdata`.

---

## 2. Локальный запуск (без Docker)

### Backend (Django)
```bash
cd salon
python -m venv venv
# Windows PowerShell:
.\venv\Scripts\Activate.ps1
# Linux/macOS:
# source venv/bin/activate

pip install -r requirements-dev.txt
python manage.py migrate
python manage.py runserver 8000
```

### Frontend (React)
```bash
cd client
npm ci
npm start
```
Приложение откроется на `http://localhost:3000` и будет обращаться к API на `http://localhost:8000/api`.

---

## 3. Запуск через Docker Compose (локально)

```bash
docker compose up --build -d
```
Проверка состояния контейнеров и health endpoint:
```bash
docker compose ps
curl -f http://localhost/health/
```
Сайт будет доступен на `http://localhost`, а API напрямую — на `http://localhost:8000/api/`.

Остановка:
```bash
docker compose down
```

---

## 4. Как работают GitHub Actions (CI)

Файл `.github/workflows/ci.yml` запускается автоматически при каждом **Pull Request в `main`** и состоит из 4 обязательных проверок:

1. **lint**:
   - Python: `ruff check .`
   - Frontend: `npx eslint src` и `npx prettier --check "src/**/*.{js,jsx,css}"`
2. **typecheck**:
   - Python: `mypy .`
3. **unit-tests**:
   - Python: `pytest -m "not integration" --cov=api --cov=salon --cov-fail-under=60`
   - Frontend: `CI=true npm test -- --watchAll=false`
4. **integration-tests**:
   - Поднимает сервисный контейнер `postgres:16-alpine`, применяет миграции и запускает `pytest -m integration`.

Если хотя бы одна проверка не проходит, merge в `main` блокируется (при включённом Branch Protection).

---

## 5. Сборка и публикация образов в GHCR

Файл `.github/workflows/deploy.yml` запускается после **merge в `main`**:
1. Собирает образы `salon-backend` и `salon-frontend` через **Docker Buildx**.
2. Тегирует каждый образ коротким SHA коммита (`<sha>`), чтобы всегда можно было откатиться на конкретную версию.
3. Сканирует оба образа сканером **Trivy** (`--severity CRITICAL --exit-code 1`). При обнаружении критических уязвимостей сборка прерывается, и образы не публикуются.
4. Публикует проверенные образы в **GitHub Container Registry** (`ghcr.io/<owner>/salon-backend:<sha>` и `ghcr.io/<owner>/salon-frontend:<sha>`).

---

## 6. Необходимые GitHub Secrets

В настройках репозитория (**Settings → Secrets and variables → Actions**) нужно создать:

| Секрет | Назначение |
|---|---|
| `SSH_HOST` | IP-адрес или домен Ubuntu VPS |
| `SSH_USER` | Пользователь на VPS (например, `deploy`) |
| `SSH_KEY` | Приватный SSH-ключ для входа на VPS |
| `SSH_PORT` | Порт SSH (по умолчанию `22`) |
| `GHCR_TOKEN` | Personal Access Token (classic) с правом `read:packages` |

Также рекомендуется создать GitHub Environment `production` (**Settings → Environments**).

---

## 7. Настройка Ubuntu VPS

```bash
# 1. Установка Docker и Docker Compose plugin
sudo apt-get update && sudo apt-get install -y ca-certificates curl git certbot
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER

# 2. Подготовка директории приложения
sudo mkdir -p /opt/salon /var/www/certbot
sudo chown -R $USER:$USER /opt/salon
cd /opt/salon
git clone https://github.com/<your-username>/<your-repo>.git .

# 3. Настройка переменных окружения
cp .env.example .env
nano .env  # Заполните DJANGO_SECRET_KEY, POSTGRES_PASSWORD, BACKEND_IMAGE, FRONTEND_IMAGE, домены

# 4. Замените your-domain.com в nginx/nginx.conf на ваш домен и получите SSL-сертификат Let's Encrypt:
sudo certbot certonly --standalone -d your-domain.com -d www.your-domain.com
```

---

## 8. Как выполняется деплой (`deploy/deploy.sh`)

После публикации образов в GHCR job `deploy` подключается к VPS по SSH и запускает `./deploy/deploy.sh <sha>`:
1. Создаёт резервную копию PostgreSQL (`pg_dump`) в `./backups/db_<date>.sql`.
2. Скачивает новые образы с тегом `<sha>` из GHCR.
3. Выполняет **expand-миграции** базы данных (`python manage.py migrate --noinput`).
4. Перезапускает контейнеры через `docker compose -f docker-compose.prod.yml up -d`.
5. Проверяет `/health/` с помощью `curl -f` (10 попыток с паузой 3 секунды).
6. При успехе сохраняет `<sha>` в `.current_sha` и удаляет старые неиспользуемые образы (`docker image prune -f`).

---

## 9. Как работает Rollback

Если миграция, запуск контейнеров или healthcheck завершаются ошибкой:
- Скрипт `deploy/deploy.sh` автоматически запускает `docker compose -f docker-compose.prod.yml up -d` с предыдущим сохранённым тегом `PREV_SHA`.
- **Важно:** откат возвращает предыдущие Docker-образы приложения, но **не откатывает схему БД** и **не удаляет данные**, поэтому все миграции в проекте должны следовать принципу **expand / contract** (обратная совместимость схемы БД).

---

## 10. Проверка работоспособности

```bash
# Проверка статуса контейнеров
docker compose -f docker-compose.prod.yml ps

# Проверка health endpoint
curl -fsS https://your-domain.com/health/

# Проверка API
curl -fsS https://your-domain.com/api/reviews/

# Просмотр логов
docker compose -f docker-compose.prod.yml logs -f backend nginx
```
