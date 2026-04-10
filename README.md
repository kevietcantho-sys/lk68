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

### Backend (`apps/api-rest/`)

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

### User Frontend (`apps/web-user/`)

**Stack:** Next.js 15 (App Router) + React 19 + NextUI/HeroUI + Tailwind CSS

Pages: Home, Sign In, Sign Up, Profile, Deposit, Withdraw, Wallet, Bet History, Game, Reset Password, Change Login/Transaction Password, Terms & Conditions, Privacy/Cookie Policy

Dark-themed UI (background `#15161B`), Vietnamese language (`lang="vi"`), mobile-first responsive design. Built as a static export to `apps/web-user/out/`.

> **Legacy:** `lucky-ui/` contains the original pre-built Next.js static export kept for reference during the rebuild.

### Admin Dashboard (`apps/web-admin/`)

**Stack:** Next.js 15 (App Router) + React 19 + shadcn/ui + Tailwind CSS

Features: Admin authentication, user management, game management, financial reports, dashboard analytics, announcements, banners, role/permission management, customer service, content management, video player. Built as a static export to `apps/web-admin/out/`.

> **Legacy:** `lucky-admin/` contains the original pre-built Vue.js SPA kept for reference during the rebuild.

## Quick Start

### Prerequisites

- Node.js 18+
- pnpm 10+
- MySQL 8.0+
- Redis 6+

### Monorepo Setup

```bash
# Install all dependencies
pnpm install

# Development (all apps)
pnpm run dev

# Development (individual apps)
pnpm run dev:web      # web-user on :3001
pnpm run dev:admin    # web-admin on :3002
pnpm run dev:api      # api-rest on :3030

# Build frontend apps
pnpm run build --filter=@lk68/web-user --filter=@lk68/web-admin

# Build outputs to apps/web-user/out/ and apps/web-admin/out/
```

> **Native dependencies:** pnpm 10 blocks install scripts by default. Packages that need to compile native bindings must be listed in `pnpm.onlyBuiltDependencies` in the root `package.json` — currently `bcrypt`. If you add another native dep (e.g. `sharp`, `argon2`), append it to that list and run `pnpm rebuild <pkg>` once so the binding is produced.

### Backend Setup

```bash
cd apps/api-rest

# Configure environment
cp .env.example .env   # Edit with your DB/Redis/AWS credentials

# Production build & deploy
pnpm run build
pm2 start ecosystem.config.js
```

### Runtime Configuration

Both frontend apps load a `config.js` file at runtime (before app bundles) to configure API endpoints. Edit `apps/web-user/public/config.js` or `apps/web-admin/public/config.js`:

```js
window.__APP_CONFIG__ = {
  API_URL: "https://your-api-domain.com",
  WS_URL: "wss://your-api-domain.com",
};
```

### Nginx Deployment

Production Nginx config is at `deploy/nginx.conf`. Copy and adjust paths:

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/lk68
sudo ln -s /etc/nginx/sites-available/lk68 /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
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

### Monorepo commands (from repo root)

```bash
pnpm run dev           # All apps in parallel
pnpm run dev:web       # User frontend (:3001)
pnpm run dev:admin     # Admin dashboard (:3002)
pnpm run dev:api       # Backend API (:3030)
pnpm run build         # Build all packages + apps
pnpm run lint          # Lint all packages
pnpm run type-check    # TypeScript check all packages
pnpm run clean         # Clean all build artifacts
```

### Backend commands (from `apps/api-rest/`)

```bash
pnpm run start:dev     # Watch mode (same as `pnpm run dev`)
pnpm run build         # Production build
pnpm run test          # Unit tests
pnpm run test:e2e      # E2E tests
pnpm run lint          # ESLint
```
