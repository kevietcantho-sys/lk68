# Phase 3: Admin Dashboard Pages -- Implementation Plan

**Date:** 2026-03-31
**Branch:** `feat/monorepo-scaffold`
**App:** `apps/web-admin`
**Base path:** `apps/web-admin/src`

---

## Conventions

- All pages are `'use client'` (static export, no SSR)
- Import API from `@/lib/api` (e.g. `dashboardApi`, `usersApi`, `gameApi`)
- Use `useApiQuery` for fetching, `usePagination` for pagination state
- Use `react-hook-form` + `zod` for form validation
- Use `recharts` for charts, `dayjs` for dates
- Use `useTranslations()` from `next-intl` -- translations already in `src/i18n/messages/`
- Toast via `react-hot-toast` (`toast.success()`, `toast.error()`)
- Files under 500 lines -- split into sub-components in same directory
- Modals: custom `<dialog>`-based component (built in Batch 1)
- Tables: manual Tailwind implementation (no library)

---

## Batch 1 -- Shared Admin Components + Dashboard

### 1A. Shared Components

Create reusable building blocks used across all admin pages.

**Files to create:**

| File | Purpose |
|------|---------|
| `components/ui/data-table.tsx` | Generic table with header config, sorting icon, empty state, loading skeleton |
| `components/ui/pagination.tsx` | Prev/next + page numbers, integrates with `usePagination` |
| `components/ui/search-bar.tsx` | Input + search button + reset, debounced onChange |
| `components/ui/select-filter.tsx` | Labeled `<select>` for status/type filters |
| `components/ui/date-range-picker.tsx` | Two date inputs (start/end) using native `<input type="date">` + dayjs formatting |
| `components/ui/stat-card.tsx` | Icon + label + value + optional trend indicator |
| `components/ui/page-header.tsx` | Title + description + optional action buttons slot |
| `components/ui/modal.tsx` | `<dialog>`-based modal wrapper with open/close, title, footer |
| `components/ui/form-dialog.tsx` | Modal + react-hook-form integration, submit/cancel buttons |
| `components/ui/confirm-dialog.tsx` | Simple yes/no confirmation modal |
| `components/ui/status-badge.tsx` | Colored badge for status display (active/inactive, order statuses) |
| `components/ui/loading-spinner.tsx` | Reusable spinner |
| `components/ui/empty-state.tsx` | "No data" placeholder with icon |
| `components/ui/index.ts` | Barrel export |

**Key implementation details:**

- `DataTable` props: `columns: Column[]`, `data: T[]`, `isLoading`, `onRowClick?`. Column def: `{ key, header, render?, width?, align? }`
- `Pagination` props: takes `UsePaginationReturn` directly
- `Modal` uses `ref.showModal()` / `ref.close()`, controlled via `open` prop + `onClose` callback
- `FormDialog` wraps `Modal` + `<form>` with `onSubmit` from react-hook-form
- `SearchBar` emits `onSearch(filters)` with debounce, `onReset()`
- `DateRangePicker` emits `{ startDate: string, endDate: string }` in `YYYY-MM-DD` format
- `StatCard` props: `{ icon: ReactNode, label: string, value: string | number, trend?: { value: number, isUp: boolean } }`

