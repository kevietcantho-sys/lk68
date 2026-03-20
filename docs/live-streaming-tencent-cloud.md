# Live Streaming - Tencent Cloud Integration

## Architecture

```
Streamer (OBS/RTMP)
     │
     ▼  push_url (signed, WebRTC/RTMP)
┌──────────────────────────┐
│  Tencent Cloud Live CDN  │
└──────────────────────────┘
     │  pull_url (WebRTC/HLS/FLV)
     ├──────────────┐
     ▼              ▼
 lucky-ui        lucky-admin
(TCPlayer)      (TCPlayer)
     │              │
     └──────┬───────┘
            │ WebSocket (game events sync)
            ▼
      NestJS Backend
```

## Key Components

| File | Purpose |
|------|---------|
| `lucky-backend/src/models/LiveRoom.ts` | Entity: `live_rooms` table (table_id, push_url, pull_url, type, status) |
| `lucky-backend/src/services/live.service.ts` | URL generation with MD5 signing, validation, stream info parsing |
| `lucky-backend/src/controllers/live.controller.ts` | REST: create/validate/info endpoints |
| `lucky-backend/src/controllers/admin/game.controller.ts` | Auto-creates LiveRoom when admin views table details |
| `lucky-backend/src/services/game.service.ts` | `getActiveTables()` - filters live rooms, hides push_url, injects license |
| `lucky-backend/src/shared/api-config.service.ts` | `tcliveConfig` - all TC env vars |
| `lucky-backend/src/websocket/websocket.gateway.ts` | Real-time game state broadcast |

## How It Works

### 1. Auto-Provisioning

When admin opens a table detail, backend checks for existing `LiveRoom`. If missing:
1. Generates 8-char random channel ID
2. Calls `LiveService.createLive()` to produce signed push/pull URLs
3. Saves to DB with `status=1`

### 2. URL Signing

```
txSecret = MD5(key + streamName + hex(expirationTime))
URL format: webrtc://{domain}/{appName}/{streamName}?txSecret=...&txTime=...
```

- Push domain: `tc.push.lk68vip.com`
- Pull domain: `tc.pull.lk68vip.com`
- App name: `luckystaging`
- TTL: 87,600 hours (~10 years)

### 3. Security

- Push URL **always cleared** before sending to any client
- Only `pull_url` (read-only viewer stream) exposed
- License URL injected from backend config
- MD5-based signature prevents unauthorized streaming

### 4. Frontend Playback

