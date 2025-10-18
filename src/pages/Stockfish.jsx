import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';

function useStockfish() {
  const workerRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const worker = new Worker('/stockfish.js');
    workerRef.current = worker;
    function onMessage(e) {
      const line = typeof e.data === 'string' ? e.data : '';
      if (line.includes('uciok')) {
        worker.postMessage('isready');
      }
      if (line.includes('readyok')) setReady(true);
    }
    worker.addEventListener('message', onMessage);
    worker.postMessage('uci');
    return () => {
      worker.removeEventListener('message', onMessage);
      worker.terminate();
    };
  }, []);

  function goFen(fen, cb) {
    const worker = workerRef.current;
    if (!worker) return;
    const onMsg = (e) => {
      const text = String(e.data);
      if (text.startsWith('bestmove')) {
        const parts = text.split(' ');
        const best = parts[1];
        worker.removeEventListener('message', onMsg);
        cb(best);
      }
    };
    worker.addEventListener('message', onMsg);
    worker.postMessage(`position fen ${fen}`);
    worker.postMessage('go depth 12');
  }

  return { ready, goFen };
}

export function Stockfish() {
  const [game] = useState(() => new Chess());
  const [fen, setFen] = useState('start');
  const [thinking, setThinking] = useState(false);
  const { ready, goFen } = useStockfish();

  useEffect(() => { setFen(game.fen()); }, [game]);

  function onDrop(src, dst) {
    const move = game.move({ from: src, to: dst, promotion: 'q' });
    if (!move) return false;
    setFen(game.fen());
    if (game.game_over()) return true;
    if (!ready) return true;
    setThinking(true);
    goFen(game.fen(), (best) => {
      if (best && best.length >= 4) {
        const from = best.slice(0, 2);
        const to = best.slice(2, 4);
        const promo = best.slice(4, 5) || undefined;
        game.move({ from, to, promotion: promo });
        setFen(game.fen());
      }
      setThinking(false);
    });
    return true;
  }

  return (
    <main style={{ padding: 16 }}>
      <h2>Play Against Stockfish</h2>
      <p>{ready ? (thinking ? 'Engine thinking…' : 'Engine ready') : 'Loading engine…'}</p>
      <div style={{ maxWidth: 544 }}>
        <Chessboard position={fen} onPieceDrop={onDrop} />
      </div>
    </main>
  );
}


