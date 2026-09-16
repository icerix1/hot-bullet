// =========================================================================
// HOT BULLET - SERVIDOR MULTIJUGADOR PARA RENDER.COM (HASTA 20 JUGADORES)
// Node.js + Express + WebSockets (ws)
// © 2026 icerix - Todos los derechos reservados
// =========================================================================

const express = require('express');
const http = require('http');
const path = require('path');
const { WebSocketServer, WebSocket } = require('ws');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const rooms = new Map();

// 20 Colores Neón Únicos para hasta 20 Jugadores
const PLAYER_COLORS = [
  '#ff3366', '#00e5ff', '#ffea00', '#76ff03',
  '#ff00bb', '#00ffcc', '#ff9900', '#aa00ff',
  '#00b0ff', '#ff1744', '#1de9b6', '#f50057',
  '#651fff', '#3d5afe', '#00e676', '#ffc400',
  '#ff6d00', '#00b8d4', '#e040fb', '#c6ff00'
];

class RoomState {
  constructor(id) {
    this.id = id;
    this.players = new Map();
    this.maxPlayers = 20; // Hasta 20 jugadores por sala
    this.bullet = {
      x: 750,
      y: 750,
      vx: 450,
      vy: 350,
      holderId: null,
      holdTimer: 10.0
    };
    this.roundTime = 60;
    this.status = 'WAITING';
    this.mapIndex = Math.floor(Math.random() * 4);
  }

  broadcast(message, excludeWs = null) {
    const data = JSON.stringify(message);
    for (const client of this.players.keys()) {
      if (client !== excludeWs && client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    }
  }
}

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.currentRoom = null;
  ws.playerId = 'P_' + Math.random().toString(36).substr(2, 6);

  ws.on('pong', () => { ws.isAlive = true; });

  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(raw);
      handleClientMessage(ws, msg);
    } catch (e) {
      console.error('Error parseando mensaje:', e);
    }
  });

  ws.on('close', () => {
    leaveCurrentRoom(ws);
  });
});

function handleClientMessage(ws, msg) {
  switch (msg.type) {
    case 'JOIN_OR_CREATE': {
      let roomId = msg.roomId ? msg.roomId.toUpperCase().trim() : null;
      let room = null;

      if (roomId && rooms.has(roomId)) {
        room = rooms.get(roomId);
      } else {
        if (!roomId) roomId = 'ROOM_' + Math.random().toString(36).substr(2, 4).toUpperCase();
        room = new RoomState(roomId);
        rooms.set(roomId, room);
      }

      if (room.players.size >= room.maxPlayers) {
        ws.send(JSON.stringify({ type: 'ERROR', message: 'La sala está completa (máx 20 jugadores)' }));
        return;
      }

      leaveCurrentRoom(ws);
      ws.currentRoom = room;

      const playerIndex = room.players.size;
      const angle = (Math.PI * 2 * playerIndex) / room.maxPlayers;
      const arenaRadius = 550;

      const playerData = {
        id: ws.playerId,
        username: msg.username || `Jugador ${playerIndex + 1}`,
        color: PLAYER_COLORS[playerIndex % PLAYER_COLORS.length],
        x: 750 + Math.cos(angle) * arenaRadius,
        y: 750 + Math.sin(angle) * arenaRadius,
        aimAngle: angle + Math.PI,
        hasBullet: false,
        stamina: 100,
        isDashing: false,
        index: playerIndex
      };

      room.players.set(ws, playerData);

      ws.send(JSON.stringify({
        type: 'ROOM_JOINED',
        roomId: room.id,
        playerId: ws.playerId,
        playerIndex: playerIndex,
        mapIndex: room.mapIndex,
        players: Array.from(room.players.values())
      }));

      room.broadcast({
        type: 'PLAYER_JOINED',
        player: playerData
      }, ws);

      if (room.players.size >= 2 && room.status === 'WAITING') {
        room.status = 'PLAYING';
        room.broadcast({
          type: 'GAME_START',
          mapIndex: room.mapIndex,
          roundTime: room.roundTime
        });
      }
      break;
    }

    case 'PLAYER_MOVE': {
      if (!ws.currentRoom) return;
      const p = ws.currentRoom.players.get(ws);
      if (p) {
        p.x = msg.x;
        p.y = msg.y;
        p.aimAngle = msg.aimAngle;
        p.isSprinting = msg.isSprinting;
        p.isDashing = msg.isDashing;

        ws.currentRoom.broadcast({
          type: 'PLAYER_UPDATE',
          id: p.id,
          x: p.x,
          y: p.y,
          aimAngle: p.aimAngle,
          isSprinting: p.isSprinting,
          isDashing: p.isDashing
        }, ws);
      }
      break;
    }

    case 'BULLET_SYNC': {
      if (!ws.currentRoom) return;
      const hostWs = ws.currentRoom.players.keys().next().value;
      if (ws === hostWs) {
        ws.currentRoom.bullet = msg.bullet;
        ws.currentRoom.broadcast({
          type: 'BULLET_UPDATE',
          bullet: msg.bullet
        }, ws);
      }
      break;
    }

    case 'BULLET_SHOOT':
    case 'BULLET_PICKUP':
    case 'BULLET_EJECT':
    case 'PLAYER_TACKLE':
    case 'BULLET_EVENT':
    case 'GAME_EVENT': {
      if (!ws.currentRoom) return;
      ws.currentRoom.broadcast(msg);
      break;
    }
  }
}

function leaveCurrentRoom(ws) {
  if (ws.currentRoom) {
    const room = ws.currentRoom;
    const p = room.players.get(ws);
    room.players.delete(ws);

    if (p) {
      room.broadcast({
        type: 'PLAYER_LEFT',
        playerId: p.id
      });
    }

    if (room.players.size === 0) {
      rooms.delete(room.id);
    }
    ws.currentRoom = null;
  }
}

const pingInterval = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (!ws.isAlive) return ws.terminate();
    ws.isAlive = false;
    ws.ping();
  });
}, 30000);

wss.on('close', () => clearInterval(pingInterval));

server.listen(PORT, () => {
  console.log(`🔥 HOT BULLET Server listo en puerto ${PORT} (Hasta 20 Jugadores)`);
});
