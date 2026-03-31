# System Architecture

**Last updated:** 2026-04-01
**Project:** LK68VIP — Online gaming/betting platform with live streaming

---

## 1. System Overview

High-level view of how all components connect:

```
                        ┌─────────────────────────────────────┐
                        │             User Browser             │
                        │  web-user  │  web-admin  │  API calls│
                        └─────┬──────────────┬────────────┬────┘
                              │              │            │
                              ▼              ▼            ▼
                        ┌─────────────────────────────────────┐
                        │               Nginx                  │
                        │  lk68vip.com  │  admin.lk68vip.com  │
                        │  api.lk68vip.com (reverse proxy)    │
                        └─────┬──────────────┬────────────┬────┘
                              │              │            │
               ┌──────────────┘              │            └──────────────┐
               ▼                             ▼                           ▼
  ┌─────────────────────┐    ┌─────────────────────┐    ┌───────────────────────┐
  │  apps/web-user       │    │  apps/web-admin      │    │  apps/api-rest        │
  │  Next.js 15          │    │  Next.js 15          │    │  NestJS 9 :3030       │
  │  Static export       │    │  Static export       │    │  PM2 cluster mode     │
  │  (Nginx serves)      │    │  (Nginx serves)      │    │  (multiple workers)   │
  └─────────────────────┘    └─────────────────────┘    └──────────┬────────────┘
                                                                    │
                               ┌────────────────────────────────────┘
                               │
              ┌────────────────┼────────────────────────────────┐
              ▼                ▼                ▼                ▼
  ┌──────────────────┐ ┌──────────────┐ ┌──────────┐ ┌────────────────────┐
  │  MySQL           │ │  Redis       │ │  AWS S3  │ │  Tencent Cloud     │
  │  AWS RDS Aurora  │ │  ElastiCache │ │  Uploads │ │  Live Streaming    │
  └──────────────────┘ └──────────────┘ └──────────┘ └────────────────────┘
```

**Domain layout:**

| Domain | Purpose |
|---|---|
| `lk68vip.com` | User-facing app (web-user static files) |
| `admin.lk68vip.com` | Admin dashboard (web-admin static files) |
| `api.lk68vip.com` | REST + WebSocket API (reverse proxy to NestJS :3030) |

---

## 2. Frontend Architecture

Both Next.js 15 apps share the same structural approach.

### Static Export Pattern

Both apps use `output: 'export'` in `next.config.js`. This produces a plain `out/` directory of HTML/JS/CSS files with no Node.js runtime required. Nginx serves them directly.

All data is fetched client-side from the API. SSR is not used.

### Runtime Configuration

Because the apps are pre-built static exports, API URLs cannot be baked into the build. Instead, each app loads a `config.js` file via a `<script>` tag before the app bundle:

```js
// config.js (edited per environment, not bundled)
window.__APP_CONFIG__ = {
  API_URL: "https://api.lk68vip.com",
  WS_URL:  "wss://api.lk68vip.com",
};
```

The `@lk68/api-client` HTTP client reads `window.__APP_CONFIG__.API_URL` at runtime. To point an app at a different backend, only `config.js` needs to change — no rebuild required.

### Shared Packages (Turborepo monorepo)

```
packages/
├── @lk68/types        — Shared TypeScript types (entities, DTOs, WS messages, API envelope)
├── @lk68/api-client   — Axios instance + all API modules + WebSocketService class
├── @lk68/ui           — Shared hooks, providers, and base components
└── @lk68/config       — Shared Tailwind, ESLint, and TypeScript base configs
```

### `apps/web-user` (User-Facing)

- **UI library:** NextUI + Tailwind CSS
- **Theme:** Dark (`#15161B` background), mobile-first, Vietnamese locale
- **State:** Zustand stores (auth, app config)
- **Auth storage:** Token in `localStorage` (remember me) or `sessionStorage`
- **Route groups:** `(auth)/` for protected pages, `(unauth)/` for public pages
- **Key pages:** Home (game lobby), Game (live stream + betting), Deposit, Withdraw, Wallet, Bet History, Profile

