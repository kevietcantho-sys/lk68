#!/usr/bin/env node
const crypto = require('crypto');

const args = process.argv.slice(2);

if (args.length < 4) {
  console.log('Usage: node generate-stream-url.js <domain> <appName> <streamName> <key> [expireHours]');
  console.log('Example: node generate-stream-url.js tcpush.trangchudangnhap.uk luckystaging teststream 770dade111f6fd4e481dc03994473e51 24');
  process.exit(1);
}

const [domain, appName, streamName, key] = args;
const expireHours = parseInt(args[4] || '24', 10);
const expireTime = Math.floor(Date.now() / 1000) + (expireHours * 3600);
const hexTime = expireTime.toString(16);
const signString = key + streamName + hexTime;
const txSecret = crypto.createHash('md5').update(signString).digest('hex');

const rtmpUrl = `rtmp://${domain}/${appName}/${streamName}?txSecret=${txSecret}&txTime=${hexTime}`;
const webrtcUrl = `webrtc://${domain}/${appName}/${streamName}?txSecret=${txSecret}&txTime=${hexTime}`;

console.log('--- RTMP (for push/OBS) ---');
console.log(rtmpUrl);
console.log('');
console.log('--- WebRTC (for pull/player) ---');
console.log(webrtcUrl);
console.log('');
console.log('--- OBS Fields ---');
console.log('Server:', `rtmp://${domain}/${appName}/`);
console.log('Stream Key:', `${streamName}?txSecret=${txSecret}&txTime=${hexTime}`);
console.log('');
console.log('Expires:', new Date(expireTime * 1000).toISOString(), `(${expireHours}h from now)`);
