import React from 'react'
import Navigation from './navbar/Navigation'
import { Route, Routes } from 'react-router-dom'
import Home from './home/Home'    
import Register from './register/Register'
import Terms from './temsandcondition/Terms'
import Welcome from './welcome/Welcome'
import Login from './login/Login'
import ProtectedRoute from './ProtectedRoute'

const App = () => {
  return (
    <div>
      <Navigation /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/terms" element={<Terms />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/welcome" element={<ProtectedRoute element={<Welcome />} />} />
      </Routes>
    </div>
  )
}

export default App