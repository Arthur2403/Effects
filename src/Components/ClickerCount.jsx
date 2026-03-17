import React, { useState, useEffect } from 'react';

const ClickCounter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Кліків: ${count}`;
    
    return () => {
      document.title = "React App";
    };
  }, [count]);

  return (
    <div>
      <h3>Лічильник кліків</h3>
      <p>Ви натиснули {count} разів</p>
      <button onClick={() => setCount(count + 1)}>
        Додати клік
      </button>
    </div>
  );
};

export default ClickCounter;