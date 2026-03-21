# Admin: Update Push Stream URL

How stream push/pull URLs are auto-created when admin opens a table detail page.

## Flow

```
Admin opens "Vong tro choi" page (/game/rounds?table_id=XXX)
  └─ Frontend calls: GET /api/admin/game/tables/detail?id=XXX
       └─ game.controller.ts:getTableDetail() (line 130-181)
            ├─ Query: SELECT * FROM live_rooms WHERE table_id=XXX AND status=1
            ├─ If NO active LiveRoom:
            │    ├─ Generate random 8-char channel name (e.g. "aBcDeFgH")
            │    ├─ Call liveService.createLive(channel)
            │    │    ├─ pushExpireTime = now + TC_LIVE_PUSH_EXPIRE_HOURS
            │    │    ├─ pullExpireTime = now + TC_LIVE_PULL_EXPIRE_HOURS
            │    │    ├─ txSecret = MD5(pushKey + channelName + hex(expireTime))
            │    │    ├─ pushUrl = webrtc://{pushDomain}/{appName}/{channel}?txSecret=...&txTime=...
            │    │    └─ pullUrl = webrtc://{pullDomain}/{appName}/{channel}?txSecret=...&txTime=...
            │    └─ INSERT INTO live_rooms (table_id, name, push_url, pull_url, type, status)
            │       VALUES (XXX, 'aBcDeFgH', pushUrl, pullUrl, 'tencent', 1)
            └─ If YES active LiveRoom exists:
                 └─ Reuse existing (NO update, NO regenerate)
```

## .env Config Keys

Used in `api-config.service.ts:174-186` → `tcliveConfig` getter.

| Key | Description | Example |
|-----|-------------|---------|
| `TC_LIVE_PUSH_DOMAIN` | RTMP/WebRTC push domain | `tc.push.lk68vip.com` |
| `TC_LIVE_PULL_DOMAIN` | WebRTC/HLS pull domain | `tc.pull.lk68vip.com` |
| `TC_LIVE_APP_NAME` | Stream namespace | `luckystaging` |
| `TC_LIVE_PUSH_KEY` | MD5 signing key for push URL | (secret) |
| `TC_LIVE_PULL_KEY` | MD5 signing key for pull URL (optional, empty = unsigned) | |
| `TC_LIVE_PUSH_EXPIRE_HOURS` | Push URL TTL in hours | `87600` (~10 years) |
| `TC_LIVE_PULL_EXPIRE_HOURS` | Pull URL TTL in hours | `87600` |
| `TC_LIVE_LICENSE_URL` | TCPlayer license file URL | (from Tencent Console) |
| `TC_LIVE_LICENSE_KEY` | TCPlayer license key | (from Tencent Console) |

## URL Signing Formula

```
txTime   = hex(expireTimestamp)
txSecret = MD5(key + streamName + txTime)
URL      = webrtc://{domain}/{appName}/{streamName}?txSecret={txSecret}&txTime={txTime}
```

Source: `live.service.ts:53-73`

## Database: `live_rooms` Table

| Column | Type | Description |
|--------|------|-------------|
| `id` | INT PK AUTO_INCREMENT | |
| `table_id` | INT | FK to `tables.id` |
| `name` | VARCHAR(100) | Random 8-char channel ID (e.g. `aBcDeFgH`) |
| `push_url` | VARCHAR(500) | Full signed push URL (admin-only, hidden from users) |
| `pull_url` | VARCHAR(500) | Full signed pull URL (sent to viewers via TCPlayer) |
| `type` | VARCHAR(50) | Provider type, always `tencent` |
| `status` | TINYINT | `0`=disabled, `1`=enabled |
| `created_at` | TIMESTAMP | Auto |
| `updated_at` | TIMESTAMP | Auto |

Index: `idx_table_status (table_id, status)`

Relationship: `tables` (1) ---> (many) `live_rooms`

### Example Row

```
id:        42
table_id:  382
name:      "xKpLmNqR"
push_url:  "webrtc://tc.push.lk68vip.com/luckystaging/xKpLmNqR?txSecret=abc123...&txTime=6f4a2b00"
pull_url:  "webrtc://tc.pull.lk68vip.com/luckystaging/xKpLmNqR"
type:      "tencent"
status:    1
```

## How to Regenerate Stream URL

1. Disable existing LiveRoom in DB:
   ```sql
   UPDATE live_rooms SET status = 0 WHERE table_id = XXX;
   ```
2. Admin re-opens table detail page → new LiveRoom auto-created with fresh URLs

## Where URLs Appear in Admin UI

| Page | Route | Shows |
|------|-------|-------|
| Vong tro choi (Game Rounds) | `/game/rounds?table_id=XXX` | push_url + pull_url with copy button |
| Phong dieu khien (Control Room) | `/game/control-room?table_id=XXX` | push_url + pull_url inside **Cài Đặt (Settings) dialog** (click "Cài Đặt" button); live video player on main page uses pull_url |

### Control Room Visibility

- push_url / pull_url only visible when logged-in username is exactly `admin` (hardcoded check: `this.$store.state.user.username === 'admin'`)
- Located inside the Settings dialog, not on the main control room page

## Related Source Files

| File | Line | Purpose |
|------|------|---------|
| `controllers/admin/game.controller.ts` | 130-181 | `getTableDetail()` — checks/creates LiveRoom |
| `services/live.service.ts` | 18-47 | `createLive()` — generates signed push/pull URLs |
| `services/live.service.ts` | 53-73 | `generateStreamUrl()` — MD5 signing logic |
| `shared/api-config.service.ts` | 174-186 | `tcliveConfig` — reads TC_LIVE_* env vars |
| `models/LiveRoom.ts` | 1-39 | Entity definition |
