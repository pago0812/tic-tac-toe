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

describe('Resign & Rematch', () => {
  let client1, client2;

  afterEach(async () => {
    if (client1) await disconnectClient(client1);
    if (client2) await disconnectClient(client2);
    client1 = null;
    client2 = null;
  });

  test('resign emits game-over with resignation result', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    const go1Promise = waitForEvent(client1, 'game-over');
    const go2Promise = waitForEvent(client2, 'game-over');
    client1.emit('resign');

    const [go1, go2] = await Promise.all([go1Promise, go2Promise]);

    expect(go1.result).toBe('resignation');
    expect(go1.winner).toBe('O');
    expect(go1.scores).toEqual([0, 1]);

    expect(go2.result).toBe('resignation');
    expect(go2.winner).toBe('O');
  });

  test('resign when no active game is ignored', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    // End the game first via resign
    const goPromise = waitForEvent(client1, 'game-over');
    client1.emit('resign');
    await goPromise;

    // Now resign again — should be ignored
    let gameOverReceived = false;
    client1.on('game-over', () => { gameOverReceived = true; });
    client1.emit('resign');

    await new Promise(r => setTimeout(r, 100));
    expect(gameOverReceived).toBe(false);
  });

  test('play-again: both agree triggers new-round with preserved scores', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    // End the game via resign (O gets 1 point)
    const goPromise = waitForEvent(client1, 'game-over');
    client1.emit('resign');
    await goPromise;

    // Both request play-again
    const nr1Promise = waitForEvent(client1, 'new-round');
    const nr2Promise = waitForEvent(client2, 'new-round');
    client1.emit('play-again');
    client2.emit('play-again');

    const [nr1, nr2] = await Promise.all([nr1Promise, nr2Promise]);
    expect(nr1.scores).toEqual([0, 1]);
    expect(nr2.scores).toEqual([0, 1]);
    expect(nr1.yourTurn).toBe(true);
    expect(nr2.yourTurn).toBe(false);
  });

  test('play-again: one waiting gets waiting-rematch', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    // End game
    const goPromise = waitForEvent(client1, 'game-over');
    client1.emit('resign');
    await goPromise;

    const waitingPromise = waitForEvent(client1, 'waiting-rematch');
    client1.emit('play-again');
    await waitingPromise;
  });

  test('score tracking across multiple rounds', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    // Round 1: X resigns → O gets 1 point
    const go1Promise = waitForEvent(client1, 'game-over');
    client1.emit('resign');
    await go1Promise;

    // Play again
    const nr1Promise = waitForEvent(client1, 'new-round');
    client1.emit('play-again');
    client2.emit('play-again');
    await nr1Promise;

    // Round 2: O resigns → X gets 1 point
    const go2Promise = waitForEvent(client1, 'game-over');
    client2.emit('resign');
    const go2 = await go2Promise;

    expect(go2.scores).toEqual([1, 1]);
  });
});
