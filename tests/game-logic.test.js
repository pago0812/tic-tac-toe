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

describe('Game Logic', () => {
  let client1, client2;

  afterEach(async () => {
    if (client1) await disconnectClient(client1);
    if (client2) await disconnectClient(client2);
    client1 = null;
    client2 = null;
  });

  test('valid move is broadcast to both players', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    const move1Promise = waitForEvent(client1, 'move');
    const move2Promise = waitForEvent(client2, 'move');
    client1.emit('move', 4);

    const [move1, move2] = await Promise.all([move1Promise, move2Promise]);
    expect(move1).toEqual({ cellIndex: 4, mark: 'X' });
    expect(move2).toEqual({ cellIndex: 4, mark: 'X' });
  });

  test('move from wrong player is ignored', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    let moveReceived = false;
    client1.on('move', () => { moveReceived = true; });
    client2.emit('move', 0); // O tries to move first

    await new Promise(r => setTimeout(r, 100));
    expect(moveReceived).toBe(false);
  });

  test('move to occupied cell is ignored', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    // X plays cell 0
    const movePromise = waitForEvent(client2, 'move');
    client1.emit('move', 0);
    await movePromise;

    // O tries to play cell 0 — should be ignored
    let secondMoveReceived = false;
    client1.on('move', () => { secondMoveReceived = true; });
    client2.emit('move', 0);

    await new Promise(r => setTimeout(r, 100));
    expect(secondMoveReceived).toBe(false);
  });

  test('win detection emits game-over with winning cells', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    // X: 0, O: 3, X: 1, O: 4, X: 2 (top row win)
    const moves = [
      [client1, 0],
      [client2, 3],
      [client1, 1],
      [client2, 4],
    ];

    for (const [client, cell] of moves) {
      const other = client === client1 ? client2 : client1;
      const mp = waitForEvent(other, 'move');
      client.emit('move', cell);
      await mp;
    }

    const gameOver1Promise = waitForEvent(client1, 'game-over');
    const gameOver2Promise = waitForEvent(client2, 'game-over');
    client1.emit('move', 2); // X completes top row

    const [go1, go2] = await Promise.all([gameOver1Promise, gameOver2Promise]);

    expect(go1.result).toBe('win');
    expect(go1.winner).toBe('X');
    expect(go1.cells).toEqual([0, 1, 2]);
    expect(go1.scores).toEqual([1, 0]);

    expect(go2.result).toBe('win');
    expect(go2.winner).toBe('X');
  });

  test('draw detection emits game-over with draw result', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    // Draw board:
    // X O X
    // X O X
    // O X O
    const moves = [
      [client1, 0], // X
      [client2, 1], // O
      [client1, 2], // X
      [client2, 4], // O
      [client1, 3], // X
      [client2, 6], // O
      [client1, 5], // X
      [client2, 8], // O
    ];

    for (const [client, cell] of moves) {
      const other = client === client1 ? client2 : client1;
      const mp = waitForEvent(other, 'move');
      client.emit('move', cell);
      await mp;
    }

    const gameOver1Promise = waitForEvent(client1, 'game-over');
    const gameOver2Promise = waitForEvent(client2, 'game-over');
    client1.emit('move', 7); // fills the board, no winner

    const [go1, go2] = await Promise.all([gameOver1Promise, gameOver2Promise]);
    expect(go1.result).toBe('draw');
    expect(go2.result).toBe('draw');
  });

  test('turn alternates after each valid move', async () => {
    client1 = createClient(port);
    client2 = createClient(port);
    await joinAndWaitForStart(client1, client2);

    const turn1Promise = waitForEvent(client1, 'turn');
    client1.emit('move', 0);
    const turn1 = await turn1Promise;
    expect(turn1.yourTurn).toBe(false);

    const turn2Promise = waitForEvent(client1, 'turn');
    client2.emit('move', 1);
    const turn2 = await turn2Promise;
    expect(turn2.yourTurn).toBe(true);
  });
});
