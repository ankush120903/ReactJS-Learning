//const element = React.createElement('h1',{id:'title'},"hello coder army");

//import React from "react";

// const element2 = React.createElement('div',null,
//       React.createElement('h1',null,"HELLO"),
//       React.createElement('h2',null,"ANKUSH"));

//JSX : javascript XML : look like HTML
//JSX --> React.createElement() --> React Element(JS object) --> Real DOM(HTML ELement)
//   babel                     React                         REact DOM                  
//Babel --> convert JSX into React.createElement()
//<h1 id="title">hello coder army</h1> --> React.createElement('h1',{id:'title'},"hello coder army")--> {type:"h1",props{id:"title",children::helllo coder ARmy}}--> <h1 id="title">hello coder army</h1>
//                                    babel                                                           React                                                      ReactDOM

//const element = <h1 id="title">hello coder army</h1>

// const element2 = (<div>
//     <h1> hello </h1>
//     <h2> heeellloo</h2>
// </div>)

// const Element3 = (
//     <h1> Hello </h1>
//     <h2> hiiiiii</h2>
// )

//uppper code will be convertted as below 

// React.createElement("h1",null,"Hello")
// React.createElement("h2",null,"hiiiii")

// ye decide nhi kr payega ki kisko add krna hai
//isiliye hame isko singke element me push krna padega

//ab hamne isko div me close kr diya 
//React Elememnt
// const Element3 = (<div>
//     <h1> Hello </h1>
//     <h2> hiiiiii</h2>
// </div>
// )

//is code ko ye bhi is tarike se lega
// React.createElement('div',null,
//     React.createElement("h1",null,"Hello"),
//     React.createElement("h2",null,"hiiiii")
// )

//React component kya hote hai
// function App(name){
//     return(
//         <h1>Hello coder army {name}</h1>
//     );
// }

//const a = App("ANKUSH");//-->Hello coder army ANKUSH
//const a = App(10+20);//-->Hello coder army 30

//text/element : js ka expression aap iske ander likh skte ho
//Number, string , true, false , null, undefined, array,object
//number ,string , array (dal skte hai and show bhi krega)
//true false null undefined (render honge lekin kuch bhi display nhi hoga)
//object: error phek ke maarega
//function bhi kr skte hai
// const isLoggedIn = false;
// const element = <h1>Hello Coder {isLoggedIn?<h2>Logged In</h2>:<h2>Kindly sign In</h2>}</h1>


//const courses = ["HTML", "CSS", "JAVASCRIPT", "REACT"];
//{[<li>HTML</li>, <li>CSS</li>, <li>JAVASCRIPT</li>, <li>REACT</li>]}
// const element = (
//     <ul>
//         {courses.map(course=><li>{course}</li>)}
//     </ul>
// )
//const ab = {backgroundColor:"orange", color:"white"}
//const element = <h1 id="title" className="first" style={ab}>Hello Coder Army</h1>

// function App(props){
//     return (
//         <h1>Hello Coder Army {props.name} {props.age}</h1>
//     )
// }

// {
//   name="ANKUSH" 
//   age={20}
// }

//const element = <App name="ANKUSH" age={20} ></App>

// const props = {
//     name:"Ankush"
// }
// const {name} = props



//Mini Project

function Header({name}){
    return(
        <h1>{name} Welcome to Indian Election Commission Website</h1>
    )
}

function Main({user}){
    return(
        <>
        <h2>Hi {user.name} </h2>
        <h3>{user.age>18?"You are Eligibke to vote":"You are not eligible to Vote"}</h3>
        <p>Your City is {user.city}</p>

        </>
    )
}

function Footer(){
    return(
        <h2>Thanks! for Visiting our Website</h2>
    )
}

function App(){
    return(
        <>
            <Header name="Ankush"></Header>
            <Main user={{name:"Ankush", age:20, city:"Chhapra"}}></Main>
            <Footer></Footer>
        </>
        
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);


//root.render(App());//call kr
//root.render(<App/>);//aise bhi call kr skte hai