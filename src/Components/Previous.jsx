import { useState, useRef, useEffect } from 'react';

function Previous(){
    const[current, setCurrent] = useState(0);
    let previousRef = useRef(0);

    useEffect(() => {
      previousRef.current = current;
    }, [current]);

    return (
      <div>
        <h2>Лічильник зі пам'яттю</h2>
      
        <p>Поточне число: <strong>{current}</strong></p>
        <p>Минуле число: <span>{previousRef.current}</span></p>

        <button onClick={() => setCurrent(current + 1)}>+1</button>
        <button onClick={() => setCurrent(current - 1)}>-1</button>
      </div>
  );
}