### 1B. Dashboard Home Page

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/page.tsx` | Dashboard page -- compose sub-components |
| `app/(dashboard)/_components/overview-stats.tsx` | 4-6 stat cards row (total users, deposits, withdrawals, active tables, online users, P&L) |
| `app/(dashboard)/_components/pnl-chart.tsx` | Line chart using recharts -- P&L trend over N days |
| `app/(dashboard)/_components/online-users-chart.tsx` | Area chart -- online users trend (hours/days toggle) |

**API endpoints used:**

| API call | Data |
|----------|------|
| `dashboardApi.getOverview()` | Stats: total users, deposits today, withdrawals today, active tables, online users, daily P&L |
| `dashboardApi.getPnlTrend(days)` | Array of `{ date, pnl }` for line chart |
| `dashboardApi.getOnlineUsersTrend({ hours?, days? })` | Array of `{ time, count }` for area chart |

**Key details:**
- Overview stats use `useApiQuery` with auto-refresh (re-fetch via interval or manual button)
- Charts: `ResponsiveContainer` + `LineChart` / `AreaChart` from recharts
- PnL chart: 7-day / 30-day toggle
- Online users chart: 24h / 7d toggle
- i18n namespace: `dashboard`

---

## Batch 2 -- User Management + Game Management

### 2A. User Management (4 pages)

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/user/list/page.tsx` | User list with search/filter + pagination |
| `app/(dashboard)/user/list/_components/user-table.tsx` | Table columns: ID, username, realname, phone, balance, status, last login, actions |
| `app/(dashboard)/user/list/_components/user-detail-drawer.tsx` | Slide-over panel showing user detail, wallet logs tab, bet history tab |
| `app/(dashboard)/user/list/_components/user-edit-dialog.tsx` | FormDialog for editing user (username, realname, phone, password reset) |
| `app/(dashboard)/user/insights/page.tsx` | User insights -- statistics/analytics table |
| `app/(dashboard)/user/wallets/page.tsx` | All user wallets list (balance, frozen) with search |
| `app/(dashboard)/user/login-logs/page.tsx` | Login logs table with filters (account, status, IP, date range) |

**API endpoints used:**

| API call | Purpose |
|----------|---------|
| `usersApi.getList(params)` | Paginated user list |
| `usersApi.getDetail(userId)` | Single user detail |
| `usersApi.getWalletLogs(params)` | User wallet transaction log |
| `usersApi.getBetHistory(params)` | User bet history |
| `usersApi.update(data)` | Edit user |
| `usersApi.updateStatus(data)` | Toggle active/inactive |
| `usersApi.getLoginLogs(params)` | Login logs |
| `walletApi.getList(params)` | User wallets list |
| `walletApi.getStatistics()` | Wallet overview stats |

**Key details:**
- User list: SearchBar with username/phone/realname/invitation_code filters
- Status toggle: ConfirmDialog before calling `updateStatus`
- Detail drawer: use CSS `translate-x` transition, tabs for info/wallet-logs/bet-history
- Wallet logs sub-table inside drawer uses separate `usePagination` instance
- Login logs: StatusBadge for success/failed
- User wallets page: reuses DataTable + Pagination
- i18n namespaces: `user`, `loginLogs`, `userWallet`, `userInsights`

