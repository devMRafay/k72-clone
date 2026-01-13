import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Agency from './pages/Agency'
import Navbar from './components/Navigation/Navbar'
import FullScreenNav from './components/Navigation/FullScreenNav'

const App = () => {



  return (
// overflow-hidden 
    <div className='text-black overflow-x-hidden'>

        <Navbar />
        <FullScreenNav /> 

        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/agency' element={<Agency/>} />
          <Route path='/projects' element={<Projects/>} />
        </Routes>
    </div>
  
  )
}

export default App
