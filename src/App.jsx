import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './Components/Navbar.jsx'
import Home from './pages/Home/Home.jsx'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
      </Routes>
    </div>
  )
}

export default App