Both frontends load **TCPlayer v5.3.3** (Tencent's player SDK):
- Vue component (`LiveTCPlayer`) in admin
- React integration in lucky-ui
- Auto-mutes on load, handles errors gracefully
- Supports WebRTC/HLS/FLV protocols, VR-ready

### 5. Game Sync

WebSocket broadcasts alongside live stream:
- `table_status_changed` - table goes live/offline
- `round_created` - new game round
- `betting_started` / `betting_stopped` - betting window
- `game_result` - round outcome

## End-to-End Flow

```
1. Admin opens table detail
   └─► Backend auto-creates LiveRoom (8-char channel, signed URLs)

2. Streamer receives push_url (admin-only)
   └─► Configures OBS/FFmpeg → RTMP push to Tencent Cloud

3. Tencent Cloud CDN distributes stream
   └─► WebRTC/HLS/FLV adaptive bitrate

4. Viewers connect via pull_url
   └─► TCPlayer v5.3.3 initializes with license
   └─► Stream plays with auto-mute

5. Game events sync via WebSocket
   └─► Betting UI overlays on live stream
   └─► Real-time balance/result updates

6. Stream ends when streamer stops push
   └─► Graceful "stream unavailable" fallback
   └─► LiveRoom record persists for reuse
```

## Database Schema

```sql
CREATE TABLE live_rooms (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  table_id    INT NOT NULL,              -- FK → tables
  name        VARCHAR(100),              -- 8-char channel ID
  push_url    VARCHAR(500),              -- RTMP push (hidden from clients)
  pull_url    VARCHAR(500),              -- WebRTC/HLS pull (sent to viewers)
  type        VARCHAR(50) DEFAULT 'tencent',
  status      TINYINT DEFAULT 1,         -- 0=disabled, 1=enabled
  created_at  TIMESTAMP,
  updated_at  TIMESTAMP,
  INDEX idx_table_status (table_id, status)
);
```

**Relationship:** Table (1) → (Many) LiveRoom

## API Endpoints

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| `/api/live/create` | POST | User | Generate signed stream URLs |
| `/api/live/validate` | POST | User | Verify URL signature & expiry |
| `/api/live/info` | GET | User | Parse stream metadata |
| `/api/admin/game/tables/detail` | GET | Admin | Table + live room (auto-create) |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `TC_LIVE_PUSH_DOMAIN` | RTMP push domain for stream ingestion |
| `TC_LIVE_PULL_DOMAIN` | Viewer pull domain for playback |
| `TC_LIVE_APP_NAME` | Stream namespace/application name |
| `TC_LIVE_PUSH_KEY` | MD5 signing key for push URLs |
| `TC_LIVE_PULL_KEY` | Signing key for pull URLs (optional) |
| `TC_LIVE_PUSH_EXPIRE_HOURS` | Push URL validity period |
| `TC_LIVE_PULL_EXPIRE_HOURS` | Pull URL validity period |
| `TC_LIVE_LICENSE_URL` | TCPlayer license file URL |
| `TC_LIVE_LICENSE_KEY` | License identifier |

## Frontend Assets

### TCPlayer (v5.3.3)

Both `lucky-admin/tcplayer/` and `lucky-ui/tcplayer/` contain:
- `tcplayer.v5.3.3.min.js` - Player library
- `tcplayer.min.css` - Styling
- Plugin support: VR, HLS, FLV, DASH
- 48 language packs

### Admin LiveTCPlayer Component

```
Props: streamUrl, tcLiveLicenseUrl, customClass
Features: auto-mute, error handling, responsive, i18n, auto-cleanup on unmount
```

## Setup Guide (Getting Streams Live)

### Prerequisites

- Tencent Cloud Live account with active subscription
- Push/pull domains (`tc.push.lk68vip.com`, `tc.pull.lk68vip.com`) with CNAME records configured
- Valid TCPlayer license (already in `.env`)
- Backend running with `TC_LIVE_*` env vars set

### Step 1: Verify Tencent Cloud Console

1. Log into [Tencent Cloud Live Console](https://console.cloud.tencent.com/live)
2. Confirm push domain `tc.push.lk68vip.com` status is **enabled**
3. Confirm pull domain `tc.pull.lk68vip.com` status is **enabled**
4. Verify CNAME DNS records point to Tencent CDN endpoints
5. Check license validity at [License Management](https://console.cloud.tencent.com/live/license)

### Step 2: Get Push URL for a Table

When admin opens a table detail, a LiveRoom is auto-created:

```bash
curl -X GET "https://api.lk68vip.com/api/admin/game/tables/detail?id=396" \
  -H "Authorization: Bearer <admin_token>"
```

Response includes:
```json
{
  "liveRooms": [{
    "push_url": "webrtc://tc.push.lk68vip.com/luckystaging/abcdefgh?txSecret=...&txTime=...",
    "pull_url": "webrtc://tc.pull.lk68vip.com/luckystaging/abcdefgh",
    "status": 1
  }]
}
```

### Step 3: Push Video Stream

**Option A: OBS Studio**
1. Open OBS → Settings → Stream → Service: Custom
2. Server: `rtmp://tc.push.lk68vip.com/luckystaging/`
3. Stream Key: `{channel}?txSecret=...&txTime=...` (from push_url path+query)
4. Note: Convert `webrtc://` to `rtmp://` for OBS compatibility

**Option B: Tencent Cloud WebRTC Push**
- Use Tencent's [Web Push Tool](https://console.cloud.tencent.com/live/tools/push) with the full `push_url`
- Supports direct WebRTC push from browser (lower latency)

**Option C: FFmpeg**
```bash
ffmpeg -re -i input.mp4 \
  -c:v libx264 -preset veryfast -b:v 2000k \
  -c:a aac -b:a 128k \
  -f flv "rtmp://tc.push.lk68vip.com/luckystaging/{channel}?txSecret=...&txTime=..."
```

**Option D: IP Camera / Hardware Encoder**
- Configure RTMP output to the push URL (convert `webrtc://` → `rtmp://`)
- Recommended: 1080p @ 30fps, H.264, AAC audio

### Step 4: Verify Playback

1. Frontend automatically picks up `pull_url` from game API
2. TCPlayer initializes with license and renders the stream
3. Test directly: open game page at `/game/?game_type=sicbo&table_id=396`
4. Debug via admin: check table detail → liveRooms array for active rooms

### Troubleshooting

| Issue | Solution |
|-------|----------|
| Stream not showing | Check Tencent Console → Stream Management for active streams |
| "License invalid" | Verify `TC_LIVE_LICENSE_URL` and `TC_LIVE_LICENSE_KEY` in `.env` |
| Push rejected | Regenerate LiveRoom (delete old, admin re-opens table detail) |
| High latency | Switch from HLS to WebRTC pull (default is WebRTC, ~300ms) |
| CNAME not resolving | Run `dig tc.push.lk68vip.com` — should point to Tencent CDN |
| Push URL expired | TTL is ~10 years; if expired, delete LiveRoom and re-create |

### Notes

- Push URL is **never exposed** to end users — only admin can see it
- Each table can have multiple LiveRooms but only `status=1` rooms are active
- `GameRound.video_url` stores replay recordings (set via `POST /admin/game/rounds/video-url`)
- WebSocket game events sync alongside video — betting UI overlays on stream

## Extensibility

`LiveRoomType` enum currently only has `TENCENT` — designed for future providers:

```typescript
export enum LiveRoomType {
  TENCENT = 'tencent',
  // Future: ALIYUN = 'aliyun', AWS_IVS = 'aws_ivs'
}
```

## Unresolved Questions

1. **Frontend source code** — `lucky-ui` and `lucky-admin` are pre-built static exports. Modifying the video player UI requires access to the source repos.
2. **Streaming source** — What hardware/software will push streams? (OBS, IP cameras, hardware encoders?)
3. **Multi-bitrate** — Tencent Cloud supports adaptive bitrate transcoding; needs configuration in console if desired.
4. **Recording** — Auto-recording to cloud storage can be enabled in Tencent Console for replay support.
