import { useEffect, useState } from "react";

function App(){

  // const [users,setUsers] = useState([]);

  // async function GithubProfile(){
  //   const response = await fetch("https://api.github.com/users");
  //   const data = await response.json();
  //   //console.log(data);
  //   setUsers(data);
  //   console.log("hello");
    
  // }
  // GithubProfile();

  const [users,setUsers] = useState([]);
  //const [name, setName] = useState("");
  const [count,setCount] = useState(30);



useEffect(()=>{
    async function GithubProfile(){

    const response = await fetch(`https://api.github.com/users?per_page=${count}`);
    const data = await response.json();
    //console.log(data);
    setUsers(data);
    console.log("hello");
    
  }
  GithubProfile();
},[count])
//useEffect ke end me empty array likha hai it means 
// this will work only one times and also 
// this empty array is known as dependency array
//agar depenedency array me 40 jayega matlab 
// wo 40 times render hoga

// function handleChange(e){
//   setName(e.target.value.toUpperCase());
// }

return(
    <>
    <h1>Github users</h1>
    <input type="number" value={count} onChange={(e)=>setCount(e.target.value)}></input>
    <div style={{display:"flex", justifyContent:"center", alignItems:"center",flexWrap:"wrap",gap:"10px"}}>
      {
        users.map(user=>(
          <img src={user.avatar_url} height={"100px"} width={"100px"} key={user.login}/>
        ))
      }
    </div>
    </>
  )
}

export default App;