import { useState } from 'react'
import Counter from './Counter';

function App(){
  const [count, setCount] = useState([1,2,3,5,7,9]);

  function handleChange(){
    
    setCount([...count,40]);
  }

  return(
    <>
    <p>This is the counter for React App</p>
    <h1>Counter : {count}</h1>
    <button onClick={handleChange}>Increment</button>
    {/*<button onClick={()=>setCount(count-1)}>Decrement</button>*/}
    </>
  )
}

export default App;