### 2B. Game Management (6 pages)

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/game/tables/page.tsx` | Tables CRUD list |
| `app/(dashboard)/game/tables/_components/table-list.tsx` | DataTable with status badge, game type, min/max bet |
| `app/(dashboard)/game/tables/_components/table-form-dialog.tsx` | Create/edit table form (name, gameType, minBet, maxBet, oddsTriggerDiff, autoAdjustOdds) |
| `app/(dashboard)/game/tables/_components/table-bet-options.tsx` | Inline odds config per table |
| `app/(dashboard)/game/tables/_components/table-api-key.tsx` | View/reset API key with ConfirmDialog |
| `app/(dashboard)/game/rounds/page.tsx` | Rounds list with filters |
| `app/(dashboard)/game/rounds/_components/rounds-table.tsx` | Table: round_number, table, status, total_bet, total_win, video_url, timestamps |
| `app/(dashboard)/game/rounds/_components/round-detail-dialog.tsx` | Modal showing full round detail + bet stats |
| `app/(dashboard)/game/bet-options/page.tsx` | Global bet options list with odds editing |
| `app/(dashboard)/game/bet-options/_components/bet-options-table.tsx` | Inline editable odds + status toggle |
| `app/(dashboard)/game/user-bets/page.tsx` | User bets list with filters |
| `app/(dashboard)/game/user-bets/_components/user-bets-table.tsx` | Table: user, table, round, bet option, amount, odds, status, win/loss |
| `app/(dashboard)/game/dice-recognition-logs/page.tsx` | Dice recognition logs table |

**API endpoints used:**

| API call | Purpose |
|----------|---------|
| `gameApi.getTables(params)` | List tables |
| `gameApi.getTableDetail(id)` | Table detail with bet options |
| `gameApi.createTable(data)` | Create table |
| `gameApi.updateTable(data)` | Update table |
| `gameApi.updateTableStatus(data)` | Toggle online/status |
| `gameApi.deleteTable(id)` | Delete table |
| `gameApi.getTableApiKey(id)` | Get API key |
| `gameApi.resetTableApiKey(id)` | Reset API key |
| `gameApi.updateTableBetOptions(data)` | Update table bet options |
| `gameApi.getRounds(params)` | Paginated rounds |
| `gameApi.getRoundDetail(id)` | Round detail |
| `gameApi.getRoundBetStats(id)` | Round bet statistics |
| `gameApi.setRoundVideoUrl(data)` | Set video URL |
| `gameApi.getBetOptions(params)` | Global bet options |
| `gameApi.updateBetOptionOdds(data)` | Update odds |
| `gameApi.updateBetOptionStatus(data)` | Toggle bet option status |
| `gameApi.getUserBets(params)` | User bets list |
| `gameApi.getDiceRecognitionLogs(params)` | Dice logs |

**Key details:**
- Tables page: FormDialog with zod schema (`z.object({ name: z.string().min(1), gameType: z.enum(['cockfight', 'sicbo']), minBet: z.number().min(0), maxBet: z.number().min(0) })`)
- Bet options config: expandable row in table list showing current bet options per table with inline odds number inputs
- API key: masked display with copy button, reset with ConfirmDialog
- Rounds: filter by tableId (dropdown), status (select). Detail modal shows cockfightResult or sicboResult
- Bet options page: inline editing -- click odds value to edit, blur to save
- User bets: filters for userId, tableName, roundNumber, status
- i18n namespace: `game`

---

## Batch 3 -- Finance + Reports

### 3A. Finance (4 pages)

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/finance/deposit/page.tsx` | Deposit orders list |
| `app/(dashboard)/finance/deposit/_components/deposit-table.tsx` | Table: order_no, user, amount, status, gateway, date, remark |
| `app/(dashboard)/finance/deposit/_components/deposit-remark-dialog.tsx` | FormDialog for updating remark |
| `app/(dashboard)/finance/withdraw/page.tsx` | Withdraw orders with review flow |
| `app/(dashboard)/finance/withdraw/_components/withdraw-table.tsx` | Table: order_no, user, amount, status, bank info, actions |
| `app/(dashboard)/finance/withdraw/_components/withdraw-review-dialog.tsx` | FormDialog: approve/reject with remark |
| `app/(dashboard)/finance/wallet-adjustments/page.tsx` | Admin wallet adjustments (topup/deduct) |
| `app/(dashboard)/finance/wallet-adjustments/_components/adjustment-form.tsx` | Search user + topup form (type: deposit/increase/deduct, amount, remark) |
| `app/(dashboard)/finance/wallet-adjustments/_components/adjustment-logs.tsx` | Topup logs table |
| `app/(dashboard)/finance/payment-gateways/page.tsx` | Payment gateways list (read-only display) |

**API endpoints used:**

| API call | Purpose |
|----------|---------|
| `walletApi.getDepositOrders(params)` | Deposit orders |
| `walletApi.updateDepositRemark(data)` | Update remark |
| `walletApi.getWithdrawOrders(params)` | Withdraw orders |
| `walletApi.reviewWithdrawOrder(data)` | Approve/reject withdraw |
| `walletApi.searchUserForTopup(params)` | Search user before topup |
| `walletApi.adminTopup(data)` | Execute topup/deduct |
| `walletApi.getTopupLogs(params)` | Adjustment logs |

