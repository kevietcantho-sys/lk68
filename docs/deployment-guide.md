# Deployment Guide

## Prerequisites

- Node.js 18+
- pnpm 10+
- MySQL 8.0+
- Redis 6+
- PM2 (production)
- Nginx (production)

## Project Structure

```
lk68/
├── apps/
│   ├── api-rest/       # NestJS API server
│   ├── web-user/       # Next.js 15 user frontend (port 3001 dev, out/ for prod)
│   └── web-admin/      # Next.js 15 admin dashboard (port 3002 dev, out/ for prod)
├── packages/           # Shared packages (@lk68/types, @lk68/api-client, @lk68/ui, @lk68/config)
├── deploy/
│   └── nginx.conf      # Production Nginx config
└── docs/
```

## Option 1: Quick Local Dev

### Install dependencies (root — installs all workspaces)

```bash
pnpm install
```

### Start services

```bash
# User frontend — http://localhost:3001
pnpm run dev:web

# Admin dashboard — http://localhost:3002
pnpm run dev:admin

# Backend API — http://localhost:3030
pnpm run dev:api
```

Or run all at once:

```bash
pnpm run dev
```

### Backend environment

```bash
cp apps/api-rest/.env.example apps/api-rest/.env   # configure DB/Redis credentials
```

### API Domain Mapping

For local dev pointed at staging API, add to `/etc/hosts`:

```
127.0.0.1 api-staging.lk68vip.com
```

## Option 2: Production with Nginx + PM2

### Build frontends

```bash
pnpm run build --filter=@lk68/web-user --filter=@lk68/web-admin
```

Static output lands in:
- `apps/web-user/out/`
- `apps/web-admin/out/`

Copy to web root:

```bash
cp -r apps/web-user/out /var/www/lk68/web-user
cp -r apps/web-admin/out /var/www/lk68/web-admin
```

### Runtime config (`window.__APP_CONFIG__`)

Both apps read runtime config from a `config.js` file placed at the root of their web directory, loaded before the app bundle. Create or update after each deploy:

```js
// /var/www/lk68/web-user/config.js
window.__APP_CONFIG__ = {
  API_URL: "https://api.lk68vip.com",
  WS_URL: "wss://api.lk68vip.com",
};
```

```js
// /var/www/lk68/web-admin/config.js
window.__APP_CONFIG__ = {
  API_URL: "https://api.lk68vip.com",
  WS_URL: "wss://api.lk68vip.com",
};
```

### Backend Setup

```bash
cd apps/api-rest
pnpm install
pnpm run build

# Start with PM2 (cluster mode)
pm2 start ecosystem.config.js
pm2 save

# Or use the deploy script
bash deploy.sh
```

The deploy script handles:
1. Install pm2-logrotate (90-day retention)
2. Install dependencies
3. Build project
4. Start/restart PM2 processes
5. Save PM2 process list

### Nginx Configuration

The full production config is at `deploy/nginx.conf`. Deploy it:

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/lk68
sudo ln -s /etc/nginx/sites-available/lk68 /etc/nginx/sites-enabled/lk68
sudo nginx -t && sudo nginx -s reload
```

Key server blocks (abbreviated):

```nginx
# User frontend
server {
    listen 80;
    server_name lk68vip.com www.lk68vip.com;
    root /var/www/lk68/web-user;
    index index.html;

    location /_next/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri.html $uri/ /index.html;
    }
}

# Admin dashboard
server {
    listen 80;
    server_name admin.lk68vip.com;
    root /var/www/lk68/web-admin;
    index index.html;

    location /_next/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri.html $uri/ /index.html;
    }
}

# Backend API + WebSocket
server {
    listen 80;
    server_name api.lk68vip.com;
    client_max_body_size 50M;

    location / {
        proxy_pass http://127.0.0.1:3030;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 86400s;
    }
}
```

### SSL (recommended)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d lk68vip.com -d admin.lk68vip.com -d api.lk68vip.com
```

## Option 3: Docker Compose

```yaml
# docker-compose.yml
version: '3.8'
services:
  api:
    build: ./apps/api-rest
    ports:
      - "3030:3030"
    env_file: ./apps/api-rest/.env
    depends_on:
      - mysql
      - redis
    restart: unless-stopped

  ui:
    image: nginx:alpine
    ports:
      - "3000:80"
    volumes:
      - ./apps/web-user/out:/usr/share/nginx/html:ro
    restart: unless-stopped

  admin:
    image: nginx:alpine
    ports:
      - "3001:80"
    volumes:
      - ./apps/web-admin/out:/usr/share/nginx/html:ro
    restart: unless-stopped

  mysql:
    image: mysql:8.0
    ports:
      - "3306:3306"
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: lucky-staging
      MYSQL_USER: lucky-staging
      MYSQL_PASSWORD: yourpassword
    volumes:
      - mysql_data:/var/lib/mysql
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    restart: unless-stopped

volumes:
  mysql_data:
```

