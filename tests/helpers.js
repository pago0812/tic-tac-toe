const { createServer } = require('../server/index');
const { io: Client } = require('socket.io-client');

function startServer() {
  return new Promise((resolve) => {
    const server = createServer();
    server.listen(0, () => {
      const port = server.address().port;
      resolve({ server, port });
    });
  });
}

function stopServer(server) {
  return new Promise((resolve) => {
    server.close(resolve);
  });
}

function createClient(port) {
  return Client(`http://localhost:${port}`, {
    transports: ['websocket'],
    forceNew: true,
  });
}

function waitForEvent(socket, event) {
  return new Promise((resolve) => {
    socket.once(event, (data) => resolve(data));
  });
}

function joinAndWaitForStart(client1, client2, handle1 = 'Player1', handle2 = 'Player2') {
  return new Promise((resolve) => {
    const results = {};

    client1.on('game-start', (data) => {
      results.player1 = data;
      if (results.player2) resolve(results);
    });

    client2.on('game-start', (data) => {
      results.player2 = data;
      if (results.player1) resolve(results);
    });

    // Join sequentially: client1 first (becomes X), then client2 after waiting
    client1.once('waiting', () => {
      client2.emit('join', handle2);
    });
    client1.emit('join', handle1);
  });
}

function disconnectClient(client) {
  return new Promise((resolve) => {
    if (client.connected) {
      client.on('disconnect', resolve);
      client.disconnect();
    } else {
      resolve();
    }
  });
}

module.exports = {
  startServer,
  stopServer,
  createClient,
  waitForEvent,
  joinAndWaitForStart,
  disconnectClient,
};
