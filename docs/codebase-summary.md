# Codebase Summary

Last updated: 2026-04-01

---

## 1. Overview

LK68VIP is a full-stack online gaming/betting platform with live streaming capabilities. The codebase is organized as a **pnpm + Turborepo monorepo** containing a NestJS REST API, two Next.js 15 frontends (user-facing and admin dashboard), and four shared packages.

---

## 2. Monorepo Structure

```
lk68/
├── apps/
│   ├── api-rest/         # NestJS 9 REST + WebSocket API
│   ├── web-user/         # Next.js 15 user-facing frontend
│   └── web-admin/        # Next.js 15 admin dashboard
├── packages/
│   ├── types/            # @lk68/types — shared TypeScript types
│   ├── api-client/       # @lk68/api-client — typed HTTP + WebSocket client
│   ├── ui/               # @lk68/ui — shared hooks, stores, providers, components
│   └── config/           # @lk68/config — shared Tailwind, ESLint, tsconfig bases
├── lucky-backend/        # [Legacy] original NestJS backend
├── lucky-ui/             # [Legacy] pre-built Next.js static export
├── lucky-admin/          # [Legacy] pre-built Vue.js static export
├── docs/                 # Project documentation
├── turbo.json
├── package.json
└── pnpm-workspace.yaml
```

Package manager: `pnpm@10.7.0`. Workspace roots: `apps/*` and `packages/*`.

---

## 3. Apps

### `apps/api-rest` — `@lk68/api-rest`

| Property | Value |
|---|---|
| Framework | NestJS 9 (Express adapter) |
| Language | TypeScript 5 |
| Default port | `3030` |
| API prefix | `/api` |
| Database | MySQL via TypeORM (AWS RDS Aurora) |
| Cache / PubSub | Redis via `@liaoliaots/nestjs-redis` (AWS ElastiCache) |
| Auth | JWT + Passport |
| File storage | AWS S3 |
| Live streaming | Tencent Cloud Live |
| Queue | Bull (Redis-backed) |
| Process manager | PM2 cluster mode |
| WebSocket | Native `ws` |

**Source layout (`src/`):**

```
src/
├── app.module.ts
├── main.ts
├── models/           # TypeORM entities (44 entities)
├── controllers/      # Route controllers
├── services/         # Business logic services
├── guards/           # Auth guards
├── decorators/       # Custom decorators
├── filters/          # Exception filters
├── interceptors/     # Request/response interceptors
├── websocket/        # WebSocket gateway
├── queue/            # Bull job processors
├── pubsub/           # Redis pub/sub
├── schedule.ts       # Cron jobs
├── i18n/             # Translations (nestjs-i18n)
├── shared/           # Shared utilities/modules
├── tasks/            # Background tasks
├── types/            # Internal TypeScript types
├── constants/        # App-wide constants
├── exceptions/       # Custom exception classes
└── utils/            # Helper functions
```

**Key domain modules:** `auth`, `user`, `wallet`, `game`, `live`, `admin`, `announcement`, `banner`, `otp`, `upload`, `websocket`, `queue`, `pubsub`, `schedule`.

---

### `apps/web-user` — `@lk68/web-user`

| Property | Value |
|---|---|
| Framework | Next.js 15 (App Router) |
| Port (dev) | `3001` |
| UI library | NextUI v2 + Tailwind CSS v3 |
| State management | Zustand v5 |
| Forms | react-hook-form v7 + Zod v3 |
| i18n | next-intl v4 |
| HTTP | axios via `@lk68/api-client` |
| Animation | Framer Motion v11 |

**Route structure (`src/app/`):**

```
(unauth)/               # Public routes (no auth required)
├── signin/
├── signup/
├── reset-password/
├── deposit-success/
├── terms-conditions/
├── privacy-policy/
└── cookie-policy/

(auth)/                 # Protected routes (requires login)
├── (home)/             # Home / lobby
├── game/               # Game room
├── bet-history/
├── deposit/
├── withdraw/
├── wallet/
├── profile/
├── change-login-password/
└── change-transaction-password/
```

---

### `apps/web-admin` — `@lk68/web-admin`

| Property | Value |
|---|---|
| Framework | Next.js 15 (App Router) |
| Port (dev) | `3002` |
| UI library | shadcn/ui + Tailwind CSS v3 |
| Charts | Recharts v2 |
| State management | Zustand v5 |
| Forms | react-hook-form v7 + Zod v3 |
| i18n | next-intl v4 |
| HTTP | axios via `@lk68/api-client` |

**Route structure (`src/app/`):**

