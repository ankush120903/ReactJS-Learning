import { useState,createContext } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Body from './components/Body'


const CounterContext = createContext();

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CounterContext value={{count,setCount}}>
    <Header count={count}/>
    <Body count={count} setCount={setCount }/>
    <Footer/>
    </CounterContext>
    </>
  )
}

export default App;
