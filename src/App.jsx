import { useState } from 'react'
import './assets/css/styles.css'
import './App.css'
import { NavigationBar } from './assets/components/NavigationBar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavigationBar>axd</NavigationBar>
      <h1>I am Moh!d</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>

    </>
  )
}

export default App
