import React, { useRef, useEffect } from 'react'

function Focus() {
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    }, []); 

  return (
    <div>
      <h3>Автофокус</h3>
      <input 
        ref={inputRef} 
        type="text" 
        placeholder="Я отримаю фокус автоматично..." 
      />
    </div>
  );
};

export default Focus;
