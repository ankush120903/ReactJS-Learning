let count = 0;
function render(){
    document.getElementById('root').innerHTML=`
    <p>This is the counter for React App</p>
    <h1>Counter : ${count}</h1>
    <button onClick="increment()">Increment</button>
    <button onClick="decrement()">Decrement</button>
    `;
}

function increment(){
    count++;
    render();
}

function decrement(){
    count--;
    render();
}

render();