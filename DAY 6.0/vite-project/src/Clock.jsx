import { useState } from "react";
import Counting from "./Counting";

function Clock(){
    const[clocks, setclocks] = useState(["A","B","C"]);


    function handleChange(){
        setclocks(["D",...clocks]);
    }

    return(
        <>
        <button onClick={handleChange}>Increment clocks</button>
        <div style={{display:"flex",justifyContent:"center", alignItems:"center", gap:"20px", flexWrap:"wrap"}}>
            {clocks.map(clock => <Counting key={clock} name={clock}></Counting>)}
        </div>
        </>
    )
}

export default Clock;