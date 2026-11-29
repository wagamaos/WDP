import React, { useState } from 'react';

export default function ToggleDetail() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="toggle-detail-container">
      <button onClick={() => setIsVisible(prev => !prev)}>
        {isVisible ? 'Hide details' : 'Show details'}
      </button>
      {isVisible && (
        <p>React state enables dynamic UIs without page reloads.</p>
      )}
    </div>
  );
}