```bash
# Build frontends first
pnpm run build --filter=@lk68/web-user --filter=@lk68/web-admin

docker-compose up -d
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | API server port | `3030` |
| `DB_HOST` | MySQL host | — |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USERNAME` | MySQL username | — |
| `DB_PASSWORD` | MySQL password | — |
| `DB_DATABASE` | MySQL database name | — |
| `DB_ENABLE_ORM_LOGS` | TypeORM query logging | `false` |
| `JWT_SECRET` | JWT signing secret | — |
| `JWT_EXPIRATION_TIME` | Token TTL (seconds) | `86400` |
| `AWS_S3_REGION` | S3 region | `ap-southeast-1` |
| `AWS_S3_ACCESS_KEY_ID` | S3 access key | — |
| `AWS_S3_SECRET_ACCESS_KEY` | S3 secret key | — |
| `AWS_S3_BUCKET` | S3 bucket name | — |
| `AWS_S3_HOST` | S3 CDN host URL | — |
| `REDIS_URL` | Redis connection URL | — |
| `TC_LIVE_PUSH_DOMAIN` | Tencent Live push domain | — |
| `TC_LIVE_PULL_DOMAIN` | Tencent Live pull domain | — |
| `TC_LIVE_APP_NAME` | Live stream namespace | — |
| `TC_LIVE_PUSH_KEY` | Push URL signing key | — |
| `TC_LIVE_PULL_KEY` | Pull URL signing key | — |
| `TC_LIVE_PUSH_EXPIRE_HOURS` | Push URL TTL (hours) | — |
| `TC_LIVE_PULL_EXPIRE_HOURS` | Pull URL TTL (hours) | — |
| `TC_LIVE_LICENSE_URL` | TCPlayer license URL | — |
| `TC_LIVE_LICENSE_KEY` | TCPlayer license key | — |
| `MAIL_HOST` | SMTP host | — |
| `MAIL_PORT` | SMTP port | — |
| `MAIL_FROM_ADDRESS` | Sender email | — |
| `MAIL_FROM_NAME` | Sender name | — |
| `MAIL_USERNAME` | SMTP username | — |
| `MAIL_PASSWORD` | SMTP password | — |

## PM2 Configuration

From `apps/api-rest/ecosystem.config.js`:

```javascript
{
  name: "app",
  script: "dist/main.js",
  instances: 'max',        // use all CPU cores
  exec_mode: "cluster",
  max_memory_restart: '4096M',
  env: { NODE_ENV: "production" },
  merge_logs: true,
  log_date_format: "YYYY-MM-DD HH:mm:ss",
  error_file: "./logs/app/error.log",
  out_file: "./logs/app/out.log"
}
```

## Development Scripts

### Root (Turborepo)

```bash
pnpm run dev            # All apps in parallel
pnpm run dev:web        # web-user only (port 3001)
pnpm run dev:admin      # web-admin only (port 3002)
pnpm run dev:api        # api-rest only (port 3030)
pnpm run build          # Build all apps
pnpm run lint           # Lint all
pnpm run type-check     # Type-check all
```

### Backend (apps/api-rest)

```bash
pnpm run start:dev      # Watch mode
pnpm run build          # Production build
pnpm run start:prod     # Run built app
pnpm run test           # Unit tests
pnpm run test:e2e       # E2E tests
pnpm run test:cov       # Coverage report
pnpm run lint           # ESLint fix
pnpm run format         # Prettier format
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Frontend shows blank page | Check browser console for API 404s; verify `window.__APP_CONFIG__` in `config.js` |
| WebSocket fails | Ensure Nginx has `Upgrade` and `Connection` headers set |
| DB connection refused | Verify `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD` in `apps/api-rest/.env` |
| Redis connection error | Check `REDIS_URL` format; for local Redis use `redis://localhost:6379` |
| PM2 not starting | Run `pnpm run build` in `apps/api-rest` first; check `dist/main.js` exists |
| Live stream not playing | Verify `TC_LIVE_*` env vars; check TCPlayer license validity |
| pnpm workspace not resolving | Run `pnpm install` from repo root, not inside individual apps |
