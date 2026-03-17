import { useState, useRef, useEffect } from 'react';

function ColorBox({color}){
    const [currentColor, setCurrentColor] = useState(color);

    useEffect(() => {
      setCurrentColor(color);  
      console.log(`Ви змінили колір на ${color}`);
    }, [color]);

    return(
        <>
          <div style={{color: currentColor}}>
            Color Box
          </div>
        </>
    )
}

export default ColorBox