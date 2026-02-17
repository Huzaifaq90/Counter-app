import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/counter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
      <h1>MY COUNTER APP</h1>
      <Counter/>
     </div>
    </>
  )
}

export default App