**Key details:**
- Deposit/withdraw: DateRangePicker + order_no search + status filter
- Withdraw review: two-button flow -- "Approve" (action=pass) and "Reject" (action=canceled), both require ConfirmDialog
- Wallet adjustments: two-step -- first search user (show user info card), then fill amount/type/remark and submit
- Payment gateways: simple read-only DataTable (no CRUD api visible for gateways -- display only)
- Status badges: color-coded per `DepositOrderStatus` / `WithdrawOrderStatus` enums
- i18n namespace: `finance`

### 3B. Reports (5 pages)

All 5 report pages follow same pattern: DateRangePicker + data table + chart.

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/report/_components/report-page-layout.tsx` | Shared layout: date range picker + chart + table |
| `app/(dashboard)/report/_components/report-chart.tsx` | Generic bar/line chart wrapper |
| `app/(dashboard)/report/new-users/page.tsx` | New user registrations by date |
| `app/(dashboard)/report/deposits/page.tsx` | Deposit totals by date |
| `app/(dashboard)/report/withdrawals/page.tsx` | Withdrawal totals by date |
| `app/(dashboard)/report/bets/page.tsx` | Bet volume/amounts by date |
| `app/(dashboard)/report/platform-pnl/page.tsx` | Platform profit & loss by date |

**API endpoints used:**

| API call | Purpose |
|----------|---------|
| `reportApi.getNewUsers(dateRange)` | New users report |
| `reportApi.getDeposits(dateRange)` | Deposits report |
| `reportApi.getWithdrawals(dateRange)` | Withdrawals report |
| `reportApi.getBets(dateRange)` | Bets report |
| `reportApi.getPlatformPnl(dateRange)` | P&L report |

**Key details:**
- `ReportPageLayout` is a shared wrapper: renders DateRangePicker at top, chart in middle, data table at bottom
- Each page only needs to specify: API fetcher, chart config (type, dataKey, color), table columns
- Default date range: last 7 days (use dayjs)
- Chart: `BarChart` for counts (new users, deposits count), `LineChart` for amounts (P&L)
- i18n namespace: `report`

---

## Batch 4 -- Operations + System

### 4A. Operations (5 pages)

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/operation/announcements/page.tsx` | Announcement list |
| `app/(dashboard)/operation/announcements/_components/announcement-table.tsx` | Table: title, type, priority, status, publish_time |
| `app/(dashboard)/operation/announcements/edit/page.tsx` | Create/edit form with multilingual content (TinyMCE) |
| `app/(dashboard)/operation/announcements/edit/_components/announcement-form.tsx` | Form: status, type, priority, publish_time + tabbed translation inputs (en-US, vi-VN, zh-TW) |
| `app/(dashboard)/operation/announcements/edit/_components/rich-text-editor.tsx` | TinyMCE wrapper component |
| `app/(dashboard)/operation/terms/page.tsx` | Terms list |
| `app/(dashboard)/operation/terms/_components/terms-table.tsx` | Table: title, version, priority, status |
| `app/(dashboard)/operation/terms/edit/page.tsx` | Create/edit form (same pattern as announcements) |
| `app/(dashboard)/operation/terms/edit/_components/terms-form.tsx` | Form: status, priority, version + tabbed translations |
| `app/(dashboard)/operation/banners/page.tsx` | Banner list + CRUD |
| `app/(dashboard)/operation/banners/_components/banner-table.tsx` | Table: image preview, title, type, status |
| `app/(dashboard)/operation/banners/_components/banner-form-dialog.tsx` | FormDialog: title, image URL, type, link, status |
| `app/(dashboard)/operation/customer-service/page.tsx` | Customer service contacts CRUD |
| `app/(dashboard)/operation/customer-service/_components/cs-table.tsx` | Table: type icon, name, link, remark |
| `app/(dashboard)/operation/customer-service/_components/cs-form-dialog.tsx` | FormDialog: type (telegram/whatsapp/zalo/phone), name, link, remark |

