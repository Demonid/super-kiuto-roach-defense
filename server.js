// Pure Node.js HTTP + WebSocket (RFC 6455) Local Multiplayer Server for Super Kiuto Roach Defense
// Zero external dependencies required — run with: node server.js

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');

const PORT = process.env.PORT || 8765;
const DIR = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
};

// ---- HTTP Static File Server ----
const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/health') {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
        'Access-Control-Max-Age': '86400',
      });
      return res.end();
    }
    res.writeHead(200, {
      'Content-Type': 'text/plain',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store',
    });
    return res.end(req.method === 'HEAD' ? undefined : 'ok');
  }
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const filePath = path.join(DIR, rel);

  if (!filePath.startsWith(DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

// ---- Minimal RFC 6455 WebSocket Frame Helpers ----
function encodeWsFrame(str) {
  const payload = Buffer.from(str, 'utf8');
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[0] = 0x81; // FIN + text frame
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x81;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payload]);
}

function decodeWsFrames(buffer, state, onMessage, onClose, onPing) {
  let offset = 0;
  while (offset + 2 <= buffer.length) {
    const byte1 = buffer[offset];
    const byte2 = buffer[offset + 1];
    const fin = (byte1 & 0x80) !== 0;
    const opcode = byte1 & 0x0f;
    const masked = (byte2 & 0x80) !== 0;
    let payloadLen = byte2 & 0x7f;
    let cursor = offset + 2;

    if (payloadLen === 126) {
      if (cursor + 2 > buffer.length) break;
      payloadLen = buffer.readUInt16BE(cursor);
      cursor += 2;
    } else if (payloadLen === 127) {
      if (cursor + 8 > buffer.length) break;
      payloadLen = Number(buffer.readBigUInt64BE(cursor));
      cursor += 8;
    }

    const maskLen = masked ? 4 : 0;
    if (cursor + maskLen + payloadLen > buffer.length) break;

    let maskKey = null;
    if (masked) {
      maskKey = buffer.subarray(cursor, cursor + 4);
      cursor += 4;
    }

    const payload = Buffer.from(buffer.subarray(cursor, cursor + payloadLen));
    if (masked && maskKey) {
      for (let i = 0; i < payload.length; i++) {
        payload[i] ^= maskKey[i % 4];
      }
    }

    offset = cursor + payloadLen;

    if (opcode === 0x8) {
      onClose();
      return buffer.subarray(offset);
    }
    if (opcode === 0x9) {
      if (onPing) onPing(payload);
      continue;
    }
    if (opcode === 0xA) {
      // Pong -> ignore
      continue;
    }
    if (opcode === 0x1 || opcode === 0x0) {
      if (opcode === 0x1) state.fragChunks = [payload];
      else state.fragChunks.push(payload);
      if (fin && state.fragChunks.length > 0) {
        const full = state.fragChunks.length === 1 ? state.fragChunks[0] : Buffer.concat(state.fragChunks);
        state.fragChunks = [];
        onMessage(full.toString('utf8'));
      }
    }
  }
  return buffer.subarray(offset);
}

// ---- Room Management ----
const rooms = new Map();

function makeRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return rooms.has(code) ? makeRoomCode() : code;
}

function send(client, obj) {
  if (!client || !client.socket || client.socket.destroyed) return;
  try {
    client.socket.write(encodeWsFrame(JSON.stringify(obj)));
  } catch (_) {}
}

function broadcastRoom(room, obj, excludeId = null) {
  for (const p of room.players) {
    if (p.id !== excludeId) send(p, obj);
  }
}

function getRoomRoster(room) {
  return room.players.map((p) => ({
    id: p.id,
    name: p.name,
    skin: p.skin,
    ready: p.ready,
    isHost: p.id === room.hostId,
  }));
}

function removeClientFromRoom(client) {
  if (!client.roomCode) return;
  const room = rooms.get(client.roomCode);
  client.roomCode = null;
  if (!room) return;

  room.players = room.players.filter((p) => p.id !== client.id);
  if (room.players.length === 0) {
    rooms.delete(room.code);
    return;
  }

  // Reassign host if host left
  if (room.hostId === client.id) {
    room.hostId = room.players[0].id;
  }
  broadcastRoom(room, {
    type: 'lobby_update',
    code: room.code,
    hostId: room.hostId,
    players: getRoomRoster(room),
  });
}

