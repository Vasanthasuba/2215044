import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [url,setUrl]= useState("")
  return (
    <>
      <h1>SHORTEN URL</h1>
      <div className="card">
        <p>
          This counts the number of attempts to shorten the url.
        </p>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button><br>
        </br>
        <div>
          <br></br>
          <textarea placeholder='Enter Lengthy URL'></textarea><br></br>
          <br>
          </br><button>SHORTEN</button>
          <br></br>
        </div>
      </div>
      <p className="read-the-docs">
        This provides the url in short...
      </p>
    </>
  )
}

export default App