**API endpoints used:**

| API call | Purpose |
|----------|---------|
| `announcementApi.getList(params)` | List announcements |
| `announcementApi.getDetail(id)` | Get for editing |
| `announcementApi.save(data)` | Create/update |
| `announcementApi.remove(id)` | Delete |
| `termsApi.getList(params)` | List terms |
| `termsApi.getDetail(id)` | Get for editing |
| `termsApi.save(data)` | Create/update |
| `termsApi.remove(id)` | Delete |
| `bannerApi.getList(params)` | List banners |
| `bannerApi.create(data)` | Create banner |
| `bannerApi.update(data)` | Update banner |
| `bannerApi.remove(id)` | Delete banner |
| `customerServiceApi.getList(params)` | List contacts |
| `customerServiceApi.create(data)` | Create contact |
| `customerServiceApi.update(data)` | Update contact |
| `customerServiceApi.remove(id)` | Delete contact |

**Key details:**
- Announcements/Terms: navigate to `/edit?id=X` for editing, `/edit` for creation. Use `useSearchParams()` to detect mode
- Rich text editor: install `@tinymce/tinymce-react`, load TinyMCE from CDN. Wrap in component with `value`/`onChange` props
- Multilingual tabs: 3 tabs (English required, Vietnamese optional, Chinese optional). Store as `translations[]` array
- Banners: image field is URL string (uploaded elsewhere to S3). Show thumbnail preview in table
- Customer service: type field as select with icons (Telegram, WhatsApp, Zalo, Phone)
- i18n namespaces: `announcement`, `terms`, `banner`, `customerService`

### 4B. System (4 pages)

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/system/roles/page.tsx` | Roles CRUD with menu assignment |
| `app/(dashboard)/system/roles/_components/role-table.tsx` | Table: name, created_at, actions |
| `app/(dashboard)/system/roles/_components/role-form-dialog.tsx` | FormDialog: name + menu checkbox tree |
| `app/(dashboard)/system/roles/_components/menu-tree.tsx` | Checkbox tree for menu/permission assignment |
| `app/(dashboard)/system/admins/page.tsx` | Admin accounts CRUD |
| `app/(dashboard)/system/admins/_components/admin-table.tsx` | Table: username, roles, table assignment, actions |
| `app/(dashboard)/system/admins/_components/admin-form-dialog.tsx` | FormDialog: username, password, role multi-select, menu checkboxes, table assignment, allow_change_odds_trigger |
| `app/(dashboard)/system/admin-log/page.tsx` | Admin operation log (read-only) |
| `app/(dashboard)/system/admin-log/_components/log-table.tsx` | Table: title, admin, method, URL, IP, date. Expandable row for request_data |
| `app/(dashboard)/system/config/page.tsx` | Key-value config editor |
| `app/(dashboard)/system/config/_components/config-table.tsx` | Table: key (readonly), value (editable), remark (editable). Inline edit |

**API endpoints used:**

| API call | Purpose |
|----------|---------|
| `roleApi.getList(params)` | List roles |
| `roleApi.getAll()` | All roles (for dropdowns) |
| `roleApi.save(data)` | Create/update role |
| `roleApi.remove(id)` | Delete role |
| `adminApi.getList(params)` | List admins |
| `adminApi.save(data)` | Create/update admin |
| `adminApi.remove(id)` | Delete admin |
| `adminApi.getMenuAll()` | All menus for tree |
| `adminApi.getMenuList(params)` | Menu list |
| `logApi.getList(params)` | Admin logs |
| `configApi.getList(params)` | Config key-values |
| `configApi.save(data)` | Update config value |

**Key details:**
- Menu tree: fetch `adminApi.getMenuAll()`, render as nested checkboxes. Pre-check existing `menu_ids` when editing
- Admin form: multi-select for roles (checkboxes), reuse same menu tree component
- Admin log: filters for title, admin_username, request_method, request_url, date range
- Config: inline editing -- click value cell to switch to input, blur/enter to save via `configApi.save()`
- i18n namespaces: `role`, `admin`, `adminLog`, `system`, `menu`

---

## Batch 5 -- Game Realtime (Control Room + Board + Result Adjustment)

### 5A. Game Control Room

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/game/control-room/page.tsx` | Control room page -- table selector + fullscreen toggle |
| `app/(dashboard)/game/control-room/_components/control-panel.tsx` | Main control panel layout |
| `app/(dashboard)/game/control-room/_components/round-controls.tsx` | Buttons: create round, start betting, stop betting soon, stop betting, set result, cancel |
| `app/(dashboard)/game/control-room/_components/betting-timer.tsx` | Countdown timer display for betting phase |
| `app/(dashboard)/game/control-room/_components/bet-stats-panel.tsx` | Live bet statistics per option |
| `app/(dashboard)/game/control-room/_components/result-input.tsx` | Cockfight: meron/wala/bdd buttons. Sicbo: 3 dice inputs (1-6) |
| `app/(dashboard)/game/control-room/_components/live-stream-viewer.tsx` | TCPlayer or `<video>` element for live stream |
| `app/(dashboard)/game/control-room/_components/round-history.tsx` | Recent rounds sidebar |
| `stores/control-room.ts` | Zustand store: currentTable, currentRound, betStats, bettingCountdown, wsConnected |

