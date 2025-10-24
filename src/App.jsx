import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import RootLayout from './component/layout/RootLayout'
import Home from './component/pages/Home'
import Error from './component/pages/Error'
import Singup from './component/pages/Singup'
import Login from './component/pages/Login'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} /> 
        <Route path="/singup" element={<Singup />}></Route>         
        <Route path="/login" element={<Login />}></Route>         
        {/* <Route path="*" element={<Error />} />  */}
      </Route>
    </Routes>
    </>
  )
}

export default App