### `apps/web-admin` (Admin Dashboard)

- **UI library:** shadcn/ui + Tailwind CSS
- **Theme:** Light (white background), desktop-first
- **State:** Zustand stores (auth, permissions, tags-view)
- **Auth storage:** Token in `localStorage`
- **Route groups:** `login/` public, `(dashboard)/` for all authenticated admin pages
- **Key sections:** Dashboard analytics, User management, Game control, Finance, Reports, System config

---

## 3. Backend Architecture

### Stack Summary

| Component | Technology |
|---|---|
| Framework | NestJS 9 (Express adapter) |
| Language | TypeScript 5 |
| ORM | TypeORM |
| Database | MySQL 8 (AWS RDS Aurora) |
| Cache / PubSub | Redis 6 (AWS ElastiCache) |
| Queue | Bull (Redis-backed) |
| WebSocket | `ws` (native Node.js) |
| Auth | JWT + Passport |
| Process manager | PM2 cluster mode (`instances: 'max'`) |
| File storage | AWS S3 |
| Live streaming | Tencent Cloud Live |
| Email | Nodemailer (SMTP) |
| i18n | nestjs-i18n |
| OTP / SMS | Anchor / Engage providers |

**API prefix:** `/api`
**Default port:** `3030`

### Module Map

| Module | Responsibility |
|---|---|
| `auth` | Registration, login, JWT token issue/refresh |
| `user` | Profiles, bank accounts, invitation system |
| `wallet` | Deposits, withdrawals, balance, transaction logs |
| `game` | Game rounds, betting, dealers, tables, bet options |
| `live` | Live room management (Tencent Cloud integration) |
| `admin` | All `/api/admin/*` endpoints for dashboard |
| `announcement` | System announcements with i18n translations |
| `banner` | Promotional banners |
| `otp` | SMS OTP verification |
| `upload` | S3 presigned URL generation |
| `websocket` | Real-time game updates via WebSocket |
| `queue` | Background job processing (Bull) |
| `pubsub` | Redis pub/sub for cross-instance messaging |
| `schedule` | Cron jobs and scheduled tasks |

### Database Schema (44 entities)

- **User:** User, UserWallet, UserWalletLog, UserBankAccount, UserBet, UserLoginLog, UserInvitationLog, UserPasswordChangeLog, UserPasswordResetLog
- **Game:** GameType, GameRound, GameDealer, GameHost, Table, TableDealer, TableHost, BetOption, TableBetOption, RoundBetOption, CockfightResult, SicboResult
- **Finance:** DepositOrder, WithdrawOrder, Transaction, PaymentGateway
- **Admin:** Admin, AdminRole, AdminPermission, AdminLog, AdminWalletAdjustment, Role, RolePermission
- **Content:** Announcement, AnnouncementTranslation, Banner, Menu, CustomerService, TermsAgreement, TermsAgreementTranslation
- **System:** KeyValue, OnlineUserStat, LiveRoom

---

## 4. Authentication

### User Auth (`apps/web-user`)

```
1. POST /api/auth/login
       → Server validates credentials, returns JWT
2. Token stored in localStorage (remember me) or sessionStorage
3. Axios interceptor reads token and attaches:
       Authorization: Bearer <token>
4. On 401 response → clear token → redirect to /signin
```

Token payload contains user ID and standard claims. No refresh token flow — expiry is configured via `JWT_EXPIRATION_TIME` env var.

### Admin Auth (`apps/web-admin`)

```
1. POST /api/admin/auth/login
       → Returns JWT with admin identity
2. Token stored in localStorage
3. GET /api/admin/info (with token)
       → Returns admin profile + permissions array
4. Permissions stored in Zustand (e.g. ["user.user_list", "game.game_table"])
5. Sidebar items and route access filtered by permission array
6. On 401 → clear token → redirect to /login
```

