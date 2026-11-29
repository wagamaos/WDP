import React, { useState } from 'react';

export function PlayerScore({ name, score, onIncrement, onDecrement }) {
  return (
    <div className="player-score-card">
      <h3>{name}: {score}</h3>
      <div className="score-actions">
        <button onClick={onDecrement}>−</button>
        <button onClick={onIncrement}>+</button>
      </div>
    </div>
  );
}

export default function ScoreBoard() {
  const [p1, setP1] = useState(0);
  const [p2, setP2] = useState(0);

  return (
    <div className="scoreboard-container">
      <div className="players-row">
        <PlayerScore
          name="Player 1"
          score={p1}
          onIncrement={() => setP1(p => p + 1)}
          onDecrement={() => setP1(p => p - 1)}
        />
        <PlayerScore
          name="Player 2"
          score={p2}
          onIncrement={() => setP2(p => p + 1)}
          onDecrement={() => setP2(p => p - 1)}
        />
      </div>
      <h2>Total: {p1 + p2}</h2>
    </div>
  );
}
