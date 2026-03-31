# Frontend Rebuild: Next.js Monorepo Plan

**Date:** 2026-03-30
**Goal:** Rebuild `lucky-admin` (Vue 2 + Element UI) and `lucky-ui` (Next.js + NextUI) as two Next.js apps in a shared monorepo with common packages.

---

## Architecture Decision

### Monorepo Structure (Turborepo)

```
lk68/
├── packages/
│   ├── ui/                 # @lk68/ui — shared UI components
│   ├── api-client/         # @lk68/api-client — typed API client + WebSocket service
│   ├── types/              # @lk68/types — shared TypeScript types (entities, DTOs, WS messages)
│   └── config/             # @lk68/config — shared configs (tailwind, eslint, tsconfig)
├── apps/
│   ├── web-admin/          # Next.js admin dashboard (replaces lucky-admin/)
│   ├── web-user/           # Next.js user-facing app (replaces lucky-ui/)
│   └── api-rest/           # NestJS API server (moved from lucky-backend/)
├── turbo.json
├── package.json            # Root workspace config
└── pnpm-workspace.yaml
```

### Tech Stack (Both Apps)

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Next.js 15 (App Router) | Consistent stack, SSR/SSG, static export |
| Language | TypeScript 5 | Type safety across apps |
| UI (admin) | shadcn/ui + Tailwind | Best admin UI lib for Next.js, highly customizable |
| UI (web) | NextUI + Tailwind | Match original design, dark theme built-in |
| State | Zustand | Lightweight, no boilerplate |
| HTTP | Axios | Match backend interceptor patterns |
| WebSocket | Custom service (from recovered source) | Adapted from existing WebSocketService |
| Forms | React Hook Form + Zod | Validation + type safety |
| Charts | Recharts | Lightweight, React-native charts for reports |
| Rich Text | TinyMCE React | Match existing admin editor |
| Video | TCPlayer (external script) | Required for Tencent Cloud streams |
| i18n | next-intl | Match existing pattern, 3 locales |
| Date | dayjs | Match existing |
| Icons | Lucide React | Modern, tree-shakeable |
| Package Manager | pnpm | Fast, workspace support |
| Build | Turborepo | Parallel builds, caching |

---

## Shared Packages

### 1. `@lk68/types` — TypeScript Type Definitions

All entity types, DTOs, API response envelope, WebSocket message types extracted from backend source.

```
packages/types/
├── src/
│   ├── entities/           # User, GameRound, Table, BetOption, etc.
│   ├── dto/                # Request/response DTOs per module
│   ├── websocket.ts        # WS message types & events
│   ├── api.ts              # ApiResponse<T> envelope, pagination
│   └── index.ts            # Barrel exports
├── package.json
└── tsconfig.json
```

### 2. `@lk68/api-client` — HTTP + WebSocket Client

Typed axios instance with interceptors, plus WebSocket service class.

```
packages/api-client/
├── src/
│   ├── http.ts             # Axios instance factory (baseURL from config.js)
│   ├── websocket.ts        # WebSocketService class (adapted from recovered source)
│   ├── modules/
│   │   ├── auth.ts         # login, register, resetPassword
│   │   ├── user.ts         # info, changePassword, etc.
│   │   ├── wallet.ts       # deposit, withdraw, bankAccounts
│   │   ├── game.ts         # tables, rounds, userBets
│   │   ├── content.ts      # announcements, banners, terms, customerService
│   │   ├── upload.ts       # S3 presigned URL
│   │   ├── admin/          # All /api/admin/* endpoints
│   │   │   ├── auth.ts
│   │   │   ├── users.ts
│   │   │   ├── wallet.ts
│   │   │   ├── game.ts
│   │   │   ├── dashboard.ts
│   │   │   ├── report.ts
│   │   │   ├── announcement.ts
│   │   │   ├── banner.ts
│   │   │   ├── terms.ts
│   │   │   ├── customer-service.ts
│   │   │   ├── role.ts
│   │   │   ├── admin.ts
│   │   │   ├── config.ts
│   │   │   └── log.ts
│   │   └── index.ts
│   └── index.ts
├── package.json
└── tsconfig.json
```