### Permission System

Each admin route has a `permissions` metadata array. The dashboard layout checks the Zustand permission store before rendering sidebar links or allowing navigation. Permission keys follow the pattern `<module>.<action>` (e.g., `finance.deposit_list`).

---

## 5. Real-time Communication

### WebSocket Architecture

```
Browser (web-user / web-admin)
    │
    │  WSS upgrade via Nginx proxy
    ▼
NestJS WebSocket server (ws, port 3030)
    │
    ├── Handles: game round updates, bet results, live room status
    ├── On message: broadcasts to subscribed clients
    └── Cross-instance sync via Redis pub/sub
            │
            ▼
        Redis pub/sub
            │
            └── Other PM2 workers receive and relay to their connected clients
```

### WebSocket Client (`@lk68/api-client`)

`WebSocketService` class handles:
- Connection lifecycle (connect, reconnect on drop, disconnect)
- Message serialization/deserialization
- Event subscription and unsubscription

`useWebSocket` hook in `@lk68/ui` wraps the service for React consumption, handling mount/unmount lifecycle.

### Redis Pub/Sub (Cross-Instance Messaging)

Because PM2 runs multiple worker processes, a WebSocket message must reach all connected clients, not just those on the same worker. The `pubsub` module publishes events to a Redis channel. Every worker subscribes and relays to its own connected WebSocket clients.

---

## 6. Live Streaming

### Provider

Tencent Cloud Live (TC Live) handles video ingest and playback CDN.

### Integration Points