```
login/                  # Admin login (public)

(dashboard)/            # Protected admin routes
├── page.tsx            # Dashboard home
├── _components/        # Shared dashboard components
├── user/
│   ├── list/           # User list
│   ├── insights/       # User analytics
│   ├── wallets/        # User wallet management
│   └── login-logs/     # User login history
├── game/
│   ├── tables/         # Game table management
│   ├── rounds/         # Game round management
│   ├── bet-options/    # Bet option configuration
│   ├── board/          # Game board view
│   ├── control-room/   # Live game control
│   ├── result-adjustment/
│   ├── dice-recognition-logs/
│   └── user-bets/      # Bet monitoring
├── finance/
│   ├── deposit/        # Deposit management
│   ├── withdraw/       # Withdrawal management
│   ├── payment-gateways/
│   └── wallet-adjustments/
├── report/             # Financial / activity reports
├── operation/          # Operational settings
├── info/               # Platform info / content
├── system/             # System settings
└── error/              # Error pages
```

---

## 4. Shared Packages

### `packages/types` — `@lk68/types`

Shared TypeScript type definitions consumed by all apps and packages. No build step — imported directly as TypeScript source.

```
src/
├── index.ts        # Barrel export
├── api.ts          # API request/response types
├── websocket.ts    # WebSocket message types
├── enums.ts        # Shared enums
└── dto/            # Data transfer object types
    └── entities/   # Entity shape types
```

---

### `packages/api-client` — `@lk68/api-client`

Typed HTTP client (axios-based) and WebSocket client. Provides one consistent interface for both frontends to call the API.

```
src/
├── index.ts        # Barrel export
├── http.ts         # Axios instance + interceptors
├── websocket.ts    # WebSocket client wrapper
└── modules/        # Per-domain API method sets
    ├── auth.ts
    ├── user.ts
    ├── wallet.ts
    ├── game.ts
    ├── content.ts
    ├── upload.ts
    └── admin/      # Admin-specific API calls
```

Depends on `@lk68/types`. No build step.

---

### `packages/ui` — `@lk68/ui`

Shared React utilities: Zustand stores, custom hooks, context providers, and common components used by both frontends.

```
src/
├── index.ts        # Barrel export
├── types.ts        # Internal type helpers
├── components/     # Shared UI components
├── hooks/          # Shared custom hooks
├── providers/      # React context providers
└── stores/         # Zustand store factories
```

Peer dependencies: React 19, `@lk68/types`, `@lk68/api-client`.

---

### `packages/config` — `@lk68/config`

Base configuration files shared across apps. No `src/` — files are exported directly.

| File | Purpose |
|---|---|
| `tailwind.config.base.ts` | Shared Tailwind CSS base config |
| `tsconfig.base.json` | Shared TypeScript compiler options |
| `eslint.config.js` | Shared ESLint rules |

---

## 5. Build Pipeline

Managed by **Turborepo v2**.

### Task dependency graph (`turbo.json`)

| Task | Depends on | Outputs | Cache |
|---|---|---|---|
| `build` | `^build` (dependencies built first) | `.next/**`, `dist/**` | yes |
| `dev` | — | — | no (persistent) |
| `lint` | `^build` | — | yes |
| `type-check` | `^build` | — | yes |

`^build` means all workspace dependencies must be built before the consuming app builds. Since `@lk68/types`, `@lk68/api-client`, and `@lk68/ui` have no build step (raw TypeScript, imported directly), this resolves immediately for them.

### Root scripts (`package.json`)

| Script | Command |
|---|---|
| `pnpm build` | `turbo run build` — build all apps |
| `pnpm dev` | `turbo run dev` — start all apps in watch mode |
| `pnpm dev:web` | start only `@lk68/web-user` |
| `pnpm dev:admin` | start only `@lk68/web-admin` |
| `pnpm dev:api` | start only `@lk68/api-rest` |
| `pnpm lint` | lint all packages |
| `pnpm type-check` | type-check all packages |
| `pnpm clean` | remove all build artifacts and `node_modules` |

### Build outputs

| App | Output directory |
|---|---|
| `web-user` | `.next/` |
| `web-admin` | `.next/` |
| `api-rest` | `dist/` |

---

## 6. Runtime Configuration

Both `web-user` and `web-admin` support runtime configuration via a `config.js` file that sets `window.__APP_CONFIG__` before the app bundle loads. This allows pointing a pre-built frontend at any backend without rebuilding.

```js
// public/config.js (per-app)
window.__APP_CONFIG__ = {
  API_URL: "https://api.lk68vip.com",
  WS_URL: "wss://api.lk68vip.com",
};
```

The `@lk68/api-client` package reads `window.__APP_CONFIG__` at runtime to configure its axios instance and WebSocket client base URLs.

This pattern is inherited from the legacy frontends (`lucky-ui/config.js`, `lucky-admin/config.js`) and carried forward into the new monorepo apps.

---

## 7. Legacy Directories

These directories remain in the repo but are being phased out as the monorepo apps mature:

| Directory | Stack | Status |
|---|---|---|
| `lucky-backend/` | NestJS 9 + TypeORM | Legacy — source now in `apps/api-rest/` |
| `lucky-ui/` | Next.js (pre-built static export) | Legacy — replaced by `apps/web-user/` |
| `lucky-admin/` | Vue.js SPA (pre-built static export) | Legacy — replaced by `apps/web-admin/` |

Do not add features to legacy directories. All new development goes into `apps/` and `packages/`.
