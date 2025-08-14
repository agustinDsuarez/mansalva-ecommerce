import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Tbar from './Components/Tbar/Tbar'
import Navbar from './Components/Nav/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Tbar/>
    <Navbar/>
    </>
    
  )
}

export default App