| Point | Details |
|---|---|
| Stream creation | `live` module calls TC Live API to create/manage live rooms |
| Playback URL | API returns TC Live HLS/FLV playback URL to frontend |
| Player | TCPlayer (Tencent's web player), loaded as external `<script>` in `apps/web-user` layout |
| Admin preview | `LiveTCPlayer.tsx` shared component in `@lk68/ui`, used in control room and game board pages |

### Flow

```
Physical camera / OBS
    │
    ▼  RTMP push
Tencent Cloud Live ingest
    │
    ▼  HLS / FLV stream
CDN edge servers
    │
    ▼  Playback URL from API
TCPlayer in browser (web-user game page)
```

TCPlayer is not bundled with the Next.js app. It is loaded via a CDN `<script>` tag before the app bundle and accessed via `window.TCPlayer`.

---

## 7. File Storage

All user-uploaded files (avatars, game assets, banner images) are stored in AWS S3.

### Upload Flow

```
1. Client requests presigned URL: POST /api/upload/presigned
2. API generates S3 presigned PUT URL (short TTL)
3. Client uploads file directly to S3 (browser → S3, no API proxy)
4. Client sends resulting S3 object URL to API to save on the entity
```

The `UploadAws.tsx` component in `@lk68/ui` encapsulates steps 1–4.

**Env vars:** `AWS_S3_BUCKET`, `AWS_S3_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`

---

## 8. Data Flow

### User Authentication Flow

```
User submits login form
    → POST /api/auth/login { phone, password }
    → NestJS validates, queries MySQL User table
    → Returns JWT
    → Frontend stores token (localStorage/sessionStorage)
    → Subsequent requests include Authorization: Bearer <token>
```

### Game Betting Flow

```
User opens Game page
    → GET /api/game/tables → list of active tables
    → User selects table → GET /api/game/rounds?tableId=X (current round info)
    → WebSocket connect → subscribe to table channel
    → API returns TCPlayer stream URL for that table's live room
    → User places bet: POST /api/game/bets { tableId, roundId, betOptionId, amount }
    → Server validates balance, deducts from UserWallet, creates UserBet
    → Round ends: NestJS publishes result via Redis pub/sub
    → All workers broadcast round result to subscribed WebSocket clients
    → Frontend updates UI (win/lose badge, balance refresh)
```

### Admin Game Control Flow

```
Admin opens Control Room page
    → GET /api/admin/game/tables → table list
    → WebSocket connect (admin channel)
    → Admin opens/closes betting: PATCH /api/admin/game/rounds/:id/status
    → Admin enters result: POST /api/admin/game/rounds/:id/result
    → Server saves result, triggers payout calculation (Bull queue job)
    → Payout job updates UserWallet balances in bulk
    → Result broadcast via WebSocket to all user clients
```

### Deposit Flow

```
User selects payment gateway + enters amount
    → POST /api/wallet/deposit { gatewayId, amount }
    → Server creates DepositOrder (pending)
    → Returns payment instructions / redirect URL
    → (External payment provider webhook) POST /api/wallet/deposit/callback
    → Server verifies, updates DepositOrder status, credits UserWallet
    → Transaction log entry created
```

---

## 9. Deployment Architecture

### Process Overview

```
Server
├── Nginx
│   ├── lk68vip.com        → serve /path/to/web-user/out/   (try_files + SPA fallback)
│   ├── admin.lk68vip.com  → serve /path/to/web-admin/out/  (try_files + SPA fallback)
│   └── api.lk68vip.com    → proxy_pass http://127.0.0.1:3030
│                             (with Upgrade/Connection headers for WebSocket)
└── PM2
    └── api-rest (NestJS)
        ├── worker 0 :3030
        ├── worker 1 :3030
        ├── worker 2 :3030
        └── worker N :3030  (instances: 'max', one per CPU core)
```

### Nginx Config Pattern

```nginx
# User app — SPA fallback
server {
    listen 443 ssl;
    server_name lk68vip.com;
    root /var/www/web-user/out;
    try_files $uri $uri.html $uri/ /index.html;
}

# Admin app — SPA fallback
server {
    listen 443 ssl;
    server_name admin.lk68vip.com;
    root /var/www/web-admin/out;
    try_files $uri $uri.html $uri/ /index.html;
}

# API — reverse proxy + WebSocket upgrade
server {
    listen 443 ssl;
    server_name api.lk68vip.com;
    location / {
        proxy_pass         http://127.0.0.1:3030;
        proxy_http_version 1.1;
        proxy_set_header   Upgrade $http_upgrade;
        proxy_set_header   Connection "upgrade";
        proxy_set_header   Host $host;
        proxy_set_header   X-Real-IP $remote_addr;
    }
}
```

### PM2 Configuration

PM2 runs `apps/api-rest` in cluster mode. The `ecosystem.config.js` specifies:
- `instances: 'max'` — one worker per CPU core
- `max_memory_restart: '4G'` — restart worker if it exceeds 4 GB
- Log rotation via `pm2-logrotate` (90-day retention)

Deploy command:

```bash
cd apps/api-rest
bash deploy.sh
# Steps: install pm2-logrotate → yarn install → yarn build → pm2 restart/start → pm2 save
```

### Frontend Build & Deploy

```bash
# Build both apps (Turborepo parallel build)
pnpm turbo build

# Copy static output to Nginx root
cp -r apps/web-user/out/  /var/www/web-user/
cp -r apps/web-admin/out/ /var/www/web-admin/

# Update runtime config (no rebuild needed for URL changes)
vi /var/www/web-user/config.js
vi /var/www/web-admin/config.js
```

### Environment Variables (API)

| Variable | Description |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | API port (default `3030`) |
| `DB_HOST` / `DB_PORT` / `DB_USERNAME` / `DB_PASSWORD` / `DB_DATABASE` | MySQL connection |
| `JWT_SECRET` | JWT signing secret |
| `JWT_EXPIRATION_TIME` | Token TTL in seconds |
| `REDIS_URL` | Redis connection URL |
| `AWS_S3_BUCKET` / `AWS_S3_REGION` / `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | S3 file storage |
| `TC_LIVE_*` | Tencent Cloud Live credentials |
| `MAIL_*` | SMTP email config |
