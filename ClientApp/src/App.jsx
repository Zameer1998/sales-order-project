import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import SalesOrder from './pages/SalesOrder'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/order" element={<SalesOrder />} />
      <Route path="/order/:id" element={<SalesOrder />} />
    </Routes>
  )
}
