// attributes  ={
// className:"element",
// id:"first"
// };

// element={
//     tag:"h1",
//     textContent:"HEllo ankuhs",
//     className:"element",
//     id:"first"
// }

//const element1 = document.createElement('h1');
// element1.textContent = 'hello kaise ho';
// element1.className = 'element';
// element1.id = 'first';
// element1.style.fontSize ="30px";
// element1.style.backgroundColor="pink";
// element1.style.color="white"

// const element2 = document.createElement('h1');
// element2.textContent = 'ankush is hero';
// element2.className = 'element';
// element2.id = 'second';
// element2.style.fontSize ="30px";
// element2.style.backgroundColor="green";
// element2.style.color="white"


// function createElement(tag, attributes,children){
//     const element = document.createElement(tag);
//     element.textContent = children;
//     for(const key in attributes){

//         if (key == 'style'){
//             //object.assign --> used for copying property of one object into another
//             Object.assign(element.style,attributes.style);
//         }else{
//             element[key] = attributes[key];
//         }
       
//     }
//     return element;
// }

// -->react ek js ka library hai  
// --> this proves that react ek javascript ka objet hai bas 
//--> custom React
// const React = {
//     createElement : function(tag, attributes,children){
//     const element = document.createElement(tag);
//     element.textContent = children;
//         for(const key in attributes){

//            if (key == 'style'){
//             //object.assign --> used for copying property of one object into another
//             Object.assign(element.style,attributes.style);
//             }else{
//             element[key] = attributes[key];
//             }
//         }
//         return element;
 
//     }   
// }

// const ReactDOM = {
    // render : function(child, parent){
    //     parent.append(child);
    // }
// }

//Original React
// const React = {
//     createElement:function(type, props, children){
//         return {
//             type:type,
//                 props:{
//                 ...props,
//                 children:children
//             }
//         }
//     }
// }

// const reactElement={
//     type:'h1',
//     props:{
//         className:"element", 
//         id:"first",
//         style:{
//             fontSize:"40px",
//             backgroundColor:"green"
//         }
//         children:"hello ANKush"
//     }
// }

// const ReactDOM = {
//     render : function(reactElement,root){

//     root.innerHTML = '';
//        const Element = document.createElement(reactElement.type);
       
//        const{props} = reactElement;
//        for(const key in props){
//         if(key === 'style'){
//             Object.assign(element.style,props.style);
//         }
//         else if(key === 'children'){
//             element.textContent=props[key];
//         }
//         else{
//             element[key] = props[key];
//         }
//        }
//        root.append(element);
//     }
// }

//const element1 = React.createElement("h1",{className:"element", id:"first",style:{fontSize:"40px", backgroundColor:"pink"}},"Hello coder army");

// console.log(element1)
// ReactDOM.render(element1,document.getElementById('root'));
//const root = document.getElementById('root');
// root.append(element1);
//root.append(element2);/
//ReactDOM.render(element1,root);


//---> Notes
// React Job : the "What" ,Its job is only to describe what the Ui
//  should look like . It does not create DOM elements.
// It creates lightweight js objects that act as blueprints

// React DOM Job : the "HOW", this is the renderer
// its job is to take the blueprint from React and 
// actually build the UI for a specific platform 
// (in this case , a Web Browser DOM).

// React:
// (i)Web Creation
// (ii) React Native
// (iii)React-pdf