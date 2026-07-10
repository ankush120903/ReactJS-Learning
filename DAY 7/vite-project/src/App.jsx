import { useCallback, useMemo, useState } from 'react'
import Sum from './Sum';
import Post from './post';


function App(){
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(100000);

  // function calcPrime(){
  //   let total = 0;
  //   if(number > 1)
  //     total++;

  //   for(let i=3; i<=number; i++){
  //     total++;
  //     for(let j=2; j<i; j++){
  //       total--;
  //       break;
  //     }
  //   }
  //   return total;
  
function handleClick(){
  console.log("Hello ji")
}

const handleClick = useCallback(()=>{
  console.log("handleClick",count);
},[count])

  const prime = useMemo(()=>{
    
    let total = 0;
    if(number > 1)
      total++;

    for(let i=3; i<=number; i++){
      total++;
      for(let j=2; j<i; j++){
        if(i%j==0){
          total--;
          break;
        }
       
      }
    }
    return total;
  

  },[number])

  const obj = useCallback(()=>{
    return {name:"Ankush", age:"20"}
  },[]);

  const prime = calcPrime();

  console.log("app render ")

  return(
    <>
    <h1>Counter : {count}</h1>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    <h2>Your Current Number : {number}</h2>
    <button onClick={()=>setNumber(number+10000)}>Increment Number</button>
    <h3>total prime no : {prime}</h3>
    <Sum number={number}></Sum>
    <Post value={obj}></Post>
    </>
  )
}
export default App;