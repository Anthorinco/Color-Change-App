import React, { useState, useRef } from 'react'; // Adicionado o useRef aqui
import './App.css';

export default function App() {
  const [color, setColor] = useState({
    red: 255,
    green: 255,
    blue: 255,
  });
  
  const [increments, setIncrements] = useState({ 
    red: 0,
    green: 0,
    blue: 0 
  });

  const intervalRef = useRef(null);

  const ColorChange = (event) => {
    const { name, value: inputValue } = event.target;
    const newValue = Number(inputValue);
    if (isNaN(newValue) || newValue < 0 || newValue > 255) return;

    setColor((prevState) => ({
      ...prevState,
      [name]: newValue,
    }));
  };
  
  const IncrementChange = (event) => {
    const { name, value: inputValue } = event.target;
    const newValue = Number(inputValue);
    if (isNaN(newValue)) return;

    setIncrements((prevState) => ({
      ...prevState,
      [name]: newValue,
    }));
  };

  const startCounter = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    intervalRef.current = setInterval(() => {
      setColor((prevColor) => {
        const calc = (val, inc) => Math.min(255, Math.max(0, val + inc));
        return {
          red: calc(prevColor.red, increments.red),
          green: calc(prevColor.green, increments.green),
          blue: calc(prevColor.blue, increments.blue),
        };
      });
    }, 250); 
  }; 

  const stopCounter = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return (
    <>
      <h1>Color Change</h1>
      <div className='ColorfulSquare' style={{backgroundColor: `rgb(${color.red}, ${color.green}, ${color.blue})`}}></div>
     
      <div className="controls">
        <label className="colorInput" style={{color: 'red'}}>Red</label>
        <input type="text" name="red" value={color.red} onChange={ColorChange} />
        <label className="colorInput">Increment</label>
        <input type="text" name="red" value={increments.red} onChange={IncrementChange} />
        <br />
        
        <label className="colorInput" style={{color: 'green'}}>Green</label>
        <input type="text" name="green" value={color.green} onChange={ColorChange} />
        <label className="colorInput">Increment</label>
        <input type="text" name="green" value={increments.green} onChange={IncrementChange} />
        <br />

        <label className="colorInput" style={{color: 'blue'}}>Blue</label>
        <input type="text" name="blue" value={color.blue} onChange={ColorChange} />
        <label className="colorInput">Increment</label>
        <input type="text" name="blue" value={increments.blue} onChange={IncrementChange} />
      </div>

      <br />
      <button onClick={startCounter}>Start</button>
      <button onClick={stopCounter} style={{ marginLeft: '10px' }}>Stop</button>
    </>
  );
}