const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

function createServer() {
  const app = express();
  const server = http.createServer(app);
  const io = new Server(server);

  app.use(express.static(path.join(__dirname, '..', 'public')));

  // --- In-memory room store ---
  const rooms = new Map(); // roomId -> room state
  let nextRoomId = 1;

  function createRoom(player) {
    const roomId = `room-${nextRoomId++}`;
    const room = {
      id: roomId,
      players: [player],
      board: Array(9).fill(null),
      turn: 0, // index into players array
      scores: [0, 0],
      gameActive: false,
      playAgainRequests: new Set(),
    };
    rooms.set(roomId, room);
    return room;
  }

  function findOpenRoom() {
    for (const room of rooms.values()) {
      if (room.players.length === 1) return room;
    }
    return null;
  }

  function cleanupRoom(roomId) {
    rooms.delete(roomId);
  }

  function getRoomBySocket(socketId) {
    for (const room of rooms.values()) {
      if (room.players.some(p => p.id === socketId)) return room;
    }
    return null;
  }

  function getPlayerIndex(room, socketId) {
    return room.players.findIndex(p => p.id === socketId);
  }

  // --- Win / draw detection ---
  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6],             // diagonals
  ];

  function checkWin(board) {
    for (const line of WIN_LINES) {
      const [a, b, c] = line;
      if (board[a] !== null && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], cells: line };
      }
    }
    return null;
  }

  function checkDraw(board) {
    return board.every(cell => cell !== null);
  }

  function resetBoard(room) {
    room.board = Array(9).fill(null);
    room.turn = 0;
    room.gameActive = true;
    room.playAgainRequests = new Set();
  }

  function emitGameStart(room) {
    const marks = ['X', 'O'];
    room.players.forEach((player, i) => {
      player.socket.emit('game-start', {
        mark: marks[i],
        opponent: room.players[1 - i].handle,
        scores: room.scores,
        yourTurn: i === 0,
      });
    });
    room.gameActive = true;
    room.turn = 0;
  }

  // --- Socket.IO event handlers ---
  io.on('connection', (socket) => {

    socket.on('join', (handle) => {
      const player = { id: socket.id, socket, handle };

      let room = findOpenRoom();
      if (room) {
        room.players.push(player);
        resetBoard(room);
        emitGameStart(room);
      } else {
        room = createRoom(player);
        socket.emit('waiting');
      }
    });

    socket.on('move', (cellIndex) => {
      const room = getRoomBySocket(socket.id);
      if (!room || !room.gameActive) return;

      const playerIdx = getPlayerIndex(room, socket.id);
      if (playerIdx !== room.turn) return;
      if (room.board[cellIndex] !== null) return;
      if (cellIndex < 0 || cellIndex > 8) return;

      const mark = playerIdx === 0 ? 'X' : 'O';
      room.board[cellIndex] = mark;

      room.players.forEach(p => {
        p.socket.emit('move', { cellIndex, mark });
      });

      const winResult = checkWin(room.board);
      if (winResult) {
        room.gameActive = false;
        room.scores[playerIdx]++;
        room.players.forEach(p => {
          p.socket.emit('game-over', {
            result: 'win',
            winner: mark,
            winnerHandle: room.players[playerIdx].handle,
            cells: winResult.cells,
            scores: room.scores,
          });
        });
        return;
      }

      if (checkDraw(room.board)) {
        room.gameActive = false;
        room.players.forEach(p => {
          p.socket.emit('game-over', {
            result: 'draw',
            scores: room.scores,
          });
        });
        return;
      }

      room.turn = 1 - room.turn;
      room.players.forEach((p, i) => {
        p.socket.emit('turn', { yourTurn: i === room.turn });
      });
    });

    socket.on('play-again', () => {
      const room = getRoomBySocket(socket.id);
      if (!room || room.gameActive) return;

      room.playAgainRequests.add(socket.id);

      if (room.playAgainRequests.size === 2) {
        resetBoard(room);
        room.players.forEach((p, i) => {
          p.socket.emit('new-round', {
            scores: room.scores,
            yourTurn: i === 0,
          });
        });
      } else {
        socket.emit('waiting-rematch');
      }
    });

    socket.on('resign', () => {
      const room = getRoomBySocket(socket.id);
      if (!room || !room.gameActive) return;

      room.gameActive = false;
      const playerIdx = getPlayerIndex(room, socket.id);
      const opponentIdx = 1 - playerIdx;
      room.scores[opponentIdx]++;
      const opponentMark = opponentIdx === 0 ? 'X' : 'O';

      room.players.forEach(p => {
        p.socket.emit('game-over', {
          result: 'resignation',
          winner: opponentMark,
          winnerHandle: room.players[opponentIdx].handle,
          scores: room.scores,
        });
      });
    });

    socket.on('exit', () => {
      const room = getRoomBySocket(socket.id);
      if (!room) return;

      const playerIdx = getPlayerIndex(room, socket.id);
      const opponent = room.players[1 - playerIdx];
      if (opponent) {
        opponent.socket.emit('opponent-left');
      }
      cleanupRoom(room.id);
    });

    socket.on('disconnect', () => {
      const room = getRoomBySocket(socket.id);
      if (!room) return;

      const playerIdx = getPlayerIndex(room, socket.id);
      const opponent = room.players[1 - playerIdx];
      if (opponent) {
        opponent.socket.emit('opponent-left');
      }
      cleanupRoom(room.id);
    });
  });

  return server;
}

if (require.main === module) {
  const server = createServer();
  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