server.on('upgrade', (req, socket) => {
  const key = req.headers['sec-websocket-key'];
  if (!key) {
    socket.destroy();
    return;
  }
  const accept = crypto
    .createHash('sha1')
    .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
    .digest('base64');

  socket.setNoDelay(true);
  socket.write(
    [
      'HTTP/1.1 101 Switching Protocols',
      'Upgrade: websocket',
      'Connection: Upgrade',
      `Sec-WebSocket-Accept: ${accept}`,
      '\r\n',
    ].join('\r\n')
  );

  const client = {
    id: crypto.randomBytes(4).toString('hex'),
    socket,
    roomCode: null,
    name: 'JUGADOR',
    skin: 'kiuto',
    ready: false,
  };

  let recvBuf = Buffer.alloc(0);
  const wsDecodeState = { fragChunks: [] };

  const handleMessage = (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }

    if (msg.type === 'create_room') {
      removeClientFromRoom(client);
      const code = makeRoomCode();
      client.name = (msg.name || 'HOST').slice(0, 12);
      client.skin = msg.skin || 'kiuto';
      client.ready = true;
      client.roomCode = code;

      const room = {
        code,
        hostId: client.id,
        inGame: false,
        players: [client],
      };
      rooms.set(code, room);
      send(client, {
        type: 'room_joined',
        code,
        playerId: client.id,
        hostId: room.hostId,
        players: getRoomRoster(room),
      });
    } else if (msg.type === 'join_room') {
      const code = String(msg.code || '').trim().toUpperCase();
      const room = rooms.get(code);
      if (!room) {
        send(client, { type: 'error', message: `Sala "${code}" no encontrada.` });
        return;
      }
      if (room.inGame) {
        send(client, { type: 'error', message: 'La partida ya comenzó en esa sala.' });
        return;
      }
      if (room.players.length >= 4) {
        send(client, { type: 'error', message: 'La sala está llena (máx. 4 jugadores).' });
        return;
      }
      removeClientFromRoom(client);
      client.name = (msg.name || `J${room.players.length + 1}`).slice(0, 12);
      client.skin = msg.skin || 'kiuto';
      client.ready = false;
      client.roomCode = code;
      room.players.push(client);

      send(client, {
        type: 'room_joined',
        code,
        playerId: client.id,
        hostId: room.hostId,
        players: getRoomRoster(room),
      });
      broadcastRoom(room, {
        type: 'lobby_update',
        code: room.code,
        hostId: room.hostId,
        players: getRoomRoster(room),
      }, client.id);
    } else if (msg.type === 'update_lobby_player') {
      const room = rooms.get(client.roomCode);
      if (!room) return;
      if (msg.skin) client.skin = msg.skin;
      if (typeof msg.ready === 'boolean') client.ready = msg.ready;
      if (msg.name) client.name = String(msg.name).slice(0, 12);
      broadcastRoom(room, {
        type: 'lobby_update',
        code: room.code,
        hostId: room.hostId,
        players: getRoomRoster(room),
      });
    } else if (msg.type === 'start_match') {
      const room = rooms.get(client.roomCode);
      if (!room || room.hostId !== client.id) return;
      room.inGame = true;
      broadcastRoom(room, {
        type: 'match_started',
        endless: !!msg.endless,
        players: getRoomRoster(room),
      });
    } else if (msg.type === 'player_input' || msg.type === 'upgrade_pick') {
      const room = rooms.get(client.roomCode);
      if (!room) return;
      const host = room.players.find((p) => p.id === room.hostId);
      if (host && host.id !== client.id) {
        send(host, { ...msg, playerId: client.id });
      }
    } else if (msg.type === 'world_state' || msg.type === 'game_event' || msg.type === 'upgrade_open') {
      const room = rooms.get(client.roomCode);
      if (!room || room.hostId !== client.id) return;
      if (msg.targetId) {
        const target = room.players.find((p) => p.id === msg.targetId);
        if (target) send(target, msg);
      } else {
        broadcastRoom(room, msg, client.id);
      }
    } else if (msg.type === 'leave_room') {
      removeClientFromRoom(client);
    }
  };

  socket.on('data', (chunk) => {
    recvBuf = Buffer.concat([recvBuf, chunk]);
    recvBuf = decodeWsFrames(recvBuf, wsDecodeState, handleMessage, () => socket.end(), (pingPayload) => {
      try {
        const hdr = Buffer.from([0x8a, pingPayload.length]);
        socket.setNoDelay(true);
  socket.write(Buffer.concat([hdr, pingPayload]));
      } catch (_) {}
    });
  });

  socket.on('close', () => removeClientFromRoom(client));
  socket.on('error', () => removeClientFromRoom(client));
});

function getLocalIP() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return 'localhost';
}

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
});
process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Super Kiuto Multiplayer Server running:`);
  console.log(`  Local:   http://localhost:${PORT}`);
  console.log(`  LAN/WiFi: http://${getLocalIP()}:${PORT}`);
});
