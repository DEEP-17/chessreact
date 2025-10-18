import { useState } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';

export function PassAndPlay() {
  const [game] = useState(() => new Chess());
  const [fen, setFen] = useState(game.fen());
  const [orientation, setOrientation] = useState('white');

  function onDrop(src, dst) {
    const move = game.move({ from: src, to: dst, promotion: 'q' });
    if (!move) return false;
    setFen(game.fen());
    setOrientation((o) => (o === 'white' ? 'black' : 'white'));
    return true;
  }

  return (
    <main style={{ padding: 16 }}>
      <h2>Pass & Play</h2>
      <div style={{ maxWidth: 544 }}>
        <Chessboard position={fen} onPieceDrop={onDrop} boardOrientation={orientation} />
      </div>
    </main>
  );
}


