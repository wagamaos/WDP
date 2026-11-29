import React, { useState } from 'react';

export default function Counter() {
  // TWO state variables: count + history (array)
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);

  function changeCount(delta) {
    const newCount = count + delta;
    setCount(newCount);
    setHistory(prev => [...prev, newCount]);
  }

  function reset() {
    if (count === 0 && history[history.length - 1] === 0) return;
    setCount(0);
    setHistory(prev => [...prev, 0]);
  }

  function undo() {
    if (history.length <= 1) return;
    const prevValue = history[history.length - 2];
    setCount(prevValue);
    setHistory(prev => prev.slice(0, -1));
  }

  // Show last 5 count values
  const lastFive = history.slice(-5);

  return (
    <div className="counter-container">
      <h2>⏱️ Counter with History &amp; Undo</h2>
      <div className="counter-display">{count}</div>
      <div className="counter-btn-row">
        <button type="button" onClick={() => changeCount(-1)}>−1</button>
        <button type="button" onClick={() => changeCount(1)}>+1</button>
        <button type="button" className="btn-secondary" onClick={reset}>Reset</button>
        <button
          type="button"
          className="btn-accent"
          onClick={undo}
          disabled={history.length <= 1}
        >
          Undo
        </button>
      </div>
      <div className="history-box">
        <h3>History (Last 5 values):</h3>
        <p className="history-array">[{lastFive.join(', ')}]</p>
      </div>
    </div>
  );
}