**WebSocket messages used:**

| Direction | Type | Purpose |
|-----------|------|---------|
| Send | `admin_login` | Authenticate admin via WS |
| Send | `subscribe` (topic: `table_control`) | Subscribe to table control events |
| Send | `admin_create_round` | Create new round |
| Send | `admin_start_betting` | Start betting with duration |
| Send | `admin_stop_betting_soon` | Warning before stop |
| Send | `admin_stop_betting` | Stop betting |
| Send | `admin_set_cockfight_result` | Set cockfight winner |
| Send | `admin_set_sicbo_result` | Set sicbo dice values |
| Send | `admin_cancel_round` | Cancel round |
| Send | `admin_pause_round` | Pause round |
| Send | `admin_resume_round` | Resume round |
| Send | `admin_extend_betting_time` | Extend betting duration |
| Send | `admin_update_round_bet_options` | Update round odds |
| Receive | `round_created` | New round created |
| Receive | `betting_started` | Betting phase started |
| Receive | `betting_countdown` | Timer tick |
| Receive | `stop_betting_soon` | Warning signal |
| Receive | `betting_stopped` | Betting closed |
| Receive | `game_result` | Result announced |
| Receive | `round_cancelled` | Round cancelled |
| Receive | `round_pause` | Round paused |
| Receive | `table_bet_update` | Live bet total update |
| Receive | `admin_*_success` | Action confirmations |
| Receive | `error` | Error messages |

**Key details:**
- Use `useWebSocket` hook from `@lk68/ui` -- connect on mount, `adminLogin` with token from auth store
- Zustand store manages all realtime state; WS messages dispatch to store
- Fullscreen: use `document.documentElement.requestFullscreen()` API
- Table selector: dropdown populated from `gameApi.getTables()`
- Round controls are state-dependent: show relevant buttons based on `currentRound.status` (waiting -> create, waiting -> start betting, betting -> stop soon / stop, running -> set result / cancel)
- Cockfight result: 3 large colored buttons (Meron=red, Wala=blue, BDD=green)
- Sicbo result: 3 number inputs (1-6) with dice face preview
- Live stream: use `<video>` with HLS.js or TCPlayer SDK. Pull URL from table's `liveRooms[0].pull_url`
- Betting timer: countdown from `duration` received in `betting_countdown` message
- i18n namespace: `gameControl`

