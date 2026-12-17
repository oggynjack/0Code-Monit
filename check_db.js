const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'data', '0code-monit.db');
const db = new Database(dbPath, { readonly: true });

const monitors = db.prepare("SELECT id, name, url, type, interval, retryInterval, maxretries, active FROM monitor WHERE id = 20 OR name LIKE '%Spy%'").all();
console.log('=== MONITORS ===');
console.log(JSON.stringify(monitors, null, 2));

const heartbeats = db.prepare("SELECT id, monitor_id, status, msg, time, ping, duration FROM heartbeat WHERE monitor_id = 20 ORDER BY id DESC LIMIT 30").all();
console.log('=== RECENT HEARTBEATS ===');
console.log(JSON.stringify(heartbeats, null, 2));

const incidents = db.prepare("SELECT id, monitor_id, status, msg, time, ping, duration FROM heartbeat WHERE monitor_id = 20 AND status = 0 ORDER BY id DESC LIMIT 30").all();
console.log('=== DOWN INCIDENTS (status = 0) ===');
console.log(JSON.stringify(incidents, null, 2));