### 3. `@lk68/ui` — Shared UI Components

Components used by both apps.

```
packages/ui/
├── src/
│   ├── components/
│   │   ├── LiveTCPlayer.tsx    # TCPlayer wrapper
│   │   ├── UploadAws.tsx       # S3 upload component
│   │   ├── DataTable.tsx       # Generic paginated table
│   │   ├── ConfirmDialog.tsx   # Confirmation modal
│   │   ├── StatusBadge.tsx     # Status indicator
│   │   └── LoadingSpinner.tsx
│   ├── hooks/
│   │   ├── useAuth.ts          # Auth context + token management
│   │   ├── useWebSocket.ts     # WebSocket React hook
│   │   ├── usePagination.ts    # Pagination state hook
│   │   └── useApiQuery.ts      # Data fetching hook
│   ├── providers/
│   │   ├── AuthProvider.tsx     # JWT token context
│   │   └── WebSocketProvider.tsx
│   └── index.ts
├── package.json
└── tsconfig.json
```

### 4. `@lk68/config` — Shared Configurations

```
packages/config/
├── tailwind.config.ts      # Base Tailwind config
├── eslint.config.js        # Shared ESLint rules
└── tsconfig.base.json      # Base TS config
```

---

## App: `apps/api-rest` (Backend API)

Moved from `lucky-backend/`. Existing NestJS 9 + TypeORM + MySQL + Redis + WebSocket server. Included in the Turborepo workspace for unified dev/build/deploy, but no code changes needed.

---

## App: `apps/web-user` (User-Facing) — 16 Pages

### Route Structure

```
apps/web-user/src/app/
├── layout.tsx                          # Root layout (fonts, providers, toasts)
├── error.tsx                           # Global error boundary
├── (auth)/                             # Protected routes (JWT required)
│   ├── layout.tsx                      # Auth guard + bottom nav + header
│   ├── (home)/page.tsx                 # Home — game lobby, banners, announcements
│   ├── game/
│   │   ├── page.tsx                    # Game page — table select + live stream + betting
│   │   └── error.tsx
│   ├── bet-history/page.tsx
│   ├── deposit/page.tsx
│   ├── withdraw/page.tsx
│   ├── wallet/page.tsx
│   ├── profile/page.tsx
│   ├── change-login-password/page.tsx
│   └── change-transaction-password/page.tsx
├── (unauth)/                           # Public routes
│   ├── layout.tsx                      # Minimal layout
│   ├── signin/page.tsx
│   ├── signup/page.tsx
│   ├── reset-password/page.tsx
│   ├── deposit-success/page.tsx
│   ├── terms-conditions/page.tsx
│   ├── privacy-policy/page.tsx
│   └── cookie-policy/page.tsx
```

### Design Tokens (from bundled CSS)

```
Background: #15161B
Primary gradient: linear-gradient(128deg, #e6d495, #442e18 50%, #b47e42)
Gold text: linear-gradient(207deg, #925200, #f3de61 29%, #ffebb5 50%, #f4dc61 70%, #8c6e47)
Border: rgb(146, 82, 0)
Border light: rgb(255, 246, 215)
Game colors: Meron=#f87171, Wala=#3b82f6, BDD=#22c55e
Fonts: Exo, Montserrat, Nunito Sans, Proto Mono
Toast success: #4DD580 on #031D26
Toast error: #FE4921 on #031D26
```

---

## App: `apps/web-admin` (Admin Dashboard) — 37 Pages

### Route Structure

