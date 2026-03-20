21# Deployment Guide



{lo

## Prerequisites

- Node.js 18+
- npm or Yarn
- MySQL 8.0+
- Redis 6+
- PM2 (production)
- Nginx (production)

## Project Structure

```
lk68/
├── lucky-backend/    # NestJS API (source code)
├── lucky-ui/         # Next.js user frontend (pre-built static)
├── lucky-admin/      # Vue.js admin dashboard (pre-built static)
```

## Option 1: Quick Local Dev

### Backend

```bash
cd lucky-backend
npm install
cp .env.example .env   # configure DB/Redis credentials
npm run start:dev       # http://localhost:3030
```

### Frontends (static serving)

```bash
# Terminal 2 - User UI
npx serve lucky-ui -p 3000
# http://localhost:3000

# Terminal 3 - Admin Dashboard
npx serve lucky-admin -p 3001
# http://localhost:3001
```

### API Domain Mapping

Frontends are pre-built pointing to `api-staging.lk68vip.com`. For local dev, add to `/etc/hosts`:

```
127.0.0.1 api-staging.lk68vip.com
```

Or set up a local reverse proxy mapping that domain to `localhost:3030`.

## Option 2: Production with Nginx + PM2

### Backend Setup

```bash
cd lucky-backend
npm install
npm run build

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

```nginx
# User frontend
server {
    listen 80;
    server_name lk68vip.com;
    root /path/to/lucky-ui;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ /index.html;
    }
}

# Admin dashboard
server {
    listen 80;
    server_name admin.lk68vip.com;
    root /path/to/lucky-admin;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}

# Backend API + WebSocket
server {
    listen 80;
    server_name api.lk68vip.com;

    location / {
        proxy_pass http://127.0.0.1:3030;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

### SSL (recommended)

```bash
# Install certbot
sudo apt install certbot python3-certbot-nginx

# Generate certificates
sudo certbot --nginx -d lk68vip.com -d admin.lk68vip.com -d api.lk68vip.com
```

## Option 3: Docker Compose

```yaml
# docker-compose.yml
version: '3.8'
services:
  api:
    build: ./lucky-backend
    ports:
      - "3030:3030"
    env_file: ./lucky-backend/.env
    depends_on:
      - mysql
      - redis
    restart: unless-stopped

  ui:
    image: nginx:alpine
    ports:
      - "3000:80"
    volumes:
      - ./lucky-ui:/usr/share/nginx/html:ro
    restart: unless-stopped

  admin:
    image: nginx:alpine
    ports:
      - "3001:80"
    volumes:
      - ./lucky-admin:/usr/share/nginx/html:ro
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

From `ecosystem.config.js`:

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

```bash
npm run start:dev      # Watch mode
npm run build          # Production build
npm run start:prod     # Run built app
npm run test           # Unit tests
npm run test:e2e       # E2E tests
npm run test:cov       # Coverage report
npm run lint           # ESLint fix
npm run format         # Prettier format
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Frontend shows blank page | Check browser console for API 404s; verify API domain mapping |
| WebSocket fails | Ensure Nginx has `Upgrade` and `Connection` headers set |
| DB connection refused | Verify `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD` in `.env` |
| Redis connection error | Check `REDIS_URL` format; for local Redis use `redis://localhost:6379` |
| PM2 not starting | Run `npm run build` first; check `dist/main.js` exists |
| Live stream not playing | Verify `TC_LIVE_*` env vars; check TCPlayer license validity |
