import logo from './logo.svg';
import './App.css';
import { useState, useEffect } from 'react';

function App() {
  let [time, setTime] = useState({ minutes: 0, seconds: 0 });
  let [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if(isRunning){
      timer = setInterval(() => {
        setTime(prev => {
          let newSeconds = prev.seconds + 1;
          let newMinutes = prev.minutes;
          if (newSeconds === 60) {
            newSeconds = 0;
            newMinutes += 1;
          }
          return ({ minutes: newMinutes, seconds: newSeconds });
        })
      }, 1000)
    }
    return() => clearInterval(timer);
  })

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => setTime({minutes: 0, seconds: 0});

  return (
    <div className="App">
      <h1>Stopwatch</h1>
      <div>
        {time.minutes} : {time.seconds}
      </div>
      <button onClick={handleStart} className='btn'>Start</button>
      <button onClick={handleStop} className='btn'>Stop</button>
      <button onClick={handleReset} className='btn'>Reset</button>

    </div>
  );
}

export default App;
