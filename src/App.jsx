import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import EmailVerify from './Pages/emailVerify';
import Login from './Pages/Login';
import ResetPassword from './Pages/ResetPassword';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/verify-email" element={<EmailVerify />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </div>
  )
}

export default App
