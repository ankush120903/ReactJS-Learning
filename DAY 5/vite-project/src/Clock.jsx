import { useEffect, useState } from "react";

function Clock(){
   const [time,setTime] = useState(new Date().toLocaleTimeString());
   const [show,setShow] = useState(true);

   useEffect(()=>{
    if(!show)
        return ;
    
   const intervalID = setInterval(()=>{
    setTime(new Date().toLocaleTimeString());
    console.log("hello");
   },1000)

   return()=>{
    clearInterval(intervalID);
   }

   },[show])

    return(
        <>
        <button onClick={()=>setShow(!show)}>{show ? "hide":"show"}</button>
        {
            show&&<h1>Current Time : {time}</h1>
        }
        </>
    )
}

export default Clock;