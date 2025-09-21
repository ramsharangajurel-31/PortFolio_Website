import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import {BrowserRouter } from 'react-router-dom'


import './styles/style.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'

function App() {
 
  return (
    <>
    
    <BrowserRouter>
    <Navbar/>
        <Routes>
             <Route path='/' element={<Home/>}/>
             <Route path='/about' element={<div>About</div>}/>
             <Route path='/projects' element={<div>Projects</div>}/>
             <Route path='/contact' element={<div>Contact</div>}/>

         </Routes>
    </BrowserRouter>
    
     
    </>
  )
}

export default App
