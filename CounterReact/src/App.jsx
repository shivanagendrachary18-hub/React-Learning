import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const Addvalue = () => {
    if(count < 20) {
      setCount(count + 1)
    }
  }
  const Subvalue = () => {
    if(count > 0) {
      setCount(count - 1)
    }
  }

  return (
    <>
      <h1>Counter App</h1>
      <p>Count: {count}</p>
      <button onClick={Addvalue}> AddValue</button>
      <br/>
      <button onClick={Subvalue}> SubValue</button>
      <p>click the buttons to change the count</p>
    </>
  )
}

export default App
