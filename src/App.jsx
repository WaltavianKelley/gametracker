import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/Homepage'
import AddGamePage from './pages/AddGamePage'
import Navbar from './components/Navbar'

function App() {
 

  return (
    <>

      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add-game" element={<AddGamePage />} />
        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
