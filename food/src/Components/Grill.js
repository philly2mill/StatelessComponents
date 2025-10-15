import React, { useState } from 'react';

function Grill() {
  // Example of a stateful component
  const [isCooking, setIsCooking] = useState(false);

  const toggleGrill = () => {
    setIsCooking(!isCooking);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <h1>🔥 Grill Station</h1>
      <p>This is a <strong>stateful</strong> component.</p>

      <button
        onClick={toggleGrill}
        style={{
          backgroundColor: isCooking ? 'tomato' : '#444',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        {isCooking ? 'Stop Cooking' : 'Start Cooking'}
      </button>

      <div style={{ marginTop: '20px', fontSize: '1.5rem' }}>
        {isCooking ? '🍗🥩🌽 Food on the grill!' : 'The grill is off 😴'}
      </div>
    </div>
  );
}

export default Grill;
