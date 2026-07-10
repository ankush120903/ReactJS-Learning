import { useRef, useState } from 'react'

function App(){

  const [time, setTime] = useState(0);
  const intervalIDRef = useRef(null);

  function handleStart(){

    if(intervalIDRef.current!=null){
      return
    }

    intervalIDRef.current = setInterval(()=>{
      setTime(time=>time+1);
    },1000)
  }

  function handleStop(){
    clearInterval(intervalIDRef.current);
    intervalIDRef.current = null;
  }

  function handleReset(){
    clearInterval(intervalIDRef.current);
    intervalIDRef.current = null;
    setTime(0);
  }

  return(
    <>
    <h1>StopWatch : {time}</h1>
    <div>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>ReSet</button>
    </div>
    </>
  )

}

export default App;