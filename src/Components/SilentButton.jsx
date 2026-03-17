import React, { useRef } from 'react'

function SilentButton(){
    let countRef = useRef(0);

    function handleClick() {
      countRef.current = countRef.current + 1;
      console.log(countRef.current)
    } 

    return (
      <button onClick={handleClick}>
        Ви клікнули {countRef.current} разів
      </button>
    );
}

export default SilentButton;