```
apps/web-admin/src/app/
├── layout.tsx                              # Root layout
├── login/page.tsx                          # Admin login
├── (dashboard)/                            # Authenticated admin layout
│   ├── layout.tsx                          # Sidebar + topbar + tags-view
│   ├── page.tsx                            # Dashboard home (charts, stats)
│   ├── info/page.tsx                       # Admin profile info
│   ├── user/
│   │   ├── list/page.tsx                   # User management
│   │   ├── insights/page.tsx               # User analytics
│   │   ├── wallets/page.tsx                # User wallets
│   │   └── login-logs/page.tsx             # Login history
│   ├── game/
│   │   ├── tables/page.tsx                 # Game tables CRUD
│   │   ├── rounds/page.tsx                 # Game rounds list
│   │   ├── board/page.tsx                  # Game board (fullscreen)
│   │   ├── control-room/page.tsx           # Control room (fullscreen)
│   │   ├── result-adjustment/page.tsx
│   │   ├── bet-options/page.tsx
│   │   ├── user-bets/page.tsx
│   │   └── dice-recognition-logs/page.tsx
│   ├── operation/
│   │   ├── announcements/page.tsx
│   │   ├── announcements/[id]/page.tsx     # Edit announcement
│   │   ├── terms/page.tsx
│   │   ├── terms/[id]/page.tsx             # Edit terms
│   │   ├── banners/page.tsx
│   │   └── customer-service/page.tsx
│   ├── finance/
│   │   ├── deposit/page.tsx
│   │   ├── withdraw/page.tsx
│   │   ├── wallet-adjustments/page.tsx
│   │   └── payment-gateways/page.tsx
│   ├── report/
│   │   ├── new-users/page.tsx
│   │   ├── deposits/page.tsx
│   │   ├── withdrawals/page.tsx
│   │   ├── bets/page.tsx
│   │   └── platform-pnl/page.tsx
│   └── system/
│       ├── roles/page.tsx
│       ├── admins/page.tsx
│       ├── admin-log/page.tsx
│       └── config/page.tsx
├── error/
│   ├── 401/page.tsx
│   └── 404/page.tsx
```

### Permission System

Route metadata includes `permissions` array (e.g. `["user.user_list"]`). Sidebar + route access filtered by admin's assigned permissions from JWT/API.

### Admin UI Components (shadcn/ui based)

- Sidebar with collapsible menu groups + icons
- Tags-view (open tabs bar) with close/close-others/close-all
- Breadcrumb navigation
- Data tables with search/filter/pagination
- Form dialogs for CRUD operations
- Date range pickers for reports
- Charts (line, bar, pie) for dashboard + reports
- Rich text editor (TinyMCE) for announcements/terms
- Language selector (en-US, vi-VN, zh-TW)

---

## Implementation Phases

### Phase 0: Monorepo Scaffold (Foundation) ✅
- [x] Init Turborepo + pnpm workspace
- [x] Move `lucky-backend/` → `apps/api-rest/` and add to workspace
- [x] Create `@lk68/types` with all entity + DTO types
- [x] Create `@lk68/config` (tailwind, eslint, tsconfig bases)
- [x] Create `@lk68/api-client` — HTTP client + all API modules + WebSocket service
- [x] Create `@lk68/ui` — shared hooks + providers + base components
- [x] Scaffold `apps/web-user` + `apps/web-admin` Next.js apps with routing structure
- [x] Add `apps/api-rest` to Turborepo (dev/build/start scripts)
- [x] Setup runtime `config.js` pattern in both apps
- [x] Verify both apps build + dev server runs

### Phase 1: Auth + Layout (Both Apps) ✅
- [x] `apps/web-user`: Root layout (fonts, dark theme, providers)
- [x] `apps/web-user`: Auth provider + token storage (localStorage/sessionStorage)
- [x] `apps/web-user`: (auth) layout — header, bottom nav, auth guard redirect
- [x] `apps/web-user`: (unauth) layout — minimal + redirect if authenticated
- [x] `apps/web-user`: signin, signup, reset-password pages (react-hook-form + zod + NextUI)
- [x] `apps/web-admin`: Login page (react-hook-form + zod)
- [x] `apps/web-admin`: Dashboard layout (sidebar, topbar, tags-view, breadcrumb)
- [x] `apps/web-admin`: Permission-based sidebar rendering
- [x] `apps/web-admin`: Auth guard + token management + admin info store
- [x] i18n setup (next-intl) for both apps — en-US, vi-VN, zh-TW

