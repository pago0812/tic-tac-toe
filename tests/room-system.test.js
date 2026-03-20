const {
  startServer, stopServer, createClient,
  waitForEvent, joinAndWaitForStart, disconnectClient,
} = require('./helpers');

let server, port;

beforeAll(async () => {
  ({ server, port } = await startServer());
});

afterAll(async () => {
  await stopServer(server);
});

describe('Room System', () => {
  let client1, client2;

  afterEach(async () => {
    if (client1) await disconnectClient(client1);
    if (client2) await disconnectClient(client2);
    client1 = null;
    client2 = null;
  });

  test('emits waiting when no open rooms exist', async () => {
    client1 = createClient(port);
    const waitingPromise = waitForEvent(client1, 'waiting');
    client1.emit('join', 'Alice');
    const data = await waitingPromise;
    expect(data).toBeUndefined(); // waiting event has no payload
  });

  test('emits game-start to both players when second player joins', async () => {
    client1 = createClient(port);
    client2 = createClient(port);

    const results = await joinAndWaitForStart(client1, client2, 'Alice', 'Bob');

    // First player gets X
    expect(results.player1.mark).toBe('X');
    expect(results.player1.opponent).toBe('Bob');
    expect(results.player1.yourTurn).toBe(true);

    // Second player gets O
    expect(results.player2.mark).toBe('O');
    expect(results.player2.opponent).toBe('Alice');
    expect(results.player2.yourTurn).toBe(false);

    // Both start with scores [0, 0]
    expect(results.player1.scores).toEqual([0, 0]);
    expect(results.player2.scores).toEqual([0, 0]);
  });

  test('emits opponent-left when a player disconnects', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    const opponentLeftPromise = waitForEvent(client2, 'opponent-left');
    client1.disconnect();
    client1 = null;
    await opponentLeftPromise;
  });

  test('emits opponent-left when a player exits', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    const opponentLeftPromise = waitForEvent(client2, 'opponent-left');
    client1.emit('exit');
    await opponentLeftPromise;
  });
});
