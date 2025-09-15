import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Crm from './pages/Crm'
import Home from './pages/Home'
import Footer from './components/Footer'
import Personalization from './pages/Personalization'

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <BrowserRouter>
      
        <Navbar />

      
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/crm" element={<Crm />} />
            <Route path="/product/personalization" element={<Personalization />} />
          </Routes>
        </main>

      
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