### 5B. Game Board (Public Display)

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/game/board/page.tsx` | Public display board -- table selector + auto-fullscreen |
| `app/(dashboard)/game/board/_components/board-display.tsx` | Main board layout: live stream + round info + bet options + timer |
| `app/(dashboard)/game/board/_components/board-timer.tsx` | Large countdown display |
| `app/(dashboard)/game/board/_components/board-result.tsx` | Result display with animation |
| `app/(dashboard)/game/board/_components/board-bet-options.tsx` | Bet option cards with live odds |
| `stores/game-board.ts` | Zustand store: table info, current round, odds, countdown |

**WebSocket messages used:**
- Same receive events as control room (subscribe to `table` topic, not `table_control`)
- No admin send actions -- board is display-only

**Key details:**
- Board subscribes to `table` topic (user-facing), not `table_control`
- Auto-fullscreen on load (with user gesture fallback button)
- Large typography, dark theme background for display on TV/monitor
- Animate result reveal (CSS transitions)
- Show betting countdown as large circular timer
- No sidebar/topbar -- uses own minimal layout (override dashboard layout or use `overflow-hidden` + `fixed` positioning)
- i18n namespace: `gameControl` (reuse)

### 5C. Result Adjustment

**Files to modify/create:**

| File | Purpose |
|------|---------|
| `app/(dashboard)/game/result-adjustment/page.tsx` | Result adjustments list |
| `app/(dashboard)/game/result-adjustment/_components/adjustment-table.tsx` | Table: round, table, old result, new result, status, admin, date |

**API endpoints used:**

| API call | Purpose |
|----------|---------|
| `gameApi.getResultAdjustments(params)` | List adjustments |

**Key details:**
- Read-only log of result adjustments
- Filters: tableId, roundNumber, status
- StatusBadge for pending/completed
- i18n namespace: `game`

---

## Dependencies to Install

| Package | Purpose | Batch |
|---------|---------|-------|
| `@tinymce/tinymce-react` | Rich text editor for announcements/terms | 4 |
| `hls.js` | HLS video playback for live stream | 5 |

All other deps already installed: `react-hook-form`, `zod`, `@hookform/resolvers`, `recharts`, `dayjs`, `lucide-react`, `react-hot-toast`.

---

## File Count Summary

| Batch | New files | Modified files |
|-------|-----------|----------------|
| 1 | ~16 | 1 (dashboard page) |
| 2 | ~15 | 6 (existing placeholder pages) |
| 3 | ~12 | 9 (existing placeholder pages) |
| 4 | ~18 | 9 (existing placeholder pages) |
| 5 | ~12 | 3 (existing placeholder pages) |
| **Total** | **~73** | **28** |

---

## Execution Order

1. **Batch 1** first -- all other batches depend on shared components
2. **Batch 2-4** can be done in any order (independent)
3. **Batch 5** last -- most complex, depends on patterns established in earlier batches

---

## Unresolved Questions

1. **Payment gateways CRUD** -- no create/update/delete API found in `walletApi`. Current plan: display-only. Confirm if admin should be able to manage gateways.
2. **TinyMCE license** -- TinyMCE requires API key for cloud or self-hosted. Determine which approach (CDN with free tier key vs self-hosted).
3. **TCPlayer SDK** -- legacy admin used Tencent Cloud's TCPlayer. Determine if we should use TCPlayer SDK or plain HLS.js for live stream playback.
4. **Result adjustment creation** -- API client has `getResultAdjustments` but no create endpoint (noted as placeholder). Confirm if adjustments are created through control room actions or need a dedicated form.
5. **Dice recognition logs** -- API endpoint marked as placeholder. Confirm if this endpoint exists in the backend.
6. **User insights page** -- no dedicated API found. Clarify what data this page should show (might be derived from existing user/wallet APIs).
7. **Image upload for banners** -- banner form takes image URL string. Is there an upload endpoint, or should admin paste S3 URLs directly?