### Phase 2: Core User-Facing Pages (`apps/web-user`) ✅
- [x] Home page (banners carousel, game lobby, announcements marquee)
- [x] Game page (table select, live stream TCPlayer, betting panel, WebSocket, past results)
- [x] Wallet page (balance, transaction logs with filter tabs, pagination)
- [x] Deposit page (payment gateway selection, bank code, amount, order creation)
- [x] Withdraw page (bank account select/add, OTP verification, amount)
- [x] Deposit success page (green checkmark, order info, back button)
- [x] Bet history page (filtered list with status tabs, color-coded badges)
- [x] Profile page (avatar, nickname, masked phone, invitation code copy, language selector)
- [x] Change login password / change transaction password (with first-time detection)
- [x] Policy pages (terms from API with translation, privacy/cookie static content)

### Phase 3: Admin Dashboard Pages (`apps/web-admin`) ✅
- [x] Dashboard home (overview stats, P&L trend chart, online users trend)
- [x] User management (list, detail drawer, edit, status toggle, wallet logs, bet history)
- [x] User insights + user wallets + login logs
- [x] Game tables (CRUD, status toggle, bet options, API key management)
- [x] Game rounds (list, detail, video URL)
- [x] Game control room (fullscreen, WebSocket admin controls, live stream)
- [x] Game board (public display, WebSocket)
- [x] Result adjustment page
- [x] Bet options + user bets + dice recognition logs
- [x] Finance: deposit orders, withdraw orders (review/approve), wallet adjustments, payment gateways
- [x] Reports: new users, deposits, withdrawals, bets, platform P&L (date range + charts)
- [x] Operations: announcements CRUD, terms CRUD, banners CRUD, customer service CRUD
- [x] System: roles (CRUD + menu assignment), admins (CRUD + role assignment), admin log, config key-value

### Phase 4: Polish + Deploy ✅
- [x] Static export config (`output: 'export'`) for both apps
- [x] Asset migration (TCPlayer, favicons from lucky-ui/ + lucky-admin/)
- [x] Nginx config for both apps (`deploy/nginx.conf`)
- [x] Build verification — both apps compile + static export (39 admin pages, 17 user pages)
- [x] Docs update (codebase-summary, system-architecture, deployment-guide)

---

## Key Design Decisions

1. **Static export** — Both apps use `output: 'export'` for Nginx serving. No SSR needed since all data comes from API.
2. **Runtime config** — `config.js` loaded via `<script>` tag before app, accessed via `window.__APP_CONFIG__`.
3. **Auth storage** — Token in localStorage (remember me) or sessionStorage, read by axios interceptor.
4. **WebSocket** — Single shared service class in `@lk68/api-client`, wrapped in React hook in `@lk68/ui`.
5. **Admin permissions** — Fetched after login via `/api/admin/info`, stored in Zustand, filter routes + sidebar.
6. **i18n** — 3 locales (en-US, vi-VN, zh-TW). Admin lang strings from recovered source. Web lang strings rebuilt.
7. **TCPlayer** — External script (not bundled). Loaded via `<script>` in layout `<head>`.
8. **TinyMCE** — Use `@tinymce/tinymce-react` package instead of external script.
9. **Charts** — Recharts for dashboard/reports (admin only).
10. **shadcn/ui for admin** — Professional, accessible, highly customizable. Light theme (white bg, like original).
11. **NextUI for web** — Dark theme, mobile-first, matches original gold/dark design.

---

## Unresolved Questions

1. Should we keep the original domain structure (lk68vip.com + admin.lk68vip.com) or consolidate?
2. Are there any additional game types beyond cockfight + sicbo planned for v1.2?
3. Should the admin app also be dark-themed or keep the original light theme?
