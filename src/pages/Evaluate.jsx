import { useState } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';

export function Evaluate() {
  const [game] = useState(() => new Chess());
  const [fen, setFen] = useState(game.fen());
  const [fenInput, setFenInput] = useState('');

  function loadFen() {
    try {
      game.load(fenInput);
      setFen(game.fen());
    } catch (e) {
      alert('Invalid FEN');
    }
  }

  function onDrop(src, dst) {
    const move = game.move({ from: src, to: dst, promotion: 'q' });
    if (!move) return false;
    setFen(game.fen());
    return true;
  }

  return (
    <main style={{ padding: 16 }}>
      <h2>Evaluate Position</h2>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <input placeholder="Paste FEN" value={fenInput} onChange={(e) => setFenInput(e.target.value)} style={{ flex: 1, padding: 8 }} />
        <button onClick={loadFen}>Load</button>
      </div>
      <div style={{ maxWidth: 544 }}>
        <Chessboard position={fen} onPieceDrop={onDrop} />
      </div>
    </main>
  );
}


