import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {VideoPlayer} from './Components/VideoPlayer.jsx'

function App() {
  const [color, setColor] = useState('red');

  const changeColor = (newColor) => {
    if (newColor === color) {
      alert(`Колір вже і так ${newColor}!`);
      return;
    }
    setColor(newColor);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Керування кольором</h1>
      
      <ColorBox color={color} />

      <div style={{ marginTop: '20px' }}>
        <button onClick={() => changeColor('red')}>Червоний</button>
        <button onClick={() => changeColor('blue')}>Синій</button>
        <button onClick={() => changeColor('green')}>Зелений</button>
      </div>
      
      <p>Поточний колір у батьківському компоненті: <strong>{color}</strong></p>
    </div>
  );
}

export default App
