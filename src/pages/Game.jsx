import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { io } from 'socket.io-client';

const SOCKET_URL = 'https://chess-game-backend-z158.onrender.com';

export function Game() {
  const [game] = useState(() => new Chess());
  const [fen, setFen] = useState(game.fen());
  const [orientation, setOrientation] = useState('white');
  const [status, setStatus] = useState('');
  const [pgn, setPgn] = useState('');
  const [timeControl, setTimeControl] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const socketRef = useRef(null);
  const [color, setColor] = useState(null);

  const moveSound = useMemo(() => new Audio('/sounds/move.mp3'), []);
  const captureSound = useMemo(() => new Audio('/sounds/capture.mp3'), []);
  const checkSound = useMemo(() => new Audio('/sounds/check.mp3'), []);
  const castleSound = useMemo(() => new Audio('/sounds/castle.mp3'), []);
  const startSound = useMemo(() => new Audio('/sounds/start.mp3'), []);
  const endSound = useMemo(() => new Audio('/sounds/end.mp3'), []);

  useEffect(() => {
    try {
      const data = localStorage.getItem('chessmaster_user');
      const user = data ? JSON.parse(data) : null;
      setPlayerName(user?.username || 'Guest');
    } catch (_) {
      setPlayerName('Guest');
    }
  }, []);

  useEffect(() => {
    const socket = io(SOCKET_URL, { transports: ['websocket'] });
    socketRef.current = socket;
    if (playerName) socket.emit('register_name', playerName);
    socket.on('totalplayers', () => {});
    socket.on('match_made', (data) => {
      setWaiting(false);
      const c = data.color === 'b' ? 'black' : 'white';
      setColor(data.color);
      setOrientation(c);
      startSound.play();
      setTimeControl(data.time);
      game.reset();
      setFen(game.fen());
      setPgn('');
      setStatus(`${c === 'white' ? 'White' : 'Black'} to move`);
    });
    socket.on('sync_state_from_server', (data) => {
      game.load(data.fen);
      setFen(game.fen());
      if (data.pgn) setPgn(data.pgn);
      const moveColor = game.turn() === 'b' ? 'Black' : 'White';
      setStatus(`${moveColor} to move`);
    });
    socket.on('game_over_from_server', (data) => {
      endSound.play();
      if (typeof data === 'string') return; // simple end
    });
    return () => socket.disconnect();
  }, [game, playerName, startSound, endSound]);

  const onDrop = useCallback((sourceSquare, targetSquare) => {
    const move = game.move({ from: sourceSquare, to: targetSquare, promotion: 'q' });
    if (move == null) return false;
    if (move.flags.includes('c')) captureSound.play();
    else if (move.flags.includes('k') || move.flags.includes('q')) castleSound.play();
    else if (game.in_check()) checkSound.play();
    else moveSound.play();
    setFen(game.fen());
    setPgn(game.pgn());
    setStatus(`${game.turn() === 'b' ? 'Black' : 'White'} to move`);
    socketRef.current?.emit('sync_state', { fen: game.fen(), turn: game.turn(), pgn: game.pgn() });
    return true;
  }, [game, captureSound, castleSound, checkSound, moveSound]);

  function requestMatch(minutes) {
    if (!socketRef.current) return;
    setWaiting(true);
    socketRef.current.emit('register_name', playerName);
    socketRef.current.emit('want_to_play', { timer: minutes, playerName });
  }

  return (
    <main style={{ padding: 16 }}>
      <h2>Game</h2>
      <p>{status}</p>
      {!color && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <button className="timer-button" onClick={() => requestMatch(1)}>1 min</button>
          <button className="timer-button" onClick={() => requestMatch(5)}>5 min</button>
          <button className="timer-button" onClick={() => requestMatch(10)}>10 min</button>
        </div>
      )}
      {waiting && <p>Waiting for opponent...</p>}
      <div style={{ maxWidth: 544 }}>
        <Chessboard position={fen} onPieceDrop={onDrop} boardOrientation={orientation} />
      </div>
      <div style={{ marginTop: 16 }}>
        <h3>PGN</h3>
        <div style={{ whiteSpace: 'pre-wrap' }}>{pgn || 'Game moves will appear here'}</div>
      </div>
    </main>
  );
}


