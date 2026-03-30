# LK68VIP

A full-stack online gaming/betting platform with live streaming capabilities.

## Project Structure

```
lk68/
├── apps/
│   ├── api-rest/       # NestJS API server (TypeScript) — moved from lucky-backend/
│   ├── web-user/       # Next.js 15 user-facing frontend (NextUI + Tailwind)
│   └── web-admin/      # Next.js 15 admin dashboard (shadcn/ui + Tailwind)
├── packages/
│   ├── types/          # @lk68/types — shared TypeScript types
│   ├── api-client/     # @lk68/api-client — typed HTTP + WebSocket client
│   ├── ui/             # @lk68/ui — shared hooks, providers, components
│   └── config/         # @lk68/config — shared tailwind, eslint, tsconfig
├── lucky-backend/      # [Legacy] Original NestJS backend
├── lucky-ui/           # [Legacy] Pre-built Next.js static export
├── lucky-admin/        # [Legacy] Pre-built Vue.js static export
└── docs/               # Project documentation
```

## Architecture Overview

### Backend (`lucky-backend/`)

**Stack:** NestJS 9 + TypeORM + MySQL + Redis + WebSocket

| Component | Technology |
|-----------|-----------|
| Framework | NestJS 9 (Express adapter) |
| Language | TypeScript 5 |
| Database | MySQL (AWS RDS Aurora) |
| Cache/PubSub | Redis (AWS ElastiCache) |
| Auth | JWT + Passport |
| File Storage | AWS S3 |
| Live Streaming | Tencent Cloud Live |
| Queue | Bull (Redis-backed) |
| Process Manager | PM2 (cluster mode) |
| Email | Nodemailer |
| i18n | nestjs-i18n |
| WebSocket | ws (native) |

**API Prefix:** `/api`
**Default Port:** `3030`

#### Key Modules

| Module | Purpose |
|--------|---------|
| `auth` | User registration, login, JWT token management |
| `user` | User profiles, bank accounts, invitation system |
| `wallet` | Deposits, withdrawals, balance management, transaction logs |
| `game` | Game rounds, betting, dealers, tables, bet options |
| `live` | Live streaming rooms (Tencent Cloud integration) |
| `admin` | Admin panel APIs (users, games, reports, dashboard) |
| `announcement` | System announcements with translations |
| `banner` | Promotional banners |
| `otp` | OTP verification (SMS via Anchor/Engage providers) |
| `upload` | File uploads to AWS S3 |
| `websocket` | Real-time game updates via WebSocket |
| `queue` | Background job processing (Bull) |
| `pubsub` | Redis pub/sub for cross-instance messaging |
| `schedule` | Cron jobs / scheduled tasks |

#### Database Models (44 entities)

- **User Management:** User, UserWallet, UserWalletLog, UserBankAccount, UserBet, UserLoginLog, UserInvitationLog, UserPasswordChangeLog, UserPasswordResetLog
- **Game System:** GameType, GameRound, GameDealer, GameHost, Table, TableDealer, TableHost, BetOption, TableBetOption, RoundBetOption, CockfightResult, SicboResult
- **Financial:** DepositOrder, WithdrawOrder, Transaction, PaymentGateway
- **Admin:** Admin, AdminRole, AdminPermission, AdminLog, AdminWalletAdjustment, Role, RolePermission
- **Content:** Announcement, AnnouncementTranslation, Banner, Menu, CustomerService, TermsAgreement, TermsAgreementTranslation
- **System:** KeyValue, OnlineUserStat, LiveRoom

### Frontend (`lucky-ui/`)

**Stack:** Next.js (App Router) - Pre-built static export

Pages: Home, Sign In, Sign Up, Profile, Deposit, Withdraw, Wallet, Bet History, Game, Reset Password, Change Login/Transaction Password, Terms & Conditions, Privacy/Cookie Policy

Dark-themed UI (background `#15161B`), Vietnamese language (`lang="vi"`), mobile-first responsive design.

### Admin Dashboard (`lucky-admin/`)

**Stack:** Vue.js (SPA) - Pre-built static export

Features: Admin authentication, user management, game management, financial reports, dashboard analytics, announcements, banners, role/permission management, customer service, content management (TinyMCE editor), video player (TCPlayer).

## Quick Start

### Prerequisites

- Node.js 18+
- Yarn or npm
- MySQL 8.0+
- Redis 6+

### Backend Setup

```bash
cd lucky-backend

# Install dependencies
yarn install

# Configure environment
cp .env.example .env   # Edit with your DB/Redis/AWS credentials

# Development
yarn start:dev

# Production build & deploy
yarn build
pm2 start ecosystem.config.js
# Or use the deploy script:
bash deploy.sh
```

### Frontend Configuration

Both `lucky-ui/` and `lucky-admin/` are pre-built static exports. Runtime constants (API URL, WebSocket URL) are defined in a `config.js` file at the root of each frontend directory, loaded before the app bundles.

| File | Constants |
|------|-----------|
| `lucky-ui/config.js` | `API_URL` (backend API), `WS_URL` (WebSocket) |
| `lucky-admin/config.js` | `API_URL` (admin API), `WS_URL` (WebSocket) |

To point a frontend at a different backend, edit its `config.js`:

```js
window.__APP_CONFIG__ = {
  API_URL: "https://your-api-domain.com",
  WS_URL: "wss://your-api-domain.com",
};
```

### Frontend Serving

Serve with any static file server or Nginx:

```nginx
# Example Nginx config
server {
    listen 80;
    server_name lk68vip.com;
    root /path/to/lucky-ui;
    try_files $uri $uri/ /index.html;
}

server {
    listen 80;
    server_name admin.lk68vip.com;
    root /path/to/lucky-admin;
    try_files $uri $uri/ /index.html;
}

server {
    listen 80;
    server_name api.lk68vip.com;
    location / {
        proxy_pass http://127.0.0.1:3030;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | `development` or `production` |
| `PORT` | API server port (default: 3030) |
| `DB_HOST` | MySQL host |
| `DB_PORT` | MySQL port (default: 3306) |
| `DB_USERNAME` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `DB_DATABASE` | MySQL database name |
| `JWT_SECRET` | JWT signing secret |
| `JWT_EXPIRATION_TIME` | Token TTL in seconds |
| `AWS_S3_*` | S3 bucket config for file uploads |
| `REDIS_URL` | Redis connection URL |
| `TC_LIVE_*` | Tencent Cloud Live streaming config |
| `MAIL_*` | SMTP email config |

## Deployment

The backend uses PM2 in cluster mode (`instances: 'max'`) with 4GB memory limit per worker. Run `bash deploy.sh` to:

1. Install pm2-logrotate (90-day retention)
2. Install dependencies
3. Build the project
4. Start/restart PM2 processes
5. Save PM2 process list

## Development Scripts

```bash
yarn start:dev     # Watch mode
yarn build         # Production build
yarn test          # Unit tests
yarn test:e2e      # E2E tests
yarn test:cov      # Coverage report
yarn lint          # ESLint
yarn format        # Prettier
```
