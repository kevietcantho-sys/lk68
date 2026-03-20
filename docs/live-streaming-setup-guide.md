# Live Streaming Setup Guide (New Site)

Setup guide for deploying live video streaming on a new site using the existing LK68 codebase.

## Context

- Same codebase, new site deployment
- No frontend source access (pre-built static exports)
- Physical cameras at game tables → OBS for stream pushing
- Tencent Cloud Live as streaming provider

## Architecture

```
Physical Camera → OBS (RTMP push) → Tencent Cloud Live CDN → TCPlayer (WebRTC/HLS pull) → Browser
```

## Step 1: Tencent Cloud Live Setup

In [Tencent Cloud Console](https://console.cloud.tencent.com/live):

### 1.1 Add Push Domain
- Domain: `push.yournewsite.com`
- Type: Push domain
- Add CNAME DNS record pointing to Tencent's provided value

### 1.2 Add Pull Domain
- Domain: `pull.yournewsite.com`
- Type: Playback domain
- Add CNAME DNS record similarly

### 1.3 Enable Push Authentication
- Go to push domain settings → enable authentication
- Copy the **push key** (used for URL signing)

### 1.4 Get TCPlayer License
- Go to License Management → create new license
- Copy **license URL** and **license key**

### 1.5 Verify DNS
```bash
dig push.yournewsite.com    # should resolve to Tencent CDN
dig pull.yournewsite.com    # should resolve to Tencent CDN
```

## Step 2: Backend `.env` Configuration

```env
TC_LIVE_PUSH_DOMAIN=push.yournewsite.com
TC_LIVE_PULL_DOMAIN=pull.yournewsite.com
TC_LIVE_APP_NAME=live
TC_LIVE_PUSH_KEY=<your-push-key-from-step-1.3>
TC_LIVE_PULL_KEY=
TC_LIVE_PUSH_EXPIRE_HOURS=87600
TC_LIVE_PULL_EXPIRE_HOURS=87600
TC_LIVE_LICENSE_URL=<your-license-url-from-step-1.4>
TC_LIVE_LICENSE_KEY=<your-license-key-from-step-1.4>
```

## Step 3: OBS Setup Per Game Table

Each game table PC runs OBS connected to a physical camera.

### 3.1 Video Source
- Add Source → Video Capture Device → select physical camera

### 3.2 Stream Settings
| Setting | Value |
|---------|-------|
| Service | Custom |
| Server | `rtmp://push.yournewsite.com/live/` |
| Stream Key | `{channel}?txSecret=xxx&txTime=yyy` (from admin panel) |

### 3.3 Output Settings
| Setting | Recommended |
|---------|-------------|
| Encoder | x264 or NVENC (hardware) |
| Bitrate | 2000–3000 kbps (1080p) / 1000–1500 kbps (720p) |
| Keyframe Interval | 2 seconds |
| Profile | main or high |

### 3.4 Video Settings
| Setting | Recommended |
|---------|-------------|
| Resolution | 1280×720 or 1920×1080 |
| FPS | 30 |
| Downscale Filter | Lanczos |

## Step 4: Get Stream Key from Admin Panel

1. Deploy backend with updated `.env`
2. Login to admin dashboard
3. Open table detail → LiveRoom is **auto-created** (8-char channel, signed URLs)
4. Copy `push_url` from the LiveRoom data

### Convert push_url to OBS format

Backend generates:
```
webrtc://push.yournewsite.com/live/abcdefgh?txSecret=xxx&txTime=yyy
```

For OBS, split into:
- **Server:** `rtmp://push.yournewsite.com/live/`
- **Stream Key:** `abcdefgh?txSecret=xxx&txTime=yyy`

## Step 5: Start Streaming & Verify

1. Open OBS → click **Start Streaming**
2. Check [Tencent Console → Stream Management](https://console.cloud.tencent.com/live/stream) → should show active stream
3. Open game page in browser → live video should render in TCPlayer

## Troubleshooting

| Issue | Solution |
|-------|----------|
| OBS "Failed to connect" | Verify CNAME DNS resolves; check push domain is enabled in Tencent Console |
| Stream active but no video in browser | Check pull domain CNAME; verify `TC_LIVE_PULL_DOMAIN` in `.env` |
| "License invalid" error in player | Verify `TC_LIVE_LICENSE_URL` and `TC_LIVE_LICENSE_KEY` match Tencent Console |
| High latency (>3s) | Ensure OBS keyframe interval = 2s; prefer WebRTC pull over HLS |
| Push URL expired | Delete LiveRoom in DB, re-open table detail in admin to regenerate |
| Black screen / no audio | Check OBS sources are active; verify camera is not in use by another app |
| Stream drops frequently | Increase OBS bitrate buffer; check upload bandwidth (need ≥5 Mbps stable) |

## Checklist

- [ ] Tencent Cloud Live account active
- [ ] Push domain added + CNAME configured
- [ ] Pull domain added + CNAME configured
- [ ] Push authentication enabled, key copied
- [ ] TCPlayer license created, URL + key copied
- [ ] Backend `.env` updated with all `TC_LIVE_*` values
- [ ] Backend deployed and running
- [ ] New domain with DNS access ready
- [ ] Hosting server provisioned
- [ ] OBS installed on each game table PC
- [ ] Physical cameras connected and tested
- [ ] Test stream verified end-to-end

## Related Files

| File | Purpose |
|------|---------|
| `lucky-backend/src/services/live.service.ts` | URL generation with MD5 signing |
| `lucky-backend/src/controllers/live.controller.ts` | REST: create/validate/info |
| `lucky-backend/src/controllers/admin/game.controller.ts` | Auto-creates LiveRoom on table detail view |
| `lucky-backend/src/models/LiveRoom.ts` | Entity: table_id, push_url, pull_url, type, status |
| `lucky-backend/src/shared/api-config.service.ts` | `tcliveConfig` reads `TC_LIVE_*` env vars |
| `lucky-ui/tcplayer/` | TCPlayer v5.3.3 SDK (pre-built) |
| `lucky-admin/tcplayer/` | TCPlayer v5.3.3 SDK (pre-built) |
